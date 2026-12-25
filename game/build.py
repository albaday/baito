# css/ 를 합쳐 site/rush.css 를 만들고, 전부 한 파일(dist.html)로 묶는다
open('site/rush.css','w').write(''.join(open(f'css/{n}.css').read() for n in ('root','act','rush.part','skin')))
import glob,base64,json,os
b=lambda f:'data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode()
I={}
VO=glob.glob('voice/clips/*.json') if os.environ.get('VOICES') else []  # VOICES=1 이면 녹음한 목소리를 넣는다
for f in sorted(glob.glob('site/char/*.webp')):
    n=os.path.basename(f)[:-5]
    pass
    I[n]=b(f)
for f in sorted(glob.glob('site/stage/*.webp')): I['stage/'+os.path.basename(f)[:-5]]=b(f)
import re
JS=['rush','bgm','voice','feel','day','days','story','events','book','day2','day3','day4','day5','boot'];js='\n'.join(open(f'site/{n}.js').read() for n in JS if os.path.exists(f'site/{n}.js'))
if VO: js=js.replace("app.innerHTML='<p style=",'VOICE='+json.dumps({os.path.basename(f)[:-5]:json.load(open(f)) for f in VO},ensure_ascii=False)+";\napp.innerHTML='<p style=",1)
assert js.count('OPEN_ALL=false')==1;js=js.replace('OPEN_ALL=false','OPEN_ALL=true');assert js.count('LAST=3;')==1;js=js.replace('LAST=3;',f"LAST={os.environ.get('LAST','5')};")
def r(a,c,n):
    global js
    assert js.count(a)==n,(a,js.count(a)); js=js.replace(a,c)
r('href="${f}.webp"','href="${IMG[f.replace(\'char/\',\'\')]}"',1)
r('href="char/${id}.webp"','href="${IMG[id]}"',2)
r('href="char/${s.id}.webp"','href="${IMG[s.id]}"',1);r('href="char/${s.id}-worry.webp"','href="${IMG[s.id+\'-worry\']}"',1)
r('src="stage/box.webp"','src="\'+IMG[\'stage/box\']+\'"',2)
r('src="stage/${k}.webp"','src="${IMG[\'stage/\'+k]}"',2);r('href="stage/${s.good}.webp"','href="${IMG[\'stage/\'+s.good]}"',1)
assert '.webp' not in js
h=re.sub(r'<script src="(bgm|voice|feel|day|days|story|events|book|day2|day3|day4|day5|boot)\.js"></script>\n','',open('site/index.html').read())
h=h.replace('<link rel="stylesheet" href="rush.css">','<style>'+__import__('re').sub(r'url\((font/\w+\.woff2)\)',lambda m:'url(data:font/woff2;base64,'+__import__('base64').b64encode(open('site/'+m.group(1),'rb').read()).decode()+')',open('site/rush.css').read())+'</style>')
h=h.replace('<script src="actor.js"></script>','<script>const IMG='+json.dumps(I)+';</script>\n<script>'+open('site/actor.js').read()+'</script>')
h=h.replace('<script src="orders.js"></script>','<script>'+open('site/orders.js').read()+'</script>').replace('<script src="puppet.js"></script>','<script>'+open('site/puppet.js').read()+'</script>').replace('<script src="rush.js"></script>','<script>'+js+'</script>')
assert 'src="orders' not in h and 'src="rush' not in h
open(os.environ.get('OUT','dist.html'),'w').write(h);print(len(h))
