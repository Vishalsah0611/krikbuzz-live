export const BUCKETS=['0-5','6-10','11+'];
export const bucketOf=r=>r<=5?'0-5':r<=10?'6-10':'11+';
export const points=(pick,runs)=>{const d=Math.abs(BUCKETS.indexOf(pick)-BUCKETS.indexOf(bucketOf(runs)));return d===0?10:d===1?3:0};
export const overs=legal=>`${Math.floor(legal/6)}.${legal%6}`;
const BAT=['Rohit','Gill','Kohli','Iyer','Rahul','Pandya','Jadeja','Axar','Kuldeep','Bumrah','Siraj'];
const AUS=['Head','Warner','Marsh','Smith','Labuschagne','Maxwell','Carey','Cummins','Starc','Zampa','Hazlewood'];
const BOWL=[['Starc','Cummins','Hazlewood','Zampa','Maxwell'],['Bumrah','Siraj','Jadeja','Kuldeep','Axar']];
const OUT=['W','0','1','1','1','2','4','6','0','1','wd'];
const fresh=(loop,innings,target=null)=>({loop,innings,target,runs:0,wickets:0,legal:0,striker:0,non:1,next:2});
// next ball from previous ball (null = first ever)
export function nextBall(p,rand=Math.random){
  let s=p?{...p}:fresh(1,1);
  if(p?.inningsOver) s=p.innings===1?fresh(p.loop,2,p.runs+1):fresh(p.loop+1,1);
  const over=Math.floor(s.legal/6)+1, o=OUT[Math.floor(rand()*OUT.length)];
  const wide=o==='wd', wicket=o==='W', r=wide?1:wicket?0:Number(o);
  const batter=(s.innings===1?BAT:AUS)[s.striker], bowler=BOWL[s.innings-1][(over-1)%5];
  const b={...s,over,batter,bowler,runsOnBall:r,batRuns:wide?0:r,wicket,wide};
  b.runs+=r; if(!wide)b.legal++;
  if(wicket){b.wickets++;b.striker=b.next++;}
  if(!wide&&r%2)[b.striker,b.non]=[b.non,b.striker];
  if(!wide&&b.legal%6===0)[b.striker,b.non]=[b.non,b.striker];
  b.overs=overs(b.legal); b.runRate=b.legal?+(b.runs*6/b.legal).toFixed(2):0;
  b.inningsOver=b.wickets===10||b.legal===120||(b.target!==null&&b.runs>=b.target);
  b.overDone=b.inningsOver||(!wide&&b.legal%6===0);
  b.commentary=`${bowler} to ${batter}: ${wicket?'OUT!':wide?'wide':r+' run(s)'}`;
  return b;
}
