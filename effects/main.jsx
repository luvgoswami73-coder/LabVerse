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
