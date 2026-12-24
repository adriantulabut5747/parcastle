"""shrinks the picture sheet from tools/pics.mjs into assets/pics.webp, with a thin warm edge so nothing dark is lost on a dark disc"""
import os
from PIL import Image, ImageFilter
I = Image.open('/tmp/ui/pics.png').convert('RGBA'); c = I.width // 11; O = Image.new('RGBA', I.size)
for y in range(I.height // c):
    for x in range(11):
        q = I.crop((x * c, y * c, x * c + c, y * c + c)); a = q.getchannel('A'); w = a.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.9)).point(lambda v: int(v * .62)); e = Image.new('RGBA', q.size, (236, 196, 120, 0)); e.putalpha(w); e.alpha_composite(q); O.paste(e, (x * c, y * c))
O.save('../assets/pics.webp', quality=74, alpha_quality=70, method=6); print(O.size, os.path.getsize('../assets/pics.webp'))
