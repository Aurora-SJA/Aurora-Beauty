const slugs=['vanilla-affair','mussulo-summer','midnight-in-luanda','birthday-cake','autumn-sunset','peach-please','snow-angel','chocolate-obsession','canadian-crush']
const respond=(status=200)=>Response.json({ok:status===200},{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
export async function join(req,db){
  if(req.method!=='POST')return respond(405)
  if(req.headers.get('Origin')!==new URL(req.url).origin)return respond(403)
  if(!req.headers.get('Content-Type')?.startsWith('application/json'))return respond(415)
  if(Number(req.headers.get('Content-Length')||0)>8000)return respond(413)
  const data=await req.json().catch(()=>null)
  if(!data||data.consent!==true||data.website)return respond(400)
  const {market,language,fragrance,selection}=data
  const name=typeof data.name==='string'?data.name.trim():''
  const email=typeof data.email==='string'?data.email.trim().toLowerCase():''
  if(!['ao','ca'].includes(market)||!['pt','en','fr'].includes(language)||!(fragrance===''||slugs.includes(fragrance))||name.length>64||email.length>254||
    !/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(email)||/[<>\x00-\x1F]/.test(name))return respond(400)
  if(!Array.isArray(selection)||selection.length>90||selection.some(k=>typeof k!=='string'||!/^[0-6]-[0-8]-[01]$/.test(k)||k[4]==='1'&&![0,1,5].includes(+k[0])))return respond(400)
  try{
    const r=await db.prepare("INSERT INTO launch_list (id,email,first_name,market,language,fragrance,selection,consent_version,joined_at) VALUES (?,?,?,?,?,?,?,?,?) ON CONFLICT(email,market) DO NOTHING")
     .bind(crypto.randomUUID(),email,name,market,language,fragrance,JSON.stringify([...new Set(selection)]),'signature-dec27-v1',new Date().toISOString()).run()
    return respond(r.success?200:503)
  }catch{return respond(503)}
}
export async function applyToClub(req,db){
 if(req.method!=='POST')return respond(405)
 if(req.headers.get('Origin')!==new URL(req.url).origin)return respond(403)
 if(!req.headers.get('Content-Type')?.startsWith('application/json'))return respond(415)
 if(Number(req.headers.get('Content-Length')||0)>18000)return respond(413)
 const d=await req.json().catch(()=>null)
 if(!d||d.website||d.adult!==true||d.consent!==true)return respond(400)
 const clean=k=>typeof d[k]==='string'?d[k].trim():''
 const name=clean('name'),email=clean('email').toLowerCase(),city=clean('city'),country=clean('country'),motivation=clean('motivation'),contribution=clean('contribution')
 const social=Object.fromEntries(['instagram','tiktok','youtube','other'].map(k=>[k,clean(k)]))
 const allowed=(v,keys)=>Array.isArray(v)&&v.length<=keys.length&&v.every(x=>keys.includes(x))
 if(!['ao','ca'].includes(d.market)||!['pt','en','fr'].includes(d.language)||name.length<2||name.length>90||email.length>254||!/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(email)||city.length<2||city.length>100||!country||country.length>80||motivation.length<20||motivation.length>1500||contribution.length>1000||
 Object.values(social).some(val=>val.length>180)||!allowed(d.support,['share','create','feedback','friends','shop','other'])||!allowed(d.interests,['beauty','travel','art','friends','aurora','culture']))return respond(400)
 try{
 const result=await db.prepare('INSERT INTO agc_applications (id,created_at,email,full_name,city,country,storefront,language,social_profiles,support_activities,club_interests,motivation,contribution,consent_version) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(email) DO NOTHING')
 .bind(crypto.randomUUID(),new Date().toISOString(),email,name,city,country,d.market,d.language,JSON.stringify(social),JSON.stringify(d.support),JSON.stringify(d.interests),motivation,contribution,'agc-adult-application-v1').run()
 return respond(result.success?200:503)
 }catch{return respond(503)}
}
export default {fetch(req,env){
 const url=new URL(req.url)
 if(url.pathname==='/api/club')return applyToClub(req,env.DB)
 if(url.pathname==='/api/launch')return join(req,env.DB)
 return env.ASSETS.fetch(req)
}}
