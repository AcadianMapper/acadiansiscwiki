/* ---------- country pages ---------- */
function appTable(A){
  return tbl(['Edition','Host city','Place','Points','Jury','Jury rank','Televote','Televote rank'],A.map(function(r){var n=r.e.order.length;return '<tr class="'+medal(r.place,n)+'">'+td(XL(r.c,r.e,'Edition '+r.e.n),'l nw')+td(esc(r.e.city),'l')+'<td class="c nw" data-v="'+r.place+'"><b>'+ord(r.place)+'</b> of '+n+'</td>'+td(r.tot)+td(r.j)+rk(r.jr,r.jt)+td(r.t)+rk(r.tr,r.tt)+'</tr>'}));
}
function typeOf(n){var A=apps(n),b=A.filter(function(r){return isB(n,r.e)});return !b.length?'Country':b.length===A.length?a('aisc-borrowers','Borrower'):'Country ('+a('aisc-borrowers','borrower')+' in '+list(b.map(function(r){return EL(r.e)}))+')'}
function viewCountry(c){
  var n=c.name,A=apps(n),asB=A.filter(function(r){return isB(n,r.e)}),best=A.slice().sort(function(x,y){return x.place-y.place})[0],wins=A.filter(function(r){return r.place===1}),L=A[A.length-1],hosts=ED.filter(function(e){return e.host===n}),lastE=DONE[DONE.length-1];
  var h=top1(esc(n)+' in the AISC');
  h+=box(esc(n),flag(c.flag,'bigfl'),[['Type',typeOf(n)],asB.length===A.length?['Can also send artists from',c.lend.map(function(l){return BY[l]?T(l):esc(l)}).join('<br>')]:null,{h:'Participation'},['Entries',A.length],['Debut',EL(A[0].e)],['Latest entry',EL(L.e)],{h:'Results'},['Wins',wins.length?wins.length+' ('+wins.map(function(r){return EL(r.e)}).join(', ')+')':'0'],['Best result',ord(best.place)+' ('+EL(best.e)+')'],['Total points',sum(A.map(function(r){return r.tot}))],['12s received',sum(A.map(function(r){return r.j12+r.t12}))],hosts.length?{h:'Hosting'}:null,hosts.length?['Host of',hosts.map(function(e){return EL(e,(e.city?esc(e.city)+' ('+e.n+')':'Edition '+e.n))+(e.status==='done'?'':', upcoming')}).join('<br>')]:null]);
  h+='<p><b>'+th(n,1)+esc(n)+'</b> '+(A.length===1?'has taken part in '+a('aisc',CONTEST)+' once, in '+EL(A[0].e,en(A[0].e)):'has taken part in '+a('aisc',CONTEST)+' '+(A.length===2?'twice':A.length+' times')+', making its debut in '+EL(A[0].e,en(A[0].e)))+'. ';
  h+=wins.length?'It won '+list(wins.map(function(r){return EL(r.e)+' in '+esc(r.e.city)+' with '+r.tot+' points'}))+'.':(A.length===1?'It finished '+ord(best.place)+' with '+pts(best.tot)+'.':'Its best result is '+ord(best.place)+' place in '+EL(best.e)+', with '+pts(best.tot)+'.');
  h+='</p>';
  if(asB.length&&asB.length<A.length)h+='<p>It was a '+a('aisc-borrowers','borrower')+' in '+list(asB.map(function(r){return EL(r.e)}))+', able to send artists from '+list(c.lend.map(function(l){return P(l)}))+' as well as its own. It counted as a country in its own right in '+list(A.filter(function(r){return !isB(n,r.e)}).map(function(r){return EL(r.e)}))+'.</p>';
  else if(asB.length)h+='<p>As a '+a('aisc-borrowers','borrower')+', it may send its own artists or artists from '+list(c.lend.map(function(l){return P(l)}))+'.</p>';
  hosts.forEach(function(e){h+='<p>It '+(e.status==='done'?'hosted ':'will host ')+EL(e,en(e))+(e.city?' in '+esc(e.city):'. The city has not been chosen')+'.</p>'});
  if(L.e!==lastE)h+='<p>It did not take part in '+EL(lastE,en(lastE))+'.</p>';
  h+=h2('Results','rs')+appTable(A);
  if(A.length>1){var d=L.place-A[A.length-2].place;h+='<p>Between '+EL(A[A.length-2].e)+' and '+EL(L.e)+' it '+(d>0?'dropped '+pl(d,'place'):d<0?'climbed '+pl(-d,'place'):'finished in the same place')+'.</p>'}
  h+=h2('Voting history','vh')+'<p>All points exchanged with other countries, jury and televote together.</p>';
  var O=NAMES.filter(function(x){return x!==n}),to=O.map(function(x){var g=given(n,x);return [x,g.j,g.t,g.j+g.t]}),fr=O.map(function(x){var g=given(x,n);return [x,g.j,g.t,g.j+g.t]});
  var tt=function(X){X=X.filter(function(x){return x[3]}).sort(function(p,q){return q[3]-p[3]||(p[0]<q[0]?-1:1)}).slice(0,10);return X.length?tbl(['Country','Points','Jury','Televote'],X.map(function(x){return '<tr>'+td(T(x[0]),'l')+td('<b>'+x[3]+'</b>')+td(x[1])+td(x[2])+'</tr>'})):'<p>None.</p>'};
  h+='<div class="two clr"><div><h3>Most points received from</h3>'+tt(fr)+'</div><div><h3>Most points given to</h3>'+tt(to)+'</div></div><p>'+a('aisc-h2h','Compare with another country')+'</p>';
  return h+footer();
}
function viewEntry(c,e){
  var n=c.name,r=S[e.n][n],x=entryInfo(e,n),N=e.order.length,V=e.countries.filter(function(v){return v!==n}),none=V.filter(function(v){return !r.rj[v]&&!r.rt[v]}),o=e.order;
  var h=top1(esc(n)+' in '+en(e));
  h+=box(esc(n)+'<small>'+en(e)+', '+esc(e.city)+'</small>',flag(c.flag,'bigfl'),[x&&x.artist?['Artist',esc(x.artist)]:null,x&&x.song?['Song','“'+esc(x.song)+'”']:null,{h:'Result'},['Place',ord(r.place)+' of '+N],['Points',r.tot],['Jury',pts(r.j)+' ('+(r.jt?'joint ':'')+ord(r.jr)+')'],['Televote',pts(r.t)+' ('+(r.tt?'joint ':'')+ord(r.tr)+')'],['12s','Jury '+r.j12+', televote '+r.t12],['Share of maximum',(100*r.pct).toFixed(1)+'%']],e);
  h+='<p>'+P(n,1)+' finished <b>'+ord(r.place)+'</b> of '+N+' in '+EL(e,en(e))+' in '+esc(e.city)+', with '+pts(r.tot)+'. ';
  h+='The juries gave it '+pts(r.j)+' and the televote '+r.t+'. ';
  if(r.place===1)h+='It won by '+pts(r.tot-S[e.n][o[1]].tot)+'.';
  else h+='It was '+pts(S[e.n][o[r.place-2]].tot-r.tot)+' behind '+P(o[r.place-2])+' in '+ord(r.place-1)+'.';
  h+='</p>';
  h+=h2('Points received','pr')+'<p>'+(none.length?pl(V.length-none.length,'country').replace('countrys','countries')+' gave it points and '+none.length+' gave it nothing.':'Every country gave it points.')+'</p>'+
    tbl(['From','Jury','Televote','Total'],V.filter(function(v){return r.rj[v]||r.rt[v]}).sort(function(p,q){return r.rj[q]+r.rt[q]-r.rj[p]-r.rt[p]||(p<q?-1:1)}).map(function(v){return '<tr>'+td(T(v),'l')+td(r.rj[v])+td(r.rt[v])+td('<b>'+(r.rj[v]+r.rt[v])+'</b>')+'</tr>'}));
  if(none.length)h+='<p>No points from: '+none.map(esc).join(', ')+'.</p>';
  var g=function(k){var m={};Object.keys(e[k][n]).forEach(function(q){m[e[k][n][q]]=q});return m},J=g('jury'),Q=g('tele');
  h+=h2('Points given','pg')+tbl(['Points','Jury','Televote'],K12.map(function(p){return '<tr'+(p===12?' class="g1"':'')+'>'+td('<b>'+p+'</b>')+td(T(J[p]),'l')+td(T(Q[p]),'l')+'</tr>'}));
  return h+footer();
}
