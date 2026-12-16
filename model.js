(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Trinetra=api;})(globalThis,function(){
const presets=Object.freeze({
  conservative:Object.freeze({accounts:100,demoRate:8,pilotRate:25,paidRate:25,spend:100000,price:15000,margin:75}),
  base:Object.freeze({accounts:100,demoRate:12,pilotRate:100/3,paidRate:50,spend:100000,price:15000,margin:75}),
  upside:Object.freeze({accounts:100,demoRate:16,pilotRate:37.5,paidRate:60,spend:100000,price:15000,margin:75})
});
function forecast(x){
 for(const k of ['accounts','demoRate','pilotRate','paidRate','spend','price','margin']){
  if(typeof x[k]!=='number'||!Number.isFinite(x[k])||x[k]<0)throw new RangeError('Check '+k);
 }
 if(['demoRate','pilotRate','paidRate','margin'].some(k=>x[k]>100))throw new RangeError('Rates must be 0–100%.');
 const demos=x.accounts*x.demoRate/100,pilots=demos*x.pilotRate/100,paid=pilots*x.paidRate/100;
 const mrr=paid*x.price,arr=mrr*12,cac=paid>0?x.spend/paid:null,unitProfit=x.price*x.margin/100;
 return {demos,pilots,paid,mrr,arr,cac,payback:cac!==null&&unitProfit>0?cac/unitProfit:null};
}
function shortfall(actual,target){return actual===null||target<=0?null:(target-actual)/target*100;}
return {presets,forecast,shortfall};
});
