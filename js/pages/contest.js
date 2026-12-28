/* ---------- contest pages ---------- */
/* who voted in the finals that followed semi-finals */
function voteWho(){
  var L=DONE.filter(function(e){return e.semis}),all=L.filter(function(e){return cv(e).length===e.countries.length}),fin=L.filter(function(e){return all.indexOf(e)<0}),n=function(X){return list(X.map(function(e){return EL(e)}))};
  return (all.length?'In '+n(all)+' every country voted in the final, including those that did not qualify. ':'')+(fin.length?'In '+n(fin)+' only the finalists voted. ':'')+rwNote();
}
/* finals in which the Rest of the World voted too */
function rwNote(){var L=DONE.filter(rw);return L.length?'In '+list(L.map(function(e){return EL(e)}))+' the '+ROTW+' also voted in the final, with a jury set and a televote set of its own.':''}
function semiFmt(){
  var L=DONE.filter(function(e){return e.semis}),e=L[0],one=e?DONE.filter(function(x){return !x.semis&&x.n>e.n}):[];
  if(!e)return 'Every edition so far has been a single grand final with no semi-finals.';
  return 'The first '+numw(e.n-1)+' editions were a single grand final. '+EL(e)+' was the first with semi-finals: the host and the leading countries from the edition before go straight to the final, and the others compete for the remaining places. '+(one.length?list(one.map(function(x){return EL(x)}))+' had a single grand final again. ':'')+voteWho();
}
function viewAbout(){
  var L=DONE[DONE.length-1],nx=ED.filter(function(e){return e.status!=='done'})[0];
  var h=top1(CONTEST);
  h+=box(CONTEST,L.img?'<img class="ph" src="'+L.img+'" alt=""><small>'+esc(L.city)+', host of '+en(L)+'</small>':'',[['Abbreviation','AISC'],['Genre','Song contest (simulated)'],['Editions held',DONE.length],['Countries so far',NAMES.length],['Most in one edition',max(DONE.map(function(e){return e.countries.length}))+' entries'],{h:'Winners'},['Current champion',T(L.w)],['Most wins',titleList()],{h:'Next edition'},nx?['Host',at(nx)+(nx.city?'':' (city not chosen)')]:null]);
  h+='<p><b>'+CONTEST+'</b> (<b>AISC</b>) is an international song contest in which each country or territory gives points to the others through a jury and a televote. '+pl(DONE.length,'edition')+' '+(DONE.length>1?'have':'has')+' been held, in '+list(DONE.map(function(e){return EL(e,esc(e.city))}))+'. '+P(L.w,1)+' is the current champion.</p>';
  h+='<div class="note">This wiki covers a <b>simulated</b> version of the contest. A real contest with the same name exists, and nothing here describes its results.</div>';
  h+=h2('Format','fo')+'<p>'+semiFmt()+' Each participating country awards two full sets of points, one from its jury and one from its televote, and cannot vote for itself. The two are added together. See '+a('aisc-voting','voting system')+'.</p>';
  h+='<p>Entries are either countries or '+a('aisc-borrowers','borrowers')+', which are territories and smaller countries that may also send artists from a larger country they have ties to.</p>';
  h+=h2('Hosting','ho')+'<p>The winning country hosts the next edition. '+P(DONE[0].host,1)+' hosted the first one, in '+esc(DONE[0].city)+'. See '+a('aisc-hosts','host cities')+'.</p>';
  h+=h2('Editions','ed',1)+edTable();
  h+=h2('What is not recorded','nr')+'<p>The line-ups, votes and visual themes come from the simulation. The '+a('aisc-artists','artists and songs')+' and the '+a('aisc-people','presenters and teams')+' were invented for the wiki. Venues and dates have not been decided, so articles leave them out.</p>';
  return h+footer();
}
function titleList(){var t={};DONE.forEach(function(e){t[e.w]=(t[e.w]||0)+1});var m=max(Object.keys(t).map(function(k){return t[k]}));var k=Object.keys(t).filter(function(k){return t[k]===m});return k.map(T).join('<br>')+' ('+m+(k.length>1?' each':'')+')'}
function viewWinners(){
  var h=top1('List of AISC winners');
  h+='<p>'+numw(Object.keys(DONE.reduce(function(o,e){o[e.w]=1;return o},{})).length).replace(/^./,function(c){return c.toUpperCase()})+' countries have won '+CONTEST+' in '+pl(DONE.length,'edition')+'. The share column shows the winner’s points as a percentage of the most it could have received.</p>';
  h+=h2('Winners','wi')+tbl(['Edition','Host city','Winner','Artist','Song','Points','Share of maximum','Jury rank','Televote rank','Margin','Runner-up'],DONE.map(function(e){var w=S[e.n][e.w],r=S[e.n][e.order[1]];return '<tr>'+td(EL(e,e.n))+td(esc(e.city),'l')+td('<b>'+T(e.w)+'</b>','l')+(entryInfo(e,e.w)?td(XL(e.w,e,esc(entryInfo(e,e.w).artist)),'l')+td(song(entryInfo(e,e.w)),'l'):td('–')+td('–'))+td(w.tot)+td((100*w.pct).toFixed(1)+'%')+rk(w.jr,w.jt)+rk(w.tr,w.tt)+td(w.tot-r.tot)+td(T(r.c),'l')+'</tr>'}));
  h+=h2('Jury and televote winners','jt')+tbl(['Edition','Jury winner','Points','Final place','Televote winner','Points','Final place'],DONE.map(function(e){var s=S[e.n],j=s[e.jw[0]],t=s[e.tw[0]];return '<tr>'+td(EL(e,e.n))+td(e.jw.map(T).join(', '),'l')+td(j.j)+td(ord(j.place))+td(e.tw.map(T).join(', '),'l')+td(t.t)+td(ord(t.place))+'</tr>'}));
  var m={};DONE.forEach(function(e){e.order.slice(0,3).forEach(function(c,i){(m[c]=m[c]||[0,0,0])[i]++})});
  h+=h2('Top-three finishes by country','to')+tbl(['Country','First','Second','Third','Total'],Object.keys(m).sort(function(x,y){return m[y][0]-m[x][0]||m[y][1]-m[x][1]||m[y][2]-m[x][2]||(x<y?-1:1)}).map(function(c){return '<tr>'+td(T(c),'l')+m[c].map(function(v){return td(v)}).join('')+td('<b>'+sum(m[c])+'</b>')+'</tr>'}));
  return h+footer();
}
var CITY={Victoria:'Victoria is the capital of Seychelles, on the island of Mahé, and one of the smallest capital cities in the world. It is known for its silver clock tower and the green mountains behind it.',Riga:'Riga is the capital and largest city of Latvia, where the River Daugava meets the Baltic Sea. It is known for its medieval old town and its Art Nouveau buildings.','St. John’s':'St. John’s is the capital and largest city of Antigua and Barbuda, on the north-west coast of the island of Antigua. It is known for its summer Carnival and its two-towered cathedral.',Cotonou:'Cotonou is the largest city in Benin, on the coast between Lake Nokoué and the Atlantic Ocean.','Hormuz Island':'Hormuz Island is a small Iranian island in the Strait of Hormuz, known for its colourful soil and rocks.',Ushuaia:'Ushuaia is the capital of Tierra del Fuego in the far south of Argentina, on the Beagle Channel. It is often called the city at the end of the world.',Galway:'Galway is a harbour city on the west coast of Ireland, where the River Corrib meets Galway Bay.','N’Djamena':'N’Djamena is the capital and largest city of Chad, where the Chari and Logone rivers meet.',Saipan:'Saipan is the largest island of the Northern Mariana Islands and home to its capital.',Miami:'Miami is a city on the coast of South Florida, on Biscayne Bay.',Riyadh:'Riyadh is the capital and largest city of Saudi Arabia.',Papeete:'Papeete is the capital of French Polynesia, on the island of Tahiti.',Madrid:'Madrid is the capital and largest city of Spain.','Rio de Janeiro':'Rio de Janeiro is Brazil’s second-largest city, set between mountains and Guanabara Bay.',Naples:'Naples is the largest city in southern Italy, on the Bay of Naples beside Mount Vesuvius.','São Paulo':'São Paulo is the largest city in Brazil.',Versailles:'Versailles is a city just west of Paris, known for the Palace of Versailles.','New York':'New York is the largest city in the United States.',Kaunas:'Kaunas is the second-largest city in Lithuania, where the Nemunas and Neris rivers meet.',Stockholm:'Stockholm is the capital and largest city of Sweden, built across a group of islands.',Gustavia:'Gustavia is the capital of Saint Barthélemy, a French island in the Caribbean.',Palikir:'Palikir is the capital of the Federated States of Micronesia, on the island of Pohnpei. The ruined stone city of Nan Madol is on the same island.'};
function viewHosts(){
  var h=top1('AISC host cities')+'<p>The country that wins an edition hosts the next one. '+esc(DONE[0].city)+' hosted the first.</p>';
  h+=h2('Hosts','hc')+tbl(['Edition','City','Country','Hosting because','Host’s result'],ED.map(function(e){var p=E(e.n-1),r=e.status==='done'&&S[e.n][e.host];return '<tr>'+td(EL(e,e.n))+td(e.city?'<b>'+esc(e.city)+'</b>':'<i>Not chosen</i>','l')+td(T(e.host),'l')+td(p?'Won '+EL(p):'First edition','l')+td(r?ord(r.place)+' of '+e.order.length:e.status==='done'?'Did not enter':'–')+'</tr>'}));
  ED.filter(function(e){return e.city}).forEach(function(e){h+=h2(esc(e.city),'c-'+e.n,1)+(e.img?'<div class="thumb"><img src="'+e.img+'" alt="" width="1200" height="675"><small>'+esc(e.imgcap)+'</small></div>':'')+'<p>'+(CITY[e.city]||'')+' It '+(e.status==='done'?'hosted ':'will host ')+EL(e,en(e))+why(e)+'.'+(e.status==='done'&&S[e.n][e.host]?' '+P(e.host,1)+' finished '+ord(S[e.n][e.host].place)+' at home with '+pts(S[e.n][e.host].tot)+'.':'')+'</p>'});
  return h+footer();
}
function viewVoting(){
  var h=top1('AISC voting system')+'<p>Each country taking part awards <b>two</b> sets of points: one decided by its jury and one by its televote. Each set gives 12 points to the favourite, 10 to the second, and then 8, 7, 6, 5, 4, 3, 2 and 1. No country can vote for itself.</p>';
  h+=h2('Points','po')+tbl(['Rank in the vote'].concat(K12.map(function(x,i){return ord(i+1)})),['<tr>'+td('<b>Points</b>','l')+K12.map(function(x){return td(x)}).join('')+'</tr>']);
  h+='<p>One set is worth 58 points, so each country hands out 116. The most a country can give another is 24.</p>';
  h+=h2('Points available in the final','pa')+tbl(['Edition','Voting countries','Jury points','Televote points','Total','Most one entry can score'],DONE.map(function(e){var c=e.V.length;return '<tr>'+td(EL(e,e.n))+td(cv(e).length+(rw(e)?' and the '+ROTW:''))+td(58*c)+td(58*c)+td(116*c)+td(e.max)+'</tr>'}));
  if(DONE.some(function(e){return e.semis}))h+=h2('Semi-finals','sf')+'<p>Semi-finals use the same two sets of points. The countries competing in a semi-final vote in it, along with some of the countries already in the final. '+voteWho()+' See '+DONE.filter(function(e){return e.semis}).map(function(e){return EL(e)+', '+e.semis.map(function(m){return semiL(m)}).join(' and ')}).join('; ')+'.</p>';
  h+=h2('Result','re')+'<p>Jury and televote points are added together and the highest total wins. '+(levels().length?'When two entries finish level, the one with more televote points is placed higher. This has happened '+(['','once','twice'][levels().length]||levels().length+' times')+' in a final: '+list(levels().map(function(x){return P(x[1])+' ahead of '+P(x[2])+' in '+EL(x[0])}))+'.':'No two entries have finished level on points so far, so a tiebreak has not been needed.')+'</p>';
  h+=h2('How juries and televotes compare','co')+tbl(['Edition','Jury winner','Televote winner','Average gap between jury and televote rank'],DONE.map(function(e){var d=e.order.map(function(c){return Math.abs(S[e.n][c].jr-S[e.n][c].tr)});return '<tr>'+td(EL(e,e.n))+td(T(e.jw[0]),'l')+td(T(e.tw[0]),'l')+td((sum(d)/d.length).toFixed(1)+' places')+'</tr>'}));
  return h+footer();
}
function viewCountries(){
  var h=top1('Countries in the AISC')+'<p>'+NAMES.length+' countries and territories have taken part in '+pl(DONE.length,'edition')+'. '+NAMES.filter(function(c){return parts(c).length===DONE.length}).length+' have entered every edition. Click a column heading to sort.</p>';
  h+=h2('Participants','pp')+tbl(['Country','Type','Debut','Entries','Finals','Wins','Best place','Latest place'],NAMES.map(function(c){var Y=parts(c),A=apps(c),l=Y[Y.length-1];return '<tr>'+td(T(c),'l')+td(typeOf(c))+td(EL(Y[0].e,Y[0].e.n))+td(Y.length)+td(A.length)+td(A.filter(function(r){return r.place===1}).length)+(A.length?rk(Math.min.apply(null,A.map(function(r){return r.place}))):'<td class="c" data-v="999">–</td>')+'<td class="c nw" data-v="'+(l.nq?100+l.nq.place:l.place)+'">'+(l.nq?'Semi-final':l.place)+' <small>(Ed. '+l.e.n+')</small></td></tr>'}));
  h+=h2('Participation by edition','pe')+tbl(['Country'].concat(DONE.map(function(e){return EL(e,esc(e.city))})),NAMES.map(function(c){return '<tr>'+td(T(c),'l')+DONE.map(function(e){var r=S[e.n][c],q=Q[e.n][c];return !r&&q?'<td class="c nw" data-v="'+(100+q.place)+'">'+XL(c,e,'Semi-final '+q.m.n)+'</td>':r?'<td class="c" data-v="'+r.place+'">'+XL(c,e,ord(r.place))+'</td>':'<td class="c" data-v="999">–</td>'}).join('')+'</tr>'}));
  return h+footer();
}
function viewBorrowers(){
  var asB=function(c){return parts(c).filter(function(r){return isB(c,r.e)})},B=NAMES.filter(function(c){return asB(c).length});
  var h=top1('Borrowers in the AISC')+'<p>A <b>borrower</b> is a territory, region or smaller country that enters under its own flag and may also send artists from a larger country it has ties to. '+B.length+' borrowers have taken part.</p>';
  h+=h2('List of borrowers','lb')+tbl(['Borrower','Can also send artists from','Entries','Finals','Best place','Most points in a final'],B.map(function(c){var Y=asB(c),A=Y.filter(function(r){return !r.nq});return '<tr>'+td(T(c),'l')+td(lendNow(c).map(function(l){return BY[l]?T(l):esc(l)}).join(', '),'l')+td(Y.length)+td(A.length)+(A.length?rk(Math.min.apply(null,A.map(function(r){return r.place})))+td(max(A.map(function(r){return r.tot}))):td('–')+td('–'))+'</tr>'}));
  h+=h2('Borrowers by edition','be')+tbl(['Edition','Borrowers','In the final','Best borrower','Place','Average points in the final: borrowers','Average points in the final: countries'],DONE.map(function(e){var b=e.order.filter(function(c){return isB(c,e)}),o=e.order.filter(function(c){return !isB(c,e)}),av=function(L){return (sum(L.map(function(c){return S[e.n][c].tot}))/L.length).toFixed(1)};return '<tr>'+td(EL(e,e.n))+td(e.countries.filter(function(c){return isB(c,e)}).length)+td(b.length)+td(T(b[0]),'l')+td(ord(S[e.n][b[0]].place))+td(av(b))+td(av(o))+'</tr>'}));
  h+=h2('Status by edition','st')+'<p>A territory’s status can differ between editions. '+B.filter(function(c){return !nowB(c)}).map(function(c){return P(c,1)+' was a borrower in '+list(asB(c).map(function(r){return EL(r.e)}))+' and has since counted as a country in its own right. '}).join('')+B.filter(function(c){return nowB(c)&&asB(c).length<parts(c).length}).map(function(c){return P(c,1)+' counted as a country in '+list(parts(c).filter(function(r){return !isB(c,r.e)}).map(function(r){return EL(r.e)}))+' but was a borrower the last time it entered. '}).join('')+'The list of borrowers covers only entries made as a borrower.</p>'+h2('The United Kingdom','uk')+'<p>If England, Scotland, Wales or Northern Ireland is claimed for an edition, the United Kingdom cannot enter it. The nations may still send artists from the whole of the UK.</p>';
  return h+footer();
}
function viewIdentity(){
  var h=top1('AISC visual identities')+'<p>Each edition has its own colours, lettering and background, used on its scoreboard.</p>';
  ED.forEach(function(e){h+=h2(en(e)+': '+esc(cn(e)),'v-'+e.n,1)+identity(e,1)});
  return h+footer();
}
function identity(e,im){
  if(!e.theme)return '<p>The visual identity has not been revealed yet.</p>';
  return (im&&e.img?'<div class="thumb"><img src="'+e.img+'" alt="" width="1200" height="675"><small>'+esc(e.imgcap)+'</small></div>':'')+'<p>'+esc(e.theme.desc)+' The lettering is <b>'+esc(e.theme.font)+'</b>, and the main colour is '+esc(e.theme.colors.filter(function(c){return c[1]===e.color}).map(function(c){return c[0].toLowerCase()})[0]||e.color)+'.</p><div class="sws">'+e.theme.colors.map(function(c){return '<div><b style="background:'+c[1]+'"></b><span>'+esc(c[0])+'<br>'+c[1]+'</span></div>'}).join('')+'</div>'+(e.logo?'<p class="logo"><img src="'+e.logo[0]+'" alt="The '+en(e)+' logo" width="'+e.logo[1]+'" height="'+e.logo[2]+'" loading="lazy"></p>':'');
}
function viewTimeline(){
  var R=[],seen={};
  ED.forEach(function(e){
    if(e.status!=='done'){R.push([en(e),(e.city?esc(e.city)+' is chosen as host'+why(e):P(e.host,1)+' will host'+why(e)+'. The city has not been chosen')+'. The edition has not been held.']);return}
    var s=S[e.n],w=s[e.w],d=e.countries.filter(function(c){return !seen[c]});
    R.push([en(e),esc(e.city)+' hosts'+why(e)+' with '+e.countries.length+' entries'+(e.n>1?', '+(d.length===1?'one of them, '+P(d[0])+', new':d.length+' of them new'):'')+'.']);d.forEach(function(c){seen[c]=1});
    (e.semis||[]).forEach(function(m){R.push(['',P(m.order[0],1)+' wins '+semiL(m)+' with '+pts(Q[e.n][m.order[0]].tot)+'. '+m.order.filter(function(c){return !Q[e.n][c].q}).length+' entries go out.'])});
    R.push(['',P(e.jw[0],1)+' wins the jury vote with '+s[e.jw[0]].j+' points. '+P(e.tw[0],1)+' wins the televote with '+s[e.tw[0]].t+'.']);
    R.push(['','<b>'+P(e.w,1)+' wins '+EL(e)+'</b> with '+w.tot+' points, '+(w.tot-s[e.order[1]].tot)+' ahead of '+P(e.order[1])+'.']);
  });
  return top1('Timeline of the AISC')+'<p>The simulation does not give dates, so events are listed by edition.</p>'+tbl(['Edition','Events'],R.map(function(r){return '<tr>'+td('<b>'+r[0]+'</b>','l nw')+td(r[1],'l')+'</tr>'}))+footer();
}
function viewGlossary(){
  var g=[['Borrower','A territory, region or smaller country that may also send artists from a larger country. See '+a('aisc-borrowers','borrowers')+'.'],['Claim','To take a country for an edition so that it can enter.'],['Combined points','Jury points plus televote points.'],['Debut','A country’s first entry.'],['Golden ticket','A place in the final for one entry that had gone out in a semi-final. Used in '+list(DONE.filter(function(e){return e.golden}).map(function(e){return EL(e)}))+'.'],['Grand final','The show in which the winner is decided. '+voteWho()],['Jury','The half of the vote decided by each country’s jury.'],['Maximum','The most points an entry could receive: 24 from every other voter.'],['Semi-final','A show that decides who joins the host and the leading countries in the final. First used in '+(DONE.filter(function(e){return e.semis}).map(function(e){return EL(e)})[0]||'no edition yet')+'.'],['Televote','The half of the vote decided by the public.'],['Twelve','The top mark in a set of points. See '+a('aisc-twelves','12 points')+'.']];
  return top1('Glossary')+tbl(['Term','Meaning'],g.map(function(x){return '<tr>'+td('<b>'+x[0]+'</b>','l nw')+td(x[1],'l')+'</tr>'}))+footer();
}
