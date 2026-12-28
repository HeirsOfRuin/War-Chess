// node sim/check-armoury.js: the shared stock of shots, rule by rule
const R=require('../src/war.js');const {T,sq,TER}=R;let ok=0,bad=0;const c=(x,m)=>{x?ok++:(bad++,console.log('FAIL',m))};
const rl={...R.DEFAULT_RULES,...R.V04,stock:2,armies:['ROM','ENG']};
const mk=(l,t=[])=>{const b=new Int8Array(100),tt=new Int8Array(100);for(const [q,x] of l)b[q]=x;for(const [q,x] of t)tt[q]=x;return R.newState(b,tt,0,rl)};
let s=mk([[0,T.C],[11,T.LG],[13,T.SC],[31,T.LG+R.SIDE],[99,T.C+R.SIDE],[63,T.LB+R.SIDE],[65,T.LB+R.SIDE],[95,T.BM+R.SIDE]]);
const sh=(s)=>R.genMoves(s,rl).filter(m=>m.k==='s');c(s.sup.join()==='2,2','starts full');c(sh(s).some(m=>m.f===11)&&sh(s).some(m=>m.f===13),'both can shoot');
let n=R.play(s,sh(s).find(m=>m.f===11),rl);c(n.sup.join()==='1,2'&&s.sup.join()==='2,2','a pilum takes one, only from its side, and the old state is whole');
n.side=0;let n2=R.play(n,sh(n).find(m=>m.f===13),rl);c(n2.sup[0]===0,'a bolt takes one');n2.side=0;c(!sh(n2).length,'none left: nobody shoots, throws or fires');
s=mk([[0,T.C],[12,T.SC],[99,T.C+R.SIDE]]);s.sup=[0,2];const nx=R.play(s,R.genMoves(s,rl).find(m=>m.f===12&&m.to===11),rl);c(nx.sup[0]===0,'beside the Commander nothing comes back');
s=mk([[0,T.C],[42,T.SC],[99,T.C+R.SIDE]],[[54,TER.CART]]);s.sup=[0,2];const ny=R.play(s,R.genMoves(s,rl).find(m=>m.f===42&&m.to===43),rl);c(ny.sup[0]===2,'a cart gives three, never past the start');
{const r2={...rl,pilumCost:2,boltCost:2};let q=mk([[0,T.C],[11,T.LG],[13,T.SC],[31,T.LG+R.SIDE],[99,T.C+R.SIDE]]);const g=(x)=>R.genMoves(x,r2).filter(m=>m.k==='s');const y=R.play(q,g(q).find(m=>m.f===11),r2);c(y.sup[0]===0,'a pilum at two beads takes two');q.sup=[1,2];c(!g(q).length,'one bead is not enough for a pilum or a bolt at two');}
console.log(ok,'passed',bad,'failed');
if (bad) process.exit(1);
