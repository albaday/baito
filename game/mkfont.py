# 손글씨 글꼴에서 수첩에 쓰는 글자만 남긴다 (OFL 글꼴, 이름은 바꿔 둔다)
import re,subprocess,os,glob
t=open('site/book.js').read();ko=''.join(sorted(set(re.findall(r'[가-힣0-9a-zA-Z .,!?…"\'()~\-]',t))));ja=''.join(sorted(set(re.findall(r'[\u3000-\u30ff\u4e00-\u9fff！？…]',t))))
os.makedirs('site/font',exist_ok=True)
for src,out,txt in (('fonts/NanumPenScript_400Regular.ttf','pen',ko+' '),('fonts/Yomogi_400Regular.ttf','note',ja)):
    subprocess.check_call(['pyftsubset',src,'--text='+txt,'--flavor=woff2','--name-IDs=','--layout-features=*',f'--output-file=site/font/{out}.woff2']);print(out,len(txt),os.path.getsize(f'site/font/{out}.woff2'))

T=''.join(re.findall(r"title:'([^']*)'",''.join(open(f'site/{n}.js').read() for n in ('days','day2','day3','day4'))))+'알바 첫날여기까지 함께해 줘서 고마워요일차손님수첩노트 0123456789,.!?~엔점'
subprocess.check_call(['pyftsubset','fonts/GowunBatang_700Bold.ttf','--text='+T,'--flavor=woff2','--name-IDs=','--output-file=site/font/title.woff2']);print('title',os.path.getsize('site/font/title.woff2'))
