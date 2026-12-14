// Placeholder 'videos': animated canvas pets. Swap for real media via content/manifest.json.
const FONT='Plus Jakarta Sans,sans-serif';
function ell(c,x,y,rx,ry,f,r=0){c.beginPath();c.ellipse(x,y,rx,ry,r,0,Math.PI*2);c.fillStyle=f;c.fill()}
function tri(c,a,f){c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(a[2],a[3]);c.lineTo(a[4],a[5]);c.closePath();c.fillStyle=f;c.fill()}
function head(c,p,o){
 const t=o.t||0,cat=p.kind=='cat';
 const tw=Math.sin(t*9)*(t%4<.4?.12:0);
 if(p.ears=='cat'||p.ears=='point'){
  const big=p.ears=='point';
  for(const s of [-1,1]){c.save();if(s>0)c.rotate(tw);
   tri(c,big?[-50*s,-18,-46*s,-96,-8*s,-50]:[-54*s,-22,-42*s,-84,-10*s,-52],p.fur);
   tri(c,big?[-42*s,-28,-41*s,-78,-18*s,-50]:[-46*s,-32,-40*s,-70,-20*s,-50],p.inner||(cat?'#f4a7b1':'#e8b08f'));c.restore()}
 }
 ell(c,0,0,62,58,p.fur);
 if(p.blaze)ell(c,0,4,15,44,p.fur2);
 ell(c,0,24,34,22,p.fur2);
 if(p.ears=='flop')for(const s of [-1,1])ell(c,-56*s,-2+Math.sin(t*3)*2,17,38,p.ear,.35*s);
 const lx=(o.lx||0)*3.5,ly=(o.ly||0)*3.5,bl=o.sleep||(t%3.7)<.13;
 for(const s of [-1,1]){const x=24*s,y=-6;
  if(bl){c.beginPath();c.arc(x,y-2,9,.15*Math.PI,.85*Math.PI);c.strokeStyle='#2a1d17';c.lineWidth=3.2;c.lineCap='round';c.stroke()}
  else if(cat){ell(c,x,y,10,12,p.eye);ell(c,x+lx,y+ly,3.6,9,'#111');ell(c,x-3+lx*.4,y-5,2.8,2.8,'#fff')}
  else{ell(c,x,y,9.5,10.5,'#22150e');ell(c,x-3+lx*.5,y-4+ly*.5,3.2,3.2,'#fff')}
 }
 ell(c,-40,20,9,5,'rgba(255,110,140,.32)');ell(c,40,20,9,5,'rgba(255,110,140,.32)');
 if(o.tongue&&!cat)ell(c,0,38,8,11+Math.sin(t*8),'#ef7d8e');
 if(cat){tri(c,[-7,11,7,11,0,18],'#e7838f')}else ell(c,0,13,11,7.5,'#1d1512');
 c.strokeStyle='#3a2a22';c.lineWidth=2.4;c.lineCap='round';
 c.beginPath();c.arc(-6.5,22,6.5,.1,Math.PI-.3);c.stroke();c.beginPath();c.arc(6.5,22,6.5,.3,Math.PI-.1);c.stroke();
 if(cat){c.strokeStyle=p.wh;c.lineWidth=1.4;for(const s of [-1,1])for(const k of [-1,0,1]){c.beginPath();c.moveTo(26*s,22+k*4);c.lineTo(64*s,16+k*9);c.stroke()}}
 if(o.hat){tri(c,[-18,-50,30,-60,14,-118],'#ffd23f');c.save();c.beginPath();c.moveTo(-18,-50);c.lineTo(30,-60);c.lineTo(14,-118);c.closePath();c.clip();for(let k=0;k<4;k++){c.fillStyle='#ff3d6e';c.fillRect(-30,-112+k*18,80,6)}c.restore();ell(c,14,-120,8,8,'#7c5cff')}
}
function pet(c,p,x,y,s,o){
 const t=o.t,dog=p.kind=='dog';
 c.save();c.translate(x,y);c.scale(s,s);
 const wag=Math.sin(t*(dog?10:2.2))*(dog?24:14)*(o.sleep?.15:1);
 c.strokeStyle=p.fur;c.lineCap='round';c.lineWidth=dog?17:13;
 c.beginPath();c.moveTo(40,120);c.quadraticCurveTo(118,112+wag*.3,96+wag,24);c.stroke();
 const br=o.sleep?1+Math.sin(t*1.6)*.03:1;
 ell(c,0,92,70*br,80*br,p.fur);ell(c,0,108,38,52,p.fur2);
 ell(c,-30,166,21,12,p.fur2);ell(c,30,166,21,12,p.fur2);
 c.save();c.translate(o.hx||0,(o.hy||0)+4);c.rotate(o.tilt||0);head(c,p,o);c.restore();
 c.restore();
}
function scene(c,W,H,it,t){
 const p=it.p,s=Math.min(W/390,H/700)*1.08,fy=H*.8,x=W/2,y=fy-168*s;
 const o={t};
 const bg=(w,f)=>{c.fillStyle=w;c.fillRect(0,0,W,H);c.fillStyle=f;c.fillRect(0,fy,W,H-fy)};
 switch(it.sc){
 case 'ball':{bg('#ffd9a0','#e9a76a');
  ell(c,W*.8,H*.2,W*.09,W*.09,'#ffe8c2');
  const bx=x+Math.sin(t*1.4)*W*.36,by=fy-Math.abs(Math.sin(t*2.8))*H*.22-16*s;
  o.lx=Math.sin(t*1.4);o.ly=Math.max(-1,Math.min(1,(by-y)/(H*.2)));o.hx=o.lx*7;o.tilt=o.lx*.12;o.tongue=1;
  ell(c,bx,fy+4*s,18*s,5*s,'rgba(0,0,0,.15)');
  pet(c,p,x,y,s,o);ell(c,bx,by,19*s,19*s,'#e8423f');c.strokeStyle='#fff';c.lineWidth=4*s;c.beginPath();c.arc(bx,by,19*s,t*5,t*5+2);c.stroke();break}
 case 'nap':{bg('#2b2f5c','#1f2244');
  const wx=W*.1,wy=H*.1,ww=W*.36;c.fillStyle='#3e4585';c.fillRect(wx,wy,ww,ww*1.2);ell(c,wx+ww*.65,wy+ww*.35,ww*.16,ww*.16,'#ffe9a8');
  for(let k=0;k<6;k++)ell(c,wx+((k*37)%ww),wy+((k*53)%(ww*1.2)),1.6*s,1.6*s,'rgba(255,255,255,'+(.5+.5*Math.sin(t*2+k))+')');
  c.strokeStyle='#5b63a8';c.lineWidth=6*s;c.strokeRect(wx,wy,ww,ww*1.2);
  ell(c,x,fy+2*s,150*s,30*s,'#c75b8a');
  o.sleep=1;o.tilt=.28;o.hy=14;pet(c,p,x,y,s,o);
  c.fillStyle='#fff';c.font=`800 ${24*s}px ${FONT}`;
  for(let k=0;k<3;k++){const ph=(t*.45+k/3)%1;c.globalAlpha=1-ph;c.font=`800 ${(16+ph*22)*s}px ${FONT}`;c.fillText('z',x+60*s+ph*50*s,y-80*s-ph*130*s)}
  c.globalAlpha=1;break}
 case 'butterfly':{bg('#9fd8ff','#7cc56b');
  ell(c,W*.82,H*.12,W*.08,W*.08,'#fff2a8');
  for(const [cx,cy] of [[W*.2,H*.16],[W*.55,H*.1]]){ell(c,cx,cy,W*.09,H*.022,'#fff');ell(c,cx+W*.06,cy-H*.012,W*.07,H*.022,'#fff')}
  for(let k=0;k<7;k++)ell(c,(k*71)%W,fy+10*s+(k%3)*20*s,5*s,5*s,k%2?'#fff':'#ffd23f');
  const bx=x+Math.sin(t*.9)*W*.32,by=H*.34+Math.sin(t*1.7)*H*.09,fl=.3+Math.abs(Math.sin(t*14))*.7;
  o.lx=Math.sin(t*.9);o.ly=-1;o.hx=o.lx*8;o.tilt=o.lx*.14;
  pet(c,p,x,y,s,o);
  c.save();c.translate(bx,by);c.scale(fl,1);ell(c,-11*s,-6*s,12*s,9*s,'#ff7a1a');ell(c,11*s,-6*s,12*s,9*s,'#ff7a1a');ell(c,-8*s,7*s,7*s,6*s,'#ffb15c');ell(c,8*s,7*s,7*s,6*s,'#ffb15c');c.restore();
  ell(c,bx,by,2.2*s,10*s,'#3a2a22');break}
 case 'rain':{bg('#4b5b6e','#36414f');
  const wx=W*.14,wy=H*.08,ww=W*.72,wh=H*.44;c.fillStyle='#8aa1b8';c.fillRect(wx,wy,ww,wh);
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.6*s;
  for(let i=0;i<46;i++){const rx=wx+((i*53.7)%ww),ry=wy+((t*260*s+i*97)%wh);c.beginPath();c.moveTo(rx,ry);c.lineTo(rx-3*s,Math.min(ry+14*s,wy+wh));c.stroke()}
  c.strokeStyle='#e9edf2';c.lineWidth=9*s;c.strokeRect(wx,wy,ww,wh);c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/2);c.lineTo(wx+ww,wy+wh/2);c.stroke();
  c.fillStyle='#e9edf2';c.fillRect(wx-14*s,wy+wh,ww+28*s,10*s);
  o.lx=-.4;o.ly=-.9;o.tilt=-.1+Math.sin(t*.6)*.06;o.hx=-4;pet(c,p,x,y,s,o);break}
 case 'party':{bg('#ff8fb1','#c95b86');
  const cols=['#ffd23f','#7c5cff','#3ec7ff','#fff','#ff3d6e'];
  c.strokeStyle='#fff';c.lineWidth=2*s;c.beginPath();c.moveTo(0,H*.06);c.quadraticCurveTo(W/2,H*.16,W,H*.06);c.stroke();
  for(let k=0;k<9;k++){const fx=W*(k+.5)/9,fy2=H*.06+Math.sin(Math.PI*(k+.5)/9)*H*.05;tri(c,[fx-12*s,fy2,fx+12*s,fy2,fx,fy2+24*s],cols[k%5])}
  o.hat=1;o.tongue=1;o.lx=Math.sin(t*.8)*.6;o.hx=o.lx*6;o.tilt=Math.sin(t*2)*.1;pet(c,p,x,y,s,o);
  for(let i=0;i<60;i++){const cx=(i*61.3)%W+Math.sin(t*2+i)*10*s,cy=((t*90*s+i*37*s)%(H+20))-10;c.save();c.translate(cx,cy);c.rotate(t*3+i);c.fillStyle=cols[i%5];c.fillRect(-3*s,-5*s,6*s,10*s);c.restore()}
  break}
 default:{bg('#f6e7c8','#d9b98c');
  c.fillStyle='#fff7e8';c.fillRect(W*.62,H*.14,W*.26,H*.2);c.fillStyle='#e9d4ad';c.fillRect(W*.64,H*.16,W*.22,H*.05);
  const e=Math.max(0,Math.sin(t*2.6));o.hy=e*22;o.tilt=0;o.ly=1;o.tongue=e>.5;
  pet(c,p,x,y,s,o);
  const bw=70*s,by=fy+8*s;ell(c,x,by-24*s,bw*.8,16*s,'#b5713d');
  c.beginPath();c.moveTo(x-bw,by-26*s);c.lineTo(x+bw,by-26*s);c.lineTo(x+bw*.75,by+12*s);c.lineTo(x-bw*.75,by+12*s);c.closePath();c.fillStyle='#4aa3df';c.fill();
  c.fillStyle='#fff';c.font=`800 ${14*s}px ${FONT}`;c.textAlign='center';c.fillText(p.name.toUpperCase(),x,by-2*s);c.textAlign='start'}
 }
}

const avCache={};
function avatar(p){if(avCache[p.id])return avCache[p.id];const cv=document.createElement('canvas');cv.width=cv.height=160;const c=cv.getContext('2d');
 c.fillStyle=p.kind=='cat'?'#ffd9a0':'#bfe4ff';c.fillRect(0,0,160,160);c.save();c.translate(80,98);c.scale(.95,.95);head(c,p,{t:1});c.restore();
 return avCache[p.id]=cv.toDataURL('image/png')}
const thCache={};
function thumb(it){if(thCache[it.id])return thCache[it.id];const cv=document.createElement('canvas');cv.width=180;cv.height=320;scene(cv.getContext('2d'),180,320,it,1.3);return thCache[it.id]=cv.toDataURL('image/jpeg',.8)}
export {head,pet,scene,avatar,thumb};
