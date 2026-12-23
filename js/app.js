/* ---------- routing, search and start-up ---------- */
function route(){
  var k=location.hash.slice(1)||'home',m=$('#main');
  if(k==='aisc-random'){var A=allE(),r=A[Math.floor(Math.random()*A.length)];location.replace('#'+(Math.random()<.5?BY[r.c].slug:BY[r.c].slug+'-e'+r.e.n));return}
  var p=parse(k);
  if(!p){m.innerHTML='<h1 class="t">No article</h1><p>There is no page with this title. Try the search box or the <a href="#home">main page</a>.</p>'}
  else{
    m.innerHTML=p.v();
    if(p.crumb.length)m.insertAdjacentHTML('afterbegin','<div id="crumbs"><a href="#home">Main page</a>'+p.crumb.map(function(c){return '<span>›</span>'+(c[1]?a(c[1],esc(c[0])):esc(c[0]))}).join('')+'</div>');
    m.querySelector('footer').insertAdjacentHTML('beforebegin','<div class="clr"></div>'+pager(p)+boxes(p)+cats(p));
  }
  document.title=(k==='home'?'':m.querySelector('h1').textContent+' – ')+'AISCwiki';
  sortable(m);buildToc(m);tabs(p,k);window.scrollTo(0,0);
  document.querySelectorAll('#side details a').forEach(function(x){var on=x.getAttribute('href')==='#'+k;x.classList.toggle('cur',on);if(on)x.closest('details').open=true});
  $('#side').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
}
function index(){
  var I=PAGES.slice();ED.forEach(function(e){I.push([en(e)+': '+cn(e),'edition-'+e.n,e.host]);if(e.order)I.push([en(e)+': detailed voting','edition-'+e.n+'-votes'])});
  NAMES.forEach(function(n){I.push([n,BY[n].slug,n])});DONE.forEach(function(e){(e.semis||[]).forEach(function(m){I.push([en(e)+': semi-final '+m.n,'edition-'+e.n+'-semi-'+m.n])});e.countries.forEach(function(c){I.push([c+' in Edition '+e.n,BY[c].slug+'-e'+e.n,c])})});
  acts().forEach(function(r){I.push([r.x.artist+' – '+r.x.song,BY[r.c].slug+'-e'+r.e.n,r.c])});return I;
}
var IDX;
/* lower case without accents, so "sao paulo" finds São Paulo */
function fold(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function search(){
  var v=fold($('#q').value.trim()),s=$('#sug');if(!v){s.style.display='none';return}
  var f=IDX.filter(function(x){return fold(x[0]).indexOf(v)>=0}).sort(function(x,y){return (fold(x[0]).indexOf(v)?1:0)-(fold(y[0]).indexOf(v)?1:0)}).slice(0,14);
  s.innerHTML=f.map(function(x){return '<a href="#'+x[1]+'">'+(x[2]?flag(BY[x[2]].flag):'')+esc(x[0])+'</a>'}).join('')||'<a>No results</a>';
  s.style.display='block';
}
$('#q').addEventListener('input',search);
$('#q').addEventListener('keydown',function(ev){
  var it=[].slice.call(document.querySelectorAll('#sug a[href]')),c=it.findIndex(function(x){return x.classList.contains('act')});
  if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();if(!it.length)return;if(c>=0)it[c].classList.remove('act');c=(c+(ev.key==='ArrowDown'?1:c<0?0:-1)+it.length)%it.length;it[c].classList.add('act');it[c].scrollIntoView({block:'nearest'})}
  else if(ev.key==='Escape')$('#sug').style.display='none';
  else if(ev.key==='Enter'&&$('#q').value.trim()){var x=it[Math.max(c,0)];if(x){location.hash=x.getAttribute('href');$('#sug').style.display='none';$('#q').value='';$('#q').blur()}}
});
document.addEventListener('click',function(ev){
  if(ev.target.id!=='q')$('#sug').style.display='none';
  if(ev.target.closest('#sug a[href]'))$('#q').value='';
  if(!ev.target.closest('#side,#menu'))$('#side').classList.remove('open');
});
window.addEventListener('scroll',function(){$('#totop').style.display=window.scrollY>600?'block':'none'},{passive:true});
$('#totop').onclick=function(){window.scrollTo(0,0)};
$('#menu').onclick=function(){var o=$('#side').classList.toggle('open');this.setAttribute('aria-expanded',o)};
var get=function(f){return fetch('data/'+f).then(function(r){return r.json()})};
Promise.all([get('data.json'),get('people.json')]).then(function(d){
  DATA=d[0];PPL=d[1];calc();IDX=index();
  $('#sideed').innerHTML=ED.map(function(e){return a('edition-'+e.n,'Edition '+e.n+': '+esc(cn(e)))+(e.semis||[]).map(function(m){return '<a class="s2" href="#edition-'+e.n+'-semi-'+m.n+'">Semi-final '+m.n+'</a>'}).join('')+(e.status==='done'?'<a class="s2" href="#edition-'+e.n+'-votes">Edition '+e.n+' votes</a>':'')}).join('');
  $('#sidec').innerHTML=NAMES.map(function(n){return a(BY[n].slug,flag(BY[n].flag)+esc(n))}).join('');
  window.addEventListener('hashchange',route);route();
}).catch(function(x){$('#main').textContent='Could not load the wiki: '+x});
