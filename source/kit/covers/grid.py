from PIL import Image, ImageDraw
# IG profile grid: 3 columns, 3:4 tiles cropped from centre (y 240-1680), 2px gaps
tw,th,gap=360,480,4
g=Image.new('RGB',(tw*3+gap*2,th*2+gap),'#000')
for i in range(6):
    im=Image.open(f'out/t{i+1}.png').convert('RGB').crop((0,240,1080,1680)).resize((tw,th),Image.LANCZOS)
    g.paste(im,((i%3)*(tw+gap),(i//3)*(th+gap)))
g.save('out/grid_preview.png')
