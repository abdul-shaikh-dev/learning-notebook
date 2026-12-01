'use strict';
const Calc = {
  bond(face,price,accrued=0){return {clean:face*price/100,dirty:face*price/100+accrued};},
  // Accrued interest: face × annual coupon % × days / year basis (365 for ACT/365, 360 for ACT/360 and 30/360).
  accrued(face,coupon,days,basis){return face*coupon/100*days/basis;},
  ipv(face,fo,ind,tolerance,reliable=true){const diff=face*(ind-fo)/100;const breach=Math.round(Math.abs(diff)*100)>Math.round(tolerance*100);return {fo:face*fo/100,ind:face*ind/100,diff,breach,status:!reliable?'Unverified source':breach?'Investigate difference':'Within amount tolerance'};},
  curve(rows){const out=rows.map(r=>({...r,impact:r.pv01*r.gap,breach:Math.round(Math.abs(r.gap)*10000)>Math.round(r.tol*10000)}));return {rows:out,net:out.reduce((s,r)=>s+r.impact,0),gross:out.reduce((s,r)=>s+Math.abs(r.impact),0),breaches:out.filter(r=>r.breach).length};},
  cva(exposures,pd,lgd,dfs,covered=0){const rows=exposures.map((ee,i)=>{const e=ee*(1-covered/100);return {ee:e,df:dfs[i],product:e*pd/100*dfs[i]};});const sum=rows.reduce((t,r)=>t+r.product,0);return {rows,sum,cva:sum*lgd/100};},
  pv(cash,rate,years){return cash/Math.pow(1+rate/100,years);},
  bridge(raw,booked,gross,eligible){if(eligible>booked)throw Error('The eligible same-source amount cannot exceed the total booked deduction.');return {fv:raw-booked,increment:Math.max(0,gross-eligible),prudent:raw-booked-Math.max(0,gross-eligible)};},
  fvh(quote,unobservable){return quote?'Level 1':unobservable?'Level 3':'Level 2';},
  uncertainty(mean,sd,face,side){const price=mean+(side==='long'?-1:1)*1.2815515655*sd;return {price,deduction:Math.abs(face)*(1.2815515655*sd)/100,low:mean-1.2815515655*sd,high:mean+1.2815515655*sd};},
  capital(cet1,ava,rwa){return {after:cet1-ava,beforePct:cet1/rwa*100,afterPct:(cet1-ava)/rwa*100,changeBp:ava/rwa*10000};}
};
if(typeof module!=='undefined')module.exports=Calc;
