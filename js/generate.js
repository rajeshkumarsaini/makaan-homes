// Builds an illustrative plan for a listing found by search, from its bedrooms, bathrooms, size and type.
// This is never the home's real floor plan, and the page says so.
import {PLANS,level,stats} from './plans.js';import {LOOKS} from './looks.js';import {STYLES} from './styles.js';
const FLATS=['t_flat1','t_flat2','regalia','falcon','royce','aurellia','penthouse','falconph','callista','grand'],HOUSES=['t_cottage','ohara','stclair','foxchapel','franklin','shorthills','marshall','sewickley','rumson','alpine'];
const FLAT=[['stone','timber'],['white','timber'],['brick','black'],['timber','white'],['whiteboard','black']],GABLE=[['brick','dark'],['whiteboard','black'],['shingle','white'],['fieldstone','dark'],['white','black']];
const WOODS=['#a8794f','#7a5638','#b98d60','#6f4a30'],ACC=['#7c2f2a','#27474e','#24382b','#2f4d6b','#6b3a1f','#3d2a4a','#8a6a2c','#1f4a3f'],ST=Object.keys(STYLES);
// n is the home's place in the results: neighbours get a different style, layout, front and orientation.
export function makeHome({id,beds,baths,sqft,flat,pool,n=0,used=new Map()}){
  let sd=7;for(const c of String(id))sd=(sd*31+c.charCodeAt(0))>>>0;
  const want=Math.max(1,beds||3),area=sqft||[0,700,1100,1800,2600,3600,4600][Math.min(6,want)];
  const base=(flat?FLATS:HOUSES).map((k,i)=>{const s=stats(k,!flat);return{k,s,c:Math.abs(s.beds-want)*2.4+Math.abs((s.baths+s.half*.5)-(baths||s.baths))*.6+Math.max(0,Math.abs(Math.log(area/s.area))-.3)*9+Math.abs(Math.log(area/s.area))+(used.get(k)||0)*1.7+((sd>>i)%7)*.01}}).sort((a,b)=>a.c-b.c);
  for(const b of base){const s0=Math.max(.74,Math.min(1.5,Math.sqrt(area/b.s.area)));
    for(const k of [s0,s0*1.03,s0*.97,s0*1.06,s0*1.1,1]){const q=v=>Math.round(v*k),flip=(n+(used.get(b.k)||0))%2===1,W=Math.max(...PLANS[b.k].flatMap(L=>L.map(r=>q(r[2]+r[4])))),X=(x,w)=>flip?W-x-w:x;
      const plan=PLANS[b.k].map(L=>L.map(([nm,t,x,y,w,d])=>{const a=q(x),v=q(x+w)-a;return[nm,t,X(a,v),q(y),v,q(y+d)-q(y)]}));
      if(plan.some((L,f)=>{const v=level(L,{house:!flat,floor:f});return v.lost.length||v.overlaps||v.rooms.some(r=>r.w<4||r.d<4)}))continue;
      const o=LOOKS[b.k],R=a=>a.map(([x,y,w,d,...z])=>{const p=q(x),v=q(x+w)-p;return[X(p,v),y===-.01?y:q(y),v,q(y+d)-q(y),...z]}),L={...o,style:ST[(n*3+(sd%2)*0)%ST.length],wood:WOODS[sd%4],accent:ACC[(n*5+3)%ACC.length],trees:n};
      if(!flat){const F=o.roof==='gable'?GABLE:FLAT,f=F[(n+(o.roof==='gable'?0:1))%F.length];L.facade=f[0];L.trim=f[1];L.lot=R([o.lot])[0];L.pool=R(o.pool);if(o.spa)L.spa=R([o.spa])[0];if(o.pergola)L.pergola=n%3===2?null:R([o.pergola])[0];if(o.fire)L.fire=n%2?null:[X(q(o.fire[0]),0),q(o.fire[1])];if(o.gables)L.gables=o.gables.map(R);L.river=0;L.parterre=0;if(!pool){L.pool=[];L.spa=null}}
      PLANS[id]=plan;LOOKS[id]=L;const s=stats(id,!flat);used.set(b.k,(used.get(b.k)||0)+1);return{from:b.k,scale:k,style:L.style,beds:s.beds,baths:s.baths,area:s.area}}}
  return null}
