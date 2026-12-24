'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const panel=$('#panel'),app=$('#app'),win=window
const get=(key,defaultValue)=>{try{return JSON.parse(localStorage.getItem('nine.'+key))??defaultValue}catch{return defaultValue}}
const save=(key,v)=>{try{localStorage.setItem('nine.'+key,JSON.stringify(v))}catch{}}
let market=get('market','ao'),lang=get('lang','pt'),bag=get('bag',{}),faves=get('likes',[]),step=[],currentView='',stack=[],promo=0,family=0,selection={},live=Date.now()>=Date.parse(launchISO),lastFocus
if(!['ao','ca'].includes(market))market='ao'
if(!['pt','en','fr'].includes(lang))lang='pt'
const t=v=>v.split('|')[{pt:0,en:1,fr:2}[lang]]??v.split('|')[0]
const names=i=>t(categoryCopy[i][0]),full=i=>t(categoryCopy[i][1]),notes=i=>[scents[i].notesPt,scents[i].notes,notesFr[i]][{pt:0,en:1,fr:2}[lang]]
const country=m=>m==='ao'?'Angola':t('Canadá|Canada|Canada')
const currency=(m=market)=>m==='ao'?'Kz':'CAD'
const num=n=>('0'+n).slice(-2)
const price=n=>market==='ao'?n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' Kz':lang==='fr'?n+' $ CA':'$'+n+' CAD'
const getKey=(p,i,z=0)=>[p,i,z].join('-')
const decode=k=>k.split('-').map(Number)
const valid=k=>/^[0-6]-[0-8]-[01]$/.test(k)&&catalogue[+k[0]][+k[4]]
bag=Object.fromEntries(Object.entries(bag).filter(([k,q])=>valid(k)&&Number.isInteger(q)&&q>0&&q<=99))
faves=Array.isArray(faves)?faves.filter(valid):[]
const iconPaths={
 search:'<circle cx="10.8" cy="10.8" r="7.7"/><path d="m16.5 16.5 5 5"/>',
 heart:'<path d="M20.95 5.8C18.7 2.9 14.4 3 12 6 9.6 3 5.3 2.9 3.05 5.8.1 9.9 3.2 14 12 21c8.8-7 11.9-11.1 8.95-15.2Z"/>',
 bag:'<path d="M4.5 7.5h15L21 21.3H3zM8.5 9V6a3.5 3.5 0 1 1 7 0v3"/>',
 down:'<path d="m5 9 7 7 7-7"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 menu:'<path d="M2 6h20M2 12h20M2 18h20"/>', close:'<path d="M5 5l14 14 M5 19 19 5"/>',
 star:'<path d="M10 3C9.5 10 8 12 2 13c6 1 7.5 3 8 10 .6-7 2-9 8-10-6-1-7.4-3-8-10ZM19 1v7m-3.5-3.5h7"/>',
 tick:'<path d="m4 12 5 5 11-11"/>', add:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
 bell:'<path d="M5.5 11C5.5 1 18.5 1 18.5 11c0 4 2.5 5.5 2.5 6.5H3c0-1 2.5-2.5 2.5-6.5ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5M17 3v5M3 11h18"/>'
}
const ic=(a,sz=22)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[a]}</svg>`
const pic=(name,alt='',cls='')=>`<img loading="lazy" class="${cls}" src="images/${name}.webp" alt="${alt}">`
const btn=(action,label,cls='',aria='',extras='')=>`<button type="button" data-do="${action}" class="${cls}" ${aria?'aria-label="'+aria+'"':''} ${extras}>${label}</button>`
const title=(s,cls='')=>`<h2 id="paneltitle" class="${cls}">${s}</h2>`
const star='<span class="spark" aria-hidden="true">✦</span>'
const shop=()=>t('Corpo & Banho|Body & Bath|Corps et bain'),perf=()=>t('Fragrâncias|Fragrances|Parfums'),story=()=>t('A nossa história|Our story|Notre histoire'),qtitle=()=>t('Descobre a tua fragrância|Find your scent|Trouve ton parfum')
const join=()=>t('Entrar na lista de espera|Join the waitlist|Rejoindre la liste'),love=()=>t('Favoritos|Favourites|Favoris'),bagt=()=>t('O teu saco|Your bag|Ton sac'),search=()=>t('Pesquisar|Search|Rechercher'),details=()=>t('Explorar a colecção|Explore the collection|Explorer la collection')
const dateLabel=()=>t('15 de Dezembro de 2027|December 15, 2027|15 décembre 2027')
const slogan=()=>t('Alma Angolana. Doçura Canadiana.|Angolan Soul. Canadian Sweetness.|Âme angolaise. Douceur canadienne.')
const smallNav=()=>[shop(),perf(),t('Cria a tua rotina|Build your routine|Crée ta routine'),qtitle(),story()]
const clearMenu=()=>{const m=$('#mega');if(m)m.hidden=true;all('[aria-controls=mega]').forEach(a=>a.setAttribute('aria-expanded','false'))}
const plainLinks=()=>['collection','directory','routine','quiz','story']
const flag=(m=market)=>`<span class="flag" aria-hidden="true">${m==='ao'?'🇦🇴':'🇨🇦'}</span>`
const msg=()=>[[slogan(),'story'],[t('O lançamento é a 15 de Dezembro de 2027|Launching December 15, 2027|Lancement le 15 décembre 2027'),'wait'],[t('Qual das nove fragrâncias combina contigo?|Which of the nine scents is yours?|Lequel des neuf parfums te ressemble ?'),'quiz']][promo]
function header(){
 return `<a class="skip" href="#main" data-do="skip">${t('Ir para o conteúdo|Skip to content|Aller au contenu')}</a>
 <div class="notice">${btn('promo:-1',ic('left',15),'',t('Anterior|Previous|Précédent'))}<span id="promo">${announcement()}</span>${btn('promo:1',ic('right',15),'',t('Seguinte|Next|Suivant'))}</div>
 <header><div class="mast">
 <div class="region">${btn('region',flag()+country(market)+' ('+currency()+') '+ic('down',14))}<i></i>${btn('language',lang.toUpperCase()+ic('down',14))}</div>
 <div class="mobileNav">${btn('menu',ic('menu'),'icon','Menu')+btn('search',ic('search'),'icon',search())}</div>
 <a href="#home" class="logo">AURORA BEAUTY</a>
 <div class="actions">${btn('search',ic('search',23),'icon wide',search())+btn('faves',ic('heart',24)+'<span id="favCount"></span>','icon',love())+btn('bag',ic('bag',24)+'<span id="bagCount"></span>','icon',bagt())}</div>
 </div><nav aria-label="Aurora Beauty">${menuBar()}</nav>
 <div id="mega" hidden></div></header>`
}
function announcement(){return btn(msg()[1],star+msg()[0]+star)}
const joinBlock=()=>`<div class="ctas">${btn('wait',join(),'btn light')+btn('collection',details(),'btn glass')}</div>`
function count(){
 if(live)return ''
 return `<div class="clock" aria-label="${dateLabel()}">${t('Dias,Horas,Minutos,Segundos|Days,Hours,Minutes,Seconds|Jours,Heures,Minutes,Secondes').split(',').map((label,i)=>`${i?'<span class="colon" aria-hidden="true">:</span>':''}<div><b data-clock="${i}">00</b><span>${label}</span></div>`).join('')}</div>`
}
function tick(){
 let r=Math.max(0,Math.ceil((Date.parse(launchISO)-Date.now())/1000))
 if(!r&&!live){live=true;render();return}
 const d=[Math.floor(r/86400),num(Math.floor(r/3600)%24),num(Math.floor(r/60)%60),num(r%60)]
 all('[data-clock]').forEach(b=>{const value=String(d[b.dataset.clock]).padStart(2,'0');if(b.textContent!==value)b.textContent=value})
}
function productRow(i,index,sz,compact=false){
 const k=getKey(i,index,sz)
 return `<div class="item">${btn('product:'+k,pic(tile(i,index))+`<span><strong>${names(i)}</strong>${scents[index].name}<small>${catalogue[i][sz].size} · ${price(catalogue[i][sz][market])}</small></span>`,'lineitem')}${compact?'':heart(k)}</div>`
}
function heart(k){
 const on=faves.includes(k)
 return btn('like:'+k,ic('heart'),'heart icon '+(on?'on':''),love(),'data-key="'+k+'" aria-pressed="'+on+'"')
}
function render(){
 document.documentElement.lang=lang==='pt'?'pt-AO':lang+'-CA'
 document.title=pageTitle()
 const meta=$('meta[name="description"]')
 if(meta)meta.content=t('Nove fragrâncias e sete cuidados corporais. Descobre Signature Nine.|Nine scents, seven body essentials. Discover Signature Nine.|Neuf parfums, sept soins pour le corps. Découvre Signature Nine.')+' '+dateLabel()
 const {page,n}=route()
 const homepage=`
 <section class="hero"><img src="images/noel.webp" fetchpriority="high" class="cover" alt="Aurora Beauty Signature Nine">
 <div class="gleams" aria-hidden="true"><i></i><i></i><i></i></div>
 <div class="caption">
 <div class="kicker">${star}${(live?'':t('Lançamento|Launch|Lancement')+'<span class="mid">·</span>')+dateLabel()}${star}</div>
 <h1>Signature <em>Nine</em></h1>
 <p>${t('Nove fragrâncias. Sete cuidados para o corpo.|Nine fragrances. Seven bodycare essentials.|Neuf parfums. Sept soins pour le corps.')}</p>
 ${count()}${joinBlock()}</div></section>
 <section class="products block" id="products">
 <div class="sectionhead"><h2>${t('Explora por produto|Shop by product|Explorer par produit')}</h2>${btn('collection',t('Ver todos|View all|Tout voir'),'textlink')}</div>
 <div class="categories">${catalogue.map((a,i)=>btn('type:'+i,`<div>${pic(tile(i))}</div><span>${names(i)}</span>`)).join('')}</div></section>
 <section id="fragrances" class="block scentsection">
 <div class="sectionhead"><h2>${t('As nove fragrâncias|The nine fragrances|Les neuf parfums')}</h2>
 <div class="stepper">${btn('scroll:-1',ic('left',18),'icon',t('Anterior|Previous|Précédent'))+btn('scroll:1',ic('right',18),'icon',t('Seguinte|Next|Suivant'))}</div></div>
 <div class="scentrail">${scents.map((f,i)=>btn('aroma:'+i,pic('n'+i)+`<span>${f.name}</span>`)).join('')}</div></section>
 <section class="finder">${pic('velvet-cover','Aurora Beauty')}<div><p class="label">Signature Nine</p><h2>${qtitle()}</h2><p>${t('Baunilha cremosa ou manga e papaia? Três escolhas para encontrares os aromas que mais combinam contigo.|Creamy vanilla or mango and papaya? Three little choices will reveal your closest scent matches.|Vanille douce ou mangue et papaye ? Trois petites questions pour trouver les parfums qui te ressemblent.')}</p>${btn('quiz',t('Fazer o teste|Take the quiz|Faire le test'),'btn light')}</div></section>
 <section class="block pair">
 ${btn('routine',pic('launch-satin')+'<h2>'+smallNav()[2]+'</h2><span class="textlink">'+t('Escolher os meus produtos|Pick my products|Choisir mes soins')+'</span>')}
 ${btn('story',pic('editorial-angola')+'<h2>'+slogan()+'</h2><span class="textlink">'+story()+'</span>')}</section>
 ${clubTeaser()}
 <section class="call"><div><span class="label">${dateLabel()}</span><h2>${t('Queres saber quando começam as vendas?|Get a launch reminder|Un rappel pour le lancement')}</h2></div>${btn('wait',join(),'btn')}</section>
 `
 const footer=`<footer><div class="footercols"><div><a class="logo" href="#home">AURORA BEAUTY</a><p>${slogan()}</p></div>
 <div><b>${t('Colecção|Collection|Collection')}</b>${smallNav().slice(0,3).map((n,i)=>btn(plainLinks()[i],n)).join('')}</div>
 <div><b>${t('Descobrir|Explore|Découvrir')}</b>${btn('story',story())+btn('quiz',qtitle())+btn('club',clubName)+btn('wait',join())}</div>
 <div><b>${t('Informações|Information|Informations')}</b>${btn('faq',t('Perguntas frequentes|FAQ|Questions fréquentes'))+btn('privacy',t('Privacidade|Privacy|Confidentialité'))+btn('region',flag()+' '+country(market)+' · '+currency()+' · '+lang.toUpperCase())}</div></div>
 <div class="footbase">© 2027 Aurora Beauty</div></footer>`
 app.innerHTML=`<div id="home"></div>${header()}<main id="main">${page==='home'?homepage:page==='club'?clubPage():groupPage(page,n)}</main>${footer}`
 update();tick()
}
function update(){
 const n=Object.values(bag).reduce((a,b)=>a+b,0)
 $('#bagCount').textContent=n||'';$('#favCount').hidden=!faves.length
 all('[data-key]').forEach(b=>{const on=faves.includes(b.dataset.key);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})
 save('bag',bag);save('likes',faves)
}

const option=(value,text,sel)=>`<option value="${value}" ${sel?'selected':''}>${text}</option>`
const timePlace=()=>t('10h00 em Luanda · 04h00 em Toronto|10 am in Luanda · 4 am in Toronto|10 h à Luanda · 4 h à Toronto')
const choose=()=>t('Escolhe a fragrância|Choose a scent|Choisis un parfum')
const scentSelect=(index,id)=>`<select aria-label="${choose()}" id="${id}">${scents.map((a,i)=>option(i,a.name,index===i)).join('')}</select>`
const addBag=()=>t('Adicionar ao saco|Add to bag|Ajouter au sac')
const rowLink=(a,b)=>btn(a,b+ic('right',17),'rowlink')
const bagNote=()=>t('O saco guarda as tuas escolhas neste dispositivo. Os preços são indicativos e a selecção não reserva produtos.|Your bag saves your picks on this device. Prices are indicative and items are not reserved.|Tes choix sont enregistrés sur cet appareil. Les prix sont indicatifs et les articles ne sont pas réservés.')
const menuTitle=()=>t('A colecção|The collection|La collection')
const assortment=searchResults
function product(key){
 const [p,i=categoryCopy[p][4],size=0]=decode(key)
 const k=getKey(p,i,size),entry=catalogue[p][size],s=scents[i]
 return `<div class="product"><div class="photo"><img id="mainphoto" alt="${itemName(p,i)}" src="images/${tile(p,i)}.webp">
 <div class="thumbs">${[ [tile(p,i),itemName(p,i)],['n'+i,notes(i)] ].map(([a,b],x)=>btn('photo:'+a,pic(a,b),x?'':'selected',b)).join('')}</div><div class="selectedScent">${pic('n'+i)}<span>${s.name}<small>${t(mood[i])}</small></span></div></div>
 <div class="info"><p class="label">Signature Nine</p>${title(full(p))}
 <p class="value">${price(entry[market])}</p><p>${t(categoryCopy[p][2])}</p>
 <div class="selectlabel">${perf()} <b>${s.name}</b></div><div class="productScentMobile">${scentSelect(i,"productScent")}</div>
 <div class="swatches">${scents.map((s2,j)=>btn('variant:'+getKey(p,j,size),pic('n'+j),j===i?'selected':'',s2.name,`title="${s2.name}" aria-pressed="${i===j}"`)).join('')}</div>
 <p class="notes">${notes(i)}.</p>
 <div class="size"><span>${t('Tamanho|Size|Format')}</span>${catalogue[p].map((v,j)=>btn('variant:'+getKey(p,i,j),v.size,size===j?'selected':'','',`aria-pressed="${size===j}"`)).join('')}</div>
 <div class="purchase">${btn('add:'+k,addBag(),'btn')+heart(k)}</div>
 <p class="fine">${dateLabel()} · ${t('Sem reserva ou pagamento.|No reservation or payment.|Sans réservation ni paiement.')}</p>
 ${btn('wait:'+i,join(),'textlink')}
 <details><summary>${t('Combina com|Pair with|À associer avec')}</summary>${productRow(categoryCopy[p][3],i,0,true)}</details>
 <details><summary>${t('Sobre o lançamento|About the launch|À propos du lancement')}</summary><p>${faqData()[0][1]} ${bagNote()}</p></details>
 </div></div>`
}
function routine(){
 const keys=Object.keys(selection).filter(p=>selection[p]>=0)
 const sum=keys.reduce((v,p)=>v+catalogue[p][selection[p]][market],0)
 return `${title(smallNav()[2])}<p>${t('Escolhe uma fragrância para o conjunto. Junta os teus cuidados preferidos, do banho ao toque final de brilho.|Choose one scent for the set. Pick your favourites, from your shower to a final touch of shimmer.|Choisis un parfum pour ton ensemble, de la douche à la touche de lumière.')}</p>
 ${scentSelect(family,'routineScent')}
 <div class="build">${[0,5,3,1,2,4,6].map(i=>`<div>${btn('check:'+i,`<span class="box">${selection[i]>=0?ic('tick',15):''}</span>${pic(tile(i,family))}<span>${names(i)}<small>${price(catalogue[i][selection[i]>=0?selection[i]:0][market])}</small></span>`,'','','aria-pressed="'+(selection[i]>=0)+'"')}
 ${catalogue[i].length>1?`<select aria-label="${names(i)}" data-size="${i}">${catalogue[i].map((p,j)=>option(j,p.size,selection[i]===j)).join('')}</select>`:'<small>'+catalogue[i][0].size+'</small>'}</div>`).join('')}</div>
 ${btn('set',addBag()+' · '+price(sum),'btn stretch','',keys.length?'':'disabled')}`
}
function quizView(){
 if(step.length<quiz.length){
 const j=step.length
 return `<p class="label">${qtitle()} · ${j+1} / ${quiz.length}</p>${title(t(quiz[j][0]))}<div class="answers">${quiz[j][1].map(([s,[i]],a)=>btn('answer:'+a,pic('n'+i)+t(s))).join('')}</div>${j?btn('undo',t('Pergunta anterior|Previous question|Question précédente'),'textlink'):''}`
 }
 const scores=scents.map((s,i)=>({i,n:0}))
 step.forEach((v,j)=>quiz[j][1][v][1].forEach((i,r)=>scores[i].n+=[4,3,2][r]))
 const [a,b,c]=scores.sort((a,b)=>b.n-a.n).map(e=>e.i)
 return `<p class="label">${t('A tua fragrância|Your signature scent|Ton parfum')}</p>${title(scents[a].name)}${pic('n'+a,'','wideimg')}<p>${t(mood[a])}</p>${btn('aroma:'+a,details(),'btn stretch')}<h3>${t('Também podes gostar|You may also like|Tu pourrais aussi aimer')}</h3>${[b,c].map(i=>btn('aroma:'+i,pic('n'+i)+scents[i].name,'mini')).join('')}${btn('restart',t('Repetir o teste|Retake quiz|Refaire le test'),'textlink')}`
}
function empty(isBag){
 return `<div class="empty">${ic(isBag?'bag':'heart',44)}<p>${isBag?t('O teu saco ainda está vazio. Escolhe os produtos que queres guardar para Dezembro.|Your bag is empty. Pick your favourites to come back to in December.|Ton sac est vide. Choisis tes soins pour décembre.'):t('Toca no coração de um produto para o guardares aqui.|Tap a product’s heart to save it here.|Touche le cœur sur un produit pour le retrouver ici.')}</p>${btn('collection',details(),'btn')}</div>`
}
function bagView(){
 let sum=0
 const rows=Object.entries(bag).map(([k,qty])=>{
  const [p,i,z]=decode(k),v=catalogue[p][z]
  sum+=v[market]*qty
  return `<div class="bagitem">${productRow(p,i,z)}<div class="qty">
 ${btn('minus:'+k,ic('minus',16),'',t('Diminuir|Decrease|Diminuer'),qty===1?'disabled':'')}<span>${qty}</span>${btn('plus:'+k,ic('add',16),'',t('Aumentar|Increase|Augmenter'),qty>=99?'disabled':'')}${btn('remove:'+k,t('Retirar|Remove|Retirer'),'textlink')}<b>${price(v[market]*qty)}</b></div></div>`
 }).join('')
 return title(bagt())+(rows?rows+`<div class="sum">Subtotal <span>${price(sum)}</span></div><p class="fine">${bagNote()}</p>${btn('wait',join(),'btn stretch')+btn('collection',t('Continuar a explorar|Keep exploring|Continuer à explorer'),'textlink')}`:empty(true))
}
function signup(i){
 if(location.protocol==='file:')return title(join())+'<p>'+dateLabel()+' · '+timePlace()+'</p><a class="btn stretch" href="https://aurora-signature-nine.justkiwi16386.chatgpt.site/#wait">'+t('Abrir inscrição online|Open online signup|Ouvrir l’inscription en ligne')+'</a>' 
 return `<p class="label">Aurora Beauty · Signature Nine</p>${title(t('Lista de espera|Launch waitlist|Liste d’attente'))}<p>${t('Recebe um aviso por email quando a colecção estiver disponível '+(market==='ao'?'em':'no')+'|Get an email when the collection is available in|Reçois un courriel dès que la collection sera disponible '+(market==='ao'?'en':'au'))} ${country(market)}.</p>
 <p class="when">${dateLabel()}<br>${timePlace()}</p>
 <a class="textlink calendar" href="launch.ics" download="Aurora-Beauty.ics">${ic('calendar',17)}${t('Guardar no calendário|Save to calendar|Ajouter au calendrier')}</a>
 <form id="signup"><label>${t('Primeiro nome (opcional)|First name (optional)|Prénom (facultatif)')}<input name="name" autocomplete="given-name" maxlength="64"></label>
 <label>${t('Email|Email|Courriel')}<input name="email" type="email" autocomplete="email" maxlength="254" required placeholder="${t('nome@exemplo.com|name@example.com|nom@exemple.com')}" pattern="[^@ ]+@[^@ ]+[.][^@ ]+"></label>
 <input tabindex="-1" autocomplete="off" type="hidden" name="website">
 <label>${t('Fragrância preferida|Favourite scent|Parfum préféré')}<select name="fragrance">${option('',t('Ainda estou a escolher|Still deciding|Je réfléchis encore'),i===undefined)+scents.map((a,j)=>option(a.id,a.name,i==j)).join('')}</select></label>
 <label class="check"><input type="checkbox" name="consent" required><span>${t('Quero receber o aviso do lançamento e autorizo a Aurora Beauty a guardar os meus dados e as minhas escolhas para esse fim.|I want a launch alert and agree to Aurora Beauty storing my details and picks for that purpose.|Je souhaite être informée du lancement et j’accepte que mes coordonnées et mes choix soient conservés à cette fin.')}</span></label>
 <div class="error" role="alert"></div><button class="btn stretch">${join()}</button><p class="fine">${t('A inscrição é gratuita e não reserva produtos.|Joining is free and does not reserve products.|L’inscription est gratuite et ne réserve aucun produit.')}</p>
 <details><summary>${t('Privacidade|Privacy|Confidentialité')}</summary><p>${privacy()}</p></details></form>`
}
function privacy(){return t('O saco, o idioma e os favoritos ficam neste dispositivo. Ao entrar na lista, partilhas o teu email, o mercado, o idioma, os dados opcionais e as referências dos produtos do saco com a Aurora Beauty para o aviso de lançamento. Podes limpar as preferências locais nas definições do navegador.|Your bag, language and favourites stay on this device. Joining the list shares your email, market, language, optional details and bag product references with Aurora Beauty for the launch notification. Clear local preferences through your browser settings.|Ton sac, ta langue et tes favoris restent sur cet appareil. L’inscription transmet à Aurora Beauty ton courriel, ton marché, ta langue, les renseignements facultatifs et les références du sac pour l’annonce du lancement. Les préférences locales peuvent être effacées dans le navigateur.')}

function faqData(){
 return [
 [t('Quando chega a colecção?|When is launch day?|Quand aura lieu le lancement ?'),dateLabel()+' · '+timePlace()+'. '+t('A abertura das vendas depende da confirmação final de cada produto.|Sales are subject to final product approval.|La vente dépend de la validation finale de chaque produit.')],
 [t('A inscrição garante a compra?|Does joining guarantee a purchase?|L’inscription garantit-elle un achat ?'),t('A lista serve para te avisarmos da abertura das vendas. Não há cobrança nem reserva de stock.|The list is for launch notifications. There is no charge or stock reservation.|La liste sert à annoncer l’ouverture de la vente. Aucun paiement ni aucune réservation de stock.')],
 [t('Em que países estará disponível?|Where will it be available?|Dans quels pays ?'),t('Angola e Canadá. Podes mudar de país no menu para veres os preços em kwanzas ou dólares canadianos. As condições de entrega serão indicadas antes da compra.|Angola and Canada. Use the country menu for prices in kwanza or Canadian dollars. Delivery terms will be shown before purchase.|En Angola et au Canada. Change de pays pour afficher les prix en kwanzas ou en dollars canadiens. Les conditions de livraison seront précisées avant l’achat.')],
 [t('Posso combinar várias fragrâncias?|Can I mix different scents?|Puis-je combiner plusieurs parfums ?'),t('Sim. Podes guardar uma fragrância diferente para cada produto. Para manteres o mesmo aroma, escolhe uma só fragrância ao criar a tua rotina.|Yes. Choose a different scent on each product or use the routine builder to match the whole set.|Oui. Choisis un parfum différent pour chaque soin ou crée une routine avec un seul parfum.')],
 [t('Como posso consultar a composição?|Where can I check ingredients?|Où consulter la composition ?'),t('Consulta a lista de ingredientes no rótulo final antes de usares cada produto. As notas olfactivas descrevem o aroma e as imagens ilustram a colecção.|Check the final label for ingredients before use. Fragrance notes describe the scent and the images illustrate the collection.|Consulte les ingrédients sur l’étiquette définitive avant utilisation. Les notes décrivent le parfum et les images illustrent la collection.')]]
}
function body(view,arg){
 switch(view){
 case 'menu':return mobileMenu()
 case 'apply':return clubApplication()
 case 'letter':return personalLetter()
 case 'applied':return clubThanks()
 case 'region':case 'language':return title(t('País e idioma|Country and language|Pays et langue'))+`<div class="choices"><h3>${t('Loja|Store|Boutique')}</h3>${['ao','ca'].map(m=>btn('market:'+m,flag(m)+country(m)+' · '+currency(m)+(market===m?ic('tick'):' '),'rowlink')).join('')}<h3>${t('Idioma|Language|Langue')}</h3>${['pt','en','fr'].map((l,i)=>btn('lang:'+l,['Português','English','Français'][i]+(lang===l?ic('tick'):''),'rowlink')).join('')}</div>`
 case 'all':case 'search':return title(view==='all'?menuTitle():search())+`<label class="query">${ic('search')}<input id="query" type="search" aria-label="${search()}" placeholder="${t('Produto, fragrância ou nota|Product, scent or note|Produit, parfum ou note')}"></label><div id="results">${assortment()}</div>`
 case 'product':return product(arg)
 case 'quiz':return quizView()
 case 'routine':return routine()
 case 'bag':return bagView()
 case 'faves':return title(love())+(faves.length?faves.map(k=>productRow(...decode(k))).join('')+btn('addlikes',t('Adicionar todos ao saco|Add all to bag|Tout ajouter au sac'),'btn stretch'):empty(false))
 case 'wait':return signup(arg)
 case 'success':return `<div class="empty">${ic('mail',50)}${title(t('Estás na lista!|You’re on the list!|Tu es sur la liste !'))}<p>${t('Guardámos o teu pedido de aviso para o lançamento de Signature Nine.|Your request for a Signature Nine launch notification is saved.|Ta demande d’avis pour le lancement de Signature Nine est enregistrée.')}</p><p>${dateLabel()}<br>${timePlace()}</p><a class="btn" href="launch.ics" download="Aurora-Beauty.ics">${ic('calendar',18)}${t('Guardar no calendário|Save to calendar|Ajouter au calendrier')}</a>${btn('directory',perf(),'textlink')}</div>`
 case 'story':return `<p class="label">Aurora Beauty</p>${title(slogan())}${pic('editorial-angola','Angola','wideimg')}
 <p>${t('Há aromas que nos levam de volta a casa. Para Aurora Solange, a criadora da Aurora Beauty, a manga, a papaia e o coco sabem a tardes no Mussulo. A canela e a baunilha lembram as primeiras manhãs frias do Outono canadiano.|Some scents take us home. For Aurora Solange, the Angolan founder of Aurora Beauty, ripe mango, papaya and coconut bring back afternoons in Mussulo. Cinnamon and vanilla recall the first chilly mornings of a Canadian fall.|Certains parfums nous ramènent chez nous. Pour Aurora Solange, fondatrice angolaise d’Aurora Beauty, la mangue, la papaye et la noix de coco évoquent les après-midi à Mussulo. La cannelle et la vanille rappellent les premiers matins frais de l’automne canadien.')}</p>
 ${pic('editorial-canada',country('ca'),'wideimg')}<p>${t('Dessas memórias nasceram Mussulo Summer e Autumn Sunset. Com outras sete fragrâncias, dão vida à primeira colecção de cuidados corporais da Aurora Beauty. Podes levar a tua preferida do gel de banho até à última gota de óleo.|Those memories inspired Mussulo Summer and Autumn Sunset. Seven more scents complete our first bodycare collection, so you can carry a favourite from your shower gel to the last drop of body oil.|Ces souvenirs ont inspiré Mussulo Summer et Autumn Sunset. Avec sept autres parfums, ils composent la première collection de soins corporels, du gel douche à la dernière goutte d’huile.')}</p>${btn('directory',perf(),'btn stretch')}`
 case 'privacy':return title(t('Privacidade|Privacy|Confidentialité'))+'<p>'+privacy()+'</p>'
 case 'faq':return title(t('Perguntas frequentes|Frequently asked questions|Questions fréquentes'))+faqData().map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')
 }
}
function draw(next,action='push',keep=false){
 const had=panel.open
 if(!had){stack=[];lastFocus=document.activeElement}
 else if(action==='push')stack.push([currentView,panel.scrollTop])
 currentView=next
 const [view,arg]=next.split(':'),scroll=panel.scrollTop,focus=panel.querySelector(':focus')?.dataset.do
 panel.className=view==='product'?'detail':'side'
 panel.innerHTML=`<div class="paneltop">${stack.length?btn('back',ic('left',20),'icon',t('Voltar|Back|Retour')):'<span></span>'}${btn('close',ic('close'),'icon',t('Fechar|Close|Fermer'))}</div><div class="panelbody">${body(view,arg)}</div>`
 clearMenu()
 if(!had){panel.showModal();document.body.classList.add('locked')}
 const el=keep&&focus?panel.querySelector('[data-do="'+focus+'"]'):null
 const dest=el||panel.querySelector(view==='search'?'#query':'#paneltitle')
 if(dest){if(dest.id==='paneltitle')dest.tabIndex=-1;dest.focus({preventScroll:true})}
 panel.scrollTop=keep?scroll:0
}
function closePanel(){
 if(panel.open){panel.close();document.body.classList.remove('locked');if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})}
 stack=[];currentView='';clearMenu()
}
function add(k){bag[k]=Math.min(99,(bag[k]||0)+1)}
function act(key,el){
 const [kind,arg]=key.split(':'),a=+arg
 switch(kind){
 case 'skip':$('#main').setAttribute('tabindex','-1');$('#main').focus();break
 case 'home':case 'club':case 'collection':case 'directory':case 'type':case 'aroma': navigate(kind,a);break
 case 'go': closePanel();$('#'+arg).scrollIntoView({behavior:motion()?'smooth':'instant'});break
 case 'mega':mega(a);break
 case 'close':closePanel();break
 case 'back':{const prev=stack.pop();draw(prev[0],'replace');panel.scrollTop=prev[1];break}
 case 'promo':promo=(promo+3+a)%3;$('#promo').innerHTML=announcement();break
 case 'scroll':{const rail=$('.scentrail'),dx=rail.children[1].offsetLeft-rail.children[0].offsetLeft
 const pos=rail.scrollLeft,to=a===1&&pos+rail.clientWidth>=rail.scrollWidth-2?0:a===-1&&pos<2?rail.scrollWidth:pos+a*dx*2
 rail.scrollTo({left:to,behavior:motion()?'smooth':'instant'});break}
 case 'market':case 'lang':
 if(kind==='market')market=arg;else lang=arg
 save(kind,arg);closePanel();render();break
 case 'quiz':case 'restart':step=[];draw('quiz',kind==='quiz'?'push':'replace');break
 case 'answer':step.push(a);draw('quiz','replace');break
 case 'undo':step.pop();draw('quiz','replace');break
 case 'routine':selection={0:0,1:0,4:0};family=a||0;draw('routine');break
 case 'check':selection[a]=selection[a]>=0?-1:0;draw('routine','replace',true);break
 case 'set':Object.entries(selection).filter(([,z])=>z>=0).forEach(([p,z])=>add(getKey(p,family,z)));update();draw('bag');break
 case 'variant':draw('product:'+arg,'replace',true);break
 case 'photo':$('#mainphoto').src='images/'+arg+'.webp';$('#mainphoto').alt=el.getAttribute('aria-label');all('.thumbs button').forEach(b=>b.classList.toggle('selected',b===el));break
 case 'like':{
 const on=faves.includes(arg)
 faves=on?faves.filter(k=>k!==arg):[arg,...faves]
 update()
 $('#status').textContent=on?t('Retirado dos favoritos|Removed from favourites|Retiré des favoris'):t('Guardado nos favoritos|Saved to favourites|Ajouté aux favoris')
 if(currentView==='faves')draw('faves','replace',true)
 break}
 case 'add':case 'addlikes':if(kind==='add')add(arg);else faves.forEach(add);update();draw('bag');break
 case 'plus':case 'minus':case 'remove':
 if(kind==='plus')add(arg);else if(kind==='remove'||bag[arg]===1)delete bag[arg];else bag[arg]--
 update();draw('bag','replace',true);break
 default:draw(key)
 }
}
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-do]')
 if(!event.target.closest('#mega,[aria-controls=mega]'))clearMenu()
 if(b){if(b.classList.contains('skip'))event.preventDefault();act(b.dataset.do,b)}
 if(event.target===panel){const rect=panel.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closePanel()}
})
panel.addEventListener('cancel',e=>{e.preventDefault();closePanel()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!panel.open){const menuButton=$('[aria-controls=mega][aria-expanded=true]');clearMenu();menuButton?.focus()}
 if(e.key==='ArrowDown'&&e.target.hasAttribute('aria-controls')){
 e.preventDefault();if($('#mega').hidden)mega(+e.target.dataset.do.split(':')[1])
 $('#mega button')?.focus()
 }
})
document.addEventListener('focusin',e=>{if(!e.target.closest('#mega,[aria-controls=mega]'))clearMenu()})
panel.addEventListener('input',e=>{if(e.target.id==='query')$('#results').innerHTML=assortment(e.target.value)})
panel.addEventListener('change',e=>{
 if(e.target.id==='productScent'){
 const [p,i,size]=decode(currentView.split(':')[1]);draw('product:'+getKey(p,+e.target.value,size||0),'replace',true);$('#productScent').focus({preventScroll:true})
 }
 if(e.target.id==='routineScent'){family=+e.target.value;draw('routine','replace',true);$('#routineScent').focus({preventScroll:true})}
 if(e.target.hasAttribute('data-size')){const id=e.target.dataset.size;selection[id]=+e.target.value;draw('routine','replace',true);panel.querySelector('[data-size="'+id+'"]').focus({preventScroll:true})}
})
panel.addEventListener('submit',async e=>{
 e.preventDefault()
 if(e.target.id==='clubForm'){await submitClub(e.target);return}
 const form=e.target
 if(form.id!=='signup')return
 const submit=form.querySelector('button'),error=form.querySelector('.error')
 submit.disabled=true;error.textContent='';submit.textContent=t('A guardar…|Saving…|Enregistrement…')
 const payload={...Object.fromEntries(new FormData(form)),consent:form.elements.consent.checked,market,language:lang,selection:Object.keys(bag)}
 try{
 const result=await fetch('/api/launch',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(12000)})
 if(!result.ok||!(await result.json()).ok)throw Error()
 if(form.isConnected){stack=[];draw('success','replace')}
 }catch{
 error.textContent=t('Não foi possível guardar o pedido. Confirma o email e tenta novamente.|We couldn’t save your request. Check your email address and try again.|Enregistrement impossible. Vérifie ton adresse et réessaie.')
 submit.disabled=false;submit.textContent=join()
 }
})
document.addEventListener('change',event=>{
 const {page,n}=route()
 if(event.target.id==='sortShelf'||event.target.id==='crossGroup'){
 order=$('#sortShelf').value
 const other=$('#crossGroup').value
 $('.shelf').innerHTML=groupShelf(page,n,other===''?-1:Number(other))
}
 if(event.target.id==='jumpGroup')navigate(page,+event.target.value)
})
win.addEventListener('hashchange',showPage)
render()
if(location.hash==='#wait')draw('wait')
setInterval(tick,1000)
setInterval(()=>{if(motion()&&!document.hidden&&!panel.open&&!$('.notice').matches(':hover,:focus-within'))act('promo:1')},7600)

