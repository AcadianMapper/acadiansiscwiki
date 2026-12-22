/* ---------- edition pages ---------- */
function past(e){var h=ED.filter(function(x){return x.host===e.host&&x.n<e.n});return h.length?' '+P(e.host,1)+' has hosted before, in '+list(h.map(function(x){return EL(x)+' ('+esc(x.city)+')'}))+'.':''}
function viewNext(e){
  var p=E(e.n-1),A=apps(e.host);
  var h=top1(en(e))+strip(e);
  h+=box(en(e)+'<small>'+esc(cn(e))+'</small>',flag(BY[e.host].flag,'bigfl'),[['Host city',e.city?esc(e.city):'Not chosen yet'],['Host country',T(e.host)],['Status','Not yet held'],['Defending champion',p?T(p.w):'–'],['Entries',e.countries?e.countries.length:'Not announced']],e);
  h+='<p><b>'+en(e)+'</b> will be the '+ordw(e.n)+' edition of '+a('aisc',CONTEST)+'. It will be held in '+at(e)+why(e).replace(/^ after/,', after')+'.</p>';
  h+=h2('Host city','hc')+'<p>'+(e.city?(CITY[e.city]||'')+' It will be the '+ordw(e.n)+' city to host the contest.':'The host city has not been chosen.')+past(e)+'</p>';
  if(A.length)h+=h2('The host’s record','hr')+'<p>'+P(e.host,1)+' '+(A.length===1?'has entered once':'has entered '+A.length+' times')+'.</p>'+appTable(A);
  h+=h2('Line-up','lu')+(e.countries?'<div class="cols">'+e.countries.map(T).join('')+'</div>':'<p>No countries have been announced yet.</p>');
  h+=h2('Visual identity','vi')+identity(e);
  return h+footer();
}
function viewEdition(e){
  if(e.status!=='done')return viewNext(e);
  var s=S[e.n],o=e.order,w=s[e.w],b=before(e),deb=e.countries.filter(function(c){return !b[c]}),ret=e.countries.filter(function(c){return b[c]}),p=E(e.n-1),gone=p&&p.countries?p.countries.filter(function(c){return !s[c]}):[],nx=E(e.n+1),bor=e.countries.filter(function(c){return isB(c,e)});
  var h=top1(en(e))+strip(e);
  h+=box(en(e)+'<small>'+esc(e.city)+'</small>',e.img?'<img class="ph" src="'+e.img+'" alt="'+esc(e.imgcap)+'" width="1200" height="675"><small>'+esc(e.imgcap)+'</small>':'',[['Host city',esc(e.city)],['Host country',T(e.host)],{h:'Participants'},['Entries',o.length],['Borrowers',bor.length],e.n>1?['Debuting',deb.length]:null,e.n>1?['Returning',ret.length]:null,{h:'Vote'},['System','Each country gives 1–8, 10 and 12 points from its jury and again from its televote'],['Jury winner',e.jw.map(T).join('<br>')],['Televote winner',e.tw.map(T).join('<br>')],{h:'Result'},['Winner','<b>'+T(e.w)+'</b>'],['Winning points',w.tot],['Last place',T(o[o.length-1])],{h:'Editions'},['Previous',p?EL(p,p.n+': '+esc(p.city)):'None'],['Next',nx?EL(nx,nx.n+': '+esc(cn(nx))):'Not announced']],e);
  h+='<p><b>'+en(e)+'</b> was the '+ordw(e.n)+' edition of '+a('aisc',CONTEST)+'. It was held in '+esc(e.city)+', '+P(e.host)+why(e).replace(/^ after/,', after')+'. '+o.length+' entries took part'+(e.n>1?', '+(o.length===p.order.length?'the same number as':(o.length>p.order.length?(o.length-p.order.length)+' more than':(p.order.length-o.length)+' fewer than'))+' in '+EL(p):'')+'.</p>';
  h+='<p>'+P(e.w,1)+' won with '+w.tot+' points, '+w.j+' from the juries and '+w.t+' from the televote. '+P(o[1],1)+' came second, '+pts(w.tot-s[o[1]].tot)+' behind, and '+P(o[2])+' came third with '+s[o[2]].tot+'. '+juryStory(e)+'</p>';
  var hr=s[e.host];if(hr)h+='<p>The host, '+P(e.host)+', finished '+ord(hr.place)+' with '+pts(hr.tot)+(hr.j===0?', none of them from the juries':hr.t===0?', none of them from the televote':'')+'. '+P(o[o.length-1],1)+' finished last with '+pts(s[o[o.length-1]].tot)+'.</p>';
  h+=h2('Host city','hc')+'<p>'+(CITY[e.city]||'')+' '+(e.n===1?'It hosted the contest’s first edition.':'It was the '+ordw(e.n)+' city to host the contest.')+past(e)+'</p>';
  h+=h2('Participating countries','pc');
  if(e.n>1)h+='<p>'+deb.length+' countries made their debut and '+ret.length+' returned. '+gone.length+' countries from '+EL(p)+' did not take part.</p><h3>Debuting</h3><p>'+deb.map(T).join(', ')+'</p><h3>Returning</h3><p>'+ret.map(T).join(', ')+'</p><h3>Not returning</h3><p>'+gone.map(T).join(', ')+'</p>';
  else h+='<p>All '+o.length+' entries were debuts: '+e.countries.map(T).join(', ')+'.</p>';
  h+='<p>'+bor.length+' of the '+o.length+' were '+a('aisc-borrowers','borrowers')+': '+list(bor.map(function(c){return P(c)}))+'.</p>';
  h+=h2('Results','rs',1)+'<p>Select a country to see who voted for it.</p>'+resultsTable(e);
  h+=h2('Voting','vo',1)+'<p>'+vote2(e)+' The full grid is on the '+a('edition-'+e.n+'-votes','detailed voting page')+'.</p><h3>12 points from juries</h3>'+twelves(e,'jury')+'<h3>12 points from the televote</h3>'+twelves(e,'tele');
  h+=h2('Visual identity','vi',1)+identity(e);
  return h+footer();
}
function vote2(e){
  var s=S[e.n],C=e.countries,up=C.slice().sort(function(x,y){return (s[y].jr-s[y].tr)-(s[x].jr-s[x].tr)})[0],dn=C.slice().sort(function(x,y){return (s[y].tr-s[y].jr)-(s[x].tr-s[x].jr)})[0];
  return P(e.jw[0],1)+' won the jury vote with '+s[e.jw[0]].j+' points and '+P(e.tw[0])+' won the televote with '+s[e.tw[0]].t+'. The juries and the public disagreed most in favour of '+P(up)+', '+ord(s[up].jr)+' with the juries and '+ord(s[up].tr)+' in the televote, and against '+P(dn)+', '+ord(s[dn].jr)+' with the juries and '+ord(s[dn].tr)+' in the televote.';
}
function viewVotes(e){
  var h=top1(en(e)+': detailed voting')+strip(e,1);
  h+='<p>Every point given in '+EL(e,en(e))+'. Rows receive points and columns give them. Gold cells are the maximum, and grey cells are a country’s own vote.</p>';
  h+='<div class="seg" role="group" aria-label="Which points to show"><button data-k="both" aria-pressed="true">Combined</button><button data-k="jury" aria-pressed="false">Jury</button><button data-k="tele" aria-pressed="false">Televote</button></div><div id="mx">'+matrix(e,'both')+'</div>';
  h+=h2('12 points from juries','tj')+twelves(e,'jury')+h2('12 points from the televote','tt')+twelves(e,'tele');
  setTimeout(function(){document.querySelectorAll('.seg button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.seg button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('#mx').innerHTML=matrix(e,b.dataset.k)}})},0);
  return h+footer();
}
