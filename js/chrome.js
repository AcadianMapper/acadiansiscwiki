/* ---------- page furniture, as on IGAwiki ---------- */
var PAGES=[['Main page','home'],['About the AISC','aisc'],['Winners','aisc-winners'],['Host cities','aisc-hosts'],['Voting system','aisc-voting'],['Countries','aisc-countries'],['Borrowers','aisc-borrowers'],['Artists and songs','aisc-artists'],['Presenters and teams','aisc-people'],['All-time table','aisc-table'],['Records and statistics','aisc-records'],['12 points','aisc-twelves'],['Compare two countries','aisc-h2h'],['Visual identities','aisc-identity'],['Timeline','aisc-timeline'],['Glossary','aisc-glossary']];
var VIEWS={home:viewHome,aisc:viewAbout,'aisc-winners':viewWinners,'aisc-hosts':viewHosts,'aisc-voting':viewVoting,'aisc-countries':viewCountries,'aisc-borrowers':viewBorrowers,'aisc-artists':viewActs,'aisc-people':viewTeams,'aisc-table':viewTable,'aisc-records':viewRecords,'aisc-twelves':viewTwelves,'aisc-h2h':viewH2H,'aisc-identity':viewIdentity,'aisc-timeline':viewTimeline,'aisc-glossary':viewGlossary};
function parse(k){
  var m;
  if(VIEWS[k])return {t:'page',crumb:k==='home'?[]:[[PAGES.filter(function(p){return p[1]===k})[0][0]]],v:VIEWS[k]};
  if(m=k.match(/^edition-(\d+)(-votes)?$/)){var e=E(+m[1]);if(e&&(!m[2]||e.status==='done'))return {t:'ed',e:e,votes:!!m[2],v:function(){return m[2]?viewVotes(e):viewEdition(e)},crumb:m[2]?[['Edition '+e.n,'edition-'+e.n],['Detailed voting']]:[['Edition '+e.n]]}}
  if(m=k.match(/^edition-(\d+)-semi-(\d+)$/)){var f=E(+m[1]),g=f&&f.semis&&f.semis.filter(function(x){return x.n===+m[2]})[0];if(g)return {t:'semi',e:f,semi:g,v:function(){return viewSemi(g)},crumb:[['Edition '+f.n,'edition-'+f.n],['Semi-final '+g.n]]}}
  if(m=k.match(/^(.+)-e(\d+)$/)){var c=SLUG[m[1]],d=E(+m[2]);if(c&&d&&S[d.n]&&d.countries.indexOf(c.name)>=0)return {t:'entry',c:c,e:d,v:function(){return S[d.n][c.name]?viewEntry(c,d):viewOut(c,d)},crumb:[['Edition '+d.n,'edition-'+d.n],[c.name]]}}
  if(SLUG[k])return {t:'country',c:SLUG[k],v:function(){return viewCountry(SLUG[k])},crumb:[['Countries','aisc-countries'],[SLUG[k].name]]};
  return null;
}
function nbx(title,rows){return '<details class="nbx"><summary>'+title+'</summary>'+rows.map(function(r){return '<div class="row"><div class="lab">'+r[0]+'</div><div class="it">'+r[1]+'</div></div>'}).join('')+'</details>'}
function pg(x,y){return '<div class="pager"><span>'+(x?a(x[0],'← '+esc(x[1])):'')+'</span><span>'+(y?a(y[0],esc(y[1])+' →'):'')+'</span></div>'}
function pager(p){
  var L,i;
  if(p.t==='ed'){L=ED.filter(function(e){return !p.votes||e.status==='done'}).map(function(e){return ['edition-'+e.n+(p.votes?'-votes':''),'Edition '+e.n+': '+cn(e)]});i=L.findIndex(function(x){return x[0]==='edition-'+p.e.n+(p.votes?'-votes':'')})}
  else if(p.t==='entry'){var F=p.e.order.concat(p.e.nq);L=F.map(function(c){return [BY[c].slug+'-e'+p.e.n,(S[p.e.n][c]?ord(S[p.e.n][c].place):'Semi-final '+Q[p.e.n][c].m.n)+': '+c]});i=F.indexOf(p.c.name)}
  else if(p.t==='semi'){L=p.e.semis.map(function(m){return ['edition-'+p.e.n+'-semi-'+m.n,'Semi-final '+m.n]});i=p.semi.n-1}
  else if(p.t==='country'){L=NAMES.map(function(n){return [BY[n].slug,n]});i=NAMES.indexOf(p.c.name)}
  else return '';
  return pg(L[i-1],L[i+1]);
}
function fl2(n,h){return '<a href="#'+h+'">'+flag(BY[n].flag)+esc(n)+'</a>'}
function boxes(p){
  var h='';
  if(p.e&&p.e.order)h+=nbx(EL(p.e,en(p.e)+': '+esc(p.e.city)),[[p.e.semis?'Final, in order':'Entries in order',p.e.order.map(function(c){return fl2(c,BY[c].slug+'-e'+p.e.n)}).join('')]].concat(p.e.semis?[['Did not qualify',p.e.nq.map(function(c){return fl2(c,BY[c].slug+'-e'+p.e.n)}).join('')],['Semi-finals',p.e.semis.map(function(m){return semiL(m)}).join('')]]:[],[['Votes',a('edition-'+p.e.n+'-votes','Detailed voting')]]));
  if(p.c)h+=nbx(a('aisc-countries','Countries in the AISC'),[['Countries',NAMES.filter(function(n){return !nowB(n)}).map(function(n){return fl2(n,BY[n].slug)}).join('')],['Borrowers',NAMES.filter(function(n){return nowB(n)}).map(function(n){return fl2(n,BY[n].slug)}).join('')]]);
  return h+nbx(a('aisc',CONTEST),[['Editions',ED.map(function(e){return EL(e,e.n+': '+esc(cn(e)))}).join('')],['Contest',PAGES.slice(1,9).map(function(x){return a(x[1],x[0])}).join('')],['Statistics',PAGES.slice(9,13).map(function(x){return a(x[1],x[0])}).join('')],['Other',PAGES.slice(13).map(function(x){return a(x[1],x[0])}).join('')]]);
}
function cats(p){
  var c=[];
  if(p.t==='country'){c.push([nowB(p.c.name)?'Borrowers':'Countries',nowB(p.c.name)?'aisc-borrowers':'aisc-countries']);if(apps(p.c.name).some(function(r){return r.place===1}))c.push(['Winners','aisc-winners']);if(ED.some(function(e){return e.host===p.c.name}))c.push(['Hosts','aisc-hosts'])}
  if(p.t==='entry'){c.push(['Edition '+p.e.n+' entries','edition-'+p.e.n]);c.push([p.c.name,p.c.slug])}
  if(p.t==='ed'||p.t==='semi')c.push(['AISC editions','aisc']);
  return c.length?'<div class="cats"><b>Categories:</b> '+c.map(function(x){return a(x[1],esc(x[0]))}).join('')+'</div>':'';
}
function sortable(root){
  root.querySelectorAll('table.wt:not(.mx)').forEach(function(tb){
    var rows=[].slice.call(tb.rows),hr=rows[0],n=hr.cells.length;if(rows.length<7)return;
    if(rows.some(function(r){return r.cells.length!==n}))return;
    [].forEach.call(hr.cells,function(h,ci){
      h.classList.add('srt');h.title='Select to sort';h.tabIndex=0;
      var go=function(){
        var asc=!h.classList.contains('asc');[].forEach.call(hr.cells,function(x){x.classList.remove('asc','desc');x.removeAttribute('aria-sort')});h.classList.add(asc?'asc':'desc');h.setAttribute('aria-sort',asc?'ascending':'descending');
        var val=function(r){var c=r.cells[ci],t=(c.dataset.v||c.textContent).trim(),m=parseFloat(t);return isNaN(m)?t.toLowerCase():m};
        rows.slice(1).sort(function(x,y){var p=val(x),q=val(y);if(typeof p!==typeof q)return typeof p==='number'?-1:1;return (p<q?-1:p>q?1:0)*(asc?1:-1)}).forEach(function(r){rows[0].parentNode.appendChild(r)});
      };
      h.onclick=function(ev){if(!ev.target.closest('a'))go()};h.onkeydown=function(ev){if(ev.key==='Enter'&&ev.target===h)go()};
    });
  });
}
/* numbered contents box, placed before the first section */
function buildToc(m){
  var H=[].slice.call(m.querySelectorAll('h2')).filter(function(x){return !x.closest('.mp,#h2out')});
  if(H.length<3)return;
  H[0].insertAdjacentHTML('beforebegin','<nav class="toc" aria-label="Contents"><b>Contents</b><ol>'+H.map(function(x,i){return '<li><a href="'+location.hash+'" data-i="'+i+'">'+esc(x.textContent)+'</a></li>'}).join('')+'</ol></nav>');
  m.querySelector('.toc').onclick=function(ev){var x=ev.target.closest('a');if(!x)return;ev.preventDefault();window.scrollTo(0,H[x.dataset.i].getBoundingClientRect().top+window.scrollY-8)};
}
/* page tabs: an edition and its votes, or a country and its entries */
var REPO='https://github.com/AcadianMapper/acadiansiscwiki/commits/main';
function tabs(p,k){
  var L=[[k,k==='home'?'Main Page':'Article']];
  if(p&&(p.t==='ed'||p.t==='semi')){L=[['edition-'+p.e.n,'Edition']];(p.e.semis||[]).forEach(function(m){L.push(['edition-'+p.e.n+'-semi-'+m.n,'Semi-final '+m.n])});if(p.e.status==='done')L.push(['edition-'+p.e.n+'-votes','Detailed voting'])}
  if(p&&p.c){
    var A=parts(p.c.name),many=A.length>6;   /* only the numbers when there are many */
    var E=A.map(function(r){return [p.c.slug+'-e'+r.e.n,many?r.e.n:'Edition '+r.e.n,'Edition '+r.e.n]});
    if(many){   /* and only the ones around this page that fit the bar; … leads to the next one along */
      var w=window.innerWidth,fit=Math.max(3,Math.floor(w>860?(w-760)/42:(w-420)/36)),at=E.findIndex(function(x){return x[0]===k});
      if(E.length>fit){
        var i=Math.max(0,Math.min(E.length-fit,(at<0?E.length:at)-(fit>>1))),j=i+fit,V=E.slice(i,j);
        if(i)V.unshift([E[i-1][0],'…',E[i-1][2]]);
        if(j<E.length)V.push([E[j][0],'…',E[j][2]]);
        E=V;
      }
    }
    L=[[p.c.slug,'Country']].concat(E);
  }
  $('#tabs').innerHTML=L.map(function(x){return '<a href="#'+x[0]+'"'+(x[2]?' title="'+x[2]+'" aria-label="'+x[2]+'"':'')+(x[0]===k?' class="on" aria-current="page"':'')+'>'+x[1]+'</a>'}).join('');
  $('#tabs2').innerHTML='<a href="'+location.hash+'" class="on">Read</a><a href="'+REPO+'" target="_blank" rel="noopener">View history</a>';
}
