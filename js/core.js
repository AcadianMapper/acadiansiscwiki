var DATA,PPL={},ED,DONE,BY={},SLUG={},S={},Q={},NAMES=[];
var $=function(s){return document.querySelector(s)};
var K12=[12,10,8,7,6,5,4,3,2,1];
var SUB='<p class="sub">From AISCwiki, the free song contest encyclopedia</p>';
var ROTW='Rest of the World';   /* a voter in some finals, but not a country */
var ROBOT='Robot jury';   /* the same, with a jury set and no televote */
var CONTEST='Acadian’s International Song Contest';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ord(n){var s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])}
function ordw(n){var t={2:'twenty',3:'thirty',4:'forty'}[Math.floor(n/10)];return n%10&&t?t+'-'+ordw(n%10):['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth','thirteenth','fourteenth','fifteenth','sixteenth','seventeenth','eighteenth','nineteenth','twentieth'][n]||ord(n)}
function numw(n){return ['no','one','two','three','four','five','six','seven','eight','nine'][n]||String(n)}
function pl(n,w){return n+' '+w+(n===1?'':'s')}
function pts(n){return pl(n,'point')}
function list(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function sum(a){return a.reduce(function(x,y){return x+y},0)}
function max(a){return Math.max.apply(null,a)}
/* ---------- names, flags, links ---------- */
var THE=['Netherlands','United States','Canary Islands','Isle of Man','French Southern & Antarctic Lands','Azores','United Kingdom','United Arab Emirates','Philippines','Bahamas','British Virgin Islands','U.S. Virgin Islands','Faroe Islands','Åland Islands','Northern Mariana Islands','British Indian Ocean Territory','Maldives','Czech Republic','Dominican Republic','Central African Republic','Marshall Islands','Gambia',ROTW];
function flag(code,cls){return '<img class="'+(cls||'fl')+'" alt="" src="flags/'+esc(code)+'.svg">'}
function a(h,t){return '<a href="#'+h+'">'+t+'</a>'}
function T(n){var c=BY[n];return c?'<span class="nw">'+a(c.slug,flag(c.flag)+esc(n))+'</span>':n===ROTW||n===ROBOT?'<span class="nw">'+vflag(n)+esc(n)+'</span>':esc(n)}
function vflag(v){return flag(BY[v]?BY[v].flag:v===ROBOT?'robot':'world')}
function th(n,up){return THE.indexOf(n)>=0?(up?'The ':'the '):''}
function P(n,up){return th(n,up)+(BY[n]?a(BY[n].slug,esc(n)):esc(n))}   /* name in running text */
function FP(n,up){return flag(BY[n].flag)+P(n,up)}   /* the same with a flag */
function plain(n){return th(n)+n}
function E(n){return ED.filter(function(e){return e.n===n})[0]}
function en(e){return 'AISC Edition '+e.n}
function cn(e){return e.city||e.host}   /* the city is blank until it has been chosen */
var ISLE={Kihnu:1,Saipan:1,'Hormuz Island':1};   /* hosts that are islands: on Saipan, but in Galway */
function onin(e){return ISLE[e.city]?'on ':'in '}
function at(e,b){return e.city?(b?'<b>'+esc(e.city)+'</b>':esc(e.city))+', '+a(BY[e.host].slug,esc(e.host)):P(e.host)}
function isB(c,e){return !!BY[c].lend&&(e.full||[]).indexOf(c)<0}   /* borrower in that edition */
function lendIn(c,e){return e.lend&&e.lend[c]||BY[c].lend}   /* an edition can change where a borrower's artists come from */
function lendNow(c){var A=parts(c).filter(function(r){return isB(c,r.e)});return lendIn(c,A[A.length-1].e)}
function nowB(c){var A=parts(c);return isB(c,A[A.length-1].e)}
function EL(e,t){return a('edition-'+e.n,t||'Edition '+e.n)}
function XL(c,e,t){return a(BY[c].slug+'-e'+e.n,t)}
function cv(e){return e.V.filter(function(v){return v!==ROTW&&v!==ROBOT})}   /* the countries that voted in a final */
function rw(e){return e.V.indexOf(ROTW)>=0}
function rb(e){return e.V.indexOf(ROBOT)>=0}
/* e.double is a country whose jury's points counted twice in the final, so its favourite got 24 */
function top12(e,k,v){return k==='jury'&&e.double===v?24:12}
function TV(e){return e.V.filter(function(v){return v!==ROBOT})}   /* who gave televote points */
function pc(n){return pl(n,'country').replace('countrys','countries')}
/* ---------- statistics, all worked out from the votes ---------- */
function rankOf(v,all){return 1+all.filter(function(x){return x>v}).length}
function calc(){
  DATA.countries.forEach(function(c){BY[c.name]=c;SLUG[c.slug]=c;NAMES.push(c.name)});
  ED=DATA.editions;DONE=ED.filter(function(e){return e.status==='done'});
  DONE.forEach(function(e){
    /* e.countries is everyone who took part; V is who voted in the final; e.order is the final, in result order */
    var s=S[e.n]={},V=e.V=e.voters||e.countries,C=e.order,fix=e.fix||{};
    e.max=24*(TV(e).length-1)+(rb(e)?12:0)+(e.double?12:0);
    C.forEach(function(c){
      var r=s[c]={c:c,e:e,rj:{},rt:{},j:0,t:0};
      V.forEach(function(v){if(v===c)return;var x=e.jury[v][c]||0,y=(e.tele[v]||{})[c]||0;r.rj[v]=x;r.rt[v]=y;r.j+=x;r.t+=y});
      r.j+=fix[c]||0;r.tot=r.j+r.t;r.place=e.order.indexOf(c)+1;
      r.j12=V.filter(function(v){return r.rj[v]===top12(e,'jury',v)}).length;r.t12=V.filter(function(v){return r.rt[v]===12}).length;
    });
    var J=C.map(function(c){return s[c].j}),U=C.map(function(c){return s[c].t});
    C.forEach(function(c){var r=s[c];r.jr=rankOf(r.j,J);r.tr=rankOf(r.t,U);r.jt=J.filter(function(x){return x===r.j}).length>1;r.tt=U.filter(function(x){return x===r.t}).length>1;r.pct=r.tot/e.max});
    e.jw=C.filter(function(c){return s[c].jr===1});e.tw=C.filter(function(c){return s[c].tr===1});
    e.w=e.order[0];
    Q[e.n]={};
    (e.semis||[]).forEach(function(m){m.e=e;
      /* m.juryv and m.telev are the full votes; the wiki has only the totals for some semi-finals */
      if(m.juryv){m.V=Object.keys(m.juryv);m.s={};m.order.forEach(function(c){var r=m.s[c]={c:c,rj:{},rt:{},j:m.jury[c],t:m.tele[c],tot:m.jury[c]+m.tele[c],place:m.order.indexOf(c)+1};m.V.forEach(function(v){if(v!==c){r.rj[v]=m.juryv[v][c]||0;r.rt[v]=m.telev[v][c]||0}})})}
      m.order.forEach(function(c,i){Q[e.n][c]={c:c,e:e,m:m,j:m.jury[c],t:m.tele[c],tot:m.jury[c]+m.tele[c],place:i+1,q:!!s[c]&&c!==e.golden}})});
    e.nq=(e.semis||[]).reduce(function(L,m){return L.concat(m.order.filter(function(c){return !s[c]}))},[]);
  });
}
/* how many entries went out in the semi-finals, counting one let back in with a golden ticket (e.golden) */
function wentOut(e){return e.nq.length+(e.golden?1:0)}
/* every edition a country took part in: its final result, or {nq} if it went out in a semi-final */
function parts(c){return DONE.filter(function(e){return e.countries.indexOf(c)>=0}).map(function(e){return S[e.n][c]||{c:c,e:e,nq:Q[e.n][c]}})}
function semiL(m,t){return a('edition-'+m.e.n+'-semi-'+m.n,t||'Semi-final '+m.n)}
function jrank(r){return (r.jt?'joint ':'')+ord(r.jr)}
function levels(){var r=[];DONE.forEach(function(e){e.order.forEach(function(c,i){var n=e.order[i+1];if(n&&S[e.n][n].tot===S[e.n][c].tot)r.push([e,c,n])})});return r}   /* entries level on points in a final */
function apps(c){return DONE.filter(function(e){return S[e.n][c]}).map(function(e){return S[e.n][c]})}
function allE(){var r=[];DONE.forEach(function(e){e.order.forEach(function(c){r.push(S[e.n][c])})});return r}
function rk(n,tie){return '<td class="c" data-v="'+n+'">'+(tie?'=':'')+n+'</td>'}
function before(e){var s={};DONE.forEach(function(x){if(x.n<e.n)x.countries.forEach(function(c){s[c]=1})});return s}
function entryInfo(e,c){return PPL.entries&&PPL.entries[e.n]&&PPL.entries[e.n][c]||null}
/* ---------- building blocks ---------- */
function box(title,img,rows,e){
  var h='<div class="infobox"'+(e?' style="--c:'+e.color+';--ci:'+e.ink+'"':'')+'><div class="cap">'+title+'</div>';
  if(img)h+='<div class="img">'+img+'</div>';
  h+='<table>';
  rows.forEach(function(r){if(!r)return;if(r.h)h+='</table><div class="hd">'+r.h+'</div><table>';else h+='<tr><th>'+r[0]+'</th><td>'+r[1]+'</td></tr>'});
  return h+'</table></div>';
}
function tbl(head,rows,cls){
  return '<div class="scroll"><table class="wt'+(cls?' '+cls:'')+'"><tr>'+head.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr>'+rows.join('')+'</table></div>';
}
function td(x,k){return '<td class="'+(k||'c')+'">'+x+'</td>'}
function h2(t,id,clr){return '<h2 id="'+id+'"'+(clr?' class="clr"':'')+'>'+t+'</h2>'}
function medal(p,n){return p===1?'g1':p===2?'g2':p===3?'g3':p===n?'gl':''}
function bar(j,t,m){return '<div class="bar" title="Jury '+j+', televote '+t+'"><i class="j" style="width:'+(100*j/m)+'%"></i><i class="t" style="width:'+(100*t/m)+'%"></i></div>'}
var BKEY='<p class="key"><i class="kj"></i>Jury<i class="kt"></i>Televote</p>';
function footer(){return '<footer>AISCwiki is a fictional encyclopedia. These editions of '+CONTEST+' are simulated, and every vote and result comes from that simulation. They are not results from the real contest of the same name. The artists, songs and other people are invented, and any likeness to real ones is a coincidence. Flags are real and used for identification.</footer>'}
function top1(t){return '<h1 class="t">'+t+'</h1>'+SUB}
function resultsTable(e){
  var s=S[e.n],m=max(e.order.map(function(c){return s[c].tot})),n=e.order.length,ent=!!(PPL.entries&&PPL.entries[e.n]);
  return '<p class="key"><i style="background:var(--gold)"></i>Winner<i style="background:var(--silver)"></i>Second<i style="background:var(--bronze)"></i>Third<i style="background:var(--low)"></i>Last</p>'+
   tbl(['Place','Country'].concat(ent?['Artist','Song']:[],['Points','Jury','Jury rank','Televote','Televote rank','<i class="sw kj" style="border:0;width:10px;height:10px"></i>Jury <i class="sw kt" style="border:0;width:10px;height:10px"></i>Televote']),e.order.map(function(c){var r=s[c],x=entryInfo(e,c)||{};
    return '<tr class="'+medal(r.place,n)+'">'+rk(r.place)+td(flag(BY[c].flag)+XL(c,e,esc(c)),'l nw')+(ent?td(esc(x.artist||'–'),'l')+td(x.song?song(x):'–','l'):'')+td('<b>'+r.tot+'</b>')+td(r.j)+rk(r.jr,r.jt)+td(r.t)+rk(r.tr,r.tt)+'<td data-v="'+r.tot+'">'+bar(r.j,r.t,m)+'</td></tr>'}));
}
/* who gave 12 points to whom in a final, or in the semi-final m */
function twelves(e,k,m){
  var G=m?m[k+'v']:e[k],by={};(m||e).V.forEach(function(v){if(!G[v])return;var w=Object.keys(G[v]).filter(function(c){return G[v][c]===(m?12:top12(e,k,v))})[0];(by[w]=by[w]||[]).push(v)});
  return tbl(['12s','To','From'],Object.keys(by).sort(function(x,y){return by[y].length-by[x].length||(x<y?-1:1)}).map(function(c){return '<tr>'+td(by[c].length)+td(T(c),'l')+td(by[c].map(function(v){return esc(v)+(!m&&top12(e,k,v)>12?' (doubled to 24)':'')}).join(', '),'l')+'</tr>'}));
}
function matrix(e,k,m){
  var s=m?m.s:S[e.n],C=(m||e).V.filter(function(v){return k!=='tele'||v!==ROBOT}),rows=(m||e).order.slice();
  var val=function(c){return k==='jury'?s[c].j:k==='tele'?s[c].t:s[c].tot};
  rows.sort(function(x,y){return val(y)-val(x)||s[x].place-s[y].place});
  var mx=function(v){return (k==='tele'?0:m?12:top12(e,'jury',v))+(k==='jury'?0:12)};
  return '<div class="scroll"><table class="wt mx"><tr><th class="n">To \\ From</th><th>Total</th>'+C.map(function(v){return '<th title="'+esc(v)+'" aria-label="'+esc(v)+'">'+vflag(v)+'</th>'}).join('')+'</tr>'+rows.map(function(c){
    return '<tr><td class="n">'+flag(BY[c].flag)+XL(c,e,esc(c))+'</td><td class="tt">'+val(c)+'</td>'+C.map(function(v){
      if(v===c)return '<td class="x"></td>';
      var p=k==='jury'?s[c].rj[v]:k==='tele'?s[c].rt[v]:s[c].rj[v]+s[c].rt[v];
      return '<td'+(p===mx(v)?' class="d"':'')+' title="'+esc(v)+' to '+esc(c)+'">'+(p||'')+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>';
}
/* the grid with its Combined, Jury and Televote buttons */
function gridUI(e,m){
  setTimeout(function(){document.querySelectorAll('.seg button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.seg button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('#mx').innerHTML=matrix(e,b.dataset.k,m)}})},0);
  return '<div class="seg" role="group" aria-label="Which points to show"><button data-k="both" aria-pressed="true">Combined</button><button data-k="jury" aria-pressed="false">Jury</button><button data-k="tele" aria-pressed="false">Televote</button></div><div id="mx">'+matrix(e,'both',m)+'</div>';
}
function why(e){var p=E(e.n-1);return p&&p.w===e.host?' after '+P(e.host)+' won '+EL(p):''}
function semiTable(m){
  var ent=!!(PPL.entries&&PPL.entries[m.e.n]),q=m.order.map(function(c){return Q[m.e.n][c]}),mx=max(q.map(function(r){return r.tot}));
  return '<p class="key"><i style="background:var(--qual)"></i>Qualified for the final</p>'+tbl(['Place','Country'].concat(ent?['Artist','Song']:[],['Points','Jury','Televote','Result','<i class="sw kj" style="border:0;width:10px;height:10px"></i>Jury <i class="sw kt" style="border:0;width:10px;height:10px"></i>Televote']),q.map(function(r){var x=entryInfo(m.e,r.c)||{};
    return '<tr'+(r.q?' class="qf"':'')+'>'+td(r.place)+td(flag(BY[r.c].flag)+XL(r.c,m.e,esc(r.c)),'l nw')+(ent?td(esc(x.artist||'–'),'l')+td(x.song?song(x):'–','l'):'')+td('<b>'+r.tot+'</b>')+td(r.j)+td(r.t)+td(r.q?'Qualified':r.c===m.e.golden?'Out, then golden ticket':'Out')+'<td data-v="'+r.tot+'">'+bar(r.j,r.t,mx)+'</td></tr>'}));
}
/* e.fix: the scoreboard's jury total minus the one in the votes file, for entries where the two differ */
function fixNote(e){
  var F=Object.keys(e.fix||{});if(!F.length)return '';
  return '<div class="note"><b>Unconfirmed votes.</b> The final scoreboard has '+list(F.map(function(c){return P(c)+' on '+S[e.n][c].tot}))+', but the recorded votes add up to '+list(F.map(function(c){return S[e.n][c].tot-e.fix[c]}))+'. The wiki uses the scoreboard’s totals and assumes that the difference is in the jury vote. The jury points listed for these two entries may be wrong.</div>';
}
/* the strip of editions above an edition's article */
function strip(e,votes){
  return '<div class="estrip"><b>Editions:</b>'+ED.filter(function(x){return !votes||x.status==='done'}).map(function(x){var t=x.n+' '+esc(cn(x));return x===e?'<span class="on">'+t+'</span>':a('edition-'+x.n+(votes?'-votes':''),t)}).join('')+'</div>';
}
