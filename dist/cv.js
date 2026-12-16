document.addEventListener('DOMContentLoaded',()=>{if(document.body.dataset.page!=='about')return;const en=document.documentElement.lang==='en',t=(zh,eng)=>en?eng:zh;
const jobs=[
 ['2022.04 — '+t('至今','Present'),'Big Pineapple Studio',t('创始人 / 创意设计师','Founder & Creative Designer'),t('创立大菠萝创意，围绕品牌传播、信息图、活动视觉与出版物开展设计工作。从需求梳理、创意方向到视觉执行，直接参与项目各阶段，并按项目需要与内容及制作伙伴协作。','Founded Big Pineapple Studio, working across brand communication, infographics, event visuals and publications. Personally involved from the brief and creative direction through to visual execution, collaborating with content and production specialists as projects require.')],
 ['2020.10 — 2022.04','Zhejiang Gongyuan Technology Co., LTD',t('视觉设计师','Visual Design Specialist'),t('为天猫、淘宝、闲鱼、阿里安全等业务的数字营销与公关传播制作视觉内容，参与阿里巴巴财报、天猫 618 及双 11 等传播项目的设计。','Created visual content for digital marketing and public communications across Tmall, Taobao, Xianyu and Alibaba Security. Contributed design work to Alibaba financial reporting and major campaigns including Tmall 618 and Double 11.')],
 ['2017.03 — 2019.05','Shanghai Haozhuo Data Service Co., LTD',t('高级视觉设计师','Senior Visual Designer'),t('参与 U-health App 的品牌体验设计，以及品牌推广与营销活动从策划配合到视觉落地的工作；为日常运营和大型活动制定、延展视觉规范。','Worked on brand experience design for the U-health app and supported brand and marketing campaigns from planning through visual delivery. Developed visual guidelines and applications for day-to-day communications and larger campaigns.')],
 ['2014.11 — 2017.03','Zhejiang Global Netrepreneur Media Co., LTD',t('视觉设计师','Visual Designer'),t('为“图媒体”及《天下网商》制作信息图与杂志版式，参与日常运营、市场活动和节日营销的视觉设计，积累了内容组织、数据表达与编辑设计经验。','Designed infographics and magazine layouts for Picture Media and Global Netrepreneur, alongside visual materials for everyday communications, marketing initiatives and seasonal campaigns. Built a foundation in content structure, information design and editorial layout.')]
];
const skills=en?['Information design & infographics','Brand & campaign communication','Editorial & publication design','Social media visuals','Event key visuals','Presentation design','Chinese–English layouts']:['信息图与数据可视化','品牌与营销传播设计','出版物与编辑设计','社交媒体视觉','活动主视觉','演示文稿设计','中英文版式编排'];
const section=(label,body)=>'<section class="cv-section"><h2>'+label+'</h2><div class="cv-section-body">'+body+'</div></section>';
document.title='CV — Zoe Zhang';document.querySelector('main').innerHTML='<article class="cv-page"><header class="cv-intro"><div><h1>Zoe Zhang</h1><div class="cv-summary"><p>'+t('我是 Zoe，一名常驻杭州的视觉设计师，自 2014 年起从事设计工作，关注信息图、品牌传播与出版物设计。从杂志版式到数字营销，我擅长梳理复杂内容，为不同媒介建立清晰、有节奏的视觉表达。','I’m Zoe, a visual designer based in Hangzhou, China. Working in design since 2014, I bring an editorial approach to infographics, brand communication and publications—organising complex content into clear, engaging visual stories across print and digital media.')+'</p><p>'+t('2022 年，我创立大菠萝创意，直接参与从需求沟通、创意方向到设计落地的全过程。服务经历涵盖设计团队与企业营销场景，支持独立项目及长期远程协作，也为面向中国与海外受众的内容提供视觉设计与双语编排。','In 2022, I founded Big Pineapple Studio, staying close to each project from the initial brief to the final design. My experience spans agency and in-house marketing contexts. I work on individual projects and ongoing remote collaborations, including visual content and bilingual layouts for audiences in China and beyond.')+'</p></div><div class="cv-skills cv-intro-skills">'+skills.map(s=>'<span>'+s+'</span>').join('')+'</div></div></header>'+
section(t('工作经历','Experience'),jobs.map(j=>'<div class="cv-job"><p class="cv-date">'+j[0]+'</p><div><div class="cv-company-line"><h3>'+j[1]+'</h3><p class="cv-role">'+j[2]+'</p></div><p>'+j[3]+'</p></div></div>').join(''))+
'</article>';
});

document.addEventListener('DOMContentLoaded',()=>{
 const page=document.querySelector('.cv-page'),link=document.querySelector('.personal-nav a');if(!page||!link)return;
 const align=()=>{const parent=page.parentElement.getBoundingClientRect(),r=link.getBoundingClientRect(),style=getComputedStyle(link);const offset=Math.max(0,r.left+parseFloat(style.paddingLeft||0)-parent.left);page.style.setProperty('--cv-align',offset+'px');};
 align();new ResizeObserver(align).observe(document.querySelector('.personal-header'));
});

document.addEventListener('DOMContentLoaded',()=>{document.querySelector('.cv-job')?.closest('.cv-section').classList.add('cv-experience');});

document.addEventListener('DOMContentLoaded',()=>{document.querySelector('.cv-experience>h2')?.remove();});

document.addEventListener('DOMContentLoaded',()=>{
 if(!document.querySelector('.cv-page'))return;
 const canvas=document.createElement('canvas');canvas.className='cv-city-background';canvas.setAttribute('aria-hidden','true');document.body.prepend(canvas);const ctx=canvas.getContext('2d');if(!ctx){canvas.remove();return}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let w=0,h=0,raf=0,last=0;
 const rand=n=>{const a=Math.sin(n*91.37+17.21)*43758.5453;return a-Math.floor(a)};
 const lights=Array.from({length:65},(_,i)=>({x:rand(i+1),y:rand(i+101),r:3+rand(i+201)*15,phase:rand(i+301)*Math.PI*2,speed:.25+rand(i+401)*.8,color:['#c9b16a','#7b9f73','#b94624','#aebbc1'][i%4],elongated:i%3===0}));
 function draw(t){ctx.clearRect(0,0,w,h);for(const p of lights){const x=((p.x+t*.004*p.speed)%1.15-.075)*w+Math.sin(t*.2+p.phase)*12,y=p.y*h+Math.sin(t*.16+p.phase)*10;const r=p.r*Math.min(w/1000,1.4),pulse=.65+.35*Math.sin(t*.4+p.phase);ctx.globalAlpha=(.07+.12*pulse)*(x>w*.45?.45:1);ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=r*1.6;ctx.beginPath();ctx.ellipse(x,y,r*(p.elongated?2.2:1),r*(p.elongated?.5:1),0,0,Math.PI*2);ctx.fill()}ctx.shadowBlur=0;ctx.globalAlpha=1;}
 function frame(now){raf=0;if(document.hidden||reduced.matches)return;if(now-last>60){draw(now/1000);last=now}raf=requestAnimationFrame(frame)}
 function resume(){if(!raf&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(frame)}
 function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,1.25);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw(0);resume()}
 addEventListener('resize',resize);document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else resume()});reduced.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;draw(0);resume()});resize();
});
