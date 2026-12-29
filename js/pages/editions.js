/* ---------- edition pages ---------- */
function past(e){var h=ED.filter(function(x){return x.host===e.host&&x.n<e.n});return h.length?' '+P(e.host,1)+' has hosted before, in '+list(h.map(function(x){return EL(x)+' ('+esc(x.city)+')'}))+'.':''}
function viewNext(e){
  var p=E(e.n-1),A=parts(e.host);
  var h=top1(en(e))+strip(e);
  h+=box(en(e)+'<small>'+esc(cn(e))+'</small>',flag(BY[e.host].flag,'bigfl'),[['Host city',e.city?esc(e.city):'Not chosen yet'],['Host country',T(e.host)],['Status','Not yet held'],['Defending champion',p?T(p.w):'–'],['Entries',e.countries?e.countries.length:'Not announced']],e);
  h+='<p><b>'+en(e)+'</b> will be the '+ordw(e.n)+' edition of '+a('aisc',CONTEST)+'. It will be held '+onin(e)+at(e)+why(e).replace(/^ after/,', after')+'.</p>';
  h+=h2('Host city','hc')+'<p>'+(e.city?(CITY[e.city]||'')+' '+nth(e):'The host city has not been chosen.')+past(e)+'</p>';
  if(A.length)h+=h2('The host’s record','hr')+'<p>'+P(e.host,1)+' '+(A.length===1?'has entered once':'has entered '+(A.length===2?'twice':A.length+' times'))+'.</p>'+appTable(A);
  h+=h2('Line-up','lu')+(e.countries?'<div class="cols">'+e.countries.map(T).join('')+'</div>':'<p>No countries have been announced yet.</p>');
  h+=h2('Visual identity','vi')+identity(e);
  return h+footer();
}
function viewEdition(e){
  if(e.status!=='done')return viewNext(e);
  var s=S[e.n],o=e.order,w=s[e.w],b=before(e),deb=e.countries.filter(function(c){return !b[c]}),ret=e.countries.filter(function(c){return b[c]}),p=E(e.n-1),gone=p?p.countries.filter(function(c){return e.countries.indexOf(c)<0}):[],N=e.countries.length,nx=E(e.n+1),bor=e.countries.filter(function(c){return isB(c,e)});
  var h=top1(en(e))+strip(e);
  h+=box(en(e)+'<small>'+esc(e.city)+'</small>',e.img?'<img class="ph" src="'+e.img+'" alt="'+esc(e.imgcap)+'" width="1200" height="675"><small>'+esc(e.imgcap)+'</small>':'',[['Host city',esc(e.city)],['Host country',T(e.host)],presenters(e).length?[presenters(e).length>1?'Presenters':'Presenter',presenters(e).map(esc).join('<br>')]:null,{h:'Participants'},['Entries',N],e.semis?['Finalists',o.length]:null,['Borrowers',bor.length],e.n>1?['Debuting',deb.length]:null,e.n>1?['Returning',ret.length]:null,{h:'Vote'},e.semis?['Voting in the final',pc(cv(e).length)+(rb(e)?', the '+ROTW+' and the robot jury':rw(e)?' and the '+ROTW:'')]:null,['System','Each country gives 1–8, 10 and 12 points from its jury and again from its televote'],['Jury winner',e.jw.map(T).join('<br>')],['Televote winner',e.tw.map(T).join('<br>')],{h:'Result'},['Winner','<b>'+T(e.w)+'</b>'],['Winning points',w.tot],['Last place',T(o[o.length-1])],{h:'Editions'},['Previous',p?EL(p,p.n+': '+esc(p.city)):'None'],['Next',nx?EL(nx,nx.n+': '+esc(cn(nx))):'Not announced']],e);
  h+='<p><b>'+en(e)+'</b> was the '+ordw(e.n)+' edition of '+a('aisc',CONTEST)+'. It was held '+onin(e)+at(e)+why(e).replace(/^ after/,', after')+'. '+N+' entries took part'+(e.n>1?', '+(N===p.countries.length?'the same number as':(N>p.countries.length?(N-p.countries.length)+' more than':(p.countries.length-N)+' fewer than'))+' in '+EL(p):'')+'.'+(e.semis?' It '+(DONE.some(function(x){return x.semis&&x.n<e.n})?'had':'was the first edition with')+' semi-finals: '+wentOut(e)+' entries went out in them, and '+(e.golden?P(e.golden)+' was let back in with a golden ticket, so '+o.length+' were in':o.length+' reached')+' the final.':p&&p.semis?' There were no semi-finals, so every entry was in the final.':'')+'</p>';
  h+='<p>'+P(e.w,1)+' won with '+w.tot+' points, '+w.j+' from the juries and '+w.t+' from the televote. '+P(o[1],1)+' came second, '+pts(w.tot-s[o[1]].tot)+' behind, and '+P(o[2])+' came third with '+s[o[2]].tot+'. '+juryStory(e)+'</p>'+(entryInfo(e,e.w)?'<p>The winning entry was '+act(e,e.w)+'.'+(entryInfo(e,o[1])&&entryInfo(e,o[2])?' '+act(e,o[1])+' was second and '+act(e,o[2])+' was third.':'')+'</p>':'');
  if(e.note)h+='<p>'+esc(e.note)+'</p>';
  var hr=s[e.host];if(e.w===e.host)h+='<p>'+P(e.w,1)+homeWin(e)+' '+P(o[o.length-1],1)+' finished last with '+pts(s[o[o.length-1]].tot)+'.</p>';else if(hr)h+='<p>The host, '+P(e.host)+', finished '+(e.host===o[o.length-1]?'last':ord(hr.place))+' with '+pts(hr.tot)+(hr.j===0?', none of them from the juries':hr.t===0?', none of them from the televote':'')+(e.host===o[o.length-1]?'':'. '+P(o[o.length-1],1)+' finished last with '+pts(s[o[o.length-1]].tot))+'.</p>';
  h+=h2('Host city','hc')+'<p>'+(CITY[e.city]||'')+' '+(e.n===1?'It hosted the contest’s first edition.':nth(e))+past(e)+(presenters(e).length?' The show was presented by '+list(presenters(e).map(esc))+'.':'')+'</p>';
  h+=h2('Participating countries','pc');
  if(e.n>1)h+='<p>'+(deb.length?pl(deb.length,'country').replace('countrys','countries')+' made '+(deb.length===1?'its':'their')+' debut and '+ret.length+' returned. ':'No country made its debut. All '+ret.length+' had taken part before. ')+(gone.length?pl(gone.length,'country').replace('countrys','countries')+' from '+EL(p)+' did not take part.':'Every country from '+EL(p)+' took part again.')+'</p>'+(deb.length?'<h3>Debuting</h3><p>'+deb.map(T).join(', ')+'</p>':'')+'<h3>Returning</h3><p>'+ret.map(T).join(', ')+'</p>'+(gone.length?'<h3>Not returning</h3><p>'+gone.map(T).join(', ')+'</p>':'');
  else h+='<p>All '+N+' entries were debuts: '+e.countries.map(T).join(', ')+'.</p>';
  h+='<p>'+bor.length+' of the '+N+' were '+a('aisc-borrowers','borrowers')+': '+list(bor.map(function(c){return P(c)}))+'.</p>';
  if(e.semis)h+=h2('Semi-finals','sf',1)+'<p>'+direct(e)+' The other '+sum(e.semis.map(function(m){return m.order.length}))+' entries were drawn into '+numw(e.semis.length)+' semi-finals, and the top '+m1(e)+' of each qualified.</p>'+
    e.semis.map(function(m){return '<h3>'+semiL(m)+'</h3><p>'+semiStory(m)+'</p><p><b>Qualified:</b> '+m.order.filter(function(c){return Q[e.n][c].q}).map(T).join(', ')+'</p><p><b>Went out:</b> '+m.order.filter(function(c){return !Q[e.n][c].q}).map(T).join(', ')+'</p>'}).join('')+goldenNote(e,1);
  h+=h2(e.semis?'Grand final':'Results','rs',1)+'<p>'+(e.semis?(cv(e).length===N?'All '+N+' countries voted, including those that went out in the semi-finals. ':'Only the '+cv(e).length+' finalists voted. '):'')+(rw(e)?'The '+ROTW+' also gave a set of jury points and a set of televote points. ':'')+(rb(e)?'A robot jury gave one more set of jury points. ':'')+'Select a country to see who voted for it.</p>'+resultsTable(e)+tieNote(e)+fixNote(e)+robotNote(e)+weddingNote(e)+doubleNote(e);
  if(e.run)h+=h2('Running order','ro')+runList(e.run);
  h+=h2('Voting','vo',1)+'<p>'+vote2(e)+' The full grid is on the '+a('edition-'+e.n+'-votes','detailed voting page')+'.</p><h3>12 points from juries</h3>'+twelves(e,'jury')+'<h3>12 points from the televote</h3>'+twelves(e,'tele');
  h+=h2('Visual identity','vi',1)+identity(e);
  return h+footer();
}
function runList(L){return '<ol class="run">'+L.map(function(c){return '<li>'+T(c)+'</li>'}).join('')+'</ol>'}
function m1(e){return e.semis[0].order.filter(function(c){return Q[e.n][c].q}).length}
/* e.golden is an entry that went out in a semi-final and was let back into the final */
function goldenNote(e,h){
  var q=e.golden&&Q[e.n][e.golden];
  return q?(h?'<h3>Golden ticket</h3>':'')+'<p>The golden ticket bought one more place in the final for an entry that had gone out, drawn at random and kept secret until just before the show. It went to '+P(e.golden)+', '+ord(q.place)+' in '+semiL(q.m)+', which finished '+ord(S[e.n][e.golden].place)+' of '+e.order.length+' in the final.</p>':'';
}
/* a win for the host, which always won the edition before too */
function homeWin(e){
  var x=DONE.filter(function(x){return x.w===x.host&&x.n<e.n}).length,p=E(e.n-1);
  return ' won as the host'+(x?'':', the first country to do so')+(p&&p.w===e.w?'. It had also won '+EL(p)+(DONE.some(function(y){var q=E(y.n-1);return y.n<e.n&&q&&q.w===y.w})?'':', so it is the first to win two editions in a row'):'')+'.';
}
function robotNote(e){
  if(!rb(e))return '';
  var G=e.jury[ROBOT],L=Object.keys(G).sort(function(x,y){return G[y]-G[x]});
  return '<h3>Robot jury</h3><p>After every other jury, a robot rolled onto the stage and gave its own points. It counted as one more jury and had no televote, and it had no friends, neighbours or diaspora to favour. Its 12 points went to '+P(L[0])+'.</p>'+tbl(['Points','To'],L.map(function(c){return '<tr>'+td('<b>'+G[c]+'</b>')+td(T(c),'l')+'</tr>'}));
}
function doubleNote(e){
  var v=e.double;if(!v)return '';
  var G=e.jury[v],L=Object.keys(G).sort(function(x,y){return G[y]-G[x]});
  return '<h3>Big Ben</h3><p>While the juries voted, Big Ben struck for one of them, drawn at random and kept secret until then. That jury’s points counted double, from 2 up to 24, and its televote stayed the same. It struck for '+P(v)+', whose 24 points went to '+P(L[0])+'.</p>'+tbl(['Points','To'],L.map(function(c){return '<tr>'+td('<b>'+G[c]+'</b>')+td(T(c),'l')+'</tr>'}));
}
/* which city this is to host, counting a city that hosts again only once */
function nth(e){
  var B=ED.filter(function(x){return x.n<e.n}).map(function(x){return x.city}),k=B.filter(function(c){return c===e.city}).length,v=e.status==='done'?'was':'will be';
  return k?'It '+v+' the '+ordw(k+1)+' time that '+esc(e.city)+(v==='was'?' hosted':' hosts')+' the contest.':'It '+v+' the '+ordw(1+B.filter(function(c,i){return B.indexOf(c)===i}).length)+(ISLE[e.city]?' place':' city')+' to host the contest.';
}
/* e.wedding is two finalists who got married before the final */
function weddingNote(e){
  var W=e.wedding;if(!W)return '';
  var a=W[0],b=W[1],s=S[e.n];
  function gave(x,y){
    var G=e.tele[x],p=G[y]||0,k=Object.keys(G).filter(function(c){return G[c]===12})[0];
    return P(x)+' gave '+P(y)+' '+(p||'no')+' points'+(p===12?'':', with its 12 going to '+P(k));
  }
  return '<h3>The wedding</h3><p>Two finalists were drawn at random and got married just before the show. The couple, kept secret until then, was '+P(a)+' and '+P(b)+'. In the televote '+gave(a,b)+', and '+gave(b,a)+'. They finished '+ord(s[a].place)+' and '+ord(s[b].place)+'.</p>';
}
function direct(e){
  var D=e.order.filter(function(c){return !Q[e.n][c]}),K=e.pocket||[],h=D.filter(function(c){return c!==e.host&&K.indexOf(c)<0}),p=E(e.n-1);
  /* the rule is last edition's best places besides the host; say so only when it holds */
  var top=p?p.order.filter(function(c){return c!==e.host&&e.countries.indexOf(c)>=0}).slice(0,h.length):[],ok=p&&h.every(function(c){return top.indexOf(c)>=0});
  return numw(D.length).replace(/^./,function(c){return c.toUpperCase()})+' countries went straight to the final: '+(D.indexOf(e.host)>=0?'the host, '+P(e.host)+(K.length?'; ':', and '):'')+(ok?'the best '+numw(h.length)+' of the others in '+EL(p)+(K.length?', ':': '):'')+list((ok?top:h).map(function(c){return P(c)}))+(K.length?'; and the top '+numw(K.length)+' of the '+a('aisc-glossary','Pocket Song Contest')+', '+list(K.map(function(c){return P(c)})):'')+'.';
}
function semiStory(m){
  var q=m.order.map(function(c){return Q[m.e.n][c]}),l=q.filter(function(r){return r.q}).pop(),x=q[l.place];
  return P(q[0].c,1)+' won with '+pts(q[0].tot)+', ahead of '+P(q[1].c)+' on '+q[1].tot+'. '+P(l.c,1)+' took the last place in the final with '+l.tot+(l.tot===x.tot?', level with '+P(x.c)+' but with more televote points.':', '+pts(l.tot-x.tot)+' more than '+P(x.c)+'.');
}
function tieNote(e){
  var L=levels().filter(function(x){return x[0]===e});
  return L.length?'<p>'+L.map(function(x){return P(x[1],1)+' and '+P(x[2])+' finished level on '+S[e.n][x[1]].tot+' points. '+P(x[1],1)+' is placed higher with more televote points.'}).join(' ')+'</p>':'';
}
function viewSemi(m){
  var e=m.e,s=S[e.n],q=m.order.map(function(c){return Q[e.n][c]}),by=function(k){return q.slice().sort(function(x,y){return y[k]-x[k]})[0]},J=by('j'),U=by('t');
  var h=top1(en(e)+': semi-final '+m.n)+strip(e);
  h+=box(en(e)+'<small>Semi-final '+m.n+'</small>',e.img?'<img class="ph" src="'+e.img+'" alt="" width="1200" height="675">':'',[['Host city',esc(e.city)],['Entries',m.order.length],['Qualifiers',q.filter(function(r){return r.q}).length],['Voting countries',m.order.length+m.also.length],{h:'Result'},['Winner','<b>'+T(q[0].c)+'</b>'],['Winning points',q[0].tot],['Jury winner',T(J.c)],['Televote winner',T(U.c)]],e);
  h+='<p><b>Semi-final '+m.n+'</b> of '+EL(e,en(e))+' had '+m.order.length+' entries, and the top '+q.filter(function(r){return r.q}).length+' went through to the final. '+semiStory(m)+'</p>'+(m.order.indexOf(e.golden)>=0?goldenNote(e):'');
  h+='<p>'+P(J.c,1)+(J===U?' had the most points from both the juries ('+J.j+') and the televote ('+U.t+').':' had the most jury points, '+J.j+', and '+P(U.c)+' had the most televote points, '+U.t+'.')+'</p>';
  h+=h2('Results','rs')+semiTable(m);
  var L=q.filter(function(r,i){return q[i+1]&&q[i+1].tot===r.tot});
  if(L.length)h+='<p>'+L.map(function(r){var x=q[r.place];return P(r.c,1)+' and '+P(x.c)+(r.tot?' finished level on '+r.tot+' points. '+P(r.c,1)+' is placed higher with more televote points.':' both finished without a point.')}).join(' ')+'</p>';
  h+=h2('Draw','dr')+'<p>The draw put each entry in the first or second half of the show.'+(m.run?'':' It did not set the running order.')+'</p>'+m.halves.map(function(H,i){return '<h3>'+(i?'Second':'First')+' half</h3><p>'+H.map(T).join(', ')+'</p>'}).join('');
  if(m.run)h+=h2('Running order','ro')+runList(m.run);
  h+=h2('Voting','vo')+'<p>The '+m.order.length+' semi-finalists voted, along with '+list(m.also.map(function(c){return P(c)}))+', which were already in the final. '+(m.V?'Rows receive points and columns give them. Gold cells are the maximum, and grey cells are a country’s own vote.</p>'+gridUI(e,m)+'<h3>12 points from juries</h3>'+twelves(e,'jury',m)+'<h3>12 points from the televote</h3>'+twelves(e,'tele',m):'The wiki has only the totals for this show, not who gave points to whom.</p>');
  h+=h2('In the final','fi')+tbl(['Country','Semi-final place','Final place','Final points'],q.filter(function(r){return r.q}).map(function(r){return '<tr>'+td(T(r.c),'l')+td(r.place)+td(s[r.c].place)+td(s[r.c].tot)+'</tr>'}));
  return h+footer();
}
function vote2(e){
  var s=S[e.n],C=e.order,up=C.slice().sort(function(x,y){return (s[y].jr-s[y].tr)-(s[x].jr-s[x].tr)})[0],dn=C.slice().sort(function(x,y){return (s[y].tr-s[y].jr)-(s[x].tr-s[x].jr)})[0];
  return P(e.jw[0],1)+' won the jury vote with '+s[e.jw[0]].j+' points and '+(e.tw[0]===e.jw[0]?'':P(e.tw[0])+' won ')+'the televote with '+s[e.tw[0]].t+'. The juries and the public disagreed most in favour of '+P(up)+', '+jrank(s[up])+' with the juries and '+ord(s[up].tr)+' in the televote, and against '+P(dn)+', '+jrank(s[dn])+' with the juries and '+ord(s[dn].tr)+' in the televote.';
}
function viewVotes(e){
  var h=top1(en(e)+': detailed voting')+strip(e,1);
  h+='<p>Every point given in '+(e.semis?'the final of ':'')+EL(e,en(e))+'. Rows receive points and columns give them.'+(cv(e).length>e.order.length?' Countries that went out in the semi-finals also voted.':e.semis?' Only the finalists voted.':'')+(rw(e)?' The '+ROTW+' is in the last '+(rb(e)?'country column, followed by the robot jury, which had no televote':'column')+'.':'')+' Gold cells are the maximum, and grey cells are a country’s own vote.</p>'+fixNote(e);
  h+=gridUI(e);
  h+=h2('12 points from juries','tj')+twelves(e,'jury')+h2('12 points from the televote','tt')+twelves(e,'tele');
  return h+footer();
}
