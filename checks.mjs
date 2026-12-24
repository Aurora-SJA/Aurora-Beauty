import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {runInNewContext} from 'node:vm'
import {join,applyToClub} from './dist/server/index.js'
const source = ['catalogue','club','boutique','app'].map(x=>readFileSync('dist/client/'+x+'.js','utf8')).join('\n')
const dom=new Map()
const select=id=>{if(!dom.has(id))dom.set(id,{dataset:{},querySelector(){return null},addEventListener(){},focus(){},matches(){return false},showModal(){this.open=true},close(){this.open=false},setAttribute(){},getAttribute(){return null}});return dom.get(id)}
const document={documentElement:{},body:{classList:{add(){},remove(){}}},querySelector:select,querySelectorAll:()=>[],addEventListener(){}}
const context={location:{protocol:"https:",hash:""},document,window:{addEventListener(){},scrollTo(){}},setInterval(){},assert,console,verify(html){assert(html);assert(!/undefined|NaN|[Rr]itual|[Bb]ruma/.test(html));for(const m of html.matchAll(/src="(images\/[^"]+)"/g))assert(existsSync('dist/client/'+m[1]),m[1])}}
test('Angola, Canada, three languages, all size and fragrance combinations, calendar and interactive content',()=>{
runInNewContext(source+`
assert.equal(new Date(launchISO).toISOString(),'2027-12-15T09:00:00.000Z')
assert.equal(catalogue.length,7);assert.equal(scents.length,9)
assert.equal(catalogue.flat().length*scents.length,90)
assert.equal(price(20000),'20.000 Kz')
for(market of ['ao','ca'])for(lang of ['pt','en','fr']){
 render();verify(app.innerHTML)
 for(const k of ['search','menu','all','region','language','bag','quiz','faves','routine','story','wait','privacy','faq','success','apply','letter','applied'])verify(body(k))
 catalogue.forEach((c,p)=>{verify(product(String(p)));c.forEach((o,z)=>scents.forEach((s,i)=>{
 const page=product(getKey(p,i,z));verify(page);assert(page.includes('id="mainphoto" alt="'+itemName(p,i)+'" src="images/looks/'+p+'-'+i+'.webp"'))
 assert(productRow(p,i,z).includes('images/looks/'+p+'-'+i+'.webp'))
 assert(page.includes(price(o[market])));assert(page.includes(s.name));assert(page.includes(o.size))}))})
 for(const page of ['#/collection','#/directory','#/club',...productIds.map(id=>'#/type/'+id),...scents.map(s=>'#/aroma/'+s.id)]){
 location.hash=page;showPage();verify(app.innerHTML)
 const count=app.innerHTML.split('class="shelfCard"').length-1
 if(page.includes('/type/'))assert.equal(count,9)
 if(page.includes('/aroma/'))assert.equal(count,7)
 if(page.includes('/club'))assert(app.innerHTML.includes('data-do="apply"'))
}
location.hash='';showPage()
for(const j of [0,1]){mega(j);verify($('#mega').innerHTML)}
for(const p of catalogue.keys())for(const i of scents.keys()){
 for(const [axis,n,m] of [['type',p,i],['aroma',i,p]]){
 const choices=groupShelf(axis,n,m)
 assert(choices.includes('images/looks/'+p+'-'+i+'.webp'))
 assert.equal(choices.split('class="shelfCard"').length,2)
 }
}
assert.equal(scents[7].name,'Chocolate Obsession')
assert.equal(catalogue[6][0].ca,35);assert.equal(catalogue[6][0].ao,15000)
assert.equal(catalogue[6][0].size,'150 mL')
assert(assortment('body mist mango').includes('product:6-1-0'))
assert(assortment('chocolate obsession').includes('product:6-7-0'))
 for(let i=0;i<64;i++){step=[i%4,Math.floor(i/4)%4,Math.floor(i/16)];verify(quizView())}
 step=[]
}
market='ao';lang='pt'
act('product:0');act('variant:0-1-1');act('like:0-1-1');act('add:0-1-1');act('plus:0-1-1')
assert(bagView().includes('70.000 Kz'));assert.equal(faves[0],'0-1-1')
act('market:ca');assert(bagView().includes('$130 CAD'));act('minus:0-1-1');act('remove:0-1-1')
act('routine:6');act('set');assert.equal(Object.keys(bag).length,3);assert(bagView().includes('$113 CAD'))
assert(assortment('locao').includes('Loção'));assert(assortment('manga').includes('Mussulo'))
`,context)
})
test('Real schema, consent, same-origin, variant bounds, unique addresses by market and failure state',async()=>{
const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_release.sql','utf8'))
const binding={prepare(sql){return {bind(...args){return {run(){db.prepare(sql).run(...args);return {success:true}}}}}}}
assert.deepEqual(JSON.parse(readFileSync('dist/server/wrangler.json')).assets.run_worker_first,['/api/launch','/api/club'])
const seed={name:'',market:'ao',language:'pt',selection:['0-0-1','1-1-0'],email:'test@example.invalid',fragrance:'birthday-cake',consent:true}
const go=async (patch={},origin='https://aurora.invalid',env=binding)=>(await join(new Request('https://aurora.invalid/api/launch',{method:'POST',headers:{'Content-Type':'application/json',origin},body:JSON.stringify({...seed,...patch})}),env)).status
assert.equal(await go({consent:false}),400);assert.equal(await go({},'https://x.invalid'),403)
assert.equal(await go({selection:['2-0-1']}),400);assert.equal(await go({email:'x'}),400)
assert.equal(await go({fragrance:'chocolate-obsession',selection:['6-1-0']}),200);assert.equal(await go(),200);assert.equal(await go({market:'ca'}),200)
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM launch_list').get().n,2)
assert.equal(await go({},'https://aurora.invalid',null),503);db.exec(readFileSync('drizzle/0001_social_club.sql','utf8'))
const club={...seed,name:'Sample',adult:true,city:'Luanda',country:'Angola',motivation:'A private application check.',support:['share'],interests:['beauty','aurora']}
const send=async(p={})=>(await applyToClub(new Request('https://aurora.invalid/api/club',{method:'POST',headers:{'Content-Type':'application/json',origin:'https://aurora.invalid'},body:JSON.stringify({...club,...p})}),binding)).status
assert.equal(await send({adult:false}),400);assert.equal(await send({consent:false}),400)
assert.equal(await send({motivation:''}),400)
assert.equal(await send(),200);assert.equal(await send(),200)
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM agc_applications').get().n,1)
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM launch_list').get().n,2)
db.close()
})

