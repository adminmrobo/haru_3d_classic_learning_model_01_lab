/* ---------- EP.07 장면: X1·X2·X3가 열어 준 3차원 (파트 1~10) ----------
   모든 점·평면·언덕·상자는 실험 기록 D(tools/experiment.py, 시드 6)에서 온 값으로 그린다.
   화면 좌표: 0~12 상자. x1 면적 40~160 → 0~12, x2 방 수 1~5 → 0~10, x3 연식 0~40년 → 0~12, 가격 → 50백만 원당 1 */
const ROWS=D.rows, TE=ROWS.filter(r=>!r[5]), TR=ROWS.filter(r=>r[5]);
const M1=v=>(v-40)/10, M2=v=>(v-1)*2.5, M3=v=>v*.3, MP=v=>v/50;
const FACES={};["f_x1","f_x2","f_x3","f_haru","f_fly","f_jup"].forEach(k=>{const im=new Image();im.src=HARU[k];FACES[k]=im});
const PMIN=Math.min(...ROWS.map(r=>r[3])),PMAX=Math.max(...ROWS.map(r=>r[3]));
const priceCol=p=>mix(C.drop,C.plain,(p-PMIN)/(PMAX-PMIN));
const sig=z=>1/(1+Math.exp(-z));
const LG=D.logistic, LN=D.linear;
const pLogi=(a,b)=>sig(LG.w[0]*(a-LG.mu[0])/LG.sd[0]+LG.w[1]*(b-LG.mu[1])/LG.sd[1]+LG.b);
const f3=v=>v.toFixed(3);
const NARROW=()=>W<560;

/* 카메라: 상자 가운데를 보며 천천히 흔들림 */
function cam(o={}){const s=Math.min(W*(o.wk||1),H)/(o.k||(W<560?24.5:21));return cam3((o.cx??W/2),(o.cy??H*.56),s,o.T||0,{yaw:o.yaw??.78,pit:o.pit??.42,center:o.center||[6,4.6,6],dist:o.dist||70})}
/* 축 세 개: 이름표·눈금을 장면마다 다르게 */
function axesN(pr,ax,o={}){const L=[12,ax[1].len||10.5,12];c.lineWidth=1;
  for(let i=0;i<=12;i++){const maj=i%2===0;c.strokeStyle=C.grid;c.globalAlpha=(maj?.9:.45)*(o.al??1);let a=pr(i,0,0),b=pr(i,0,12);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();a=pr(0,0,i);b=pr(12,0,i);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}c.globalAlpha=1;
  const k=o.grow??1;
  ax.forEach((A,j)=>{if(A.hide)return;const e=[0,0,0];e[j]=(L[j]+1.6)*k;const o0=pr(0,0,0),p=pr(...e),col=[C.X,C.Y,C.Z][j];c.globalAlpha=A.al??1;c.strokeStyle=col;c.lineWidth=2.6;c.beginPath();c.moveTo(o0[0],o0[1]);c.lineTo(p[0],p[1]);c.stroke();
    const e2=e.slice();e2[j]-=.8;const q=pr(...e2),ang=Math.atan2(p[1]-q[1],p[0]-q[0]);c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]-9*Math.cos(ang-.4),p[1]-9*Math.sin(ang-.4));c.lineTo(p[0]-9*Math.cos(ang+.4),p[1]-9*Math.sin(ang+.4));c.fill();
    if(k>=.98){const lx=p[0]+16*Math.cos(ang),ly=p[1]+16*Math.sin(ang);
      if(A.face){const fi=FACES[A.face],r=NARROW()?13:17;c.save();c.beginPath();c.arc(lx,ly-r-4,r,0,7);c.fillStyle="#fff";c.fill();if(fi.complete&&fi.naturalWidth){c.clip();c.drawImage(fi,lx-r,ly-2*r-4,2*r,2*r)}c.restore();c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();c.arc(lx,ly-r-4,r,0,7);c.stroke()}
      txt(A.name,lx,ly+10,{a:"center",s:NARROW()?11:13,w:800,col})}
    (A.ticks||[]).forEach(([v,s])=>{const t=[0,0,0];t[j]=v;const P=pr(...t);txt(s,P[0]+(j===1?-8:0),P[1]+(j===1?4:15),{a:j===1?"right":"center",s:9,mono:1,w:600,col,al:.9})});c.globalAlpha=1});
  const o0=pr(0,0,0);txt("(0, 0, 0)",o0[0]-6,o0[1]+16,{a:"right",s:10,mono:1,w:600,col:C.mute,al:o.al??1})}
const TK1=[[0,"40"],[4,"80"],[8,"120"],[12,"160"]],TK2=[[0,"1"],[5,"3"],[10,"5"]],TK3=[[0,"0"],[6,"20"],[12,"40년"]],TKP=[[2,"100"],[4,"200"],[6,"300"],[8,"400"],[10,"500"]];
const AX_X=[{name:"x1 면적",face:"f_x1",ticks:TK1},{name:"x2 방 수",face:"f_x2",ticks:TK2,len:10.5},{name:"x3 연식",face:"f_x3",ticks:TK3}];
const AX_Y=[{name:"x1 면적",face:"f_x1",ticks:TK1},{name:"y 가격",ticks:TKP,len:10.5},{name:"x3 연식",face:"f_x3",ticks:TK3}];
/* 점: 깊이 순서로 */
function dots(pts){pts.map(p=>({p,s:p.pr})).sort((a,b)=>a.s[2]-b.s[2]).forEach(({p,s})=>{c.globalAlpha=p.al??1;c.beginPath();c.arc(s[0],s[1],p.r||3.2,0,7);c.fillStyle=p.col;c.fill();if(p.ring){c.strokeStyle=p.ring;c.lineWidth=2;c.stroke()}c.globalAlpha=1})}
function poly(pr,P,fill,stroke,al=1,lw=1){const q=P.map(v=>pr(...v));c.beginPath();q.forEach((s,i)=>i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]));c.closePath();c.globalAlpha=al;if(fill){c.fillStyle=fill;c.fill()}c.globalAlpha=Math.min(1,al*1.6);if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}c.globalAlpha=1}
function line3(pr,a,b,col,lw=1.5,dash){const A=pr(...a),B=pr(...b);c.save();if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();c.restore()}
function chips(list,y){const NW=NARROW();let x=12;list.forEach(([a,b,col])=>{c.font=`800 ${NW?11:13}px ui-monospace,Menlo,monospace`;const w1=c.measureText(a).width;c.font=`600 ${NW?9:11}px system-ui`;const w2=c.measureText(b).width,w=w1+w2+22;
  if(x+w>W-8){x=12;y+=NW?26:30}rr(x,y,w,NW?22:26,6);c.fillStyle=C.panel;c.fill();c.strokeStyle=col;c.lineWidth=1.4;c.stroke();txt(a,x+8,y+(NW?15:18),{s:NW?11:13,w:800,mono:1,col});txt(b,x+14+w1,y+(NW?15:17),{s:NW?9:11,w:600,col:C.mute});x+=w+8})}
const KEY=[[`R² ${f3(LN.r2_test)}`,"평면 · 처음 보는 집",C.sum],[f3(LG.acc_test["0.5"]),"로지스틱 · 맞힌 비율",C.drop],[`${f3(D.tree.deep.test)} → ${f3(D.forest.test)}`,"나무 하나 → 숲",C.plain]];

/* 3D 점구름: t = 0 이면 (x1, x2, x3), 1 이면 (x1, 가격, x3) */
const posOf=(r,t)=>[M1(r[0]),M2(r[1])*(1-t)+MP(r[3])*t,M3(r[2])];

/* ---------- 1 인트로: 이름표 셋, 축 셋 ---------- */
function s1(si,f,T){const NW=NARROW();
  if(si===0){/* 새 식구 세 명 */const r=Math.min(W/9,H/4.2);["f_x1","f_x2","f_x3"].forEach((k,i)=>{const x=W/2+(i-1)*r*2.6,y=H*.46,pop=ease(Math.min(1,f*2.4-i*.35)),fi=FACES[k],col=[C.X,C.Y,C.Z][i];if(pop<=0)return;
      c.save();c.globalAlpha=pop;c.beginPath();c.arc(x,y,r*pop,0,7);c.fillStyle="#fff";c.fill();c.clip();if(fi.complete&&fi.naturalWidth)c.drawImage(fi,x-r,y-r,2*r,2*r);c.restore();c.strokeStyle=col;c.lineWidth=4;c.globalAlpha=pop;c.beginPath();c.arc(x,y,r*pop,0,7);c.stroke();c.globalAlpha=1;
      badge(`X${i+1}`,x,y+r+22,{s:NW?13:16,col,al:pop})});
    txt("새 식구 · 얼굴은 아직 비밀",W/2,H*.13,{a:"center",s:NW?12:15,w:700,col:C.mute});return}
  const pr=cam({T});const grow=si===1?ease(f*1.3):1;axesN(pr,AX_X,{grow});
  const n=si===1?0:si===2?Math.floor(ROWS.length*ease(f*1.4)):ROWS.length;
  dots(ROWS.slice(0,n).map(r=>({pr:pr(...posOf(r,0)),col:priceCol(r[3]),r:NW?2.4:3.1,al:.9})));
  if(si>=2)badge(`하숙집 ${n}채`,NW?W/2:W-70,NW?H-14:24,{s:NW?11:13,col:C.sum});
  chips(KEY,10)}

/* ---------- 2 한 행은 한 점 ---------- */
const PICK=ROWS.findIndex(r=>r[0]===121&&r[1]===4&&r[2]===11);
const TAB=[0,2,PICK,4,7].map(i=>ROWS[i]);
function s2(si,f,T){const NW=NARROW(),side=W>=680;const tw=side?Math.min(330,W*.4):W-24,tx=12,ty=12,rh=NW?20:24,th=rh*(TAB.length+1)+16;
  /* 표 */panel(tx,ty,tw,th);const cols=[["x1 면적",C.X],["x2 방 수",C.Y],["x3 연식",C.Z],["y 가격",C.sum]],cw=(tw-16)/4;
  cols.forEach(([n,col],j)=>txt(n,tx+8+cw*j+cw/2,ty+rh-2,{a:"center",s:NW?10:12,w:800,col:si>=1||j===3?col:C.mute}));
  TAB.forEach((r,i)=>{const y=ty+rh*(i+2)-4,hl=si>=2&&TAB[i]===ROWS[PICK],al=Math.min(1,f*4-i*.5+(si>0?9:0));if(al<=0)return;
    if(hl){c.globalAlpha=.25;c.fillStyle=C.sum;c.fillRect(tx+4,y-rh+7,tw-8,rh-2);c.globalAlpha=1}
    [r[0],r[1],r[2],r[3]].forEach((v,j)=>txt(String(v),tx+8+cw*j+cw/2,y,{a:"center",s:NW?11:13,mono:1,w:hl?800:500,col:j===3&&si>=3?priceCol(r[3]):C.ink,al}))});
  if(si>=1){const bx=tx+8,by=ty+th+4;txt("특성 x (문제)",bx+cw*1.5,by+12,{a:"center",s:11,w:700,col:C.mute});txt("정답 y",bx+cw*3.5,by+12,{a:"center",s:11,w:700,col:C.sum})}
  /* 3D */const cx=side?tw+24+(W-tw-24)/2:W/2,cy=side?H*.55:th+(H-th)*.55;const pr=cam({T,cx,cy,wk:side?.58:1,k:side?14:24});
  axesN(pr,AX_X,{al:.9});
  const r0=ROWS[PICK];dots(ROWS.map(r=>({pr:pr(...posOf(r,0)),col:si>=3?priceCol(r[3]):C.off,r:NW?2:2.6,al:r===r0?0:si>=3?.75:.5})));
  if(si>=2){const p=posOf(r0,0),k=si===2?ease(f*1.5):1;line3(pr,[p[0],0,p[2]],p,C.sum,1.2,[4,3]);line3(pr,[p[0],0,0],[p[0],0,p[2]],C.X,1,[3,3]);line3(pr,[0,0,p[2]],[p[0],0,p[2]],C.Z,1,[3,3]);
    const P=pr(...p);c.beginPath();c.arc(P[0],P[1],6+2*k,0,7);c.fillStyle=si>=3?priceCol(r0[3]):C.sum;c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();
    badge(`(${r0[0]}, ${r0[1]}, ${r0[2]})`,P[0],P[1]-22,{s:NW?11:13,col:C.sum,al:k});if(si>=3)txt(`y = ${r0[3]}`,P[0]+14,P[1]+18,{s:12,mono:1,w:800,col:priceCol(r0[3])})}
  if(si>=3){/* 색 띠 */const lx=side?tw+30:14,ly=H-24,lw=Math.min(180,W*.32);for(let i=0;i<lw;i++){c.fillStyle=mix(C.drop,C.plain,i/lw);c.fillRect(lx+i,ly,1.2,8)}txt(`${PMIN}`,lx,ly-4,{s:9,mono:1,col:C.mute});txt(`${PMAX} 백만 원`,lx+lw,ly-4,{a:"right",s:9,mono:1,col:C.mute})}
  if(si>=4)badge("특성 x + 정답 y → 지도학습",cx,H-(side?44:12)-(side?0:24),{s:NW?12:14,col:C.sum})}

/* ---------- 3 위쪽 축을 정답에게 ---------- */
function corr(a,b){const n=a.length,ma=a.reduce((s,v)=>s+v)/n,mb=b.reduce((s,v)=>s+v)/n;let sab=0,saa=0,sbb=0;for(let i=0;i<n;i++){sab+=(a[i]-ma)*(b[i]-mb);saa+=(a[i]-ma)**2;sbb+=(b[i]-mb)**2}return sab/Math.sqrt(saa*sbb)}
const R12=corr(ROWS.map(r=>r[0]),ROWS.map(r=>r[1]));
function s3(si,f,T){const NW=NARROW();const t=si===0?ease(f*1.2):1;const pr=cam({T});
  const ax=t<.5?AX_X.map((a,j)=>j===1?{...a,al:1-t*2}:a):AX_Y.map((a,j)=>j===1?{...a,al:(t-.5)*2}:a);axesN(pr,ax);
  dots(ROWS.map(r=>({pr:pr(...posOf(r,t)),col:priceCol(r[3]),r:NW?2.3:3,al:.85})));
  /* X2는 잠깐 쉬는 의자로 */const fi=FACES.f_x2,r=NW?14:18,bx=W-r-16,by=H-r-16-(NW?0:6);if(t>.3){c.globalAlpha=Math.min(1,(t-.3)*2);c.save();c.beginPath();c.arc(bx,by,r,0,7);c.fillStyle="#fff";c.fill();c.clip();if(fi.complete&&fi.naturalWidth)c.drawImage(fi,bx-r,by-r,2*r,2*r);c.restore();c.strokeStyle=C.Y;c.lineWidth=2;c.beginPath();c.arc(bx,by,r,0,7);c.stroke();txt("X2 잠깐 휴식",bx-r-6,by+4,{a:"right",s:11,w:700,col:C.Y});c.globalAlpha=1}
  if(si>=1)badge("바닥 (x1, x3) · 높이 y",W/2,20,{s:NW?12:14,col:C.sum});
  if(si>=3){/* 방 수는 면적을 따라간다: 실제 400채로 그린 작은 산점도 */const w=NW?140:190,h=NW?100:130,x=12,y=H-h-12;const m=chart(x,y,w,h,{xr:[40,160],yr:[.5,5.5],xt:[40,100,160],yt:[1,3,5],title:"면적 x1 ↔ 방 수 x2",pl:24,pb:18});
    ROWS.forEach(r=>{c.globalAlpha=.35;c.fillStyle=C.Y;c.fillRect(m.X(r[0])-1.5,m.Y(r[1]+((r[0]*7)%10-5)*.03)-1.5,3,3)});c.globalAlpha=1;txt(`상관 ${R12.toFixed(3)}`,x+w-8,y+h-26,{a:"right",s:11,mono:1,w:800,col:C.Y})}}

/* ---------- 4 가장 가까운 평면 ---------- */
const planeY=(a,b)=>MP(LN.b+LN.w1*a+LN.w3*b);
function s4(si,f,T){const NW=NARROW();const pr=cam({T});axesN(pr,AX_Y);
  const pa=si===0?ease(f*1.3):1;
  /* 평면: 격자 그물 */const A=[40,160],B=[0,40];c.globalAlpha=pa;poly(pr,[[M1(40),planeY(40,0),0],[M1(160),planeY(160,0),0],[M1(160),planeY(160,40),12],[M1(40),planeY(40,40),12]],C.sum,C.sum,.18*pa,1.5);
  for(let i=0;i<=6;i++){const a=40+i*20;line3(pr,[M1(a),planeY(a,0),0],[M1(a),planeY(a,40),12],C.sum,.7);const b=i*40/6;line3(pr,[0,planeY(40,b),M3(b)],[12,planeY(160,b),M3(b)],C.sum,.7)}c.globalAlpha=1;
  const show=si>=1?TE:[];
  /* 잔차 막대: 처음 보는 100채 */show.forEach(r=>{const p=posOf(r,1),q=[p[0],planeY(r[0],r[2]),p[2]];line3(pr,q,p,C.plain,1.2,[3,2])});
  dots(ROWS.map(r=>({pr:pr(...posOf(r,1)),col:r[5]?C.off:priceCol(r[3]),r:r[5]?(NW?1.8:2.3):(NW?2.6:3.3),al:r[5]?(si>=1?.35:.8):1})));
  if(si>=1)badge("잔차 = 정답 y − 평면 높이",W/2,20,{s:NW?11:13,col:C.plain});
  if(si===2)badge("잔차² 평균이 가장 작은 평면",W/2,48,{s:NW?11:13,col:C.sum});
  if(si>=3&&!(NW&&si>=4)){const p0=[M1(140),planeY(140,8),M3(8)],p1=[M1(150),planeY(150,8),M3(8)],p2=[M1(140),planeY(140,16),M3(16)];line3(pr,p0,p1,C.X,3);line3(pr,p0,p2,C.Z,3);const P1=pr(...p1),P2=pr(...p2);
    txt(`x1 +10 → +${(LN.w1*10).toFixed(2)}`,P1[0]+6,P1[1]-6,{s:11,w:800,mono:1,col:C.X});txt(`x3 +8년 → ${(LN.w3*8).toFixed(2)}`,P2[0]+6,P2[1]+14,{s:11,w:800,mono:1,col:C.Z});
    txt(`ŷ = ${f3(LN.w1)}·x1 − ${f3(-LN.w3)}·x3 + ${f3(LN.b)}`,12,NW?46:H-12,{s:NW?10:12,mono:1,w:700,col:C.sum})}
  if(si>=4){const w=NW?150:210,h=NW?92:112,x=W-w-12,y=H-h-(NW?30:16);panel(x,y,w,h);txt(NW?"100채 · MSE":"처음 보는 100채 · 오차(MSE)",x+10,y+18,{s:11,w:800});
    [["평평한 바닥",LN.mse_flat,C.off],["평면",LN.mse_test,C.sum]].forEach(([n,v,col],i)=>{const yy=y+34+i*28,bw=(w-130)*v/LN.mse_flat;txt(n,x+10,yy+10,{s:11,w:700,col:C.mute});c.fillStyle=col;c.fillRect(x+80,yy,Math.max(3,bw),12);txt(Math.round(v).toLocaleString(),x+84+Math.max(3,bw),yy+10,{s:10,mono:1,w:700,col:C.ink})});
    txt(`R² ${f3(LN.r2_test)}`,x+w-10,y+18,{a:"right",s:13,mono:1,w:800,col:C.sum})}}

/* ---------- 5 예 · 아니오로: S자 언덕 ---------- */
const GX=D.grid.x1,GZ=D.grid.x3,HT=8;
function thrOf(si,f){if(si<4)return .5;if(si===4)return .5-.2*ease(f*1.4);return .3+.4*ease(f*1.4)}
function s5(si,f,T){const NW=NARROW();const pr=cam({T,center:[6,3.6,6]});
  axesN(pr,[AX_Y[0],{name:"비쌀 확률",ticks:[[0,"0"],[HT/2,"0.5"],[HT,"1"]],len:HT+.5},AX_Y[2]]);
  const th=thrOf(si,f),ua=si===0?0:si===1?ease(f*1.3):1;
  /* 바닥: 기준을 넘는 쪽을 금색으로 */for(let j=0;j<GZ.length-1;j++)for(let i=0;i<GX.length-1;i++){const p=pLogi((GX[i]+GX[i+1])/2,(GZ[j]+GZ[j+1])/2);if(p>=th)poly(pr,[[M1(GX[i]),0,M3(GZ[j])],[M1(GX[i+1]),0,M3(GZ[j])],[M1(GX[i+1]),0,M3(GZ[j+1])],[M1(GX[i]),0,M3(GZ[j+1])]],C.sum,null,.16)}
  /* 점: 정답 1은 위(높이 1), 0은 바닥 */dots(ROWS.map(r=>({pr:pr(M1(r[0]),r[4]?HT:0,M3(r[2])),col:r[4]?C.plain:C.drop,r:NW?1.8:2.4,al:.55})));
  /* 언덕 그물 (페이지 안에서 시그모이드로 계산) */if(ua>0){c.globalAlpha=ua;for(let j=0;j<GZ.length;j+=2){const ps=GX.map(a=>pr(M1(a),HT*pLogi(a,GZ[j]),M3(GZ[j])));c.strokeStyle=C.cyan;c.lineWidth=1.1;c.beginPath();ps.forEach((s,i)=>i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]));c.stroke()}
    for(let i=0;i<GX.length;i+=2){const ps=GZ.map(b=>pr(M1(GX[i]),HT*pLogi(GX[i],b),M3(b)));c.strokeStyle=C.cyan;c.lineWidth=.8;c.beginPath();ps.forEach((s,k)=>k?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]));c.stroke()}c.globalAlpha=1}
  /* 기준 판과 경계선 */if(si>=3){poly(pr,[[0,HT*th,0],[12,HT*th,0],[12,HT*th,12],[0,HT*th,12]],C.sum,C.sum,.12,1);
    /* 경계선: 각 x3에서 p = th 가 되는 x1 (식을 거꾸로 풀어서) */const zt=Math.log(th/(1-th)),pts=[];for(let b=0;b<=40;b+=2){const a=LG.mu[0]+LG.sd[0]*(zt-LG.b-LG.w[1]*(b-LG.mu[1])/LG.sd[1])/LG.w[0];if(a>=40&&a<=160)pts.push([M1(a),0,M3(b)])}
    for(let i=1;i<pts.length;i++)line3(pr,pts[i-1],pts[i],C.sum,3);if(pts.length)for(let i=1;i<pts.length;i++)line3(pr,[pts[i-1][0],HT*th,pts[i-1][2]],[pts[i][0],HT*th,pts[i][2]],C.sum,1.4,[4,3]);
    badge(`기준 ${th.toFixed(2)}`,W-60,24,{s:NW?12:14,col:C.sum})}
  if(si>=2){const ex=D.logistic.example,P=pr(M1(ex.x1),HT*ex.p,M3(ex.x3)),Q=pr(M1(ex.x1),0,M3(ex.x3));c.save();c.setLineDash([4,3]);c.strokeStyle=C.ink;c.lineWidth=1.3;c.beginPath();c.moveTo(Q[0],Q[1]);c.lineTo(P[0],P[1]);c.stroke();c.restore();
    c.beginPath();c.arc(P[0],P[1],6,0,7);c.fillStyle=C.sum;c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();badge(`(120, 12) · z ${ex.z.toFixed(3)} → ${ex.p.toFixed(3)}`,P[0],P[1]-20,{s:NW?10:12,col:C.ink})}
  if(si>=4){const k=si===4?"0.3":"0.7",n=D.logistic.called_test,cur=Math.round(n["0.5"]+(n[k]-n["0.5"])*ease(f*1.4));badge(`비싸다고 부른 집 ${cur}채 / 100채`,W/2,H-16,{s:NW?11:13,col:C.plain})}
  else if(si>=3)badge(`처음 보는 100채 · 맞힌 비율 ${f3(D.logistic.acc_test["0.5"])}`,W/2,H-16,{s:NW?11:13,col:C.drop});
  txt("● 비싼 집 (정답 1)",12,20,{s:11,w:700,col:C.plain});txt("● 아닌 집 (정답 0)",12,36,{s:11,w:700,col:C.drop})}

/* ---------- 6 질문으로 가르기: 결정나무 ---------- */
function prism(pr,b,h,col,al){const [a0,a1,z0,z1]=[M1(b[0]),M1(b[1]),M3(b[2]),M3(b[3])];const top=[[a0,h,z0],[a1,h,z0],[a1,h,z1],[a0,h,z1]];
  poly(pr,[[a1,0,z0],[a1,0,z1],[a1,h,z1],[a1,h,z0]],col,C.ink,al*.8,.8);poly(pr,[[a0,0,z1],[a1,0,z1],[a1,h,z1],[a0,h,z1]],col,C.ink,al*.65,.8);poly(pr,top,col,C.ink,al,1)}
function s6(si,f,T){const NW=NARROW();const pr=cam({T,center:[6,3,6],cy:NW&&si>=2?H*.4:H*.56});axesN(pr,[AX_Y[0],{name:"비싼 비율",ticks:[[0,"0"],[HT/2,"0.5"],[HT,"1"]],len:HT+.5},AX_Y[2]]);
  const d2=D.tree.d2,rule=d2.rules;
  if(si<=1){/* 벽 세우기 */const k1=si===0?ease(f*1.4):1,k2=si===1?ease(f*1.4):0;
    const a=M1(rule[0][1]);poly(pr,[[a,0,0],[a,0,12],[a,HT*.9*k1,12],[a,HT*.9*k1,0]],C.X,C.X,.22,1.5);
    if(si===1){const z1=M3(rule[1][1]),z2=M3(rule[2][1]);poly(pr,[[0,0,z1],[a,0,z1],[a,HT*.9*k2,z1],[0,HT*.9*k2,z1]],C.Z,C.Z,.22,1.5);poly(pr,[[a,0,z2],[12,0,z2],[12,HT*.9*k2,z2],[a,HT*.9*k2,z2]],C.Z,C.Z,.22,1.5);
      if(k2>.9)d2.boxes.forEach(b=>prism(pr,b,HT*b[4],mix(C.drop,C.plain,b[4]),.5))}
    dots(TR.map(r=>({pr:pr(M1(r[0]),.05,M3(r[2])),col:r[4]?C.plain:C.drop,r:NW?1.8:2.4,al:.7})));
    badge(si===0?`질문 1 · 면적 x1 < ${rule[0][1]} ?`:`질문 2 · 연식 x3 < ${rule[1][1]} / ${rule[2][1]} ?`,W/2,20,{s:NW?11:13,col:si===0?C.X:C.Z});
    if(si===1&&k2>.9){const b=d2.boxes[2],P=pr((M1(b[0])+M1(b[1]))/2,HT*b[4]+.4,(M3(b[2])+M3(b[3]))/2);badge(`${b[5]}채 중 ${f3(b[4])}`,P[0],P[1]-8,{s:11,col:C.plain})}
    return}
  /* 끝까지 늘린 나무: 바닥 격자에 그린 판정 */const deep=D.grid.deep;for(let j=0;j<GZ.length-1;j++)for(let i=0;i<GX.length-1;i++){const v=deep[j*GX.length+i];poly(pr,[[M1(GX[i]),0,M3(GZ[j])],[M1(GX[i+1]),0,M3(GZ[j])],[M1(GX[i+1]),0,M3(GZ[j+1])],[M1(GX[i]),0,M3(GZ[j+1])]],v?C.plain:C.drop,null,.28)}
  const showTe=si>=3,DP=D.tree.deep.pred;dots((showTe?TE:TR).map(r=>{const g=DP[ROWS.indexOf(r)],wrong=showTe&&g!==r[4];return{pr:pr(M1(r[0]),.05,M3(r[2])),col:r[4]?C.plain:C.drop,r:wrong?4:(NW?2:2.6),ring:wrong?C.ink:null,al:showTe?.95:.7}}));
  badge(`끝까지 · 상자 ${D.tree.deep.leaves}개 · 깊이 ${D.tree.deep.depth}`,W/2,20,{s:NW?11:13,col:C.vio});
  /* 맞힌 비율 표 */const w=NW?170:230,h=NW?74:86,x=12,y=H-h-12;panel(x,y,w,h);txt("",x,y);
  [["",`학습 300`,`처음 보는 100`],["질문 2개",f3(d2.train),f3(d2.test)],["끝까지",f3(D.tree.deep.train),f3(D.tree.deep.test)]].forEach((rw,i)=>rw.forEach((v,j)=>txt(v,x+10+(j?(j===1?w*.42:w*.72):0),y+20+i*(NW?20:24),{s:NW?10:12,mono:j>0&&i>0,w:i===0||j===0?700:800,col:i===0?C.mute:(i===2&&j===2&&si>=3)?C.plain:C.ink})));
  if(si>=3)txt("○ = 처음 보는 집에서 틀린 판정",W-12,H-14,{a:"right",s:11,w:700,col:C.mute})}

/* ---------- 7 숲의 투표 ---------- */
function s7(si,f,T){const NW=NARROW(),side=W>=700;const pr=cam({T,center:[6,5,6],cx:side?W*.4:W/2,cy:side?H*.56:H*.46,wk:side?.75:1,k:side?20:(NW?27:22)});
  const L3=D.forest.three,lv=[0,3.6,7.2],merge=si>=2?ease(si===2?f*1.3:1):0;
  /* 바닥 테두리만 그린 축 */axesN(pr,[{name:"x1 면적",ticks:TK1},{name:"",hide:1},{name:"x3 연식",ticks:TK3}],{al:.7});
  L3.forEach((boxes,t)=>{const y=lv[t]*(1-merge)+11*merge,al=(1-merge*.85)*(si===0&&f<t*.3?0:1);if(al<=.02)return;
    boxes.forEach(b=>poly(pr,[[M1(b[0]),y,M3(b[2])],[M1(b[1]),y,M3(b[2])],[M1(b[1]),y,M3(b[3])],[M1(b[0]),y,M3(b[3])]],b[4]>=.5?C.plain:C.drop,C.panel,.42*al,.6));
    const P=pr(12.4,y,12.4);if(merge<.5)txt(`나무 ${t+1} · ${f3(D.forest.three_acc[t])}`,P[0]+6,P[1]+4,{s:NW?10:12,w:800,col:C.ink,al:1-merge*2})});
  if(merge>0){/* 숲 전체: 100그루 비율 평균을 높이로 */const fg=D.grid.forest;for(let j=0;j<GZ.length-1;j++)for(let i=0;i<GX.length-1;i++){const v=fg[j*GX.length+i],h=v*5*merge;
      poly(pr,[[M1(GX[i]),h,M3(GZ[j])],[M1(GX[i+1]),h,M3(GZ[j])],[M1(GX[i+1]),h,M3(GZ[j+1])],[M1(GX[i]),h,M3(GZ[j+1])]],mix(C.drop,C.plain,v),null,.75*merge)}
    badge("100그루 투표 · 높이 = 비싸다고 본 나무 비율",side?W*.4:W/2,20,{s:NW?10:12,col:C.sum,al:merge})}
  if(si>=2){/* 나무 수 → 처음 보는 집 맞힌 비율 */const ks=["1","3","10","30","100"],gw=D.forest.grow,w=side?W*.27:Math.min(250,W-24),h=side?H*.5:(NW?92:110),x=side?W-w-12:12,y=side?H*.25:H-h-12,show=si===2?ease(f*1.2)*5:5;
    const m=chart(x,y,w,h,{xr:[0,4],yr:[.8,.95],xt:[0,1,2,3,4],yt:[.8,.85,.9,.95],xf:i=>ks[i],yf:v=>v.toFixed(2),title:"나무 수 → 맞힌 비율",pl:34});
    const xs=[],ys=[];ks.forEach((k,i)=>{if(i<show){xs.push(i);ys.push(gw[k])}});pline(m,xs,ys,C.sum,2.4,{dots:1});if(show>=5)txt(f3(gw["100"]),m.X(4)-4,m.Y(gw["100"])-8,{a:"right",s:12,mono:1,w:800,col:C.sum});
    txt(`한 그루 ${f3(gw["1"])}`,m.X(0)+4,m.Y(gw["1"])+16,{s:10,mono:1,w:700,col:C.mute})}}

/* ---------- 8 연표 ---------- */
const HIST=[[1805,"최소제곱","르장드르",C.sum],[1958,"로지스틱 회귀","콕스",C.drop],[1984,"결정나무 CART","브라이먼 외",C.plain],[2001,"랜덤포레스트","브라이먼",C.vio]];
function s8(si,f,T){const NW=NARROW();const pr=cam({T,center:[6,3,3],yaw:.42,pit:.36,k:NW?17:19});
  /* 연도는 순서만 지키고 같은 간격으로 놓는다(1805와 1958 사이가 너무 멀어서) */
  line3(pr,[0,0,0],[12.6,0,0],C.X,2.4);const E=pr(13.2,0,0);txt("시간 →",E[0],E[1]+4,{s:12,w:800,col:C.X});
  HIST.forEach(([yr,n,who,col],i)=>{const vis=si===0?i<2:true,k=si===0?ease(f*2-i*.6):si===1&&i>=2?ease(f*2-(i-2)*.6):1;if(!vis||k<=0)return;const x=1.5+i*3.2,h=(2+i*1.4)*k,b0=x-.35,b1=x+.35;
    poly(pr,[[b0,0,0],[b1,0,0],[b1,h,0],[b0,h,0]],col,C.ink,.8,1);poly(pr,[[b1,0,0],[b1,0,.7],[b1,h,.7],[b1,h,0]],col,C.ink,.55,1);poly(pr,[[b0,h,0],[b1,h,0],[b1,h,.7],[b0,h,.7]],col,C.ink,.95,1);
    const Y=pr(x,0,0);txt(String(yr),Y[0],Y[1]+16,{a:"center",s:NW?10:12,mono:1,w:800,col:C.X,al:k});
    const P=pr(x,h+.3,.35);badge(n,P[0],P[1]-26,{s:NW?10:12,col,al:k});txt(who,P[0],P[1]-6,{a:"center",s:NW?9:11,w:600,col:C.mute,al:k})})}

/* ---------- 9 코드와 결과 ---------- */
function s9(si,f,T){const NW=NARROW();const rows=[["장면","모델","처음 보는 100채"],["가장 가까운 평면","선형회귀 (x1, x3)",`R² ${f3(LN.r2_test)} · MSE ${Math.round(LN.mse_test).toLocaleString()}`],["","선형회귀 (x1, x2, x3)",`MSE ${Math.round(LN.mse3_test).toLocaleString()}`],
   ["S자 언덕","로지스틱 회귀 · 기준 0.5",f3(D.logistic.acc_test["0.5"])],["질문 두 개","결정나무 · 깊이 2",f3(D.tree.d2.test)],["끝까지","결정나무 · 상자 "+D.tree.deep.leaves,`${f3(D.tree.deep.test)} (학습 ${f3(D.tree.deep.train)})`],["숲의 투표","랜덤포레스트 · 100그루",f3(D.forest.test)]];
  const x=14,w=W-28,rh=Math.min(44,(H-40)/rows.length),y0=(H-rh*rows.length)/2;panel(x,y0-8,w,rh*rows.length+12);
  rows.forEach((r,i)=>{const y=y0+rh*i+rh*.62,al=i===0?1:Math.min(1,(si===0?f*8:9)-i+1);if(al<=0)return;r.forEach((v,j)=>txt(v,x+(NW?8:12)+(NW?[0,w*.27,w*.6]:[0,w*.3,w*.66])[j],y,{s:NW?(j===2?10:9):13,w:i===0?700:j===2?800:600,mono:j===2&&i>0,col:i===0?C.mute:j===2?(i===6?C.sum:i===5?C.plain:C.ink):C.ink,al}));
    if(i>0){c.strokeStyle=C.grid;c.lineWidth=1;c.beginPath();c.moveTo(x+8,y0+rh*i);c.lineTo(x+w-8,y0+rh*i);c.stroke()}});
  txt("하숙집 400채 · 학습 300 · 시험 100 · 예시 데이터 (시드 6)",W/2,H-10,{a:"center",s:11,col:C.mute})}

/* ---------- 10 정리와 대가 ---------- */
function s10(si,f,T){const NW=NARROW();const pr=cam({T});axesN(pr,AX_X);dots(ROWS.map(r=>({pr:pr(...posOf(r,0)),col:r[4]?C.plain:C.drop,r:NW?2.2:2.9,al:.85})));
  chips(KEY,10);if(si>=1)badge("필요한 것: 정답 붙은 장부 · 처음 보는 집으로 확인",W/2,H-16,{s:NW?10:13,col:C.plain})}

const S=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10];
