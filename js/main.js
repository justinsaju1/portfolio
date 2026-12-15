const S={star:'<path d="M50 6l12 30 32 3-24 21 8 32-28-17-28 17 8-32L6 39l32-3z"/>',heart:'<path d="M50 90C10 60 5 35 25 22c12-7 22 0 25 10 3-10 13-17 25-10 20 13 15 38-25 68z"/>',spark:'<path d="M50 4l6 40 40 6-40 6-6 40-6-40-40-6 40-6z"/>',smile:'<circle cx="50" cy="50" r="42"/><circle cx="36" cy="40" r="5" fill="#1b1b3a"/><circle cx="64" cy="40" r="5" fill="#1b1b3a"/><path d="M28 60q22 24 44 0" fill="none"/>',arrow:'<path d="M4 80C20 10 80 0 92 52"/><path d="M92 52l-3-24M92 52l-24-8" stroke-dasharray="none"/>',squig:'<path d="M2 50q12-30 24 0t24 0 24 0 24 0"/>'};
const line=['arrow','squig'],NS='http://www.w3.org/2000/svg';
document.querySelectorAll('i[data-d]').forEach(e=>{const k=e.dataset.d,s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 100 100');s.setAttribute('class','dd'+(line.includes(k)?' line':''));s.setAttribute('style',e.getAttribute('style')||'');s.setAttribute('aria-hidden','true');s.innerHTML=S[k];e.replaceWith(s)});
const pages=[['welcome','Welcome'],['about','About'],['education','Education'],['resume','Resume'],['offscreen','Off Screen'],['contact','Contact']];
const cur=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
const onePage=cur==='index';
const nav=document.getElementById('nav');
if(nav){nav.className='nav';nav.innerHTML='<a class="logo" href="'+(onePage?'#welcome':'index.html')+'">~justin~</a><button class="burger" aria-expanded="false">menu</button><ul>'+pages.map(p=>`<li><a href="${onePage?'#'+p[0]:'index.html#'+p[0]}">${p[1]}</a></li>`).join('')+'</ul>';
const b=nav.querySelector('.burger'),u=nav.querySelector('ul');b.onclick=()=>b.setAttribute('aria-expanded',u.classList.toggle('open'));
u.addEventListener('click',e=>{if(e.target.closest('a')){u.classList.remove('open');b.setAttribute('aria-expanded','false')}});
if(onePage){const links=[...u.querySelectorAll('a')],secs=links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);
const spy=()=>{const y=scrollY+innerHeight*.35;let id=secs.length?secs[0].id:'';for(const s of secs)if(s.getBoundingClientRect().top+scrollY<=y)id=s.id;
links.forEach(a=>{const on=a.hash==='#'+id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};
addEventListener('scroll',spy,{passive:true});spy()}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||e.metaKey||e.ctrlKey||a.target)return;e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=a.href,300)});
addEventListener('pageshow',e=>e.persisted&&document.body.classList.remove('out'));
const rv=document.querySelectorAll('.rv'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(calm||!('IntersectionObserver'in window))rv.forEach(e=>e.classList.add('in'));else{const o=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{threshold:.15});rv.forEach(e=>o.observe(e))}
const tl=document.querySelector('.tl');
if(tl){const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','path');svg.setAttribute('aria-hidden','true');tl.prepend(svg);
const go=()=>{const r=svg.querySelector('#cr');if(!r)return;const t=tl.getBoundingClientRect(),p=calm?1:Math.min(1,Math.max(0,(innerHeight*.75-t.top)/t.height));r.setAttribute('height',p*t.height)};
const draw=()=>{const w=tl.clientWidth,h=tl.clientHeight,m=w<760?w*.06:w/2,k=w<760?w*.04:w*.22;let d=`M${m} 0`;for(let y=0;y<h;y+=240){const a=(y/240)%2?-1:1;d+=`C${m+k*a} ${y+60} ${m-k*a} ${y+180} ${m} ${y+240}`}
svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.innerHTML=`<clipPath id="cp"><rect id="cr" width="${w}" height="0"/></clipPath><path d="${d}" fill="none" stroke="#ff3e8a" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 16" clip-path="url(#cp)"/>`;go()};
draw();addEventListener('resize',draw);addEventListener('scroll',go,{passive:true});addEventListener('load',draw)}
