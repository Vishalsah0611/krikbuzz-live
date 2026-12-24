import assert from 'node:assert'; import WebSocket from 'ws';
const base=process.env.BASE_URL||'http://localhost:3000';
const api=async(path,body,token)=>{
  const r=await fetch(base+path,{method:body?'POST':'GET',headers:{'content-type':'application/json',...(token&&{authorization:'Bearer '+token})},body:body&&JSON.stringify(body)});
  return {s:r.status,d:await r.json()};
};
const ok=name=>console.log('PASS',name);
assert.equal((await api('/api/health')).d.status,'ok');ok('health');
const email=`t${Date.now()}@x.com`;
const {s,d}=await api('/api/auth/signup',{email,password:'secret123',name:'Test'});
assert.equal(s,201);assert.equal((await api('/api/auth/login',{email,password:'secret123'})).s,200);ok('auth');
const m='/api/matches/demo/', t=d.token;
assert.equal((await api(m+'simulate',{},t)).s,403);ok('fan cannot simulate');
const last=(await api('/api/matches')).d.matches[0].score;
const next={innings:last?.innings||1,over:(last?.over||0)+2,bucket:'6-10'};
if(next.over<=20){assert.equal((await api(m+'predictions',next,t)).s,201);assert.equal((await api(m+'predictions',next,t)).s,409);ok('no double prediction');}
for(let i=0;i<5;i++)assert.equal((await api(m+'chat',{text:'go india'},t)).s,201);
assert.equal((await api(m+'chat',{text:'one more'},t)).s,429);ok('rate limit');
assert.ok((await api(m+'ask',{question:'Who is the top scorer?'},t)).d.answer);ok('ask');
const listen=(since,n)=>new Promise((res,rej)=>{
  const ws=new WebSocket(base.replace('http','ws')+`/ws?matchId=demo&since=${since}`), got=[];
  setTimeout(()=>rej(new Error('timeout')),30000).unref();
  ws.on('message',x=>{const b=JSON.parse(x);if(b.type!=='ball')return;got.push(b.seq);if(got.length===n){ws.close();res(got)}});
});
const from=(await api('/api/matches')).d.matches[0].score?.seq||0;
const all=await Promise.all(Array.from({length:50},()=>listen(from,4)));
for(const g of all)assert.deepEqual(g,[from+1,from+2,from+3,from+4]);ok('50 clients, same balls in order');
const again=await listen(from,6);assert.deepEqual(again,[1,2,3,4,5,6].map(i=>from+i));ok('reconnect replay');
process.exit(0);
