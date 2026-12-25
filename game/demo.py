# 체험판(1~3일차) 만들기: demo/ 폴더를 웹에 그대로 올리면 된다. 4일차는 제목만 넣고 내용은 뺀다
import re,shutil,subprocess
subprocess.check_call(['python3','build.py'],env={**__import__('os').environ,'LAST':'3','OUT':'/tmp/demo-check.html'})
shutil.rmtree('demo',ignore_errors=True);shutil.copytree('site','demo')
import json,os,glob
shutil.copytree('voice/pack','demo/voice')
for f in glob.glob('demo/voice/d[4-7]*'):os.remove(f)   # 잠긴 날의 목소리는 싣지 않는다
ix=json.load(open('demo/voice/index.json'));json.dump({k:v for k,v in ix.items() if k not in('4','5','6','7')},open('demo/voice/index.json','w'))
os.remove('demo/music/night.mp3')
e=open('demo/events.js').read();k=e.index('/* 4일차: 유통기한 골라내기 */');open('demo/events.js','w').write(e[:k])
d=open('site/day4.js').read();m=re.search(r"DAYS\[4\]=\{title:'[^']*',sub:'[^']*',who:'nakai',night:1,tease:'[^']*'",d).group(0)
open('demo/day4.js','w').write('// 4일차는 준비 중\n'+m+',ev:[],sc:[]};\n')
open('demo/day5.js','w').write('// 준비 중\n')
b=open('demo/book.js').read();b=re.sub(r",[45]:\[('[^']*'),'[^']*'\]",'',b);b=re.sub(r",[45]:'[^']*'",'',b);open('demo/book.js','w').write(b)
z=open('demo/days.js').read().replace(' 심사가 있는 일요일은 15일','');open('demo/days.js','w').write(z)
v=__import__('hashlib').md5(b''.join(open(f'demo/{n}','rb').read() for n in sorted(__import__('os').listdir('demo')) if n.endswith(('.js','.css')))).hexdigest()[:6]
h=open('demo/index.html').read();h=re.sub(r'(src|href)="([\w]+\.(?:js|css))"',rf'\1="\2?{v}"',h);
# 링크 미리보기: 그림 주소는 절대 주소여야 해서 공개 주소를 여기 적는다
U='https://sungjun05.github.io/baito/new/';T='알바 첫날: 일본 편의점에서 일하며 배우는 일본어';D='손님 말을 듣고, 챙기고, 직접 말해 보는 게임이에요. 1~3일차를 무료로 해 볼 수 있어요.'
GA='G-V3L504WVPD'   # 처음 체험판과 같은 통계 주소
h=h.replace('</head>',f'''<script>window.dataLayer=window.dataLayer||[];window.gtag=function(){{dataLayer.push(arguments)}};gtag('js',new Date());gtag('config','{GA}');</script><script async src="https://www.googletagmanager.com/gtag/js?id={GA}"></script>
</head>''',1)
h=h.replace('</title>',f'''</title>
<meta name="description" content="{D}"><meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:title" content="{T}"><meta property="og:description" content="{D}"><meta property="og:image" content="{U}og.jpg?{v}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">''',1)
open('demo/index.html','w').write(h);print('demo',v)
