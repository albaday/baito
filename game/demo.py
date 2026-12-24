# 체험판(1~3일차) 만들기: demo/ 폴더를 웹에 그대로 올리면 된다. 4일차는 제목만 넣고 내용은 뺀다
import re,shutil,subprocess
subprocess.check_call(['python3','build.py'])
shutil.rmtree('demo',ignore_errors=True);shutil.copytree('site','demo')
if __import__('os').path.isdir('voice/pack'):shutil.copytree('voice/pack','demo/voice')
d=open('site/day4.js').read();m=re.search(r"DAYS\[4\]=\{title:'[^']*',sub:'[^']*',who:'nakai',night:1,tease:'[^']*'",d).group(0)
open('demo/day4.js','w').write('// 4일차는 준비 중\n'+m+',ev:[],sc:[]};\n')
b=open('demo/book.js').read();b=re.sub(r",4:\[('[^']*'),'[^']*'\]",'',b);b=re.sub(r",4:'[^']*'",'',b);open('demo/book.js','w').write(b)
v=__import__('hashlib').md5(b''.join(open(f'demo/{n}','rb').read() for n in sorted(__import__('os').listdir('demo')) if n.endswith(('.js','.css')))).hexdigest()[:6]
h=open('demo/index.html').read();h=re.sub(r'(src|href)="([\w]+\.(?:js|css))"',rf'\1="\2?{v}"',h);open('demo/index.html','w').write(h);print('demo',v)
