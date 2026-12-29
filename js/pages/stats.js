/* ---------- statistics pages ---------- */
function allTime(){
  return NAMES.filter(function(c){return apps(c).length}).map(function(c){var A=apps(c),t=sum(A.map(function(r){return r.tot})),m=sum(A.map(function(r){return r.e.max}));return {c:c,n:A.length,j:sum(A.map(function(r){return r.j})),t:sum(A.map(function(r){return r.t})),tot:t,p:100*t/m,av:sum(A.map(function(r){return r.place}))/A.length,w:A.filter(function(r){return r.place===1}).length,b:Math.min.apply(null,A.map(function(r){return r.place}))}}).sort(function(x,y){return y.tot-x.tot||y.p-x.p});
}
function viewTable(){
  var h=top1('AISC all-time table')+'<p>Every country ranked by total points in all finals. Semi-final points are not counted. The number of voting countries changes, so the share column compares results fairly: it is the percentage of the points a country could have received. Click a column heading to sort.</p>';
  var L=allTime();
  var T0=L.map(function(x){return x.tot});
  return h+tbl(['Rank','Country','Points','Jury','Televote','Finals','Share of maximum','Wins','Best place','Average place'],L.map(function(x){return '<tr>'+rk(rankOf(x.tot,T0),T0.filter(function(v){return v===x.tot}).length>1)+td(T(x.c),'l')+td('<b>'+x.tot+'</b>')+td(x.j)+td(x.t)+td(x.n)+td(x.p.toFixed(1)+'%')+td(x.w)+td(x.b)+td(x.av.toFixed(1))+'</tr>'}))+footer();
}
function recT(title,id,A,cols){return h2(title,id)+tbl(['Country','Edition'].concat(cols.map(function(c){return c[0]})),A.map(function(r){return '<tr>'+td(flag(BY[r.c].flag)+XL(r.c,r.e,esc(r.c)),'l nw')+td(EL(r.e,r.e.n))+cols.map(function(c){return td(c[1](r))}).join('')+'</tr>'}))}
function viewRecords(){
  var A=allE(),by=function(f,n){return A.slice().sort(function(x,y){return f(y)-f(x)||x.place-y.place}).slice(0,n||5)};
  var pl_=['Final place',function(r){return ord(r.place)}];
  var h=top1('AISC records and statistics')+'<p>Records from '+pl(DONE.length,'edition')+' and '+A.length+' entries in finals. The number of voting countries has changed, so later totals can be higher. Compare the share of the maximum for a fairer view.</p>';
  h+=recT('Most points','mp',by(function(r){return r.tot}),[['Points',function(r){return '<b>'+r.tot+'</b>'}],['Share of maximum',function(r){return (100*r.pct).toFixed(1)+'%'}],pl_]);
  h+=recT('Most jury points','mj',by(function(r){return r.j}),[['Jury points',function(r){return '<b>'+r.j+'</b>'}],pl_]);
  h+=recT('Most televote points','mt',by(function(r){return r.t}),[['Televote points',function(r){return '<b>'+r.t+'</b>'}],pl_]);
  h+=recT('Most 12s','m12',by(function(r){return r.j12+r.t12}),[['12s',function(r){return '<b>'+(r.j12+r.t12)+'</b>'}],['From juries',function(r){return r.j12}],['From televotes',function(r){return r.t12}],pl_]);
  h+=recT('Loved by the public, not the juries','lp',by(function(r){return r.t-r.j}),[['Jury',function(r){return r.j}],['Televote',function(r){return r.t}],['Gap',function(r){return '<b>'+(r.t-r.j)+'</b>'}],pl_]);
  h+=recT('Loved by the juries, not the public','lj',by(function(r){return r.j-r.t}),[['Jury',function(r){return r.j}],['Televote',function(r){return r.t}],['Gap',function(r){return '<b>'+(r.j-r.t)+'</b>'}],pl_]);
  h+=recT('No points from the juries','nj',A.filter(function(r){return !r.j}),[['Televote',function(r){return r.t}],pl_]);
  h+=recT('No points from the televote','nt',A.filter(function(r){return !r.t}),[['Jury',function(r){return r.j}],pl_]);
  h+=recT('Last places','la',A.filter(function(r){return r.place===r.e.order.length}),[['Points',function(r){return r.tot}],['Jury',function(r){return r.j}],['Televote',function(r){return r.t}]]);
  var sm=[];DONE.forEach(function(e){(e.semis||[]).forEach(function(m){m.order.forEach(function(c){sm.push(Q[e.n][c])})})});
  if(sm.length)h+=recT('Most points in a semi-final','ms',sm.sort(function(x,y){return y.tot-x.tot}).slice(0,5),[['Semi-final',function(r){return semiL(r.m,r.m.n)}],['Points',function(r){return '<b>'+r.tot+'</b>'}],['Jury',function(r){return r.j}],['Televote',function(r){return r.t}],['Final place',function(r){return S[r.e.n][r.c]?ord(S[r.e.n][r.c].place):'–'}]]);
  var F=full();h+=h2('Maximum 24 points','mx')+'<p>A country gives 24 points when its jury and its televote both choose the same entry as their favourite. It has happened '+F.length+' times.</p>'+tbl(['From','To','Edition'],F.map(function(x){return '<tr>'+td(T(x.v),'l')+td(T(x.c),'l')+td(EL(x.e,x.e.n))+'</tr>'}));
  h+=h2('Winning margins','wm')+tbl(['Edition','Winner','Runner-up','Margin'],DONE.slice().sort(function(x,y){var f=function(e){return S[e.n][e.order[0]].tot-S[e.n][e.order[1]].tot};return f(y)-f(x)}).map(function(e){return '<tr>'+td(EL(e,e.n))+td(T(e.order[0]),'l')+td(T(e.order[1]),'l')+td(S[e.n][e.order[0]].tot-S[e.n][e.order[1]].tot)+'</tr>'}));
  return h+footer();
}
function viewTwelves(){
  var h=top1('12 points in the AISC')+'<p>Every voting country gives two 12s in each final, one from its jury and one from its televote.</p>';
  var L=NAMES.map(function(c){var A=apps(c);return {c:c,j:sum(A.map(function(r){return r.j12})),t:sum(A.map(function(r){return r.t12}))}}).filter(function(x){return x.j+x.t}).sort(function(x,y){return y.j+y.t-x.j-x.t||y.j-x.j||(x.c<y.c?-1:1)});
  h+=h2('12s received, all finals','ar')+tbl(['Country','Total','From juries','From televotes'],L.map(function(x){return '<tr>'+td(T(x.c),'l')+td('<b>'+(x.j+x.t)+'</b>')+td(x.j)+td(x.t)+'</tr>'}));
  DONE.slice().reverse().forEach(function(e){var g=function(k,v){return !e[k][v]?'–':Object.keys(e[k][v]).filter(function(c){return e[k][v][c]===top12(e,k,v)})[0]};h+=h2(en(e),'e-'+e.n)+fixNote(e)+tbl(['From','Jury 12 to','Televote 12 to'],e.V.map(function(v){return '<tr>'+td(T(v),'l')+td(T(g('jury',v)),'l')+td(T(g('tele',v)),'l')+'</tr>'}))});
  return h+footer();
}
function given(x,y){var j=0,t=0,n=0;DONE.forEach(function(e){var r=S[e.n][y];if(r&&e.V.indexOf(x)>=0){n++;j+=r.rj[x];t+=r.rt[x]}});return {n:n,j:j,t:t}}
function viewH2H(){
  var opt=function(s){return NAMES.map(function(n){return '<option'+(n===s?' selected':'')+'>'+esc(n)+'</option>'}).join('')};
  var A=DONE[0].w,B=DONE[DONE.length-1].w;if(A===B)B=DONE[0].order[1];
  try{var q=JSON.parse(sessionStorage.h2h||'');if(BY[q[0]]&&BY[q[1]]){A=q[0];B=q[1]}}catch(x){}
  setTimeout(function(){var f=function(){
    var x=$('#h2a').value,y=$('#h2b').value,o=$('#h2out');try{sessionStorage.h2h=JSON.stringify([x,y])}catch(z){}
    if(x===y){o.innerHTML='<p>Pick two different countries.</p>';return}
    var g=given(x,y),k=given(y,x),t='<h2>'+T(x)+' and '+T(y)+'</h2>'+tbl(['Edition',esc(x),'Points',esc(y),'Points'],DONE.filter(function(e){return e.countries.indexOf(x)>=0||e.countries.indexOf(y)>=0}).map(function(e){var c=function(n){var p=S[e.n][n],q=Q[e.n][n];return p?td(ord(p.place))+td(p.tot):q?td(semiL(q.m)+': '+ord(q.place))+td(q.tot):td('–')+td('–')};return '<tr>'+td(EL(e))+c(x)+c(y)+'</tr>'}));
    t+=g.n||k.n?'<h3>Points between them in finals</h3>'+tbl(['From','To','Jury','Televote','Total'],['<tr>'+td(T(x),'l')+td(T(y),'l')+td(g.j)+td(g.t)+td('<b>'+(g.j+g.t)+'</b>')+'</tr>','<tr>'+td(T(y),'l')+td(T(x),'l')+td(k.j)+td(k.t)+td('<b>'+(k.j+k.t)+'</b>')+'</tr>']):'<p>Neither has had the chance to vote for the other in a final yet.</p>';
    o.innerHTML=t};$('#h2a').onchange=f;$('#h2b').onchange=f;f()},0);
  return top1('Compare two countries')+'<p>Choose two countries to compare their results and see what they have given each other.</p><p><select id="h2a" aria-label="First country">'+opt(A)+'</select> and <select id="h2b" aria-label="Second country">'+opt(B)+'</select></p><div id="h2out"></div>'+footer();
}
