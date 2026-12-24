# voice/lines_all.json → 챗지피티에 붙여 넣는 검사 문구(하루에 하나씩)와 복사 버튼이 있는 쪽
import json,re,html,os
O=json.load(open('voice/lines_all.json'));F=lambda s:re.sub(r'([一-龥々〇ヶ]+)\{([^}]*)\}',r'\1(\2)',s or '');T=lambda s:re.sub(r'<[^>]+>','',F(s))
N={'me':'나(신입 직원)','rin':'린 선배(직원)','tencho':'오노 점장(직원)','nakai':'나카이(야간 직원)','yamada':'야마다(손님)','tanaka':'다나카(손님)','suzuki':'스즈키 할머니(손님)','sato':'사토(대학생 손님)','miyamoto':'미야모토(손님)','emma':'엠마(외국인 손님)','kimura':'기무라(손님)','leo':'레오(외국인 손님)','mori':'모리(관광 가이드)'}
DAY={1:('처음 듣는 손님들','저녁 5시~10시 첫 근무. 점장, 린 선배와 셋이 일한다. 놀이는 손님 말을 듣고 데우기, 젓가락, 숟가락, 봉투 등을 챙겨 주는 것이다.'),
 2:('못 들은 곳만 되묻기','다음 날. 점장이 쉬는 날이라 린 선배와 둘이 일한다. 놀이는 택배 접수다. 손님 말을 듣고 송장에 도착지, 날짜, 시간, 취급 주의를 표시한다. 오늘은 5일 목요일이다.'),
 3:('이번엔 내가 말하기','9일 월요일. 관광버스 손님이 온다. 놀이는 계산대에 놓인 상품을 보고 직원이 먼저 필요한 말을 하는 것이다. 순서는 "필요한 것 묻기 → 대답 듣기 → 합계 말하기"다.\n정답 규칙: 도시락이 있으면 데울지 묻는다. 도시락, 컵라면, 가라아게가 있으면 젓가락을 묻는다. 아이스크림이 있으면 숟가락을 묻는다. 종이팩 우유가 있으면 빨대를 묻는다. 상품이 세 개면 봉투를 묻는다. 손님이 누구인지에 따라 정답이 달라지지 않는다.'),
 4:('밤에 오는 사람들','10일 화요일 밤 10시~새벽 3시. 나카이와 둘이 야간 근무를 한다. 놀이는 손님의 이야기를 듣고 알맞은 맞장구를 고르는 것이다. 각 줄 뒤에 "가장 좋은 맞장구"와 "괜찮은 맞장구"를 적었다. 나머지는 어색한 것으로 처리한다.'),
 5:('린 선배의 비밀','11일 수요일, 12월, 비바람이 부는 날. 점장은 본부에 갔다. 놀이는 네 가지다. (1) 린 선배가 부르는 수를 주문 단말기에 입력한다. 아이스크림만 단위가 상자라서 100개가 와 버린다. (2) 점장에게 전화로 실수를 보고한다. 순서는 "사과 → 상황 → 상담"이다. (3) 정전된 가게에서 목소리만 듣고 손전등으로 물건을 찾아 준다. (4) 녹기 전에 아이스크림을 손님이 말한 개수만큼 건넨다.')}
HEAD='''너는 일본 편의점에서 오래 일한 점장이면서, 한국인에게 일본어를 가르치는 교사야. 아래는 한국인이 일본어를 배우는 게임 「알바 첫날」의 {n}일차 대사 전부야. 유료로 팔 게임이라서 틀린 일본어나 현실과 다른 접객을 가르치면 안 돼. 한 줄씩 상황에 비춰 판단하고, 고쳐야 할 줄만 골라 줘.

[게임]
- 플레이어(나)는 일본에 온 한국인이고, 일본 편의점 「ミナトマート」의 신입 아르바이트생이야.
- {n}일차 「{t}」: {s}

[나오는 사람과 말투]
- 나, 린 선배, 점장, 나카이는 직원이야. 직원이 손님에게 하는 말은 언제나 です・ます 이상이어야 해. 직원끼리는 선배가 후배에게 편하게 말해도 돼.
- 야마다: 공장에 다니는 단골 아저씨, 투박한 반말. 다나카: 늘 바쁜 회사원, 정중함. 스즈키: 부드러운 할머니. 사토: 자신 없는 대학생, 「やっぱり」가 입버릇. 미야모토: 아주 정중한 회사원. 기무라: 말이 아주 짧은 무뚝뚝한 노인.
- 엠마, 레오: 일본어를 배우는 외국인이라 짧고 조금 서툰 일본어를 써. 이건 일부러 그런 거야.

[볼 것]
1. 상황: 그 상황에서 일본 편의점 직원이나 손님이 정말 하는 말인가? 실제 접객 순서나 상식과 다른 점이 있는가?
2. 말투: 직원이 손님에게 반말을 하거나, 지나치게 이상한 존댓말을 쓰지 않는가?
3. 일본어: 문법, 조사, 낱말, 후리가나(괄호 안 읽는 법), 물건을 세는 말이 맞는가?
4. 정답: 게임이 정답이나 오답이라고 한 것이 누가 봐도 맞는가? 사람마다 다르게 생각할 수 있는 문제라면 알려 줘.
5. 한국어 뜻: 일본어와 뜻이 다르거나 한국어로 어색하지 않은가?
6. 배움: 배우는 사람이 잘못된 지식을 갖게 될 설명이 있는가?
7. 이야기: 앞뒤가 맞지 않는 말이 있는가?

[문제로 보지 말 것]
- 「오답」, 「아쉬움」이라고 적힌 선택지가 어색한 것. 일부러 틀린 말이야. 단, 왜 틀렸는지 적은 설명이 잘못됐으면 알려 줘.
- 외국인 손님의 서툰 말, 등장인물의 말버릇, 농담.
- 뜻이 통하고 자연스러운데 취향만 다른 것. 더 멋있게 바꾸려고 하지 마.
- 「……」이나 쉼표 같은 쉼 표시.

[답하는 방법]
- 고칠 줄만 아래 표로 적어 줘. 문제없는 줄은 적지 마.
| 번호 | 정도 | 무엇이 문제인가 | 바꿀 일본어 (한자에는 읽는 법) | 바꿀 한국어 |
- 정도는 셋 중 하나야. 「꼭」: 틀렸거나 실제로는 쓰지 않는 말. 「권장」: 통하지만 더 자연스러운 말이 있음. 「확인」: 네가 확신이 없어서 일본인에게 물어봐야 함.
- 확신이 없으면 지어내지 말고 「확인」으로 적어 줘.
- 바꿀 말은 원래 길이와 말투를 지켜 줘.
- 표 아래에 「꼭 ○개, 권장 ○개, 확인 ○개」를 적고, 가장 급한 것 세 개를 한 줄씩 설명해 줘.
- 대사가 길어서 한 번에 못 보면 어디까지 봤는지 번호로 알려 줘. 내가 "계속"이라고 할게.

[대사] 번호 · 말하는 사람: 일본어 = 한국어 뜻 (상황)
'''
def sheet(n):
    t,s=DAY[n];L=[];sc=None;c=0
    for x in O:
        if x['day']!=n:continue
        if x['scene']!=sc:sc=x['scene'];L.append(f'\n■ 장면: {sc}')
        if x['who']=='cap':L.append(f'  ※ 화면 설명: {T(x["ja"])}');continue
        c+=1;k=T(x['kind']);ex=[k] if k else []
        if 'r' in x and x['r'] is not None:ex.append(['오답','아쉬움','정답'][x['r']]);x.get('e') and ex.append('설명: '+T(x['e']))
        if x.get('best'):ex.append('가장 좋은 맞장구: '+' / '.join(map(F,x['best'])));x.get('okay') and ex.append('괜찮은 맞장구: '+' / '.join(map(F,x['okay'])))
        L.append(f"{n}-{c:03} · {N[x['who']]}: {F(x['ja'])} = {T(x['ko'])}"+(f" ({'. '.join(ex)})" if ex else ''))
    return HEAD.format(n=n,t=t,s=s)+'\n'.join(L).strip()+f'\n\n여기까지가 {n}일차 대사 {c}줄이야. 위의 [답하는 방법]대로 표로 답해 줘.',c
os.makedirs('gpt',exist_ok=True);P=[]
for n in DAY:
    s,c=sheet(n);open(f'gpt/{n}일차 검사 문구.txt','w').write(s);P.append((n,DAY[n][0],c,s));print(n,c,'줄',len(s),'글자')
card=''.join(f'''<section><h2>{n}일차 <span>{html.escape(t)}</span></h2><p>대사 {c}줄 · {len(s):,}자</p><div class="b"><button data-i="{n}">문구 복사</button><details><summary>내용 보기</summary><textarea id="t{n}" readonly aria-label="{n}일차 검사 문구">{html.escape(s)}</textarea></details></div></section>''' for n,t,c,s in P)
open('gpt/index.html','w').write('''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>대사 검사 문구 (GPT용)</title><style>
:root{--g:#0d4f49;--g2:#1c8577;--y:#f3b93b;--p:#f3f7ee;--k:#16302d}*{box-sizing:border-box}body{margin:0;background:var(--p);color:var(--k);font:16px/1.65 "Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;word-break:keep-all}
header{background:var(--g);color:#fff;border-bottom:6px solid var(--y);padding:30px 20px 24px}header div,main{max-width:720px;margin:0 auto}h1{margin:0 0 6px;font-size:26px;line-height:1.3}header p{margin:0;color:#d5e8e3}main{padding:22px 20px 60px}ol{margin:0 0 22px;padding-left:22px}li{margin:4px 0}
section{background:#fff;border:1px solid #cfdccf;border-left:6px solid var(--g2);padding:14px 16px 16px;margin:0 0 12px}h2{margin:0;font-size:19px}h2 span{font-weight:500;color:#4a645e;margin-left:4px}section p{margin:2px 0 10px;color:#5c736c;font-size:14.5px}button{min-height:48px;padding:0 22px;border:0;border-radius:4px;background:var(--y);color:#22302e;font:700 16px/1 inherit;font-family:inherit;box-shadow:inset 0 -4px 0 #d3962a;cursor:pointer}button:active{box-shadow:none}button.ok{background:var(--g2);color:#fff;box-shadow:none}button:focus-visible,summary:focus-visible{outline:3px solid var(--g2);outline-offset:3px}
details{margin-top:12px}summary{cursor:pointer;color:var(--g2);font-weight:700}textarea{display:block;width:100%;height:320px;margin-top:8px;border:1px solid #cfdccf;padding:10px;font:14px/1.6 inherit;font-family:inherit;color:var(--k);background:#fbfcf8}
</style></head><body><header><div><h1>대사 검사 문구 (GPT용)</h1><p>1~5일차 대사가 상황에 맞는지 챗지피티에게 검사받는 글이에요.</p></div></header><main><ol><li>하루치 <b>문구 복사</b>를 눌러요.</li><li>챗지피티에서 <b>새 대화</b>를 열고 붙여 넣어요. 하루에 대화 하나씩이 정확해요.</li><li>돌아온 표를 그대로 클로드에게 붙여 넣으면 고쳐 줘요.</li></ol>'''+card+'''</main><script>
document.querySelectorAll('button').forEach(b=>b.onclick=async()=>{const t=document.getElementById('t'+b.dataset.i);let ok=0;try{await navigator.clipboard.writeText(t.value);ok=1}catch(e){const d=t.closest('details'),o=d.open;d.open=true;t.focus();t.select();try{ok=document.execCommand('copy')}catch(e){}if(ok)d.open=o}
const s=b.textContent;b.textContent=ok?'복사했어요':'아래 글을 길게 눌러 복사해 주세요';b.classList.toggle('ok',!!ok);setTimeout(()=>{b.textContent='문구 복사';b.classList.remove('ok')},2200)});
</script></body></html>''')
