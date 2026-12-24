app.innerHTML='<p style="padding:60px 20px;text-align:center">가게 문을 여는 중이에요…</p>';
(async()=>{const all=['rin','tencho','yamada','tanaka','suzuki','sato','miyamoto','emma','kimura','nakai','leo','mori'],sv=store.get('baito2-save',null),back=OPEN_ALL||dayRec(1).done||store.get('rush-plays',0)||sv&&sv.n>1,a=back?all:all.slice(0,3),b=back?[]:all.slice(3);
 await Puppet.load(a);if(Puppet.ok){a.forEach(i=>Puppet.still(i));Puppet.install()}
 const v=VP.start.then(()=>VP.ix&&vpack('1a'));Cast.all=(back?v.then(()=>0):Puppet.load(b,1).then(()=>{if(Puppet.ok)b.forEach(i=>Puppet.still(i))}));home();
 await v;await Cast.all;if(VP.ix)vpack('1b')})();
