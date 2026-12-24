'use strict'
const productIds=['shower-gel','body-lotion','body-butter','sugar-scrub','body-oil','artisan-soap','body-mist']
const tile=(p,i=categoryCopy[p][4])=>'looks/'+p+'-'+i
const byType=()=>t('Por produto|By product|Par produit')
const byScent=()=>t('Por fragrância|By scent|Par parfum')
const clubName='Aurora Girls Club'
const menuItems=()=>[
 ['collection',menuTitle()],['mega:0',byType()],['mega:1',byScent()],
 ['routine',smallNav()[2]],['quiz',t('Teste de fragrâncias|Scent quiz|Quiz parfum')],['story',story()],['club',clubName]
]
function menuBar(){
 return menuItems().map(([dest,name],i)=>{
  const dropdown=dest.startsWith('mega:')
  const active=dest===route().page||dropdown&&((i===1&&route().page==='type')||(i===2&&route().page==='aroma'))
  return btn(dest,(dest==='club'?ic('mail',17):'')+name+(dropdown?ic('down',13):''),[active?'current':'',dest==='club'?'clubnav':''].join(' '),'',dropdown?'aria-expanded="false" aria-controls="mega"':'')
 }).join('')
}
function categoryLinks(by){
 return (by?scents:catalogue).map((v,i)=>btn((by?'aroma:':'type:')+i,pic(by?'n'+i:tile(i))+'<span>'+(by?v.name:names(i))+'</span>')).join('')
}
function mobileMenu(){
 return title(menuTitle())+rowLink('search',ic('search',20)+search())+
  [0,1].map(i=>`<details class="mobilecats" ${i?'':'open'}><summary>${i?byScent():byType()}</summary><div>${categoryLinks(i)}</div></details>`).join('')+
  rowLink('collection',t('Ver toda a colecção|Browse collection|Toute la collection'))+
  menuItems().slice(3).map(([a,s])=>rowLink(a,s)).join('')+rowLink('region',flag()+' '+country(market)+' · '+currency()+' · '+lang.toUpperCase())+btn('wait',join(),'btn stretch')
}
function mega(which){
 const m=$('#mega'),control=$('[data-do="mega:'+which+'"]')
 const visible=control.getAttribute('aria-expanded')==='true'
 clearMenu()
 if(visible)return
 control.setAttribute('aria-expanded','true')
 m.innerHTML=`<div class="catalogueMenu"><div>
 <div class="catalogueTitle"><h3>${which?perf():shop()}</h3>${btn(which?'directory':'collection',t('Ver tudo|View all|Tout voir'),'textlink')}</div>
 <div class="menuTiles">${categoryLinks(which)}</div></div>
 ${btn(which?'aroma:1':'type:6',pic(which?'n1':tile(6,8))+`<span>${which?'Mussulo Summer':names(6)} <small>${which?t('Manga, papaia e coco|Mango, papaya and coconut|Mangue, papaye et noix de coco'):t('As nove fragrâncias · 150 mL|All nine scents · 150 mL|Les neuf parfums · 150 mL')}</small></span>`,'menuFeature')}</div>`
 m.hidden=false
}
function route(){
 const [,page,slug]=location.hash.split('/')
 if(page==='type'&&productIds.includes(slug))return {page,n:productIds.indexOf(slug)}
 if(page==='aroma'&&scents.some(s=>s.id===slug))return {page,n:scents.findIndex(s=>s.id===slug)}
 return {page:['club','collection','directory'].includes(page)?page:'home'}
}
let order='featured'
function navigate(to,arg){
 closePanel()
 const hash=to==='home'?'#home':'#/'+to+(to==='aroma'?'/'+scents[arg].id:to==='type'?'/'+productIds[arg]:'')
 if(location.hash===hash){showPage();return}
 location.hash=hash
}
function showPage(){
 closePanel()
 order='featured'
 render()
 const top=$('main')
 top.setAttribute('tabindex','-1')
 top.focus({preventScroll:true})
 window.scrollTo({top:0,behavior:'instant'})
}
function pageTitle(){
 const {page,n}=route()
 if(page==='home')return 'Aurora Beauty | Signature Nine · '+dateLabel()
 return (page==='aroma'?scents[n].name:page==='type'?names(n):page==='club'?clubName:page==='directory'?perf():menuTitle())+' | Aurora Beauty'
}
const itemName=(p,i)=>names(p)+' · '+scents[i].name
const perSize=p=>catalogue[p].map(v=>v.size).join('  /  ')
const costFrom=p=>(catalogue[p].length>1?t('Desde |From |Dès '):'')+price(catalogue[p][0][market])
function shelfCard(p,i,isType){
 const k=getKey(p,i),multi=catalogue[p].length>1,action=multi?t('Escolhe o tamanho|Select size|Choisir le format'):addBag()
 return `<article class="shelfCard">
 ${btn('product:'+k,pic(tile(p,i),itemName(p,i))+`<span class="cardcaption"><small>${isType?names(p):scents[i].name}</small><strong>${isType?scents[i].name:names(p)}</strong><small>${perSize(p)}</small><span>${costFrom(p)}</span></span>`)}
 ${heart(k)}
 ${btn((multi?'product:':'add:')+k,ic('bag',19),'quickadd',action+' · '+itemName(p,i),`title="${action}"`)}
 </article>`
}
function groupShelf(page,n,other=-1){
 const types=page==='type'
 let choices=(types?scents:catalogue).map((_,i)=>types?[n,i]:[i,n])
 if(other>=0)choices=choices.filter(([p,i])=>(types?i:p)===other)
 if(order==='alpha')choices.sort(([p,i],[q,j])=>(types?scents[i].name:names(p)).localeCompare(types?scents[j].name:names(q),lang))
 if(['low','high'].includes(order))choices.sort(([p],[q])=>(catalogue[p][0][market]-catalogue[q][0][market])*(order==='low'?1:-1))
 return choices.map(([p,i])=>shelfCard(p,i,types)).join('')
}
function groupPage(page,n){
 const types=page==='type',dir=['collection','directory'].includes(page),by=page==='directory'||page==='aroma'
 const current=dir?(by?perf():menuTitle()):types?names(n):scents[n].name
 return `<div class="cataloguePage block">
 <div class="crumbs">${btn('home',t('Início|Home|Accueil'))}<span>/</span>${dir?'':btn(by?'directory':'collection',by?byScent():byType())+'<span>/</span>'}${current}</div>
 <div class="catalogueBanner">
 <div><span class="label">Signature Nine</span><h1>${current}</h1>
 <p>${dir?(by?t('Da baunilha cremosa ao jasmim da noite de Luanda. Escolhe um aroma para veres os sete cuidados da mesma fragrância.|From creamy vanilla to jasmine on a Luanda evening. Choose a fragrance to see its seven matching body products.|De la vanille au jasmin des nuits de Luanda. Choisis un parfum pour découvrir les sept soins assortis.'):t('Encontra o teu cuidado preferido e descobre as nove fragrâncias disponíveis para cada produto.|Pick your favourite step, then discover all nine scents for that product.|Choisis ton soin préféré, puis découvre ses neuf parfums.')):types?t(categoryCopy[n][2]):t(mood[n])}</p>
 ${by&&!dir?btn('routine:'+n,smallNav()[2],'textlink'):''}
 </div>${pic(dir?(by?'launch-satin':'noel'):types?tile(n):'n'+n,current)}</div>
 <div class="choiceBar"><div role="group" aria-label="${menuTitle()}">${btn('collection',byType(),!by?'chosen':'')+btn('directory',byScent(),by?'chosen':'')}</div>
 ${dir?'':`<div class="sort"><select id="jumpGroup" aria-label="${by?perf():shop()}">${(by?scents:catalogue).map((v,j)=>option(j,by?v.name:names(j),j===n)).join('')}</select>
 <select id="crossGroup" aria-label="${by?byType():byScent()}">${option('',by?t('Todos os produtos|All products|Tous les soins'):t('Todas as fragrâncias|All scents|Tous les parfums'),true)+(by?catalogue:scents).map((item,index)=>option(index,by?names(index):item.name,false)).join('')}</select>
 <select id="sortShelf" aria-label="${t('Ordenar|Sort by|Trier')}">${option('featured',t('Ordenar|Sort by|Trier'),order==='featured')+option('alpha','A – Z',order==='alpha')+(by?option('low',t('Menor preço|Price low to high|Prix croissant'),order==='low')+option('high',t('Maior preço|Price high to low|Prix décroissant'),order==='high'):'')}</select></div>`}
 </div>
 ${dir?`<div class="categoryIndex">${(by?scents:catalogue).map((v,i)=>btn((by?'aroma:':'type:')+i,pic(by?'n'+i:tile(i))+`<span>${by?v.name:names(i)}</span><small>${by?notes(i):perSize(i)+' · '+costFrom(i)}</small>`)).join('')}</div>`:
 `<div class="shelf">${groupShelf(page,n)}</div><div class="groupEnd">${btn((by?'aroma:':'type:')+((n+1)%(by?9:7)),t('Explorar |Explore |Explorer ')+(by?scents[(n+1)%9].name:names((n+1)%7)),'btn')}</div>`}
 </div>`
}
function searchResults(q=''){
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const check=(...x)=>norm(q.trim()).split(/\s+/).every(word=>norm(x.join(' ')).includes(word))
 const products=categoryCopy.map((row,i)=>check(...row.slice(0,2),...catalogue[i].map(v=>v.size))?btn('type:'+i,pic(tile(i))+`<span>${names(i)}<small>${perSize(i)} · ${costFrom(i)}</small></span>`,'lineitem'):'').join('')
 const flavours=scents.map((s,i)=>check(s.name,s.notesPt,s.notes,notesFr[i],mood[i])?btn('aroma:'+i,pic('n'+i)+s.name,'mini'):'').join('')
 const results=q.trim()?categoryCopy.flatMap((row,p)=>scents.flatMap((s,i)=>{
 const z=catalogue[p].findIndex(v=>check(...row.slice(0,2),v.size,s.name,s.notesPt,s.notes,notesFr[i]))
 return z<0?[]:[productRow(p,i,z)]
 })).join(''):''
 if(!products&&!flavours&&!results)return `<p>${t('Experimenta outra pesquisa, como manga ou loção.|Try another search, like mango or lotion.|Essaie une autre recherche, comme mangue ou lait.')}</p>`
 return (products?'<h3>'+byType()+'</h3>'+products:'')+(flavours?'<h3>'+byScent()+'</h3>'+flavours:'')+(results?'<h3>'+t('Produtos|Products|Produits')+'</h3>'+results:'')
}
