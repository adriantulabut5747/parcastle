"""shrinks the picture sheet from tools/pics.mjs into assets/pics.webp"""
from PIL import Image
I = Image.open('/tmp/ui/pics.png').convert('RGBA'); I.save('../assets/pics.webp', quality=74, alpha_quality=70, method=6); import os; print(I.size, os.path.getsize('../assets/pics.webp'))
