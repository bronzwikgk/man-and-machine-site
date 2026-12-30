const copy = JSON.parse(document.querySelector('script[type="application/json"]').textContent);
const turn = document.querySelector('figure button');
if(turn){
const wheel = document.querySelector('#wheel');
const rod = document.querySelector('#rod');
const piston = document.querySelector('#piston');
let angle = -1.05, previous, frame;
function draw(){
  const x = 83*Math.cos(angle), y = 83*Math.sin(angle);
  const reach = Math.sqrt(220**2-y**2);
  wheel.setAttribute('transform','rotate('+(angle*180/Math.PI+90)+')');
  rod.setAttribute('transform','translate('+(210+x)+' '+(232+y)+') rotate('+Math.atan2(-y,reach)*180/Math.PI+')');
  piston.setAttribute('transform','translate('+(210+x+reach)+' 232)');
}
function tick(now){
  angle += Math.min(now-(previous??now),50)*.0015;
  previous=now;
  draw();
  frame=requestAnimationFrame(tick);
}
draw();
turn.onclick=()=>{
  if(frame){
    cancelAnimationFrame(frame);
    frame=previous=undefined;
  }else frame=requestAnimationFrame(tick);
  turn.textContent=frame?copy.pause:copy.start;
  turn.setAttribute('aria-pressed',String(Boolean(frame)));
};
}
const holiday=document.querySelector('article button');
if(holiday){
const choices=document.querySelector('fieldset');
const result=document.querySelector('output');
const initial=result.textContent;
function report(){
 const waiting=copy.items.filter((_,i)=>!choices.elements[i].checked);
 result.textContent=waiting.length?copy.waiting+' '+waiting.join(', ')+'.':copy.done;
}
holiday.onclick=()=>{
 choices.hidden=!choices.hidden;
 holiday.textContent=choices.hidden?copy.leave:copy.return;
 for(const input of choices.elements) input.checked=false;
 if(choices.hidden) result.textContent=initial;
 else report();
};
choices.onchange=report;

}
