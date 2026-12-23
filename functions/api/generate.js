export async function onRequestPost({request,env}) {
 const json=(data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
 if(!env.AI || !env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length<16) return json({error:"Bind Workers AI as AI and configure ADMIN_PASSWORD (at least 16 characters)."},503);
 if(request.headers.get("Origin")!==new URL(request.url).origin)return json({error:"Invalid origin"},403);
 const supplied=request.headers.get("X-Admin-Password")||"";
 if(supplied.length>1024)return json({error:"Unauthorized"},401);
 const hash=async s=>new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)));
 const a=await hash(supplied),b=await hash(env.ADMIN_PASSWORD);
 let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];
 if(diff)return json({error:"Incorrect administrator password"},401);
 try{
 const raw=await request.text();if(raw.length>16000)return json({error:"Request too large"},413);
 const {profile,task,brief}=JSON.parse(raw);
 const result=await env.AI.run("@cf/meta/llama-3.1-8b-instruct",{max_tokens:1200,messages:[{role:"system",content:"Act as a professional advertising director. Give specific actionable outputs. Never invent product claims, testimonials, research or performance. Label hypotheses."},{role:"user",content:JSON.stringify({profile,task,brief})}]});
 return json({text:result.response||"No text returned"});
 }catch{return json({error:"Workers AI generation failed or quota unavailable."},503)}
}
