app.innerHTML='<p style="padding:60px 20px;text-align:center">가게 문을 여는 중이에요…</p>';
// 처음 화면은 바로 띄우고, 인물과 목소리는 그 뒤에서 받는다. 먼저 나오는 세 사람부터
(async()=>{const all=['rin','tencho','yamada','tanaka','suzuki','sato','miyamoto','emma','kimura','nakai','leo','mori'],sv=store.get('baito2-save',null);
 const v=VP.start.then(()=>VP.ix&&vpack('1a'));
 Cast.first=Puppet.load(all.slice(0,3)).then(()=>{if(Puppet.ok)Puppet.install()});Cast.all=Cast.first.then(()=>Puppet.load(all.slice(3),1));home();gate();
 await v;await Cast.all;Puppet.warm(all);if(!VP.ix)return;
 const n=sv&&(sv.n||1)||Object.keys(DAYS).map(Number).find(n=>n<=LAST&&!dayRec(n).done)||1;for(const g of vneed(Math.min(n,LAST),9))if(VP.ix[g])await vpack(g)})();
