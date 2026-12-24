app.innerHTML='<p style="padding:60px 20px;text-align:center">가게 문을 여는 중이에요…</p>';
(async()=>{const ids=['rin','tencho','tanaka','yamada','suzuki','sato','miyamoto','emma','kimura','nakai','leo','mori'];await Puppet.load(ids);if(Puppet.ok){ids.forEach(i=>Puppet.still(i));Puppet.install()}home();VP.start.then(()=>VP.ix&&VDAY[1].forEach(vpack))})();
