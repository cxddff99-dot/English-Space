const fs=require('fs'),assert=require('node:assert')
const script=fs.readFileSync(__dirname+'/../cloudflare/Lex_Worker_3.1.3.txt','utf8')
let seen313=false
const main=new Function('fetch',script.replace('export default','return'))(async(url,params)=>{
 if(url.includes('siteverify'))return Response.json({success:true,hostname:'cxddff99-dot.github.io',action:'lex_chat'})
 const {messages,stream}=JSON.parse(params.body)
 assert(messages[0].role==='system')
 if(messages[0].content.includes('адаптированных рассказов')){
  assert(messages[0].content.includes('newWords'));seen313=true
 }
 if(stream)return new Response('data: '+JSON.stringify({choices:[{delta:{content:'{"edits":[]}'}}]})+'\n\ndata: [DONE]\n\n',{headers:{'Content-Type':'text/event-stream'}})
 return Response.json({choices:[{message:{content:'test'}}]})
})
;(async()=>{
 const go=(d)=>main.fetch(new Request('https://example.org/lex',{method:'POST',headers:{Origin:'https://cxddff99-dot.github.io','Content-Type':'application/json'},body:JSON.stringify(d)}),{PLUSVIBE_API_KEY:'sk-pv-test',TURNSTILE_SITE_KEY:'demo',TURNSTILE_SECRET:'local'})
 assert((await (await go({check:true})).json()).tasks31)
 for(const task of ['generate','correct','writing',undefined]){
 const r=await go({question:'Test',lesson:'{}',task,token:'ok',stream:true})
 const t=await r.text();assert(t.includes('"done":true'),t)
 }
 assert(seen313)
 console.log('Worker: 4 mock streams OK')
})()
