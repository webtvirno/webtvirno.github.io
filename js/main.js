{
const sites={
bake:`<div class="m k1"><img src="images/bakery.jpg" alt=""><div class="fd"></div><nav><span>Хлеб</span><span>Выпечка</span><span>Кафе</span><b>МУКА</b><span>Доставка</span><span>Контакты</span><span class="o">Заказать</span></nav><h4>Мука</h4><div class="r"><p>Хлеб на закваске. Печём ночью — к утру он уже на вашем столе.</p><p class="t">Ежедневно<br>07:00 — 21:00</p></div></div>`,
shop:`<div class="m k2"><nav><b>Тепло®</b><span>Термосы</span><span>Кружки</span><span>Аксессуары</span><span class="c">Корзина (2)</span></nav><div class="n">12</div><div class="ph"><img src="images/thermos.jpg" alt=""></div><div class="tx"><small>Термос Т-1 · 0,75 л</small><h4>Держит тепло двенадцать часов</h4><div class="pr"><b>1 290 грн</b><span>Купить</span></div></div><div class="cl"><i style="background:#1e1e1e"></i><i style="background:#c9c3b6"></i><i style="background:#5e6b45"></i></div></div>`,
arch:`<div class="m k3"><h4>ПЛОСКОСТЬ</h4><div class="g"><div class="ph"><img src="images/architecture.jpg" alt=""></div><div class="ls"><p>Архитектурное бюро. Проектируем частные дома и небольшие общественные здания.</p>${[['Дом у сосен','2025'],['Дача на склоне','2024'],['Мастерская','2024'],['Дом на две семьи','2023']].map(([a,b],i)=>`<div><span>0${i+1}</span><span>${a}</span><span>${b}</span></div>`).join('')}</div></div></div>`,
cafe:`<div class="m k4"><img src="images/cafe.jpg" alt=""><div class="pn"><nav><b>Зерно</b><span>Меню</span><span>Обжарка</span><span>Адреса</span></nav><h4>Зерно</h4><p>Кофейня и обжарка. Каждое утро — свежий фильтр.</p><div class="mn">${[['Эспрессо',45],['Капучино',65],['Флэт уайт',75],['Фильтр дня',55]].map(([n,p])=>`<div><span>${n}</span><i></i><b>${p}</b></div>`).join('')}</div></div></div>`
};
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
document.documentElement.classList.add('js');
$('yr').textContent=new Date().getFullYear();
const clk=()=>{try{$('clock').textContent=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Kyiv',hour:'2-digit',minute:'2-digit'}).format(new Date())}catch{}};clk();setInterval(clk,30000);

/* smooth scroll */
let lenis=null;
if(!RM&&window.Lenis){lenis=new Lenis({duration:1.15,smoothWheel:true});}
const goTo=t=>{const el=document.querySelector(t);if(!el)return;if(lenis)lenis.scrollTo(el,{offset:-64});else el.scrollIntoView({behavior:RM?'auto':'smooth'})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;e.preventDefault();goTo(a.getAttribute('href'));history.replaceState(null,'',a.getAttribute('href'))});

/* menu */
const nav=$('nav'),bur=$('burger');
const setMenu=o=>{nav.classList.toggle('open',o);bur.setAttribute('aria-expanded',o);bur.textContent=o?'Закрыть':'Меню';if(lenis)o?lenis.stop():lenis.start();document.body.style.overflow=o?'hidden':''};
bur.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>960)setMenu(false)});

const frame=k=>`<div class="fr"><div class="mini">${sites[k]}</div></div>`;
document.querySelectorAll('.scr').forEach(s=>s.innerHTML=frame(s.dataset.k));

$('svc').innerHTML=[
 ['Лендинги','Одна страница под конкретную услугу или рекламу: посетитель быстро понимает предложение и оставляет заявку.'],
 ['Сайты-визитки','Аккуратное представительство бизнеса: кто вы, что предлагаете и как с вами связаться.'],
 ['Корпоративные сайты','Несколько разделов с услугами, информацией о компании и контактами — клиенты находят ответы без звонка.'],
 ['Редизайн','Обновляем устаревший сайт: современный вид, понятная структура и удобство на телефоне.'],
 ['Индивидуальная разработка','Калькуляторы, каталоги и другие функции под процессы вашего бизнеса.']
].map(([h,p])=>`<li class="rv"><h3 class="split">${h}</h3><p>${p}</p></li>`).join('');

const CS=[
 ['bake','Пекарня «Мука»','Лендинг · концепт 2026','Фото на весь экран и крупная антиква: ощущение ремесленной пекарни с первого взгляда.','#3a2a1f','5/4','9%','82%'],
 ['shop','Магазин «Тепло»','Интернет-магазин · концепт 2026','Один товар в фокусе, крупная цифра и минимум интерфейса.','#d9d1c1','4/5','10%','150%'],
 ['arch','Бюро «Плоскость»','Портфолио · концепт 2026','Строгая швейцарская сетка, название во всю ширину и список проектов.','#c9ccc6','4/5','8%','150%'],
 ['cafe','Кофейня «Зерно»','Сайт-визитка · концепт 2026','Глубокий зелёный, курсивная антиква и меню с ценами прямо на первом экране.','#22302a','5/4','9%','82%']
];
$('cases').innerHTML=CS.map(([k,t,m,d,c,ar,sx,sw],i)=>`<article class="cs rv"><button class="cover" type="button" data-i="${i}" style="--c:${c};--ar:${ar};--sx:${sx};--sw:${sw}" aria-label="Открыть концепт: ${t}">${frame(k)}</button><div class="meta2"><h3>${t}</h3><span class="mono">${m}</span></div><p>${d}</p></article>`).join('');
const vw=document.createElement('dialog');vw.className='vw';vw.innerHTML='<div id="vf"></div><div class="vb"><span class="mono" id="vt"></span><button class="x" id="vx">Закрыть ✕</button></div>';document.body.append(vw);
$('cases').addEventListener('click',e=>{const b=e.target.closest('.cover');if(!b)return;const c=CS[b.dataset.i];$('vf').innerHTML=frame(c[0]);$('vt').textContent=c[1]+' — демо-концепт';vw.showModal();fit();if(lenis)lenis.stop()});
$('vx').addEventListener('click',()=>vw.close());vw.addEventListener('close',()=>{if(lenis)lenis.start()});vw.addEventListener('click',e=>{if(e.target===vw)vw.close()});

const fit=()=>{for(const f of document.querySelectorAll('.fr')){const w=f.clientWidth;if(!w)continue;const m=f.firstElementChild;
 {const s=w/1000;f.style.height=625*s+'px';m.style.transform=`scale(${s})`}}};
const ro=new ResizeObserver(fit);ro.observe(document.body);

$('pl').innerHTML=[
 ['Сайт-визитка','Страница о бизнесе, услугах и контактах','1 500 грн'],
 ['Лендинг','Продающая страница с формой заявки','2 000 грн'],
 ['Многостраничный сайт','Несколько разделов, услуги, о компании','3 500 грн'],
 ['Индивидуальный проект','Нестандартный функционал под вашу задачу',null]
].map(([h,s,p])=>`<div class="rv"><h3>${h}<small>${s}</small></h3><span class="sum">${p?`<i>от</i>${p}`:'Договорная'}</span></div>`).join('');

const steps=['Обсуждение задачи','Согласование дизайна и стоимости','Разработка сайта','Проверка и внесение правок','Передача готового проекта'];
$('st').innerHTML=steps.map((t,i)=>`<li class="rv"><span class="mono">${i+1}/${steps.length}</span><h3>${t}</h3></li>`).join('');

$('qa').innerHTML=[
 ['Сколько стоит сайт?','Стартовые цены: сайт-визитка — от 1 500 грн, лендинг — от 2 000 грн, многостраничный сайт — от 3 500 грн. Окончательная стоимость зависит от объёма и сложности — называем её после обсуждения задачи.'],
 ['Сколько времени занимает разработка?','Зависит от объёма работы, количества страниц и готовности текстов и материалов. Сроки называем после обсуждения задачи и согласуем до начала работы.'],
 ['Будет ли сайт работать на телефоне?','Да. Каждый сайт адаптируем под смартфоны, планшеты и компьютеры и проверяем на разных экранах.'],
 ['Можно ли изменить дизайн?','Да. Дизайн согласуем с вами до начала разработки, а после неё есть отдельный этап проверки и правок.'],
 ['Как заказать сайт?','Заполните форму ниже — она подготовит текст заявки. Скопируйте его и отправьте нам в Instagram @webtvirno.'],
 ['Нужно ли отдельно оплачивать хостинг?','Да, домен и хостинг оплачиваются отдельно от разработки. Поможем выбрать вариант и всё настроить.']
].map(([q,a])=>`<details class="rv"><summary>${q}</summary><p>${a}</p></details>`).join('');

/* split words for mask reveal */
const split=el=>{let n=0;const walk=node=>{[...node.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const o=document.createElement('span');o.className='w';const i=document.createElement('span');i.textContent=w;i.style.transitionDelay=(n++*45)+'ms';o.append(i);f.append(o)});c.replaceWith(f)}else if(c.nodeType===1&&!c.classList.contains('w'))walk(c)})};walk(el)};
document.querySelector('.hero h1').classList.add('split');
$('contact').querySelector('h2').classList.add('split');
document.querySelectorAll('.split').forEach(split);

/* rolling button labels */
const label=(b,t)=>{const ar=b.querySelector('.ar');b.innerHTML=`<span class="bt"><span>${t}</span><span aria-hidden="true">${t}</span></span>`;if(ar)b.append(ar)};
document.querySelectorAll('.btn,.link').forEach(b=>{const t=[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();if(t)label(b,t)});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach((el,i)=>{if(el.closest('.hero')&&!el.matches('h1'))el.style.transitionDelay=(300+i*110)+'ms';io.observe(el)});

/* cursor + magnetic buttons */
const cur=$('cur');let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
if(FINE&&!RM){
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.classList.add('on')});
 cur.innerHTML='<span>Смотреть</span>';
 document.addEventListener('mouseover',e=>{const v=!!e.target.closest('.cover');cur.classList.toggle('view',v);cur.classList.toggle('big',!v&&!!e.target.closest('a,button,summary,select,input,textarea,label'))});
 document.querySelectorAll('.btn').forEach(b=>{
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
  b.addEventListener('mouseleave',()=>{b.style.transition='transform .6s cubic-bezier(.2,.7,.2,1)';b.style.transform='';setTimeout(()=>b.style.transition='',600)});
 });
}

/* scroll-linked motion */
const scr=[...document.querySelectorAll('.scr')],board=document.querySelector('.board');
const sp=[.1,-.06,.16],cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const loop=t=>{
 if(lenis)lenis.raf(t);
 cx+=(mx-cx)*.18;cy+=(my-cy)*.18;cur.style.transform=`translate(${cx}px,${cy}px)`;
 if(!RM){
  const vh=innerHeight,br=board.getBoundingClientRect();
  if(br.bottom>0&&br.top<vh){const off=(br.top+br.height/2-vh/2),dx=(mx/innerWidth-.5),dy=(my/vh-.5);scr.forEach((s,i)=>s.style.transform=`translate(${dx*(i+1)*-10}px,${off*sp[i]+dy*(i+1)*-8}px)`)}
 }
 requestAnimationFrame(loop);
};
requestAnimationFrame(loop);

/* form */
$('form').addEventListener('submit',e=>{
 e.preventDefault();
 const name=$('f-name').value.trim(),msg=$('f-msg').value.trim();
 if(!name){$('err').textContent='Укажите, пожалуйста, ваше имя.';$('f-name').focus();return}
 $('err').textContent='';
 $('txt').textContent=['Здравствуйте! Хочу обсудить сайт.',`Имя: ${name}`,`Тип сайта: ${$('f-type').value}`,`Бюджет: ${$('f-budget').value}`,msg?`Задача: ${msg}`:''].filter(Boolean).join('\n');
 $('out').hidden=false;if(lenis)lenis.resize();
});
$('copy').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText($('txt').textContent);label($('copy'),'Скопировано');$('hint').textContent='Теперь откройте директ и вставьте текст в сообщение.'}
 catch{const r=document.createRange();r.selectNodeContents($('txt'));const s=getSelection();s.removeAllRanges();s.addRange(r);$('hint').textContent='Текст выделен — скопируйте его вручную.'}
});
}
