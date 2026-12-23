export async function onRequestPost({request,env}) {
 const json=(data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
 if(!env.OPENROUTER_API_KEY || !env.OWNER_EMAIL) return json({error:"Configure OPENROUTER_API_KEY and OWNER_EMAIL, and protect the site with Cloudflare Access."},503);
 // Cloudflare Access must protect every hostname serving this project.
 if(request.headers.get("Cf-Access-Authenticated-User-Email")!==env.OWNER_EMAIL) return json({error:"Owner access required"},403);
 if(request.headers.get("Origin")!==new URL(request.url).origin) return json({error:"Invalid origin"},403);
 try {
 const raw=await request.text(); if(raw.length>16000)return json({error:"Request too large"},413);
 const {profile,task,brief}=JSON.parse(raw);
 const models=(env.FREE_MODELS||"openrouter/free").split(",").map(x=>x.trim()).filter(x=>x==="openrouter/free"||x.endsWith(":free"));
 for(const model of models.slice(0,4)){
 const r=await fetch("https://openrouter.ai/api/v1/chat/completions",{method:"POST",headers:{Authorization:"Bearer "+env.OPENROUTER_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({model,max_tokens:1800,messages:[{role:"system",content:"You are a professional marketing director. Produce actionable, specific outputs. Never invent product claims, research findings, testimonials or campaign performance. Clearly label hypotheses. Use the supplied brand data."},{role:"user",content:JSON.stringify({profile,task,brief})}]})});
 if(r.ok){const d=await r.json();const text=d.choices?.[0]?.message?.content;if(text)return json({text,model:d.model});}
 }
 return json({error:"Free models unavailable. No paid fallback used."},503);
 }catch{return json({error:"Generation failed."},400);}
}
