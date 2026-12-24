# voice/lines_raw.json → 녹음용 대본. voice/script.json 에 묶음마다 원래 대사 순서를 남겨 두고, 나중에 소리를 자를 때 쓴다
import json,re
U=json.load(open('voice/lines_raw.json'))
G={'お茶{ちゃ}','パン','牛乳{ぎゅうにゅう}','缶{かん}コーヒー','ビール'}
U['rin']=sorted(set(U['rin'])|{f'それは{g}だよ！' for g in G})
# 자동으로 돌려서는 잘 안 나오는 대사
R0='この前{まえ}、聞{き}き取{と}れなかった言葉{ことば}、ちょっと復習{ふくしゅう}しよっか。';TR=['すみません、トイレ……！','また、あとで……。','ん……？']
X={'tencho':[R0],'rin':[R0,'間{ま}に合{あ}った〜！おつかれ！'],'me':['六{むっ}つです。','八{やっ}つです。']+[f'{n}個{{こ}}です。' for n in range(11,17)],'sato':['袋{ふくろ}は……両手{りょうて}で抱{かか}えて帰{かえ}るのか……'],'emma':TR,'leo':TR,'miyamoto':TR[1:]+['鮭{さけ}のおにぎりは、ありますか？'],'mori':['完璧{かんぺき}です！通訳{つうやく}、いりませんね！']}
ALL=''.join(open(f'site/{n}.js').read() for n in('day','days','day2','day3','story','events'))
for w,v in X.items():
    for l in v: assert '個' in l or 'つです' in l or l=='袋{ふくろ}は……両手{りょうて}で抱{かか}えて帰{かえ}るのか……' or l in ALL,l
    U[w]=sorted(set(U[w])|set(v))
# 읽는 법이 갈리는 글자는 히라가나로 써 준다
RISK=set('一つ 逆 天地無用 七 九 三 二 八 六 十 一 七日 九日 八日 六日 二日目 三日目 三日後 三日間 二十歳 一人前 一人 二人 一人暮 明日 明後日 昨日 今日 私 中身 一日 左手 方 十分 十分後 何人分 何膳 一膳 二膳 三膳 日 町 行 入 上 止 外 四時 七時 九時 二時 六時 八時 何 前 一曲 一本 二本 汚 抱 怖 小銭 千本 年 人 月 開 着 品出 六百四十円 八百七十円 三百八十円 三円 三分 五年 五十年 出 湯 八時 眼鏡 大家族 相変 上手 下手 仙台'.split())
NUM={'11':'じゅういっ','12':'じゅうに','13':'じゅうさん','14':'じゅうよん','15':'じゅうご','16':'じゅうろっ'}
def tts(x):
    x=re.sub(r'(\d+)個\{こ\}',lambda m:NUM[m[1]]+'こ',x)
    x=re.sub(r'([一-龥々〇ヶ]+)\{([^}]*)\}',lambda m:m[2] if m[1] in RISK else m[1],x)
    x=re.sub(r'♪','',x).replace('〜','ー').replace('LINE','ライン').replace('？！','？').replace('！？','？').replace('　','').replace(' ','')
    x=re.sub(r'(^|[。！？「])……',r'\1',x);x=re.sub(r'……(?=[。！？]|$)','…',x);x=x.replace('……','、')
    x=re.sub(r'…。','…',x);x=re.sub(r'、+','、',x)
    assert not re.search(r'[{}0-9a-zA-Z]',x),x
    return x if re.search(r'[。！？…ー」]$',x) else x+'。'
ORDER='nakai rin tencho me sato tanaka miyamoto yamada suzuki emma kimura leo mori'.split()
SEP='\n[long pause]\n';out=[];tot=0
for w in ORDER:
    seen={};[seen.setdefault(tts(x),[]).append(x) for x in U[w]]
    ls=list(seen);n=max(1,-(-len(ls)//40));k=-(-len(ls)//n)
    for i in range(n):
        p=ls[i*k:(i+1)*k];t=SEP.join(p);tot+=len(t);out.append({'who':w,'part':i+1,'of':n,'lines':[{'tts':x,'ja':seen[x]} for x in p],'text':t})
json.dump(out,open('voice/script.json','w'),ensure_ascii=False,indent=0)
print('묶음',len(out),'글자',tot,'가장 긴 묶음',max(len(o['text']) for o in out),'줄',sum(len(o['lines']) for o in out))
