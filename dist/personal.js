document.addEventListener('DOMContentLoaded',()=>{const en=document.documentElement.lang==='en';const choose=(zh,enText)=>en?enText:zh;document.querySelectorAll('.brand').forEach(x=>{x.textContent='Zoe';x.setAttribute('aria-label','Zoe — Personal portfolio')});document.title=document.title.replace(/Big Pineapple Creative|大菠萝创意/g,'Zoe');document.querySelectorAll('.footer').forEach(x=>{x.querySelectorAll('p,span').forEach(y=>{if(y.textContent.includes('Big Pineapple Creative'))y.textContent='© '+new Date().getFullYear()+' Zoe'})});const hero=document.querySelector('.home-hero');if(hero){hero.className='home-hero personal-hero';hero.innerHTML='<p class="personal-kicker">Zoe / Independent designer</p><h1>'+choose('用视觉，<br>讲述<em>有意思的内容。</em>','Visual stories,<br><em>made personal.</em>')+'</h1><p>'+choose('我是 Zoe，关注内容、品牌与视觉表达。这里收集我的设计作品，以及每个项目背后的思考。','I’m Zoe. I work across visual content, brand communication and information design. This is a selection of my work and the thinking behind it.')+'</p>'}document.querySelectorAll('.reference-studio-note h2').forEach(x=>x.textContent=choose('记录作品，也记录思考。','A collection of work, and the thinking behind it.'));document.querySelectorAll('.home-strengths h2').forEach(x=>x.textContent=choose('我的工作方式','How I work'));if(document.body.dataset.page==='about'){document.querySelector('main').innerHTML='<section class="personal-about"><p class="personal-kicker">About / Zoe</p><h1>'+choose('你好，我是 Zoe。','Hello, I’m Zoe.')+'</h1><p class="personal-bio">'+choose('我关注品牌、内容与视觉之间的关系，通过设计，让信息更清晰，让表达更有吸引力。','I explore the relationship between brands, content and visual expression, using design to make information clearer and communication more engaging.')+'</p><div class="personal-tags"><span>Visual communication</span><span>Information design</span><span>Editorial</span></div><p>'+choose('这个网站记录我的设计实践：从信息图、内容视觉，到活动与出版物设计。案例资料与大菠萝创意网站共用，在这里以个人作品集的方式呈现。','This portfolio brings together my design work across infographics, visual content, events and publications. The project collection is shared with Big Pineapple Creative, presented here through a personal lens.')+'</p><p>'+choose('个人经历与更完整的介绍，将在后续继续补充。','A fuller biography and background will be added as this personal site develops.')+'</p><a href="'+(en?'/en/contact.html':'/contact.html')+'">'+choose('与我联系','Get in touch')+'</a></section>'}document.querySelectorAll('a').forEach(a=>{if(a.textContent.trim()==='了解我们')a.childNodes[0].textContent='关于我';if(a.textContent.trim()==='About us')a.childNodes[0].textContent='About me'});});
// Dark reference layout
document.addEventListener('DOMContentLoaded',()=>{
 const en=document.documentElement.lang==='en',prefix=en?'/en':'',page=document.body.dataset.page;
 const header=document.querySelector('.header'),language=header.querySelector('.language');
 header.className='header personal-header';header.innerHTML='<a class="brand" href="'+(en?'/en/':'/')+'">Zoe</a><nav class="personal-nav" aria-label="Main navigation"><a href="'+prefix+'/work.html"'+(page==='work'?' aria-current="page"':'')+'>Project</a><a href="'+prefix+'/cv.html"'+(page==='about'?' aria-current="page"':'')+'>CV</a><a href="'+prefix+'/contact.html"'+(page==='contact'?' aria-current="page"':'')+'>Contact</a></nav>';if(language)header.append(language);
 const hero=document.querySelector('.personal-hero');if(hero)hero.innerHTML='<p class="personal-kicker">'+(en?'Selected work<br>Design & visual stories':'精选作品<br>设计与视觉表达')+'</p><h1>'+(en?'Hello — I’m Zoe, an independent designer working across visual content, information design and brand communication. <strong>I turn ideas into clear, thoughtful visual stories.</strong>':'你好，我是 Zoe。<br>我关注内容、品牌与视觉表达，通过设计，<strong>让信息更清晰，让沟通更有吸引力。</strong>')+'</h1>';
});

document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.personal-hero .personal-kicker').forEach(el=>el.remove());});

document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.home-strengths').forEach(section=>section.remove());});

document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.project-link>img').forEach(img=>{const frame=document.createElement('div');frame.className='project-preview-frame';img.before(frame);frame.append(img);});});

document.addEventListener('DOMContentLoaded',()=>{
 const hero=document.querySelector('.personal-hero');if(!hero)return;hero.classList.add('personal-hero-statement');const h=hero.querySelector('h1');h.removeAttribute('style');h.setAttribute('aria-label',"Hello, I’m Zoe Zhang");h.textContent=document.documentElement.lang==='en'?'Hello — I’m Zoe, an independent designer working across visual content, information design and brand communication.':'你好，我是 Zoe，一名独立设计师，专注于内容视觉、信息设计与品牌传播。';
});

document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.contact-form-section').forEach(section=>section.remove());});

document.addEventListener('DOMContentLoaded',()=>{
 if(document.body.dataset.page!=='contact')return;
 const section=document.createElement('section');section.className='personal-contact';
 section.innerHTML='<h1>GET IN TOUCH</h1><a class="personal-contact-email" href="mailto:zoooezhang830@gmail.com">zoooezhang830@gmail.com</a><div class="personal-contact-social"><h2>Social:</h2><div class="personal-social-grid">'+[['xiaohongshu','Rednote'],['wechat','WeChat']].map(([file,label])=>'<figure><a href="/assets/contact/'+file+'.png" target="_blank" rel="noopener" aria-label="'+label+' QR code"><img src="/assets/contact/'+file+'.png" alt="'+label+' QR code" width="180" height="180"></a><figcaption>'+label+'</figcaption></figure>').join('')+'</div></div>';
 document.querySelector('main').replaceChildren(section);
});

document.addEventListener('DOMContentLoaded',()=>{
 const h=document.querySelector('.personal-hero-statement h1');if(!h||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const text=h.textContent,chars=Array.from(text);h.classList.add('typewriter-heading');h.setAttribute('aria-label',text);
 const space=document.createElement('span');space.className='typewriter-space';space.textContent=text;space.setAttribute('aria-hidden','true');
 const output=document.createElement('span');output.className='typewriter-output';output.setAttribute('aria-hidden','true');h.replaceChildren(space,output);
 let count=0,deleting=false,timer=0,visible=true;
 function tick(){timer=0;if(document.hidden||!visible)return;count+=deleting?-1:1;output.textContent=chars.slice(0,count).join('');let wait=deleting?18:48;if(count>=chars.length){deleting=true;wait=2600}else if(count<=0){deleting=false;wait=650}timer=setTimeout(tick,wait);}
 function resume(){if(!timer&&visible&&!document.hidden)timer=setTimeout(tick,200)}
 new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(!visible){clearTimeout(timer);timer=0}else resume()}).observe(h);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);timer=0}else resume()});
});

// Register after all page-specific content has been rendered.
document.addEventListener('DOMContentLoaded',()=>queueMicrotask(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
 document.querySelectorAll('.reveal').forEach(el=>{el.classList.remove('reveal');el.classList.add('visible')});
 const selector='.personal-header .brand,.personal-nav,.personal-header .language,main h1,main h2,main .project,main .cv-summary p,main .cv-intro-skills,main .cv-job,main .cv-section-body,main .personal-contact-email,main .personal-social-grid figure,main .project-info,main .project-gallery>*,main .next-project,.footer';
 const candidates=Array.from(document.querySelectorAll(selector));
 const targets=candidates.filter(el=>!candidates.some(parent=>parent!==el&&parent.contains(el)));
 let batch=0;const observer=new IntersectionObserver(entries=>{const ready=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);ready.forEach((e,i)=>{e.target.style.setProperty('--entry-delay',Math.min(i,3)*75+'ms');e.target.classList.add('page-entered');observer.unobserve(e.target)});},{threshold:.04,rootMargin:'0px 0px -24px 0px'});
 targets.forEach(el=>{el.classList.add('page-entry');observer.observe(el)});
 window.addEventListener('pageshow',event=>{if(event.persisted)targets.forEach(el=>el.classList.add('page-entered'))});
}));

document.addEventListener('DOMContentLoaded',()=>{
 const hero=document.querySelector('.personal-hero');if(!hero)return;
 const canvas=document.createElement('canvas');canvas.className='hero-glowing-dots';canvas.setAttribute('aria-hidden','true');hero.prepend(canvas);const ctx=canvas.getContext('2d');if(!ctx){canvas.remove();return}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),dots=[];let w=0,h=0,raf=0,last=0,visible=true;
 const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 function resize(){const box=hero.getBoundingClientRect();w=box.width;h=box.height;const d=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);dots.length=0;const gap=innerWidth<620?23:21;for(let y=10;y<h;y+=gap)for(let x=10;x<w;x+=gap){const seed=x*3+y*11;dots.push({x,y,phase:hash(seed)*Math.PI*2,speed:.18+hash(seed+1)*.32,size:.7+hash(seed+2)*1.1,rowDelay:hash(Math.round(y/gap)+500)*1.25})}draw(0);resume()}
 function draw(t){ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff';for(const p of dots){const wave=(Math.sin(p.x*.012+p.y*.009-t*.35)+Math.cos(p.y*.019-t*.24)+2)/4;const pulse=Math.pow((Math.sin(t*p.speed+p.phase)+1)/2,6);const edge=Math.min(1,p.x/90,(w-p.x)/90,p.y/65,(h-p.y)/65);const textMask=p.x>w*.46?.32:1;const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};const cycle=reduced.matches?4.5:t%10;const delay=p.x/w*3+p.rowDelay;const reveal=reduced.matches?1:smooth((cycle-delay)/.95)*(1-smooth((cycle-5.5-delay)/.9));const alpha=(.018+wave*.075+pulse*.24)*Math.max(0,edge)*textMask*reveal;ctx.globalAlpha=alpha;const r=p.size*(.45+wave*.65+pulse*.7)*reveal;if(r<.03)continue;ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fill();if(pulse>.86){ctx.globalAlpha=alpha*.10;ctx.beginPath();ctx.arc(p.x,p.y,r*3.5,0,Math.PI*2);ctx.fill()}}ctx.globalAlpha=1}
 function frame(now){raf=0;if(!visible||document.hidden||reduced.matches)return;if(now-last>40){draw(now/1000);last=now}raf=requestAnimationFrame(frame)}
 function resume(){if(!raf&&visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(frame)}
 new ResizeObserver(resize).observe(hero);new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(!visible){cancelAnimationFrame(raf);raf=0}else resume()}).observe(hero);document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else resume()});reduced.addEventListener('change',()=>{if(reduced.matches){cancelAnimationFrame(raf);raf=0;draw(0)}else resume()});
});

document.addEventListener('DOMContentLoaded',()=>{const brand=document.querySelector('.personal-header .brand');if(!brand)return;brand.classList.add('avatar-brand');brand.setAttribute('aria-label',document.documentElement.lang==='en'?'Zoe — Home':'Zoe — 首页');brand.innerHTML='<img src="/zoe-avatar.png" width="44" height="44" alt="Zoe">';});

document.addEventListener('DOMContentLoaded',()=>{if(document.body.dataset.page==='work')document.querySelector('.page-intro .intro-copy')?.remove();});

document.addEventListener('DOMContentLoaded',()=>{
 const header=document.querySelector('.personal-header'),nav=header?.querySelector('.personal-nav');if(!nav)return;
 nav.id='personal-navigation';const button=document.createElement('button');button.className='personal-menu-button';button.type='button';button.setAttribute('aria-controls',nav.id);button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','打开导航 / Open menu');button.innerHTML='<span></span><span></span>';header.append(button);
 function close(){header.classList.remove('personal-menu-open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','打开导航 / Open menu')}
 button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';header.classList.toggle('personal-menu-open',open);button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'关闭导航 / Close menu':'打开导航 / Open menu')});
 nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();button.focus()}});document.addEventListener('click',e=>{if(!header.contains(e.target))close()});matchMedia('(max-width:1200px)').addEventListener('change',close);
});

document.addEventListener('DOMContentLoaded',()=>{if(document.body.dataset.page==='project')document.querySelectorAll('.seo-project-title').forEach(el=>el.remove());});
