const $=s=>document.querySelector(s);
// Mobile menu
$('#menu').onclick=()=>$('#nav').classList.toggle('open');
document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
// Theme toggle
const root=document.documentElement,tbtn=$('#theme');
function applyTheme(t){root.setAttribute('data-theme',t);tbtn.textContent=t==='dark'?'🌸':'🍃'}
let saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
applyTheme(saved||'light');
tbtn.onclick=()=>{const t=root.getAttribute('data-theme')==='dark'?'light':'dark';applyTheme(t);try{localStorage.setItem('theme',t)}catch(e){}};
// Typing role effect
const roles=['AI & Robotics Engineer','ML Engineer Intern','Python Developer','Full-stack Learner'];
let ri=0,ci=0,del=false;const el=$('#role');
(function type(){const w=roles[ri];ci+=del?-1:1;el.textContent=w.slice(0,ci);
let d=del?40:90;if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=300}
setTimeout(type,d)})();
// Scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
// Active nav link
const links=[...document.querySelectorAll('#nav a')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section').forEach(s=>so.observe(s));
// Contact form validation
$('#form').addEventListener('submit',e=>{e.preventDefault();
const n=$('#name').value.trim(),m=$('#email').value.trim(),t=$('#msg').value.trim();
$('#e-name').textContent=n?'':'Please enter your name.';
$('#e-email').textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)?'':'Please enter a valid email.';
$('#e-msg').textContent=t.length>=10?'':'Message should be at least 10 characters.';
if(n&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)&&t.length>=10){$('#status').textContent='Opening your email app, '+n+'…';const a=document.createElement('a');a.href='mailto:nameispugal07@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(t+' — From: '+n+' ('+m+')');a.click();e.target.reset()}
else $('#status').textContent='';});
$('#yr').textContent=new Date().getFullYear();
const tb=$('#top');addEventListener('scroll',()=>{tb.style.display=scrollY>400?'block':'none'});tb.onclick=()=>scrollTo({top:0,behavior:'smooth'});
