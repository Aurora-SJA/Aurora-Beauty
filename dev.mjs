import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {join,applyToClub} from './dist/server/index.js'
import {readFileSync} from 'node:fs'
import {extname,resolve} from 'node:path'
const db = new DatabaseSync('local.sqlite')
db.exec(readFileSync('drizzle/0000_release.sql','utf8'))
db.exec(readFileSync('drizzle/0001_social_club.sql','utf8'))
const binding={prepare(sql){return {bind(...args){return {run(){db.prepare(sql).run(...args);return {success:true}}}}}}}
const root=resolve('dist/client')
const types={'.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff':'font/woff','.html':'text/html; charset=utf-8','.svg':'image/svg+xml'}
const i=process.argv.indexOf('--port')
const port=Number(i>=0?process.argv[i+1]:(process.env.PORT||5173))
createServer(async (req,res)=>{
 try{
 const url=new URL(req.url,'http://'+req.headers.host)
 if(['/api/launch','/api/club'].includes(url.pathname)){
 const h=new Headers(req.headers)
 let body=''
 for await (const buffer of req){ body+=buffer;if(body.length>18000){res.writeHead(413);res.end();return} }
 const origin=h.get('origin')
 if(!origin||![req.headers.host,req.headers['x-forwarded-host']].includes(new URL(origin).host)){res.writeHead(403);res.end();return}
 const r=await (url.pathname==='/api/club'?applyToClub:join)(new Request(origin+url.pathname,{method:req.method,headers:h,body}),binding)
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(await r.text());return
 }
 const path=resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname))
 if(!path.startsWith(root+'/'))throw Error()
 const file=readFileSync(path)
 res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'})
 res.end(file)
 }catch{res.writeHead(404);res.end()}
}).listen(port,'127.0.0.1',()=>console.log( 'Local: http://127.0.0.1:'+port))

