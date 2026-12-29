// Optional Cloudflare Worker + D1: persistent real guest tap total.
// No contact details, email, IP or user profiles are stored. Each tap ID is idempotent.
const validId = id => typeof id === 'string' && /^[a-zA-Z0-9-]{12,90}$/.test(id);
export default {
  async fetch(request, env) {
    const origin=request.headers.get('Origin');
    const allowed=(env.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
    const cors = origin && allowed.includes(origin) ? {
      'Access-Control-Allow-Origin':origin,'Vary':'Origin',
      'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'3600'
    } : {};
    const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json','Cache-Control':'no-store'}});
    if(origin&&!allowed.includes(origin))return reply({error:'Origin not allowed'},403);
    if(new URL(request.url).pathname.replace(/\/$/,'')!=='/reactions')return reply({error:'Not found'},404);
    if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
    if(!['GET','POST'].includes(request.method))return reply({error:'Method not allowed'},405);
    try{
      if(request.method==='POST'){
        if(!origin||!allowed.includes(origin))return reply({error:'Origin required'},403);
        if(!request.headers.get('Content-Type')?.includes('application/json'))return reply({error:'JSON required'},415);
        if(Number(request.headers.get('Content-Length')||0)>4096)return reply({error:'Too large'},413);
        const body=await request.text();
        if(body.length>4096)return reply({error:'Too large'},413);
        let input;try{input=JSON.parse(body)}catch{return reply({error:'Invalid JSON'},400)}
        if(!Array.isArray(input.ids)||input.ids.length<1||input.ids.length>32||!input.ids.every(validId))return reply({error:'Invalid IDs'},400);
        const statements=[...new Set(input.ids)].map(id=>env.DB.prepare('INSERT OR IGNORE INTO reactions (id) VALUES (?)').bind(id));
        await env.DB.batch(statements);
      }
      const row=await env.DB.prepare('SELECT COUNT(*) AS total FROM reactions').first();
      return reply({total:Number(row?.total||0)});
    }catch{return reply({error:'Storage unavailable'},503)}
  }
};
