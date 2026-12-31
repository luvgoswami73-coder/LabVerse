import {createPortal} from 'react-dom';
import {createRoot} from 'react-dom/client';
import SpotlightCard from './SpotlightCard';
import './practicals.css';

// Keep the native catalogue buttons and their keyboard/click behaviour.
// One observer serves both subjects, including searches and chapter changes.
const list = document.getElementById('cards');
const quality = document.getElementById('quality');
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
const lights = createRoot(document.createElement('div'));
const visible = new Set();
let observer;

function drawLights(){
  const physics = list.dataset.subject === 'phys';
  lights.render([...visible].map(button => createPortal(
    <SpotlightCard host={button} className="labLight" aria-hidden="true"
      spotlightColor={physics ? '#ffb25d' : '#46e3ca'}
      spotlightSize={270} intensity={.32} proximity={38}
      smoothing={.22} borderGlow={.9}/>, button, button.dataset.lab
  )));
}

function onVisibility(entries, source){
  if(source !== observer) return;
  let stagger = 0;
  for(const {target, isIntersecting} of entries){
    if(!isIntersecting){
      visible.delete(target);
      continue;
    }
    if(target.matches('button')) visible.add(target);
    if(target.classList.contains('lvWaiting')){
      target.style.setProperty('--wait', Math.min(stagger++, 5) * 42 + 'ms');
      target.classList.replace('lvWaiting','lvSeen');
    }
  }
  drawLights();
}

function connect(){
  observer?.disconnect();
  observer = null;
  visible.clear();
  lights.render(null);
  const enabled = !quiet.matches && quality.value !== 'Low' && 'IntersectionObserver' in window;
  list.classList.toggle('lvMotion',enabled);
  if(enabled) observer = new IntersectionObserver(onVisibility);
  for(const el of list.children){
    el.classList.toggle('lvWaiting',enabled && !el.classList.contains('lvSeen'));
    observer?.observe(el);
  }
}
new MutationObserver(connect).observe(list,{childList:true});
quality.addEventListener('change',connect);
quiet.addEventListener('change',connect);
connect();
