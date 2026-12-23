/* ---------- singers, songs and teams, from data/people.json ---------- */
function song(x){return '“'+esc(x.song)+'”'}
function songEn(x){return song(x)+(x.english?' ('+esc(x.english)+')':'')}
/* "Name with “Song”", linked to the entry */
function act(e,c){var x=entryInfo(e,c);return x?XL(c,e,esc(x.artist))+' with '+song(x):''}
/* every entry with an artist: {c, e, x} */
function acts(){var r=[];DONE.forEach(function(e){e.countries.forEach(function(c){var x=entryInfo(e,c);if(x)r.push({c:c,e:e,x:x})})});return r}
function placeOf(c,e){var r=S[e.n][c];return r?ord(r.place):'Semi-final'}
/* infobox rows for an entry */
function actRows(x){return x?[{h:'Entry'},['Artist',esc(x.artist)],['Song',song(x)],x.english?['In English',esc(x.english)]:null,x.language?['Language',esc(x.language)]:null,x.writers?['Written by',x.writers.map(esc).join('<br>')]:null]:[]}
/* opening sentences of an entry's article */
function actStory(c,e){
  var x=entryInfo(e,c);if(!x)return '';
  var o=acts().filter(function(r){return r.c===c&&r.x.artist===x.artist&&r.e!==e});
  return '<p><b>'+esc(x.artist)+'</b> represented '+P(c)+' in '+EL(e,en(e))+' with the song <b>'+song(x)+'</b>'+(x.english?', which means “'+esc(x.english)+'”':'')+'. '+(x.writers?'It was written by '+list(x.writers.map(esc))+'. ':'')+(o.length?esc(x.artist)+' also took part in '+list(o.map(function(r){return XL(c,r.e,'Edition '+r.e.n)+' with '+song(r.x)}))+'.':'')+'</p>';
}
function team(c){
  var t=PPL.countries&&PPL.countries[c];
  return t?h2('Team','tm')+tbl(['Role','Name'],[['Head of delegation',t.head],['Commentator',t.commentator],['Jury spokesperson',t.spokesperson]].filter(function(r){return r[1]}).map(function(r){return '<tr>'+td(r[0],'l')+td(esc(r[1]),'l')+'</tr>'})):'';
}
function presenters(e){return PPL.presenters&&PPL.presenters[e.n]||[]}
function viewActs(){
  var A=acts(),by={},lang={};
  A.forEach(function(r){var k=r.c+'|'+r.x.artist;(by[k]=by[k]||[]).push(r);if(r.x.language)lang[r.x.language]=(lang[r.x.language]||0)+1});
  var K=Object.keys(by),R=K.filter(function(k){return by[k].length>1});
  var h=top1('Artists and songs')+'<p>'+K.length+' artists have performed '+A.length+' songs in '+pl(DONE.length,'edition')+'. All of them are fictional. Select a column heading to sort.</p>';
  h+=h2('Winning songs','ws')+tbl(['Edition','Country','Artist','Song','In English','Written by'],DONE.filter(function(e){return entryInfo(e,e.w)}).map(function(e){var x=entryInfo(e,e.w);return '<tr class="g1">'+td(EL(e,e.n))+td(T(e.w),'l')+td(XL(e.w,e,esc(x.artist)),'l')+td(song(x),'l')+td(esc(x.english||'–'),'l')+td(list((x.writers||[]).map(esc)),'l')+'</tr>'}));
  h+=h2('Returning artists','ra')+tbl(['Artist','Country','Entries'],R.map(function(k){var L=by[k];return '<tr>'+td(esc(L[0].x.artist),'l')+td(T(L[0].c),'l')+td(L.map(function(r){return XL(r.c,r.e,'Edition '+r.e.n)+': '+song(r.x)+', '+(S[r.e.n][r.c]?ord(S[r.e.n][r.c].place):'out in the semi-final')}).join('<br>'),'l')+'</tr>'}));
  h+=h2('Languages','la')+tbl(['Language','Songs'],Object.keys(lang).sort(function(x,y){return lang[y]-lang[x]||(x<y?-1:1)}).map(function(l){return '<tr>'+td(esc(l),'l')+td(lang[l])+'</tr>'}));
  h+=h2('All artists and songs','as')+tbl(['Artist','Song','Country','Edition','Place','Language'],A.sort(function(x,y){return x.x.artist.localeCompare(y.x.artist)||x.e.n-y.e.n}).map(function(r){var f=S[r.e.n][r.c];return '<tr>'+td(XL(r.c,r.e,esc(r.x.artist)),'l')+td(songEn(r.x),'l')+td(T(r.c),'l')+td(r.e.n)+'<td class="c nw" data-v="'+(f?f.place:100+Q[r.e.n][r.c].place)+'">'+placeOf(r.c,r.e)+'</td>'+td(esc(r.x.language||'–'),'l')+'</tr>'}));
  return h+footer();
}
function viewTeams(){
  var t=PPL.countries||{};
  var h=top1('Presenters and teams')+'<p>The people behind the AISC, all of them fictional. The head of delegation runs a country’s entry, the commentator describes the show for viewers at home, and the spokesperson announces the jury’s points.</p>';
  h+=h2('Presenters','pe')+tbl(['Edition','Host city','Presenters'],DONE.filter(function(e){return presenters(e).length}).map(function(e){return '<tr>'+td(EL(e,e.n))+td(esc(e.city),'l')+td(list(presenters(e).map(esc)),'l')+'</tr>'}));
  h+=h2('Teams by country','te')+tbl(['Country','Head of delegation','Commentator','Jury spokesperson'],NAMES.filter(function(c){return t[c]}).map(function(c){return '<tr>'+td(T(c),'l')+td(esc(t[c].head||'–'),'l')+td(esc(t[c].commentator||'–'),'l')+td(esc(t[c].spokesperson||'–'),'l')+'</tr>'}));
  return h+footer();
}
