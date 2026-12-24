"""the app's own mark: a gold gate on black iron"""
import json, numpy as np
from PIL import Image
S = json.load(open('/tmp/ui/glyphs.json')); sg = Image.open('../assets/ui/signs.webp').convert('RGBA'); i = S['names'].index('gate'); c = 96; g = sg.crop((i % S['COLS'] * c, i // S['COLS'] * c, i % S['COLS'] * c + c, i // S['COLS'] * c + c))
bg = Image.new('RGBA', (512, 512), '#0c0a08'); d = Image.open('../assets/ui/disc.webp').convert('RGBA').resize((640, 640), 3); bg.alpha_composite(d.crop((64, 64, 576, 576))); 
r = Image.open('../assets/ui/ring.webp').convert('RGBA').resize((560, 560), 3).crop((24, 24, 536, 536)); bg.alpha_composite(r); G = g.resize((330, 330), 3); bg.alpha_composite(G, (91, 86)); bg.convert('RGB').save('../assets/icon.png', optimize=True); bg.resize((96, 96), 3).save('../assets/icon.webp', quality=88)
