/* ---------- country pages ---------- */
function appTable(A){
  var ent=A.some(function(r){return entryInfo(r.e,r.c)}),X=function(r){var x=entryInfo(r.e,r.c);return !ent?'':x?td(esc(x.artist),'l')+td(songEn(x),'l'):td('–','l')+td('–','l')};
  return tbl(['Edition','Host city'].concat(ent?['Artist','Song']:[],['Place','Points','Jury','Jury rank','Televote','Televote rank']),A.map(function(r){if(r.nq){var q=r.nq;return '<tr>'+td(XL(r.c,r.e,'Edition '+r.e.n),'l nw')+td(esc(r.e.city),'l')+X(r)+'<td class="c nw" data-v="'+(100+q.place)+'">'+semiL(q.m)+': '+ord(q.place)+' of '+q.m.order.length+'</td>'+td(q.tot)+td(q.j)+td('–')+td(q.t)+td('–')+'</tr>'}var n=r.e.order.length;return '<tr class="'+medal(r.place,n)+'">'+td(XL(r.c,r.e,'Edition '+r.e.n),'l nw')+td(esc(r.e.city),'l')+X(r)+'<td class="c nw" data-v="'+r.place+'"><b>'+ord(r.place)+'</b> of '+n+'</td>'+td(r.tot)+td(r.j)+rk(r.jr,r.jt)+td(r.t)+rk(r.tr,r.tt)+'</tr>'}));
}
function typeOf(n){var A=parts(n),b=A.filter(function(r){return isB(n,r.e)});return !b.length?'Country':b.length===A.length?a('aisc-borrowers','Borrower'):'Country ('+a('aisc-borrowers','borrower')+' in '+list(b.map(function(r){return EL(r.e)}))+')'}
/* editions in which a borrower's artists could come from somewhere else than they can now */
function lent(n,L){
  var by={};L.forEach(function(r){var k=lendIn(n,r.e).join(', ');if(k!==lendNow(n).join(', '))(by[k]=by[k]||[]).push(r.e)});
  return Object.keys(by).map(function(k){var B=by[k],all=B.length>2&&L[B.length-1].e===B[B.length-1];return (all?' Before '+EL(L[B.length].e):' In '+list(B.map(function(e){return EL(e)})))+' it could send artists from '+list(k.split(', ').map(function(l){return P(l)}))+'.'}).join('');
}
/* editions in which none of a borrower's lenders took part (e.alone) */
function alone(n,L){
  return L.filter(function(r){return (r.e.alone||[]).indexOf(n)>=0}).map(function(r){return ' In '+EL(r.e)+' it could send only its own, because '+list(lendIn(n,r.e).map(function(l){return P(l)}))+' did not take part.'}).join('');
}
function viewCountry(c){
  var n=c.name,A=parts(n),F=apps(n),asB=A.filter(function(r){return isB(n,r.e)}),best=F.slice().sort(function(x,y){return x.place-y.place})[0],wins=F.filter(function(r){return r.place===1}),L=A[A.length-1],hosts=ED.filter(function(e){return e.host===n}),lastE=DONE[DONE.length-1];
  var h=top1(esc(n)+' in the AISC');
  h+=box(esc(n),flag(c.flag,'bigfl'),[['Type',typeOf(n)],asB.length===A.length?['Can also send artists from',lendNow(n).map(function(l){return BY[l]?T(l):esc(l)}).join('<br>')]:null,{h:'Participation'},['Entries',A.length],['Finals',F.length],['Debut',EL(A[0].e)],['Latest entry',EL(L.e)],{h:'Results'},['Wins',wins.length?wins.length+' ('+wins.map(function(r){return EL(r.e)}).join(', ')+')':'0'],best?['Best result',ord(best.place)+' ('+EL(best.e)+')']:null,['Points in finals',sum(F.map(function(r){return r.tot}))],['12s in finals',sum(F.map(function(r){return r.j12+r.t12}))],hosts.length?{h:'Hosting'}:null,hosts.length?['Host of',hosts.map(function(e){return EL(e,(e.city?esc(e.city)+' ('+e.n+')':'Edition '+e.n))+(e.status==='done'?'':', upcoming')}).join('<br>')]:null]);
  h+='<p><b>'+th(n,1)+esc(n)+'</b> '+(A.length===1?'has taken part in '+a('aisc',CONTEST)+' once, in '+EL(A[0].e,en(A[0].e)):'has taken part in '+a('aisc',CONTEST)+' '+(A.length===2?'twice':A.length+' times')+', making its debut in '+EL(A[0].e,en(A[0].e)))+'. ';
  h+=wins.length?'It won '+list(wins.map(function(r){return EL(r.e)+' '+onin(r.e)+esc(r.e.city)+' with '+r.tot+' points'}))+'.':!best?'It has not reached a final.':(A.length===1?'It finished '+ord(best.place)+' with '+pts(best.tot)+'.':'Its best result is '+ord(best.place)+' place in '+EL(best.e)+', with '+pts(best.tot)+'.');
  h+='</p>';
  var cur=asB.filter(function(r){return lendIn(n,r.e).join()===lendNow(n).join()});   /* editions with today's lenders */
  if(asB.length&&asB.length<A.length)h+='<p>It was a '+a('aisc-borrowers','borrower')+' in '+list(asB.map(function(r){return EL(r.e)}))+', able to send artists from '+list(lendNow(n).map(function(l){return P(l)}))+' as well as its own'+(cur.length<asB.length?' in '+list(cur.map(function(r){return EL(r.e)})):'')+'.'+lent(n,asB)+alone(n,asB)+' It counted as a country in its own right in '+list(A.filter(function(r){return !isB(n,r.e)}).map(function(r){return EL(r.e)}))+'.</p>';
  else if(asB.length)h+='<p>As a '+a('aisc-borrowers','borrower')+', it may send its own artists or artists from '+list(lendNow(n).map(function(l){return P(l)}))+'.'+lent(n,asB)+alone(n,asB)+'</p>';
  hosts.forEach(function(e){h+='<p>It '+(e.status==='done'?'hosted ':'will host ')+EL(e,en(e))+(e.city?' '+onin(e)+esc(e.city):'. The city has not been chosen')+'.</p>'});
  A.filter(function(r){return r.nq}).forEach(function(r){var q=r.nq;h+='<p>It did not reach the final of '+EL(r.e,en(r.e))+'. It finished '+ord(q.place)+' of '+q.m.order.length+' in '+semiL(q.m)+' with '+pts(q.tot)+'.</p>'});
  if(L.e!==lastE)h+='<p>It did not take part in '+EL(lastE,en(lastE))+'.</p>';
  h+=h2('Results','rs')+appTable(A);
  if(F.length>1){var F1=F[F.length-2],F2=F[F.length-1],d=F2.place-F1.place;h+='<p>Between the finals of '+EL(F1.e)+' and '+EL(F2.e)+' it '+(d>0?'dropped '+pl(d,'place'):d<0?'climbed '+pl(-d,'place'):'finished in the same place')+'.</p>'}
  h+=team(n)+h2('Voting history','vh')+'<p>All points exchanged with other countries in finals, jury and televote together.</p>';
  var O=NAMES.filter(function(x){return x!==n}),to=O.map(function(x){var g=given(n,x);return [x,g.j,g.t,g.j+g.t]}),fr=O.map(function(x){var g=given(x,n);return [x,g.j,g.t,g.j+g.t]});
  var tt=function(X){X=X.filter(function(x){return x[3]}).sort(function(p,q){return q[3]-p[3]||(p[0]<q[0]?-1:1)}).slice(0,10);return X.length?tbl(['Country','Points','Jury','Televote'],X.map(function(x){return '<tr>'+td(T(x[0]),'l')+td('<b>'+x[3]+'</b>')+td(x[1])+td(x[2])+'</tr>'})):'<p>None.</p>'};
  h+='<div class="two clr"><div><h3>Most points received from</h3>'+tt(fr)+'</div><div><h3>Most points given to</h3>'+tt(to)+'</div></div><p>'+a('aisc-h2h','Compare with another country')+'</p>';
  return h+footer();
}
function viewEntry(c,e){
  var n=c.name,r=S[e.n][n],x=entryInfo(e,n),N=e.order.length,V=e.V.filter(function(v){return v!==n}),none=V.filter(function(v){return !r.rj[v]&&!r.rt[v]}),o=e.order;
  var h=top1(esc(n)+' in '+en(e));
  h+=box(esc(n)+'<small>'+en(e)+', '+esc(e.city)+'</small>',flag(c.flag,'bigfl'),actRows(x).concat([{h:'Result'},e.run?['Performed',ord(e.run.indexOf(n)+1)+' of '+N]:null,['Place',ord(r.place)+' of '+N],['Points',r.tot],['Jury',pts(r.j)+' ('+(r.jt?'joint ':'')+ord(r.jr)+')'],['Televote',pts(r.t)+' ('+(r.tt?'joint ':'')+ord(r.tr)+')'],['12s','Jury '+r.j12+', televote '+r.t12],['Share of maximum',(100*r.pct).toFixed(1)+'%']]),e);
  h+=actStory(n,e);
  h+='<p>'+P(n,1)+' finished <b>'+ord(r.place)+'</b> of '+N+' in '+EL(e,en(e))+' '+onin(e)+esc(e.city)+', with '+pts(r.tot)+'. ';
  h+='The juries gave it '+pts(r.j)+' and the televote '+r.t+'. ';
  if(r.place===1)h+='It won by '+pts(r.tot-S[e.n][o[1]].tot)+'.';
  else h+='It was '+pts(S[e.n][o[r.place-2]].tot-r.tot)+' behind '+P(o[r.place-2])+' in '+ord(r.place-1)+'.';
  h+='</p>';
  var q=Q[e.n][n];if(n===e.golden)h+='<p>It went out in '+semiL(q.m)+', where it finished '+ord(q.place)+' of '+q.m.order.length+' with '+pts(q.tot)+', but came back into the final with the golden ticket.</p>';else if(q)h+='<p>It qualified from '+semiL(q.m)+', where it finished '+ord(q.place)+' of '+q.m.order.length+' with '+pts(q.tot)+' ('+q.j+' from the juries, '+q.t+' from the televote).</p>';else if(e.semis)h+='<p>It went straight to the final without a semi-final'+((e.pocket||[]).indexOf(n)>=0?', because it finished '+ord(e.pocket.indexOf(n)+1)+' in the '+a('aisc-glossary','Pocket Song Contest'):'')+'.</p>';
  if(e.wedding&&e.wedding.indexOf(n)>=0)h+='<p>It got married to '+P(e.wedding[e.wedding[0]===n?1:0])+' just before the final.</p>';
  if(e.fix&&e.fix[n])h+=fixNote(e);
  h+=h2('Points received','pr')+'<p>'+(none.length?(rw(e)?pl(V.length-none.length,'voter'):pc(V.length-none.length))+' gave it points and '+none.length+' gave it nothing.':(rw(e)?'Every voter':'Every country')+' gave it points.')+'</p>'+
    tbl(['From','Jury','Televote','Total'],V.filter(function(v){return r.rj[v]||r.rt[v]}).sort(function(p,q){return r.rj[q]+r.rt[q]-r.rj[p]-r.rt[p]||(p<q?-1:1)}).map(function(v){return '<tr>'+td(T(v),'l')+td(r.rj[v])+td(r.rt[v])+td('<b>'+(r.rj[v]+r.rt[v])+'</b>')+'</tr>'}));
  if(none.length)h+='<p>No points from: '+none.map(esc).join(', ')+'.</p>';
  return h+gave(n,e)+footer();
}
function gave(n,e){
  if(e.V.indexOf(n)<0)return h2('Points given in the final','pg')+'<p>Only the finalists voted in the final of '+EL(e)+', so '+P(n)+' gave no points in it.</p>';
  var g=function(k){var m={};Object.keys(e[k][n]).forEach(function(q){m[e[k][n][q]]=q});return m},J=g('jury'),U=g('tele');
  return h2(e.semis?'Points given in the final':'Points given','pg')+(e.double===n?'<p>Big Ben struck for this jury, so its points counted double.</p>':'')+tbl(['Points','Jury','Televote'],K12.map(function(p){return '<tr'+(p===12?' class="g1"':'')+'>'+td('<b>'+p+'</b>')+td(T(J[p*top12(e,'jury',n)/12]),'l')+td(T(U[p]),'l')+'</tr>'}));
}
/* an entry that went out in a semi-final */
function viewOut(c,e){
  var n=c.name,q=Q[e.n][n],x=entryInfo(e,n),l=q.m.order.filter(function(k){return S[e.n][k]}).pop(),lq=Q[e.n][l];
  var h=top1(esc(n)+' in '+en(e));
  h+=box(esc(n)+'<small>'+en(e)+', '+esc(e.city)+'</small>',flag(c.flag,'bigfl'),actRows(x).concat([{h:'Result'},['Semi-final',semiL(q.m)],['Place',ord(q.place)+' of '+q.m.order.length],['Points',q.tot],['Jury',pts(q.j)],['Televote',pts(q.t)],['Final','Did not qualify']]),e);
  h+=actStory(n,e);
  h+='<p>'+P(n,1)+' did not reach the final of '+EL(e,en(e))+' '+onin(e)+esc(e.city)+'. It finished <b>'+ord(q.place)+'</b> of '+q.m.order.length+' in '+semiL(q.m)+' with '+(q.tot?pts(q.tot)+', '+q.j+' from the juries and '+q.t+' from the televote':'no points')+'. That was '+pts(lq.tot-q.tot)+' behind '+P(l)+', the last to qualify.</p>';
  var r=q.m.s&&q.m.s[n];
  if(r){
    var F=q.m.V.filter(function(v){return r.rj[v]||r.rt[v]}).sort(function(x,y){return r.rj[y]+r.rt[y]-r.rj[x]-r.rt[x]});
    h+=h2('Points received in the semi-final','pr')+(F.length?tbl(['From','Jury','Televote','Total'],F.map(function(v){return '<tr>'+td(T(v),'l')+td(r.rj[v])+td(r.rt[v])+td('<b>'+(r.rj[v]+r.rt[v])+'</b>')+'</tr>'})):'<p>No country gave it any points.</p>');
  }
  return h+gave(n,e)+footer();
}
