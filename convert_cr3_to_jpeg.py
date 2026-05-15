import os
import rawpy
from PIL import Image

src_dir = os.path.join('assets', 'MM')
out_dir = os.path.join('assets', 'images')
os.makedirs(out_dir, exist_ok=True)
files = ['IMG_0908.CR3', 'IMG_0909.CR3', 'IMG_0910.CR3', 'IMG_0911.CR3', 'IMG_0912.CR3', 'IMG_0913.CR3']
converted = []
for name in files:
    path = os.path.join(src_dir, name)
    if not os.path.exists(path):
        print(f'MISSING {path}')
        continue
    out_path = os.path.join(out_dir, os.path.splitext(name)[0] + '.jpg')
    try:
        with rawpy.imread(path) as raw:
            rgb = raw.postprocess(use_camera_wb=True, output_bps=8)
        img = Image.fromarray(rgb)
        img.save(out_path, format='JPEG', quality=88)
        converted.append(out_path)
        print('CONVERTED', out_path)
    except Exception as e:
        print('ERROR', path, str(e))
print('DONE', len(converted), 'files')
