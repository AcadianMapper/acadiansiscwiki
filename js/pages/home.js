/* ---------- main page ---------- */
function bx(cls,title,body){return '<div class="bx'+(cls?' '+cls:'')+'"><h2>'+title+'</h2><div class="in">'+body+'</div></div>'}
function viewHome(){
  var L=DONE[DONE.length-1],s=S[L.n],w=s[L.w],r2=s[L.order[1]],nx=ED.filter(function(e){return e.status!=='done'})[0],o=L.order,b=before(L),deb=L.countries.filter(function(c){return !b[c]});
  var h='<h1 class="t" style="display:none">Main Page</h1><div class="mp">';
  h+='<div class="banner"><div><h1>Welcome to '+a('aisc','AISCwiki')+',</h1>the encyclopedia of the simulated '+CONTEST+'.<br><small>'+pl(DONE.length,'edition')+' and '+a('aisc-countries',NAMES.length+' countries and territories')+'</small></div>';
  h+='<ul><li>'+[['aisc','About the AISC'],['aisc-voting','Voting system'],['aisc-winners','Winners'],['aisc-countries','Countries'],['aisc-artists','Artists and songs'],['aisc-table','All-time table'],['aisc-records','Records']].map(function(x){return a(x[0],x[1])}).join('</li><li>')+'</li></ul></div>';
  h+=bx('','From the latest edition',(L.img?'<div class="thumb"><a href="#edition-'+L.n+'"><img src="'+L.img+'" alt="'+esc(L.imgcap)+'" width="1200" height="675"></a></div>':'')+
    '<p><b>'+EL(L,en(L))+'</b> was held '+onin(L)+esc(L.city)+why(L)+'. '+P(L.w,1)+' won with '+w.tot+' points, '+(w.tot-r2.tot)+' ahead of '+P(r2.c)+'. '+(entryInfo(L,L.w)?'The winning entry was '+act(L,L.w)+'. ':'')+juryStory(L)+' <small>('+EL(L,'Full article…')+')</small></p><p class="more clr">Also: '+a('edition-'+L.n+'-votes','every vote')+DONE.slice(0,-1).reverse().map(function(e){return ' · '+EL(e,en(e))}).join('')+'</p>');
  var N=['<li>'+FP(L.w,1)+' wins for the '+ordw(DONE.filter(function(e){return e.w===L.w}).length)+' time, taking '+EL(L)+' '+onin(L)+esc(L.city)+'.</li>'];
  if(nx)N.push('<li>'+(nx.city?esc(nx.city):FP(nx.host,1))+' will host '+EL(nx,en(nx))+'.</li>');
  if(L.jw[0]!==L.w)N.push('<li>'+FP(L.jw[0],1)+' tops the jury vote but finishes '+ord(s[L.jw[0]].place)+'.</li>');
  if(L.w===L.host)N.push('<li>'+FP(L.w,1)+homeWin(L)+'</li>');
  else if(s[L.host])N.push('<li>The host, '+FP(L.host)+', finishes '+ord(s[L.host].place)+' of '+o.length+'.</li>');
  if(L.semis)N.push('<li>'+wentOut(L)+' of '+sum(L.semis.map(function(m){return m.order.length}))+' entries go out in the '+(DONE.some(function(x){return x.semis&&x.n<L.n})?'':'first ')+'semi-finals: '+L.semis.map(function(m){return semiL(m)}).join(' and ')+'.'+(L.golden?' '+P(L.golden,1)+' comes back with a golden ticket.':'')+'</li>');
  if(L.double)N.push('<li>Big Ben strikes for the jury of '+P(L.double)+', whose points count double.</li>');
  if(L.wedding)N.push('<li>'+P(L.wedding[0],1)+' and '+P(L.wedding[1])+' get married just before the final.</li>');
  if(deb.length===1)N.push('<li>'+FP(deb[0],1)+' makes its debut'+(s[deb[0]]?' and finishes '+ord(s[deb[0]].place):'')+'.</li>');
  if(deb.length>1&&deb.length<L.countries.length){var bd=o.filter(function(c){return deb.indexOf(c)>=0})[0];N.push('<li>'+deb.length+' entries make their debut, '+(!bd?'but none of them reaches the final':bd===L.w?'the winner among them':'the best of them '+FP(bd)+' in '+ord(s[bd].place)+' place')+'.</li>')}
  h+=bx('b','In the news','<ul>'+N.join('')+'</ul><p class="more">'+a('aisc-timeline','Timeline')+' · '+a('aisc-hosts','Host cities')+'</p>');
  h+=bx('c','Did you know…',didYouKnow());
  h+=bx('d','Next edition',nx?'<p><b>'+EL(nx,en(nx))+'</b> will be held '+onin(nx)+at(nx,1)+why(nx).replace(/^ after/,', after')+'.'+(nx.countries?' '+nx.countries.length+' entries will take part.':' The line-up has not been announced.')+'</p><p>'+(nx.city?CITY[nx.city]||'':'The host city has not been chosen.')+'</p>':'<p>The host of the next edition has not been announced.</p>');
  h+=bx('e',en(L)+' top 10',tbl(['Place','Country','Points','Jury','Televote'],o.slice(0,10).map(function(c){var r=s[c];return '<tr class="'+medal(r.place,99)+'">'+td(r.place)+td(T(c),'l')+td('<b>'+r.tot+'</b>')+td(r.j)+td(r.t)+'</tr>'}))+'<p class="more">'+EL(L,'Full results')+' · '+a('edition-'+L.n+'-votes','Detailed voting')+'</p>');
  h+=bx('b','All-time top 10',tbl(['Rank','Country','Points','Finals','Best place'],allTime().slice(0,10).map(function(x,i,A){return '<tr>'+td(rankOf(x.tot,A.map(function(y){return y.tot})))+td(T(x.c),'l')+td('<b>'+x.tot+'</b>')+td(x.n)+td(ord(x.b))+'</tr>'}))+'<p class="more">'+a('aisc-table','Full table')+' · '+a('aisc-h2h','Compare two countries')+'</p>');
  h+=bx('e full','All editions',edTable());
  h+=bx('e full','Other areas of AISCwiki','<ul><li>'+a('aisc','About the contest')+' and '+a('aisc-voting','how the voting works')+'.</li><li>'+a('aisc-borrowers','Borrowers')+', '+a('aisc-identity','visual identities')+' and the '+a('aisc-glossary','glossary')+'.</li><li>'+a('aisc-records','Records')+' and '+a('aisc-twelves','every 12 points')+'.</li><li>'+a('aisc-countries','List of all countries')+' or a '+a('aisc-random','random article')+'.</li></ul>');
  return h+'</div>'+footer();
}
function edTable(){
  return tbl(['Edition','Host city','Entries','Winner','Points','Second place','Third place'],ED.map(function(e){
    if(e.status!=='done')return '<tr>'+td(EL(e,e.n))+td(flag(BY[e.host].flag)+(e.city?esc(e.city):'<i>City not chosen</i>'),'l')+td(e.countries?e.countries.length:'–')+'<td class="l" colspan="4"><i>Not yet held</i></td></tr>';
    var o=e.order;return '<tr>'+td(EL(e,e.n))+td(flag(BY[e.host].flag)+esc(e.city),'l')+td(e.countries.length)+td('<b>'+T(o[0])+'</b>','l')+td(S[e.n][o[0]].tot)+td(T(o[1]),'l')+td(T(o[2]),'l')+'</tr>'}));
}
function juryStory(e){
  var s=S[e.n],w=s[e.w],h='';
  if(w.jr===1&&w.tr===1)return P(e.w,1)+' won both the jury vote and the televote.';
  if(w.jr>1&&w.tr>1)h=P(e.w,1)+' won neither half of the vote: the juries put '+plain(e.jw[0])+' first and the televote put '+plain(e.tw[0])+' first. ';
  else if(w.tr===1)h=P(e.w,1)+' won the televote with '+w.t+' points after placing '+(w.jr>5?'only ':'')+jrank(w)+' with the juries, who preferred '+plain(e.jw[0])+'. ';
  else h=P(e.w,1)+' won the jury vote with '+w.j+' points and was '+ord(w.tr)+' in the televote, which '+plain(e.tw[0])+' won. ';
  return h.trim();
}
function facts(){
  var A=allE(),f=[],x;
  x=A.filter(function(r){return r.place===1}).sort(function(p,q){return q.jr-p.jr})[0];
  if(x.jr>5)f.push('that '+P(x.c)+' won '+EL(x.e)+' after placing '+ord(x.jr)+' with the juries?');
  x=A.slice().sort(function(p,q){return q.t-p.t})[0];
  f.push('that '+P(x.c)+' got 12 points from '+x.t12+' of '+(TV(x.e).length-1)+' televotes in '+EL(x.e)+'?');
  x=A.filter(function(r){return r.j===0}).sort(function(p,q){return p.place-q.place})[0];
  if(x)f.push('that '+P(x.c)+' finished '+ord(x.place)+' in '+EL(x.e)+' without a single jury point?');
  x=A.filter(function(r){return r.t===0}).sort(function(p,q){return p.jr-q.jr})[0];
  if(x)f.push('that '+P(x.c)+' came '+ord(x.jr)+' with the juries in '+EL(x.e)+' and got nothing from the televote?');
  x=A.filter(function(r){return r.jr===1&&r.place>1}).sort(function(p,q){return q.j-p.j})[0];
  if(x)f.push('that '+P(x.c)+' won the jury vote in '+EL(x.e)+' but finished '+ord(x.place)+'?');
  x=DONE.filter(function(e){return S[e.n][e.host]}).map(function(e){return S[e.n][e.host]}).sort(function(p,q){return q.place-p.place})[0];
  if(x)f.push('that '+P(x.c)+' finished '+ord(x.place)+' as '+(x.e.n>1&&E(x.e.n-1).w===x.c?'the host and defending champion':'the host')+' in '+EL(x.e)+'?');
  x=full();if(x.length)f.push('that a country has given the maximum 24 points to another on '+pl(x.length,'occasion')+', the first being '+x[0].v+' to '+plain(x[0].c)+'?');
  return f;
}
function didYouKnow(){return '<ul>'+facts().map(function(x){return '<li>… '+x+'</li>'}).join('')+'</ul>'}
function full(){var r=[];DONE.forEach(function(e){e.V.forEach(function(v){e.order.forEach(function(c){if(v!==c&&S[e.n][c].rj[v]===top12(e,'jury',v)&&S[e.n][c].rt[v]===12)r.push({e:e,v:v,c:c})})})});return r}
