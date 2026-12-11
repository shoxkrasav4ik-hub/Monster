/* Approximate net sales (USD billions), Monster Beverage annual reports. Verify against filings before publishing. */
window.addEventListener('load',function(){
const S=[[2013,2.25],[2014,2.46],[2015,2.72],[2016,3.05],[2017,3.37],[2018,3.81],[2019,4.21],[2020,4.60],[2021,5.54],[2022,6.31],[2023,7.14],[2024,7.49]];
const line=S.map(s=>({y:String(s[0]),v:s[1]})),growth=S.slice(1).map((s,i)=>({y:String(s[0]),g:+((s[1]/S[i][1]-1)*100).toFixed(1)}));
// Simple SVG bars, used only if Morris.js fails to load
function fallback(id,data,key,pre,post){const el=document.getElementById(id),max=Math.max(...data.map(d=>d[key])),w=100/data.length;
el.innerHTML='<svg viewBox="0 0 100 60" preserveAspectRatio="none" style="width:100%;height:100%">'+data.map((d,i)=>{const h=d[key]/max*48;return `<rect x="${i*w+w*.15}" y="${52-h}" width="${w*.7}" height="${h}" fill="#95D600"/><text x="${i*w+w/2}" y="58" font-size="3" fill="#b9bec4" text-anchor="middle">${d.y.slice(2)}</text>`}).join('')+'</svg>'}
const opt={gridTextColor:'#b9bec4',gridLineColor:'#333',resize:true,parseTime:false};
try{
 new Morris.Area(Object.assign({element:'chLine',data:line,xkey:'y',ykeys:['v'],labels:['Net sales $B'],lineColors:['#95D600'],preUnits:'$',postUnits:'B',fillOpacity:.25,pointFillColors:['#050505'],pointStrokeColors:['#95D600'],lineWidth:3},opt));
 new Morris.Bar(Object.assign({element:'chBar',data:growth,xkey:'y',ykeys:['g'],labels:['Growth %'],barColors:['#95D600'],postUnits:'%',hideHover:'auto'},opt));
}catch(e){console.error('Morris failed:',e);document.getElementById('chLine').innerHTML='';document.getElementById('chBar').innerHTML='';fallback('chLine',line,'v');fallback('chBar',growth,'g')}
});
