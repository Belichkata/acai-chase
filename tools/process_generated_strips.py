from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from PIL import Image


CHROMA_KEY = (0, 255, 0)
CHROMA_THRESHOLD = 90
MIN_GROUP_WIDTH = 40
MIN_GROUP_HEIGHT = 80
FRAME_COUNT = 4
CELL_WIDTH = 480
CELL_HEIGHT = 640
BOTTOM_PADDING = 18
SIDE_PADDING = 24

GENERATED_DIR = Path(r"C:\Users\belic\.codex\generated_images\019e5523-3530-7b00-a26c-76b39ea9041d")
OUTPUT_DIR = Path(__file__).resolve().parent.parent / "public" / "sprites" / "original-cast"


@dataclass(frozen=True)
class StripAsset:
    source: str
    target: str


ASSETS: tuple[StripAsset, ...] = (
    StripAsset("ig_06ea39168db1bfe2016a11fb519dbc81919ba4f9b410a4d936.png", "char-green-sheet.png"),
    StripAsset("ig_06ea39168db1bfe2016a11fb9436e0819192f658b3354dbf03.png", "elder-grump-f-sheet.png"),
    StripAsset("ig_06ea39168db1bfe2016a11fbe19ddc8191961210958e9a0504.png", "elder-cool-f-sheet.png"),
    StripAsset("ig_06ea39168db1bfe2016a11fc2778d8819197909c29ab84b182.png", "char-cross-sheet.png"),
    StripAsset("ig_06ea39168db1bfe2016a11fc719ef8819184bce8388629b89d.png", "char-blue-sheet.png"),
    StripAsset("ig_06ea39168db1bfe2016a11fcb15d8c8191af798104f65cd3d9.png", "char-orange-sheet.png"),
    StripAsset("ig_06ea39168db1bfe2016a11fdb89db88191b455c67c9ed550a9.png", "char-hood-sheet.png"),
    StripAsset("ig_06ea39168db1bfe2016a11fe089c788191823e3408b1ebb4f1.png", "elder-grump-m-sheet.png"),
    StripAsset("ig_06ea39168db1bfe2016a11fe47600481918a67233802db3324.png", "elder-cool-m-sheet.png"),
)


def color_distance(pixel: tuple[int, int, int, int]) -> int:
    return (
        abs(pixel[0] - CHROMA_KEY[0])
        + abs(pixel[1] - CHROMA_KEY[1])
        + abs(pixel[2] - CHROMA_KEY[2])
    )


def is_subject(pixel: tuple[int, int, int, int]) -> bool:
    return pixel[3] > 0 and color_distance(pixel) > CHROMA_THRESHOLD


def find_frame_groups(image: Image.Image) -> list[tuple[int, int]]:
    width, height = image.size
    occupied_columns = [
        any(is_subject(image.getpixel((x, y))) for y in range(height))
        for x in range(width)
    ]

    groups: list[tuple[int, int]] = []
    x = 0
    while x < width:
        while x < width and not occupied_columns[x]:
            x += 1
        if x >= width:
            break

        start = x
        while x < width and occupied_columns[x]:
            x += 1
        groups.append((start, x - 1))

    filtered: list[tuple[int, int]] = []
    for start, end in groups:
        bbox = find_bbox(image, start, end)
        if not bbox:
          continue
        left, top, right, bottom = bbox
        if (right - left + 1) >= MIN_GROUP_WIDTH and (bottom - top + 1) >= MIN_GROUP_HEIGHT:
            filtered.append((start, end))

    return filtered


def find_bbox(image: Image.Image, start_x: int, end_x: int) -> tuple[int, int, int, int] | None:
    width, height = image.size
    min_x, min_y = width, height
    max_x = max_y = -1

    for y in range(height):
        for x in range(start_x, end_x + 1):
            if not is_subject(image.getpixel((x, y))):
                continue
            min_x = min(min_x, x)
            min_y = min(min_y, y)
            max_x = max(max_x, x)
            max_y = max(max_y, y)

    if max_x < 0:
        return None

    return min_x, min_y, max_x, max_y


def extract_frame(image: Image.Image, bbox: tuple[int, int, int, int]) -> Image.Image:
    left, top, right, bottom = bbox
    frame = image.crop((left, top, right + 1, bottom + 1)).convert("RGBA")
    pixels = frame.load()

    for y in range(frame.height):
        for x in range(frame.width):
            pixel = pixels[x, y]
            if not is_subject(pixel):
                pixels[x, y] = (0, 0, 0, 0)

    despill_edge_pixels(frame)
    return frame


def despill_edge_pixels(frame: Image.Image) -> None:
    source = frame.copy()
    src = source.load()
    dst = frame.load()

    for y in range(frame.height):
        for x in range(frame.width):
            pixel = src[x, y]
            if pixel[3] == 0:
                continue

            has_transparent_neighbor = False
            for offset_x, offset_y in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                nx = x + offset_x
                ny = y + offset_y
                if nx < 0 or ny < 0 or nx >= frame.width or ny >= frame.height or src[nx, ny][3] == 0:
                    has_transparent_neighbor = True
                    break

            if not has_transparent_neighbor:
                continue

            red, green, blue, alpha = pixel
            if green <= red + 8 or green <= blue + 8:
                continue

            edge_green = max(red, blue)
            dst[x, y] = (red, edge_green, blue, alpha)


def compose_sheet(frames: Iterable[Image.Image]) -> Image.Image:
    sheet = Image.new("RGBA", (CELL_WIDTH * FRAME_COUNT, CELL_HEIGHT), (0, 0, 0, 0))

    for index, frame in enumerate(frames):
        x = index * CELL_WIDTH + max(SIDE_PADDING, (CELL_WIDTH - frame.width) // 2)
        y = CELL_HEIGHT - frame.height - BOTTOM_PADDING
        sheet.alpha_composite(frame, (x, y))

    return sheet


def process_asset(asset: StripAsset) -> None:
    source_path = GENERATED_DIR / asset.source
    image = Image.open(source_path).convert("RGBA")
    groups = find_frame_groups(image)
    if len(groups) != FRAME_COUNT:
        raise RuntimeError(f"{asset.source} yielded {len(groups)} frame groups instead of {FRAME_COUNT}")

    frames = []
    for start, end in groups:
        bbox = find_bbox(image, start, end)
        if not bbox:
            raise RuntimeError(f"{asset.source} has an empty frame range {start}-{end}")
        frames.append(extract_frame(image, bbox))

    sheet = compose_sheet(frames)
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    sheet.save(OUTPUT_DIR / asset.target)


def main() -> None:
    for asset in ASSETS:
        process_asset(asset)
        print(f"Processed {asset.target}")


if __name__ == "__main__":
    main()
