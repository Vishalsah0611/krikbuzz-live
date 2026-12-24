const {LLM_URL,LLM_KEY,LLM_MODEL}=process.env;
export async function llm(system,user){
  if(!LLM_KEY)return null;
  try{
    const r=await fetch(LLM_URL,{method:'POST',signal:AbortSignal.timeout(4000),
      headers:{authorization:`Bearer ${LLM_KEY}`,'content-type':'application/json'},
      body:JSON.stringify({model:LLM_MODEL,temperature:0.4,max_tokens:60,
        messages:[{role:'system',content:system},{role:'user',content:user}]})});
    return r.ok?(await r.json()).choices[0].message.content.trim():null;
  }catch{return null}
}
