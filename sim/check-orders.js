// node sim/check-orders.js: the standing orders of a campaign battle's enemy (src/orders.js), order by order
const R=require('../src/war.js'),S=require('../src/setup.js'),{ORDERS,brief}=require('../src/orders.js'),{MIXES}=require('../src/mixes.js'),{CAMPAIGNS,battleOf,ambushOf}=require('../src/campaign.js');const {T}=R;
let ok=0,bad=0;const c=(x,m)=>{x?ok++:(bad++,console.log('FAIL',m))};const E=32;
const rl=(b)=>({...R.DEFAULT_RULES,...R.V04,advance:3,stock:10,pilumCost:2,armies:[b.army||'CAR',b.foe],map:b.map,mixed:true,ambush:ambushOf(b)});
const mk=(id,l)=>{const bt=battleOf(id),b=new Int8Array(100);for(const [q,x] of l)b[q]=x;return R.newState(b,S.mapTerrain(rl(bt)),1,rl(bt))};
for(const [id,O] of Object.entries(ORDERS)){const bt=battleOf(id);c(!!bt,id+' is a battle');const men=new Set(Object.values(MIXES[bt.foe].units).map(u=>u[0]));
 for(const o of O.list)for(const k of o.men)c(men.has(T[k]),id+': '+k+' is in that army');}
const q=(f,to)=>({k:'m',f,to});
{let s=mk('cannae',[[4,T.C],[94,T.C+E],[74,T.LG+E],[84,T.LG+E],[70,T.EQ+E],[42,T.NU],[1,T.GA]]);let w=brief(s,1,ORDERS.cannae,false);
 c(w(q(74,64))>0&&w(q(74,84))===0-w(q(74,64))||w(q(64,74))===0,'the column is paid to go on');c(w({k:'m',f:74,to:84})<=0,'and charged for a step back');c(w(q(84,83))===0,'a step along the line is nothing');
 c(w(q(84,73))>w(q(74,64)),'the men behind are paid more, so it stays packed');{const s2=mk('cannae',[[4,T.C],[94,T.C+E],[74,T.LG+E],[76,T.AX+E]]),v=brief(s2,1,ORDERS.cannae,false);c(v(q(74,64))===2*v(q(76,66)),'the legions are paid twice what the allies are');}c(w(q(84,73))>0&&w(q(70,60))<0,'the horse keep their place on the wing');c(w({k:'x',f:74,to:84})<0,'changing places for nothing costs');
 s.w[74]=1;c(brief(s,1,ORDERS.cannae,false)({k:'x',f:74,to:84})===0,'relieving a wounded man does not');c(w({k:'s',f:74,to:54})===0,'orders say nothing of pila: the bot weighs those');c(w(q(94,84))===0,'the Commander has no orders');}
{const s=mk('trebia',[[4,T.C],[94,T.C+E],[69,T.LG+E]]),w=brief(s,1,ORDERS.trebia,true);const f=[...s.t].map((t,i)=>t===R.TER.FORD?i:-1).filter(i=>i>=0);c(w(q(69,68))>0,'by the ford, not up to the bank: '+f);}
{const s=mk('trasimene',[[4,T.C],[94,T.C+E],[74,T.LG+E],[64,T.LG+E],[24,T.LG+E]]),a=brief(s,1,ORDERS.trasimene,true),b=brief(s,1,ORDERS.trasimene,false);c(a(q(64,54))>0,'on the march while nobody knows');c(b(q(24,14))>0&&b(q(64,54))===0,'when the woods empty the head cuts its way on and the rest turn and fight');}
{const s=mk('zama',[[4,T.C],[94,T.C+E],[74,T.LG+E],[70,T.NU+E],[40,T.NU]]);let w=brief(s,1,ORDERS.zama,false);c(w(q(74,64))<0,'the line stands for the elephants');c(w(q(70,60))>0,'while the horse go out');s.ply=30;c(brief(s,1,ORDERS.zama,false)(q(74,64))>0,'then it goes in');s.ply=70;c(brief(s,1,ORDERS.zama,false)(q(70,60))>0,'and the horse come round behind');}
console.log(ok,'passed',bad,'failed');if(bad)process.exit(1);
