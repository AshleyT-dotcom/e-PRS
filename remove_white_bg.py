from PIL import Image, ImageDraw
import sys

src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGBA")
w, h = im.size

marker = (255, 0, 255, 255)
for corner in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
    if sum(im.getpixel(corner)[:3]) > 700:
        ImageDraw.floodfill(im, corner, marker, thresh=60)

px = im.load()
for y in range(h):
    for x in range(w):
        if px[x, y] == marker:
            px[x, y] = (255, 255, 255, 0)

im.save(dst)
print("Saved", dst)