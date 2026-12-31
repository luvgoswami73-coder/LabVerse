import './practicals';
import {createRoot} from 'react-dom/client';
import SplitText from './SplitText';
import MetallicPaint from './MetallicPaint';
const heading=document.querySelector('.headline h1'), logo=document.querySelector('header #symbol');
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const hover=matchMedia('(hover:hover) and (pointer:fine)');
const wrap=document.createElement('span'),metal=document.createElement('span');
wrap.className='lvMark';metal.className='lvMetal';wrap.setAttribute('aria-hidden','true');
const image='data:image/svg+xml,'+encodeURIComponent(logo.outerHTML.replace(/#[a-f0-9]{3,6}/gi,'#000').replace('<svg ','<svg width="160" height="160" '));
logo.before(wrap);wrap.append(logo,metal);
const mark=createRoot(metal), title=createRoot(heading);
heading.setAttribute('aria-label','LabVerse');
let previous='';
function refresh(){
 const front=document.body.classList.contains('front'), play=document.body.classList.contains('play');
 const motion=!quiet.matches&&document.getElementById('quality')?.value!=='Low';
 const key=[front,play,motion,document.hidden,hover.matches].join();
 if(key===previous)return;
 previous=key;
 title.render(front&&motion?<SplitText text="LabVerse" tag="b" trigger="load" effect="rise" duration={.82} delay={55} hoverEffect={hover.matches?'wave':'none'}/>:<>Lab<i>Verse</i></>);
 mark.render(motion&&!play?<MetallicPaint imageSrc={image} scale={1} speed={.36} color="#a0f7e6" dispersion={.16} edgeBend={.82} paused={document.hidden} mouseTilt={hover.matches?.32:0} intro={false} dpr={Math.min(devicePixelRatio,2)}/>:null);
}
new MutationObserver(refresh).observe(document.body,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',refresh);
document.getElementById('quality')?.addEventListener('change',refresh);
quiet.addEventListener('change',refresh);hover.addEventListener('change',refresh);refresh();
import SpotlightCard from './SpotlightCard';
import './cards.css';
const cards=[...document.querySelectorAll('#inside article')].map((el,i)=>{
 const label=el.querySelector('b').textContent.trim().split(/\s+/).pop();
 const description=el.querySelector('p').textContent;
 const glyph=document.querySelectorAll('#subjectPick svg')[i]?.innerHTML;
 return {root:createRoot(el),label,description,glyph};
});
function paintCards(active){
 cards.forEach(({root,label,description,glyph},i)=>{
 const tint=['#8df6dd','#ffd296','#becaff'][i];
 const content=<><div className="cardTop"><small>0{i+1}</small>
 <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{__html:glyph||'<path d="M4 3h16v18H4zM8 8h8M8 12h8M8 16h5"/>'}}/></div>
 <b>{i===2?'Lab guides':label}</b><p>{description}</p>
 {i<2&&<button onClick={()=>{document.querySelectorAll('#subjectPick button')[i].click();location.hash='labs'}}>Open {label} <span aria-hidden="true">↗</span></button>}</>;
 const props={className:'lvSubject',style:{'--tint':tint}};
 root.render(active?<SpotlightCard {...props} spotlightColor={tint} intensity={.19} spotlightSize={310} borderGlow={.9}>{content}</SpotlightCard>:<div {...props}>{content}</div>);
 });
}
let cardsOn;
function updateCards(){
 const active=document.body.classList.contains('front')&&!quiet.matches&&document.getElementById('quality').value!=='Low';
 if(active!==cardsOn){cardsOn=active;paintCards(active)}
}
new MutationObserver(updateCards).observe(document.body,{attributes:true,attributeFilter:['class']});
quiet.addEventListener('change',updateCards);
document.getElementById('quality').addEventListener('change',updateCards);
updateCards();
