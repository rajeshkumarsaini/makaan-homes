// Floor plans in whole feet. Each room: [name, type, x, y, width, depth].
// y = 0 is the garden / view side. Terraces have negative y.
export const PLANS = {
 // Falcon View: traced from the developer's published plans. Entry level of the penthouse only; its upper level is illustrative.
 falconph:[[
  ['Bedroom 5','bed',0,5,16,18],['Bath 5','bath',0,23,16,6],['Stair','stair',16,5,7,13],['Stair hall','hall',16,18,7,5],['Store','utility',16,23,12,6],['Dining','dining',23,5,17,18],['Bar','bar',28,-7,12,12],['Powder room','powder',31,-12,5,5],
  ['Living room','living',40,0,17,23],['Bedroom 4','bed',57,0,12,16],['Passage','hall',57,16,5,7],['Bath 4','bath',62,16,7,9],['Kitchen','kitchen',28,23,21,12],['Foyer','foyer',49,23,8,12],['Small store','utility',57,23,5,6],
  ['Utility','utility',32,35,8,7],['Servant room','utility',40,35,9,7],['Staff bath','bath',26,37,6,5],['Dry balcony','terrace',22,29,6,8],['Private terrace','terrace',0,-9,28,14],['Service terrace','terrace',21,-18,7,9],['Deck','terrace',40,-7,26,7],['Bar balcony','terrace',36,-12,13,5]],[
  ['Bedroom 2','bed',0,5,16,18],['Bath 2','bath',0,23,16,6],['Stair','stair',16,5,7,13],['Family lounge','living',23,5,18,13],['Upper gallery','hall',16,18,25,5],['Master bedroom','bed',41,0,16,18],['Master bath','bath',41,18,8,10],['Dressing room','closet',49,18,8,10],
  ['Bath 3','bath',16,23,8,9],['Bedroom 3','bed',24,23,14,12],['Roof terrace','terrace',28,-7,12,12]]],
 falcon:[[
  ['Master bedroom','bed',0,0,13,18],['Dressing room','closet',0,18,8,6],['Master bath','bath',0,24,8,8],['Pooja room','study',8,18,5,8],['Bedroom 2','bed',13,0,12,14],['Bath 2','bath',19,-9,6,9],['Bedroom 3','bed',25,0,12,14],['Bath 3','bath',25,-9,6,9],
  ['Family room','living',13,14,12,12],['Dining','dining',25,14,12,12],['Living room','living',37,6,13,20],['Bedroom 4','bed',50,6,11,15],['Vestibule','hall',50,21,4,5],['Bath 4','bath',54,21,7,9],
  ['Foyer','foyer',45,26,7,10],['Powder room','powder',52,30,5,5],['Kitchen','kitchen',27,26,10,11],['Store or pooja','utility',37,26,8,6],['Store','utility',37,32,8,5],['Utility','utility',27,37,10,7],['Servant room','utility',37,37,8,7],['Staff bath','bath',21,40,6,4],
  ['Balcony','terrace',0,-6,13,6],['Deck','terrace',31,-6,13,6],['Living deck','terrace',37,0,22,6],['Kitchen balcony','terrace',21,31,6,9]]],
 t_flat1:[[
  ['Terrace','terrace',0,-6,30,6],['Living room','living',0,0,17,16],['Master bedroom','bed',17,0,13,14],['Master bath','bath',17,14,13,7],['Kitchen','kitchen',0,16,11,10],['Foyer','foyer',11,16,6,10],['Utility','utility',17,21,13,5]]],
 t_flat2:[[
  ['Terrace','terrace',0,-6,40,6],['Master bedroom','bed',0,0,13,15],['Living room','living',13,0,15,17],['Bedroom 2','bed',28,0,12,14],['Bath 2','bath',28,14,12,6],['Master bath','bath',0,15,13,7],['Kitchen','kitchen',28,20,12,10],['Dining','dining',13,17,15,7],['Foyer','foyer',13,24,15,6],['Study','study',0,22,13,8]]],
 t_cottage:[[
  ['Master bedroom','bed',0,0,15,15],['Master bath','bath',0,15,9,8],['Dressing room','closet',9,15,6,8],['Living room','living',15,0,20,18],['Dining','dining',35,0,11,18],['Kitchen','kitchen',46,0,14,14],['Gallery','hall',15,18,31,4],['Mudroom','utility',46,14,14,8],
  ['Bedroom 2','bed',0,23,15,11],['Foyer','foyer',15,22,12,12],['Bath 2','bath',27,22,8,12],['Bedroom 3','bed',35,22,11,12],['Garage','garage',46,22,20,20]]],
 alpine:[[
  ['Club room','media',0,0,28,16],['Gym','gym',0,16,14,14],['Spa','spa',14,16,14,14],['Great room','living',28,0,28,26],['Dining','dining',56,0,16,26],['Kitchen','kitchen',72,0,16,26],['Gallery','hall',28,26,60,4],
  ['Guest lobby','hall',14,30,14,4],['Guest bedroom','bed',0,30,14,14],['Guest bath','bath',14,34,14,10],['Foyer','foyer',28,30,22,14],['Stair','stair',50,30,8,14],['Scullery','utility',58,30,10,14],['Garage','garage',68,30,20,22]],[
  ['Master bedroom','bed',0,0,28,26],['Master bath','bath',28,0,14,14],['Dressing room','closet',28,14,14,12],['Bedroom 2','bed',42,0,16,18],['Bedroom 3','bed',58,0,14,18],['Bath 2','bath',42,18,10,8],['Passage','hall',52,18,10,8],['Bath 3','bath',62,18,10,8],
  ['Upper gallery','hall',0,26,72,4],['Bedroom 4','bed',0,30,16,14],['Bath 4','bath',16,30,12,14],['Family lounge','living',28,30,22,14],['Stair','stair',50,30,8,14],['Bedroom 5','bed',58,30,14,14]]],
 shorthills:[[
  ['Sun room','living',0,0,18,20],['Library','study',0,20,18,22],['Great room','living',18,0,26,22],['Kitchen','kitchen',44,0,20,22],['Mudroom','utility',64,0,12,14],['Pantry','utility',64,14,12,12],['Gallery','hall',18,22,46,4],
  ['Stair','stair',18,26,8,16],['Powder room','powder',26,26,6,16],['Foyer','foyer',32,26,16,16],['Formal dining','dining',48,26,16,16],['Garage','garage',64,26,22,22]],[
  ['Master bedroom','bed',0,0,22,22],['Master bath','bath',22,0,12,12],['Dressing room','closet',22,12,12,10],['Bedroom 2','bed',34,0,16,16],['Bedroom 3','bed',50,0,14,16],['Bath 2','bath',34,16,10,6],['Passage','hall',44,16,10,6],['Bath 3','bath',54,16,10,6],
  ['Upper gallery','hall',0,22,64,4],['Bedroom 4','bed',0,26,18,16],['Stair','stair',18,26,8,16],['Bath 4','bath',26,26,6,16],['Landing lounge','living',32,26,16,16],['Bedroom 5','bed',48,26,16,16]]],
 rumson:[[
  ['Master bedroom','bed',0,0,22,18],['Master bath','bath',0,18,12,12],['Dressing room','closet',12,18,10,12],['Study','study',0,30,22,10],['Great room','living',22,0,28,22],['Dining','dining',50,0,14,22],['Kitchen','kitchen',64,0,18,22],['Gallery','hall',22,22,60,4],
  ['Foyer','foyer',22,26,18,14],['Stair','stair',40,26,8,14],['Club room','media',48,26,16,14],['Mudroom','utility',64,26,8,14],['Garage','garage',72,26,20,22]],[
  ['Bedroom 2','bed',22,0,16,16],['Bedroom 3','bed',38,0,16,16],['Bedroom 4','bed',54,0,14,16],['Bedroom 5','bed',68,0,14,16],['Bath 2','bath',22,16,10,6],['Passage','hall',32,16,12,6],['Bath 3','bath',44,16,10,6],['Bath 4','bath',54,16,8,6],['East passage','hall',62,16,12,6],['Bath 5','bath',74,16,8,6],
  ['Upper gallery','hall',22,22,60,4],['River lounge','living',22,26,18,14],['Stair','stair',40,26,8,14],['Reading loft','study',48,26,16,14]]],
 regalia:[[
  ['Terrace','terrace',0,-7,50,7],['Master bedroom','bed',0,0,16,17],['Living room','living',16,0,20,22],['Bedroom 2','bed',36,0,14,15],
  ['Master bath','bath',0,17,9,9],['Dressing room','closet',9,17,7,9],['Bath 2','bath',36,15,14,7],['Dining','dining',16,22,20,9],
  ['Bedroom 3','bed',0,26,16,12],['Bath 3','bath',16,31,8,7],['Foyer','foyer',24,31,12,7],['Kitchen','kitchen',36,22,14,10],['Utility','utility',36,32,14,6]]],
 royce:[[
  ['Terrace','terrace',0,-9,64,9],['Master bedroom','bed',0,0,17,18],['Living room','living',17,0,22,22],['Bedroom 2','bed',39,0,12,14],['Bedroom 3','bed',51,0,13,14],
  ['Bath 2','bath',39,14,8,6],['Passage','hall',47,14,8,6],['Bath 3','bath',55,14,9,6],['Gallery','hall',39,20,25,4],['Dining','dining',17,22,22,10],
  ['Kitchen','kitchen',39,24,13,16],['Bedroom 4','bed',52,24,12,10],['Bath 4','bath',52,34,12,6],['Master bath','bath',0,18,10,10],['Dressing room','closet',10,18,7,10],
  ['Bath 5','bath',0,28,6,12],['Bedroom 5','bed',6,28,11,12],['Powder room','powder',17,32,5,8],['Foyer','foyer',22,32,17,8]]],
 grand:[[
  ['Terrace','terrace',0,-8,47,8],['Master bedroom','bed',0,0,15,17],['Living room','living',15,0,20,20],['Bedroom 2','bed',35,0,12,15],['Master bath','bath',0,17,8,10],
  ['Dressing room','closet',8,17,7,10],['Bath 2','bath',35,15,12,6],['Dining','dining',15,20,20,12],['Kitchen','kitchen',35,21,12,15],['Bedroom 3','bed',0,27,15,12],
  ['Gallery','hall',15,32,20,4],['Bath 3','bath',0,39,8,9],['Bath 4','bath',8,39,7,9],['Bedroom 4','bed',15,36,12,12],['Foyer','foyer',27,36,8,12],['Staff and utility','utility',35,36,12,12]]],
 aurellia:[[
  ['Terrace','terrace',0,-10,72,10],['Master bedroom','bed',0,0,18,20],['Bedroom 5','bed',18,0,16,13],['Living room','living',34,0,22,24],['Bedroom 2','bed',56,0,16,16],
  ['Passage','hall',18,13,4,5],['Bath 5','bath',22,13,12,5],['Gallery','hall',18,18,16,4],['Bath 2','bath',56,16,16,8],['Master bath','bath',0,20,10,12],['Dressing room','closet',10,20,8,12],
  ['Home cinema','media',18,22,16,12],['Dining','dining',34,24,22,14],['Kitchen','kitchen',56,24,16,14],['Bedroom 3','bed',0,32,18,11],['Bath 3','bath',0,43,9,7],['Bath 4','bath',9,43,9,7],
  ['Bedroom lobby','hall',18,34,16,4],['Bedroom 4','bed',18,38,16,12],['Powder room','powder',34,38,6,12],['Foyer','foyer',40,38,16,12],['Staff suite','utility',56,38,16,12]]],
 callista:[[
  ['Wraparound terrace','terrace',0,-9,65,9],['Living room','living',0,0,26,22],['Dining','dining',26,0,16,22],['Master bedroom','bed',42,0,23,17],['Dressing room','closet',42,17,8,5],['Master bath','bath',50,17,15,9],
  ['Foyer','foyer',0,22,12,19],['Gallery','hall',12,22,30,5],['Passage','hall',42,22,8,4],['Bedroom lobby','hall',42,26,23,4],['Kitchen','kitchen',12,27,14,10],['Bedroom 2','bed',26,27,16,12],
  ['Bath 2','bath',26,39,8,11],['Bath 3','bath',34,39,8,11],['Bedroom 3','bed',42,30,12,13],['Bedroom 4','bed',54,30,11,13],['Study','study',42,43,12,7],['Bath 4','bath',54,43,11,7],
  ['Powder room','powder',0,41,6,9],['Pooja room','study',6,41,6,9],['Bedroom 5','bed',12,37,14,13]]],
 penthouse:[[
  ['Sky terrace','terrace',0,-10,50,10],['Living room','living',0,0,24,22],['Dining','dining',24,0,14,22],['Kitchen','kitchen',38,0,12,16],['Utility','utility',38,16,12,10],['Stair','stair',0,22,8,16],
  ['Gallery','hall',8,22,30,4],['Foyer','foyer',8,26,10,12],['Powder room','powder',18,26,6,12],['Bedroom 3','bed',24,26,15,12],['Bath 3','bath',39,26,11,12]],[
  ['Master bedroom','bed',0,0,22,22],['Master bath','bath',22,0,12,12],['Dressing room','closet',22,12,12,10],['Bedroom 2','bed',34,0,16,16],['Passage','hall',34,16,6,6],['Bath 2','bath',40,16,10,6],
  ['Stair','stair',0,22,8,16],['Upper gallery','hall',8,22,42,4],['Family lounge','living',8,26,22,12],['Gym','gym',30,26,20,12]]],
 foxchapel:[[
  ['Master bedroom','bed',0,0,22,18],['Master bath','bath',0,18,12,12],['Dressing room','closet',12,18,10,12],['Study','study',0,30,22,10],['Great room','living',22,0,26,22],['Gallery','hall',22,22,26,6],
  ['Foyer','foyer',22,28,18,12],['Stair','stair',40,28,8,12],['Dining','dining',48,0,18,14],['Kitchen','kitchen',48,14,18,14],['Scullery','utility',48,28,18,12],['Pool lounge','living',66,0,18,16],['Garage','garage',66,16,18,24]],[
  ['Bedroom 2','bed',22,8,14,15],['Bedroom 3','bed',36,8,15,15],['Bedroom 4','bed',51,8,15,15],['Upper gallery','hall',22,23,44,5],['Bath 2','bath',22,28,9,12],['Bath 3','bath',31,28,9,12],['Stair','stair',40,28,8,12],['Home cinema','media',48,28,18,12]]],
 sewickley:[[
  ['Conservatory','living',0,0,20,18],['Library','study',0,18,20,16],['Gym','gym',0,34,20,10],['Great room','living',20,0,32,24],['Gallery','hall',20,24,56,4],['Stair','stair',20,28,8,16],['Foyer','foyer',28,28,24,16],
  ['Formal dining','dining',52,28,24,16],['Kitchen','kitchen',52,0,24,24],['Mudroom','utility',76,0,20,12],['Powder room','powder',76,12,8,12],['Pantry','utility',84,12,12,12],['Garage','garage',76,24,20,20]],[
  ['Master bedroom','bed',0,0,24,24],['Master bath','bath',24,0,14,14],['Dressing room','closet',24,14,14,10],['Sitting room','living',0,24,20,20],['Upper gallery','hall',20,24,56,4],['Bedroom 2','bed',38,0,19,18],['Bedroom 3','bed',57,0,19,18],
  ['Bath 2','bath',38,18,14,6],['Passage','hall',52,18,10,6],['Bath 3','bath',62,18,14,6],['Stair','stair',20,28,8,16],['Landing lounge','living',28,28,12,16],['Bedroom 4','bed',40,28,18,16],['Bath 4','bath',58,28,6,16],['Bedroom 5','bed',64,28,12,16]]],
 franklin:[[
  ['Great room','living',0,0,26,24],['Kitchen','kitchen',26,0,20,14],['Dining','dining',26,14,20,10],['Gallery','hall',0,24,46,4],['Study','study',0,28,16,12],['Foyer','foyer',16,28,14,12],['Stair','stair',30,28,8,12],['Powder room','powder',38,28,8,12],
  ['Guest bedroom','bed',46,0,14,14],['Guest bath','bath',60,0,10,14],['Mudroom','utility',46,14,24,8],['Garage','garage',46,22,24,18]],[
  ['Master bedroom','bed',0,0,20,24],['Master bath','bath',20,0,12,14],['Dressing room','closet',20,14,12,10],['Bedroom 2','bed',32,0,14,16],['Bath 2','bath',32,16,8,8],['Passage','hall',40,16,6,8],['Upper gallery','hall',0,24,46,4],
  ['Bedroom 3','bed',0,28,16,12],['Bath 3','bath',16,28,7,12],['Reading loft','study',23,28,7,12],['Stair','stair',30,28,8,12],['Bath 4','bath',38,28,8,12],['Bedroom 4','bed',46,14,16,16]]],
 stclair:[[
  ['Great room','living',0,0,24,20],['Dining','dining',24,0,14,20],['Kitchen','kitchen',38,0,22,16],['Scullery','utility',38,16,12,8],['Powder room','powder',50,16,10,8],['Gallery','hall',0,20,38,4],['Study','study',0,24,14,20],
  ['Stair','stair',14,24,8,20],['Foyer','foyer',22,24,16,20],['Garage','garage',38,24,22,20]],[
  ['Master bedroom','bed',0,0,22,20],['Master bath','bath',22,0,12,12],['Dressing room','closet',22,12,12,8],['Bedroom 2','bed',34,0,13,16],['Bedroom 3','bed',47,0,13,16],['Passage','hall',34,16,18,8],['Bath 2','bath',52,16,8,8],
  ['Upper gallery','hall',0,20,34,4],['Bedroom 4','bed',0,24,14,13],['Bath 4','bath',0,37,14,7],['Stair','stair',14,24,8,20],['Family lounge','living',22,24,16,20]]],
 ohara:[[
  ['Master bedroom','bed',0,0,20,20],['Master bath','bath',0,20,12,16],['Dressing room','closet',12,20,8,16],['Great room','living',20,0,28,20],['Dining','dining',48,0,12,20],['Kitchen','kitchen',60,0,18,20],['Gallery','hall',20,20,64,4],
  ['Study','study',20,24,14,12],['Foyer','foyer',34,24,14,12],['Bedroom 2','bed',48,24,13,12],['Bath 2','bath',61,24,7,12],['Wine and media room','media',68,24,16,12],['Bedroom 3','bed',78,0,14,20],['Bath 3','bath',84,20,8,16]]],
 marshall:[[
  ['Spa','spa',0,0,16,20],['Great room','living',16,0,26,22],['Club room','media',42,0,14,22],['Kitchen','kitchen',56,0,16,22],['Gym','gym',0,20,9,10],['Bath 5','bath',9,20,7,10],['Guest bedroom','bed',0,30,16,12],['Gallery','hall',16,22,56,4],
  ['Foyer','foyer',16,26,18,16],['Stair','stair',34,26,8,16],['Dining','dining',42,26,14,16],['Garage','garage',56,26,16,16]],[
  ['Master bedroom','bed',0,0,22,22],['Master bath','bath',22,0,12,12],['Dressing room','closet',22,12,12,10],['Bedroom 2','bed',34,0,16,16],['Bath 2','bath',50,0,6,16],['Passage','hall',34,16,22,6],['Upper gallery','hall',0,22,56,4],
  ['Bedroom 3','bed',0,26,17,16],['Bath 3','bath',17,26,9,16],['Reading loft','study',26,26,8,16],['Stair','stair',34,26,8,16],['Bedroom 4','bed',42,26,14,16]]]
};
const OPEN=new Set(['bar','living','dining','kitchen','hall','foyer','stair']);
const PREF={bath:['bed','closet','hall','gym','spa'],closet:['bed','hall'],powder:['hall','foyer','living','dining','kitchen'],utility:['kitchen','hall','foyer','dining','utility','garage'],
 garage:['utility','hall','foyer'],bed:['hall','foyer','living','dining','kitchen'],study:['hall','foyer','living','dining','kitchen','study','bed'],media:['hall','foyer','living','kitchen'],gym:['hall','living','spa','study'],spa:['living','hall']};
const isOpen=(a,b)=>{ if(a==='stair'||b==='stair'){const o=a==='stair'?b:a;return o==='hall'||o==='foyer'} return OPEN.has(a)&&OPEN.has(b)};
export const roomObj=r=>({name:r[0],type:r[1],x:r[2],y:r[3],w:r[4],d:r[5]});
// Works out every wall, opening, window and door from the room rectangles.
export function level(rooms,{house=false,floor=0}={}){
  const R=rooms.map(roomObj),E=new Map(),in_=R.filter(r=>r.type!=='terrace');
  const put=(k,i,s)=>{const e=E.get(k)||{};e[s]=i;E.set(k,e)};
  R.forEach((r,i)=>{ for(let x=r.x;x<r.x+r.w;x++){put('h,'+x+','+r.y,i,'b');put('h,'+x+','+(r.y+r.d),i,'a')} for(let y=r.y;y<r.y+r.d;y++){put('v,'+r.x+','+y,i,'b');put('v,'+(r.x+r.w)+','+y,i,'a')} });
  const segs=[],used=new Set();
  for(const [k,e] of E){ if(used.has(k))continue; let [o,x,y]=k.split(',');x=+x;y=+y; const dx=o==='h'?1:0,dy=1-dx,same=(X,Y)=>{const f=E.get(o+','+X+','+Y);return f&&f.a===e.a&&f.b===e.b};
    let x0=x,y0=y; while(same(x0-dx,y0-dy)){x0-=dx;y0-=dy} let n=0; while(same(x0+dx*n,y0+dy*n)){used.add(o+','+(x0+dx*n)+','+(y0+dy*n));n++}
    const s={o,x:x0,y:y0,len:n,a:e.a,b:e.b}; const A=R[e.a],B=R[e.b]; const t=[A,B].find(r=>r&&r.type==='terrace');
    if(A&&B&&!t)s.kind=isOpen(A.type,B.type)?'open':'wall';
    else if(t&&(!A||!B))s.kind='rail'; else if(t&&A.type===B.type)s.kind='none';
    else {s.kind='ext';s.room=A&&A.type!=='terrace'?e.a:e.b;s.out=(o==='h'?(s.room===e.b?[0,-1]:[0,1]):(s.room===e.b?[-1,0]:[1,0]));
      const ty=R[s.room].type; s.slide=['living','dining','kitchen','spa','bed'].includes(ty)&&n>=6&&(!!t||(house&&floor===0&&s.out[1]===-1));}
    segs.push(s)}
  // doors
  const link=(i,j)=>segs.filter(s=>(s.a===i&&s.b===j)||(s.a===j&&s.b===i)).sort((p,q)=>q.len-p.len)[0];
  R.forEach((r,i)=>{const p=PREF[r.type]; if(!p)return; if(segs.some(s=>s.kind==='door'&&(s.a===i||s.b===i)&&!['bath','closet'].includes(R[s.a===i?s.b:s.a].type)&&r.type!=='bed'))if(r.type==='bath'||r.type==='closet')return;
    let best=null; R.forEach((q,j)=>{if(i===j||q.type==='terrace'||q.type==='stair')return;const s=link(i,j);if(!s||s.len<3)return;let k=p.indexOf(q.type);if(k<0)k=['bath','closet','garage'].includes(q.type)?50:20;const c=k*100-s.len;if(!best||c<best.c)best={c,s}}); if(best)best.s.kind='door'});
  const first=R.findIndex(r=>r.type==='foyer'||r.type==='stair'),seen=new Set(),st=[first<0?Math.max(0,R.findIndex(r=>['living','hall'].includes(r.type))):first]; while(st.length){const i=st.pop();if(seen.has(i))continue;seen.add(i);segs.forEach(s=>{if(['door','open'].includes(s.kind)){if(s.a===i)st.push(s.b);if(s.b===i)st.push(s.a)}})}
  const lost=R.filter((r,i)=>r.type!=='terrace'&&!seen.has(i)).map(r=>r.name);
  let ov=0; for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],b=R[j];if(a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.d&&b.y<a.y+a.d)ov++}
  // front door: widest outside wall of the foyer
  const fi=R.findIndex(r=>r.type==='foyer'); const fd=segs.filter(s=>s.kind==='ext'&&s.room===fi).sort((p,q)=>(q.out[1]===1)-(p.out[1]===1)||q.len-p.len)[0]; if(fd){fd.front=true;fd.slide=false}
  const gi=R.findIndex(r=>r.type==='garage'); const gd=segs.filter(s=>s.kind==='ext'&&s.room===gi).sort((p,q)=>(q.out[1]===1)-(p.out[1]===1)||q.len-p.len)[0]; if(gd)gd.garage=true;
  return {rooms:R,segs,lost,overlaps:ov,area:in_.reduce((t,r)=>t+r.w*r.d,0)};
}
export const stats=(id,house)=>{const L=PLANS[id].map((r,f)=>level(r,{house,floor:f}));const all=L.flatMap(l=>l.rooms);const c=t=>all.filter(r=>r.type===t).length;
  const area=L.reduce((t,l)=>t+l.area,0)-all.filter(r=>r.type==='garage').reduce((t,r)=>t+r.w*r.d,0);
  return{levels:L,beds:c('bed'),baths:c('bath'),half:c('powder'),area,terrace:all.filter(r=>r.type==='terrace').reduce((t,r)=>t+r.w*r.d,0)}};
