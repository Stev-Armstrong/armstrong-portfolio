
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog'), content=$('#content'), menu=$('#menu')
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const find=(name='Find a tutor',subject='')=>`<button data-find="${subject}">${name} ${arrow}</button>`
const link=(to,label)=>`<a class="link" href="#${to}">${label} ${arrow}</a>`
const wa='https://wa.me/2348104525055?text='
const chat=(label,msg)=>`<a class="btn" target="_blank" rel="noopener" href="${wa+encodeURIComponent(msg)}">${label} →</a>`
const art=`<div class="art"><div class="orbit"></div>
<img fetchpriority="high" src="student.webp" alt="Smiling student carrying her schoolbooks">
<svg aria-hidden="true" viewBox="0 0 600 600" fill="none" stroke-linejoin="round" stroke-linecap="round">
<g id="plane" stroke="#1956dc" stroke-width="3.5" transform="translate(52 155) rotate(-12) translate(-53 -79)">
<path fill="#e5f1ff" d="M29 34 148 8 87 96 74 60Z"/><path d="M74 60 148 8 62 46 53 79 74 60M53 79 55 49 29 34" fill="#fff"/></g>
<defs><mask id="flight" maskUnits="userSpaceOnUse" x="-50" y="0" width="220" height="400"><path id="ink" d="M52 155C-38 250 133 237 96 190C68 159 -27 274 54 316" stroke="white" stroke-width="7" stroke-linecap="butt"/></mask></defs><path mask="url(#flight)" id="trail" d="M52 155C-38 250 133 237 96 190C68 159 -27 274 54 316" stroke="#1956dc" stroke-width="2.5" stroke-dasharray="7 9"/>
<path d="M436 53 458 24M451 71 495 52M464 91 491 94" stroke="#ffb318" stroke-width="7"/>
<path d="m526 222 8-25 7 24 26 6-25 9-8 26-7-26-25-7Z" stroke="#1956dc" stroke-width="4"/>
<path d="m565 179 4-14 4 14 14 4-14 4-4 14-4-14-14-4Z" fill="#ffbd23"/>
<path d="m23 377 28-22 1 22 29-24" stroke="#ffb318" stroke-width="7"/>
</svg><button class="launch" aria-label="Fly the paper plane"></button></div>`
const schools=`<div class="schools"><div class="wrap"><strong>Schools our <br>students attend</strong>${[[1,'Dansol'],[8,'Temple School'],[9,'Corona Schools'],[11,'Avi-Cenna'],[3,'Grenville'],[12,'Wellspring College']].map(([n,a])=>`<img src="s${n}.webp" alt="${a}">`).join('')}</div></div>`
const steps=[['Tell us where it gets tricky','Bring a marked test, a report or simply a question to a free consultation. Together we agree on what your child should be able to do next.'],['Meet a tutor who fits','Kadel checks qualifications and references, then considers personality, subject knowledge, location and your family’s schedule.'],['Work through it together','Your child tries a problem, explains their thinking and practises with the tutor. Lessons move at their pace, at home or online.'],['See what’s changed','Monthly assessments inform an emailed report. You can see what your child has mastered, what still needs work and what comes next.']]
const faq=[['Where do lessons take place?','Choose online lessons or ask for a home tutor in Lagos. Kadel serves areas including Magodo, Ikeja GRA, Opebi, Alausa and Lekki. You can also enquire about sessions at the tutorial centre.'],['How much does tutoring cost?','The initial consultation is free. Share your subject, class, lesson format and preferred schedule so Kadel can confirm a fee before you commit.'],['How are tutors screened?','Kadel interviews tutors, reviews their qualifications and checks references before matching them with a family.'],['Can we follow a different curriculum?','Tell us whether your child follows the Nigerian, British or American curriculum. If you’re unsure, share the class and topics with the team.'],['How do I know the lessons are working?',steps[3][1]],['Can I arrange lessons from abroad?','Yes. You can arrange support for a child in Lagos or request online lessons. Include your time zone when discussing availability.']]
const accordion=items=>items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')
const exams={'WAEC':'Plan for WASSCE theory, objective questions and practical work. Start with the parts of the marking scheme where you lose marks.','JAMB UTME':'Work on Use of English and your chosen subjects with timed sets and a review of missed questions.','NECO':'Use syllabus-based revision and practise showing the steps behind each answer.','GCE':'Organise independent revision around your subject papers and a weekly practice routine.','IGCSE':'Bring your syllabus code and recent work to plan structured answers and past-paper practice.','SAT':'Practise reading, writing and maths in timed modules. Review the reasoning behind each choice.','IELTS':'Focus on the skill that needs the most work across listening, reading, writing and speaking.','TOEFL':'Practise responding clearly to academic reading and listening tasks, aloud and in writing.','GRE':'Target gaps in verbal reasoning, quantitative reasoning and analytical writing.','GMAT':'Sharpen quantitative and verbal reasoning and practise interpreting data under time pressure.'}
const testimonials=[['“Mr Ade from Kadel tutors has helped my mathematics, I finished first last term”','Year 5 pupil · Ogudu, Lagos'],['“Kadel’s monthly counselling sessions helped me a lot”','Former Kadel student'],['“The whole Kadel team has made me a better tutor”','Maths tutor · Lagos']]
let quote=0
function showQuote(){let [t,a]=testimonials[quote];$('#quote').innerHTML=`<blockquote>${t}</blockquote><strong>${a}</strong>`}
const stories=`<section class="stories"><div class="wrap"><div id="quote" aria-live="polite"></div><div class="actions"><button data-slide="-1" aria-label="Previous testimonial">${arrow}</button><button data-slide="1" aria-label="Next testimonial">${arrow}</button></div></div></section>`
const home=`<section class="wrap hero"><div class="copy">
<h1>The right tutor<br>makes all the<br><em>difference.<svg viewBox="0 0 390 26" aria-hidden="true"><path fill="#ffbf21" d="M1 20 Q135 -12 383 12 Q401 19 371 20 Q190 7 10 26 Z"/></svg></em></h1>
<p>Personalised, one-to-one tutoring at home in Lagos or online, with monthly progress reports for parents.</p>
<div class="actions">${find()}<a class="how" href="#process"><span aria-hidden="true"><svg width="13" height="14" viewBox="0 0 13 14"><path d="M1 5 6 10 12 5 12 8 6 13 1 8Z" fill="currentColor"/></svg></span>How it works</a></div>
<div class="checks"><span>Screened tutors</span><span>Free consultation</span></div></div>${art}</section>${schools}
`
const guides=[
['How to tell where maths went wrong','A correct answer can hide a lucky guess. Ask your child to explain one question without looking at the previous solution.','Try ¾ + ½. If they say ⁴⁄₆, draw two equal rectangles. Divide both into quarters and ask how many quarters make a half. Now combine three quarters and two quarters.','Try a fresh example tomorrow. Note whether your child can explain why the denominator stays the same. That explanation is more useful to a tutor than the mark alone.'],
['A seven-day revision plan for WAEC','Day 1 · Pick one subject and attempt a short set of past questions without notes. Mark the answers and group the mistakes by topic.','Days 2–4 · Work on one weak topic each day. Read one worked example, cover it, then solve a similar question independently.','Days 5–7 · Mix the topics, sit a timed set and correct it. Compare the types of errors with day one and take two unresolved questions to your tutor.'],
['Making online lessons count','Before the lesson, put a notebook beside the laptop and open the last marked assignment. Test sound and keep a phone nearby as a backup.','During the lesson, ask the learner to show their working and talk through one unfamiliar question. Give them time to think before offering help.','Afterwards, write down one thing that became clearer and one question to revisit. Bring both notes to the next session.']]
const catalog={
  "Primary": [
    "Mathematics",
    "English",
    "Basic Science",
    "Basic Technology",
    "Common Entrance"
  ],
  "Junior Secondary": [
    "Mathematics",
    "English",
    "Basic Science",
    "Basic Technology",
    "Physics",
    "Chemistry",
    "Biology",
    "Business Studies",
    "Civic Education",
    "Computer Studies / ICT",
    "Agricultural Science",
    "French",
    "History",
    "BECE"
  ],
  "Senior Secondary": [
    "Mathematics",
    "English",
    "Physics",
    "Chemistry",
    "Biology",
    "Technical Drawing",
    "Civic Education",
    "Further Mathematics",
    "Agricultural Science",
    "Geography",
    "Computer Science",
    "Accounting",
    "Commerce",
    "Economics",
    "Government",
    "Office Practice",
    "Marketing",
    "Insurance",
    "Literature in English",
    "CRS",
    "IRS",
    "History",
    "French",
    "Yoruba",
    "Igbo",
    "Hausa",
    "Fine Arts",
    "Music"
  ],
  "Tech skills": [
    "UI/UX Design",
    "HTML & CSS",
    "JavaScript",
    "Python",
    "WordPress",
    "Graphics Design",
    "React JS",
    "Robotics"
  ],
  "Languages": [
    "French",
    "Yoruba",
    "Igbo",
    "Hausa",
    "German"
  ]
}
catalog.Exams=Object.keys(exams)

const cats=Object.keys(catalog)
const projects=['Sketch a school timetable and turn it into a clickable prototype.','Build a portfolio that works on phones and laptops.','Make a quiz that checks answers and updates the score.','Write a guessing game using conditions, loops and hints.','Create a club website with pages, articles and a menu.','Design an event poster using type, colour and composition.','Build a revision planner with reusable components.','Use a sensor to tell a robot when to change direction.']
const photo=(id,alt='')=>`<img src="${id}.webp" alt="${alt}" loading="lazy">`
const ball=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4V96M4 50H96M18 18L82 82M18 82L82 18" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round"/></svg>`
const explore=`<section class="wrap section pathways"><small>Our programmes</small><h2>Where would you like to <em>start?</em></h2><div class="paths">
${[['primary','Primary school','Reading, number skills and Common Entrance practice.','primary'],['senior','Secondary school','From the first term of JSS 1 to the final exams in SS 3.','secondary'],['robot','Tech & design','Build a website, design an app or programme a robot.','tech']].map(([pic,title,p,url])=>`<a class="path reveal" href="#${url}"><div>${photo(pic)}</div><article><b>${title}</b><p>${p}</p><i>${arrow}</i></article></a>`).join('')}</div></section>`
const prep=`<section class="prep"><div class="wrap"><div><small>Exam preparation</small><h2>One exam.<br>One clear plan.</h2><p>Choose an exam to see what to practise first and how a tutor can help.</p><a href="#exams" class="btn">Explore exam prep ${arrow}</a></div><div class="papers reveal">${Object.keys(exams).map((e,i)=>`<a href="#exam-${i}">${e} ${arrow}</a>`).join('')}</div></div></section>`
const process=`<section id="process" class="wrap section journey"><div class="pin"><small>How it works</small><h2>Learning at <em>their pace.</em></h2>${photo('home','A tutor helping a pupil')}</div><div class="steps">${steps.map(([s,d],i)=>`<article><b>0${i+1}</b><h3>${s}</h3><p>${d}</p></article>`).join('')}${find('Get started')}</div></section>`
const questions=`<section id="questions" class="wrap section split faq"><div><small>Common questions</small><h2>Parents often ask</h2>${chat('Ask on WhatsApp','Hello Kadel, I have a question about lessons.')}</div><div>${accordion(faq)}</div></section>`
const end=`<section class="end"><div class="wrap">${ball}<div><h2>Tell us what you’d like to learn.</h2><p>Choose as many subjects as you need in one request.</p></div>${find()}</div></section>`
const intro=(name,title,p,button,img,alt)=>`<section class="banner"><div class="wrap"><div><small>${name}</small><h1>${title}</h1><p>${p}</p>${button}</div><figure>${photo(img,alt)}${ball}</figure></div></section>`
const lab=`<section class="wrap section split playground"><div><small>Try a mini lesson</small><h2>Can you turn a square into a circle?</h2><p>Drag the slider. This line of CSS controls the corners of the shape. At 50%, each corner reaches the middle of its side.</p>${link('tech','Discover tech skills')}</div><div class="lab"><div class="labtop"><i></i><i></i><i></i> <span>style.css</span></div><div class="experiment"><div id="sample">K</div></div><label>border-radius: <output>12%</output><input aria-label="Corner radius" type="range" min="0" max="50" value="12"></label></div></section>`
const courses=`<section class="wrap section"><small>Project ideas</small><h2>What will you make first?</h2><div id="showcase"></div></section>`


const lessonCards=`<section class="wrap section"><small>Tutoring options</small><h2>A lesson that fits your week.</h2><div class="options">${[['At home','A tutor comes to your home in Lagos. Tell us your area and when school finishes.'],['Online','Meet live from home, including outside Nigeria. Tell us your time zone.'],['Tutorial centre','Ask about places at the centre and the timetable for your subject.']].map(([m,p],i)=>`<article><small>0${i+1}</small><h3>${m}</h3><p>${p}</p>${find('Choose '+m.toLowerCase(),m)}</article>`).join('')}</div></section>`
const library=`<section id="guides" class="wrap section"><small>For parents and learners</small><h2>Take ten minutes today.</h2><div class="options reading">${guides.map(([s],i)=>`<article><small>${['MATHS','REVISION','STUDY HABITS'][i]}</small><strong aria-hidden="true">${['¾','7d','Aa'][i]}</strong><h3>${s}</h3><button data-guide="${i}">Read guide ${arrow}</button></article>`).join('')}</div></section>`
const pages={
 home:home+explore+prep+process+lab+stories+questions,
 tutoring:intro('Private tutoring','From the classroom to <em>your living room.</em>','Explore the full subject list. Add languages, exams or tech skills to the same plan.',find('Choose subjects'),'online','A learner attending an online class')+'<div class="wrap section" id="picker"></div>'+lessonCards,
 tech:intro('Kadel tech skills','From first sketch to <em>working app.</em>','Try coding, digital design or robotics with a tutor. Pick one skill or combine several to build a project of your own.',find('Choose tech skills','Tech skills'),'design','Learner creating a digital illustration')+courses+lab.replace(link('tech','Discover tech skills'),find('Try HTML & CSS','HTML & CSS')),
 exams:intro('Exam preparation','Practise with <em>a purpose.</em>','Bring your most recent marked paper. Together we’ll identify which topics need another explanation and where timed practice will help.',find('Choose exams','Exams'),'exam','A student completing a written test')+'<section class="wrap section" id="examplan"></section>',
 resources:intro('Study guides','Small changes for <em>study time.</em>','Practical exercises you can try with your child before the next lesson.',link('guides','Browse the guides'),'guides','Notepad and geometry tools')+library+'<div class="wrap archive"><a class="link" href="https://kadeltutors.com/tutors/">Read the Kadel blog archive →</a></div>',
 about:intro('Our story','It started with <em>parents asking.</em>','In 2013, families kept asking Adeoluwa Omonijo and his team for help finding tutors. Today Kadel Educational Consult supports learners at home in Lagos and online.',link('contact','Talk to the team'),'about','An education consultation')+`<section class="wrap section split"><h2>What you’ll hear from us each month.</h2><div><p>We assess what your child can now do independently and what still takes a little help. A monthly email brings those observations together.</p><div class="note"><small>Illustrative report excerpt</small>“She now finds a common denominator on her own. Next we’ll practise recognising when to add fractions in a word problem.”</div></div></section>`,
 teach:intro('Become a tutor','Help someone say <em>“I get it.”</em>','We look for tutors who listen, explain difficult concepts in different ways and give families useful feedback. Have your CV ready before you apply.','<a class="btn" href="https://kadeltutors.com/become-a-tutor/">Open Kadel application →</a>','teach','A tutor explaining a lesson')+`<section class="wrap section split"><h2>Joining the team</h2><div>${accordion([['01　Application and interview','Submit your CV on Kadel’s existing application page. Be ready to discuss subjects, qualifications, teaching experience and availability.'],['02　Reference checks','We check references before matching tutors with families. Ask your referees before sharing their details.'],['03　Working with families','Agree on goals, assess understanding and send a monthly progress report.']])}</div></section>`,
 contact:`<section class="wrap section"><small>Contact Kadel</small><h1>Let’s talk about <em>learning.</em></h1><div class="options"><article><h3>WhatsApp</h3><p>+234 810 452 5055</p>${chat('Start a chat','Hello Kadel, I have a question about tutoring.')}</article><article><h3>Call us</h3><p>Speak to the team in Lagos.</p><a href="tel:+2348104525055">+234 810 452 5055</a><br><a href="tel:+2348183496780">+234 818 349 6780</a></article><article><h3>Email</h3><p>Share your tutoring needs.</p><a class="link" href="mailto:info@kadeltutors.com">info@kadeltutors.com →</a></article></div></section>`,
 business:`<section class="wrap section"><small>Business hub</small><h1>Work with <em>Kadel.</em></h1><p>Have a school programme, learning resource or event in mind? Tell us who it serves, what you’re planning and how our tutors could help.</p>${chat('Discuss a partnership','Hello Kadel, I’d like to discuss an education partnership.')}</section>`,

 privacy:`<article class="wrap section"><h1>Privacy on this preview</h1><p>This preview is hosted on GitHub Pages. The host may log requests. We don’t use advertising trackers or save your selections to a database. Your tutoring preferences stay on this page until you open WhatsApp or email, which passes the draft to that service. Send it there to contact Kadel.</p><p>Please leave out children’s names, home addresses and medical details. Tutor applications and archived articles open on Kadel’s existing site. Other sites have their own privacy practices.</p>${link('contact','Contact Kadel')}</article>`
}
function closeMenu(){menu.setAttribute('aria-expanded','false');$('header').classList.remove('open')}
menu.onclick=()=>{let open=$('header').classList.toggle('open');menu.setAttribute('aria-expanded',open)}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const select=(n,label,list)=>`<label>${label}<select required name="${n}"><option value="">Choose one</option>${list.map(i=>`<option ${state[n]===i?'selected':''}>${i}</option>`).join('')}</select></label>`

let state={stage:'',mode:'',days:'Flexible',curriculum:'Not sure',area:'',count:'1',duration:'2 hours',gender:'No preference',start:'',notes:''}
let group='Primary',picked=new Set(),category='Primary'
const modes=['At home','Online','Tutorial centre','Open to advice']
const all=(q,root=document)=>Array.from(root.querySelectorAll(q))
const chips=(list,attr,active)=>list.map((s,i)=>`<button type="button" data-${attr}="${i}" aria-pressed="${active(s)}">${s}</button>`).join('')
function picker(g){
 category=g
 $('#picker').innerHTML=`<h2>Explore by subject</h2><div class="filters">${chips(cats,'cat',x=>x===g)}</div><div class="choices">${catalog[g].map(s=>`<button data-group="${g}" data-find="${s}">${s} +</button>`).join('')}</div>`
}
function examPlan(i){
 let exam=catalog.Exams[i]
 $('#examplan').innerHTML=`<h2>Choose an exam</h2><div class="filters">${chips(catalog.Exams,'exam',s=>s===exam)}</div><div class="plan"><b>${exam}</b><div><p>${exams[exam]}</p>${find('Prepare for '+exam,exam)}</div></div>`
}
function start(s,g){
 closeMenu()
 group=g||(cats.includes(s)?s:cats.find(k=>catalog[k].includes(s)))||group
 if(modes.includes(s))state.mode=s
 if(catalog[group].includes(s))picked.add(s)
 if(cats.indexOf(group)<3&&(!state.stage||g))state.stage=group
 modal.showModal();step(1)
}
function selections(){
 $('#chosen').innerHTML=`<strong>${picked.size} selected</strong>`+Array.from(picked).map(s=>`<button type="button" data-remove="${s}" aria-label="Remove ${s}">${s} ×</button>`).join('')
 $('#items').innerHTML=chips(catalog[group],'subject',s=>picked.has(s))
 $('#error').textContent=''
}
function step(n){
 const title=['What would you like to learn?','Plan your lessons','Review your request'][n-1]
 const text=['Hello Kadel, I’d like a free consultation.','Subjects and exams: '+[...picked].join(', '),'Learners: '+state.count+' · '+state.stage,'Curriculum: '+state.curriculum,'Format: '+state.mode+(state.area?' · '+state.area:''),'Schedule: '+state.days+' · '+state.duration,'Tutor preference: '+state.gender,state.start?'Start: '+state.start:'',state.notes,'Please confirm availability and fees.'].filter(Boolean).join('\n')
 content.innerHTML=`<small>Find a tutor　${n} / 3</small><h2 id="title" tabindex="-1">${title}</h2><form>
 ${n===1?`<p>Select multiple subjects across any of the groups below.</p><div class="filters">${chips(cats,'groupindex',s=>s===group)}</div><div id="items" class="choices"></div><div id="chosen" aria-live="polite"></div><div id="error" role="alert"></div>`:n===2?
 `<div class="fields">${select('stage','Learning stage',[...cats.slice(0,3),'Mixed levels','Other / Adult','Not sure'])}${select('count','Learners',['1','2','3','4','5+'])}${select('mode','Lesson format',modes)}${select('curriculum','Curriculum',['Nigerian','British','American','Other','Not sure'])}${select('days','Availability',['Weekdays','Weekends','Weekdays and weekends','Flexible'])}${select('duration','Lesson length',['2 hours','3 hours','4 hours','5+ hours','Flexible'])}${select('gender','Tutor preference',['No preference','Male','Female'])}<label>Preferred start<input type="date" name="start" value="${state.start}"></label></div><label>Area or time zone (optional)<input name="area" maxlength="50" value="${esc(state.area)}" placeholder="e.g. Ikeja or GMT+1"></label><label>Goals, days or other subjects (optional)<input name="notes" maxlength="200" value="${esc(state.notes)}" placeholder="e.g. Two afternoons a week, starting with fractions"></label><p>Leave out children’s names, diagnoses and exact addresses.</p>`:
 `<p class="draft">${esc(text)}</p><p>Send the draft to Kadel on <b>+234 810 452 5055</b> or by email. Nothing has been sent yet.</p>${chat('Continue to WhatsApp',text)}<p><a class="link" href="mailto:info@kadeltutors.com?subject=Tutoring%20enquiry&body=${encodeURIComponent(text)}">Use email instead →</a></p>`}
 <div class="actions formbar">${n>1?'<button class="back" type="button">Back</button>':'<button type="button" class="back" data-reset>Clear all</button>'}${n<3?'<button>Continue '+arrow+'</button>':''}</div></form>`
 if(n===1)selections()
 const f=$('form')
 function save(){Object.assign(state,Object.fromEntries(new FormData(f)))}
 f.oninput=save
 f.onsubmit=e=>{e.preventDefault();if(!picked.size){$('#error').textContent='Select at least one subject or exam.';return}save();if(n<3)step(n+1)}
 if(n>1)$('.back').onclick=()=>{save();step(n-1)}
 $('#title').focus();modal.scrollTop=0
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let motion,scrollFrame
function fly(){
 if(reduced.matches||!$('#plane'))return
 cancelAnimationFrame(motion)
 const path=$('#trail'),plane=$('#plane'),len=path.getTotalLength(),begin=performance.now()
 function draw(now){
 const t=Math.min(1,(now-begin)/1650),v=t*t*(3-2*t),pt=path.getPointAtLength(len*(1-v))
 const next=path.getPointAtLength(Math.max(0,len*(1-v)-3))
 const angle=Math.atan2(next.y-pt.y,next.x-pt.x)*180/Math.PI+40
 const scale=.32+.68*v
 plane.setAttribute('transform',`translate(${pt.x} ${pt.y}) rotate(${t>.88?angle+(-12-angle)*Math.min(1,(t-.88)/.11):angle}) scale(${scale}) translate(-53 -79)`)
 $('#ink').setAttribute('stroke-dasharray','0 '+(len*(1-v))+' '+len+' 0')
 path.style.opacity=Math.min(1,t*4)
 if(t<1)motion=requestAnimationFrame(draw)
 else{plane.setAttribute('transform','translate(52 155) rotate(-12) translate(-53 -79)');$('#ink').removeAttribute('stroke-dasharray')}
 }
 motion=requestAnimationFrame(draw)
}
function onScroll(){
 cancelAnimationFrame(scrollFrame)
 scrollFrame=requestAnimationFrame(()=>{
 const list=all('.steps article')
 let active=0
 list.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight*.58)active=i})
 list.forEach((el,i)=>el.classList.toggle('active',i===active))
 if(!reduced.matches&&$('.art'))$('.art').style.setProperty('--lift',Math.min(55,scrollY*.12)+'px')
 })
}
addEventListener('scroll',onScroll,{passive:true})
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}))
function render(){
 cancelAnimationFrame(motion);closeMenu();modal.close();observer.disconnect()
 const k=location.hash.slice(1)||'home'
 const examIndex=/^exam-[0-9]$/.test(k)?+k.slice(5):-1
 const key=examIndex>=0?'exams':['primary','secondary'].includes(k)?'tutoring':k==='guides'?'resources':Object.hasOwn(pages,k)?k:'home'
 main.innerHTML=pages[key]+(['teach','privacy','business'].includes(key)?'':end)
 main.dataset.page=key
 if($('#picker'))picker(k==='secondary'?cats[1]:cats[0])
 if($('#examplan'))examPlan(Math.max(0,examIndex))
 if($('#showcase'))showcase(0)
 if($('#quote'))showQuote()
 if($('#sample'))$('.lab input').oninput=e=>{$('#sample').style.borderRadius=$('output').textContent=e.target.value+'%'}
 all('.reveal,.options article,.projects button,.lab,.banner figure').forEach(e=>observer.observe(e))
 document.title=({home:'Private tutoring in Lagos and online',tech:'Tech skills',exams:'Exam prep',teach:'Become a tutor'})[key]||key.charAt(0).toUpperCase()+key.slice(1)
 document.title+=' | Kadel Educational Consult'
 all('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+key))
 main.focus({preventScroll:true})
 const id=examIndex>=0?'examplan':['primary','secondary'].includes(k)?'picker':['guides','questions','process'].includes(k)?k:null
 if(id)document.getElementById(id).scrollIntoView();else scrollTo(0,0)
 if(!id)fly()
 onScroll()
}
addEventListener('hashchange',render)
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 const d=b.dataset
 if(b.matches('a')){closeMenu();if(b.hash===location.hash&&b.hash){e.preventDefault();render()}}
 if('find'in d)start(d.find,d.group)
 if('skill'in d){showcase(+d.skill);$('[data-skill="'+d.skill+'"]').focus({preventScroll:true})}
 if('cat'in d)picker(cats[d.cat])
 if('exam'in d)examPlan(+d.exam)
 if('groupindex'in d){
 group=cats[d.groupindex]
 all('[data-groupindex]').forEach(el=>el.setAttribute('aria-pressed',el===b))
 selections()
 }
 if('subject'in d){
 const s=catalog[group][d.subject]
 if(picked.has(s))picked.delete(s);else picked.add(s)
 selections();$('[data-subject="'+d.subject+'"]').focus({preventScroll:true})
 }
 if('remove'in d){picked.delete(d.remove);selections()}
 if('reset'in d){picked.clear();selections()}
 if(d.slide){quote=(quote+Number(d.slide)+testimonials.length)%testimonials.length;showQuote()}
 if('guide'in d){const [s,...p]=guides[d.guide];content.innerHTML=`<small>Study guide</small><h2 id="title">${s}</h2>${p.map(t=>'<p>'+t+'</p>').join('')}`;modal.showModal();modal.scrollTop=0}
 if(b.matches('.launch'))fly()
})
$('.close').onclick=()=>modal.close()
render()


function showcase(index){
 const name=catalog['Tech skills'][index]
 const previews=[
 '<rect x="95" y="14" width="110" height="181" rx="17" fill="#11234d"/><rect x="101" y="22" width="98" height="162" rx="12" fill="white"/><circle cx="150" cy="59" r="18" fill="#ffbe21"/><path d="M112 97h73m-73 22h57m-57 23h63" stroke="#3261ef" stroke-width="10" stroke-linecap="round"/>',
 '<rect x="27" y="26" width="246" height="156" rx="14" fill="white"/><path d="M27 51H273" stroke="#cbd5ea" stroke-width="2"/><circle cx="43" cy="39" r="4" fill="#ff7653"/><circle cx="56" cy="39" r="4" fill="#ffbb22"/><rect x="46" y="71" width="86" height="92" rx="7" fill="#8b6dfa"/><path d="M152 83h98m-98 24h75m-75 24h92" stroke="#142857" stroke-width="10"/>',
 '<rect x="39" y="28" width="222" height="153" rx="20" fill="white"/><text x="150" y="91">4 × 3 = ?</text><rect x="61" y="110" width="81" height="47" rx="10" fill="#c3ebff"/><rect x="158" y="110" width="81" height="47" rx="10" fill="#80e4bc"/><text x="100" y="143">7</text><text x="199" y="143">12</text>',
 '<circle cx="84" cy="110" r="54" fill="#f4c630"/><circle cx="216" cy="110" r="54" fill="#b5dbff"/><circle cx="150" cy="83" r="60" fill="white"/><text x="64" y="126">1</text><text x="150" y="96" style="font-size:60px">?</text><text x="231" y="126">99</text>',
 '<rect x="30" y="21" width="240" height="165" rx="8" fill="white"/><rect x="43" y="35" width="213" height="82" rx="6" fill="#ffd354"/><text x="150" y="88">Our club</text><path stroke="#4365eb" stroke-width="12" d="M43 136h213M43 159h155"/>',
 '<g transform="rotate(-8 150 105)"><rect x="84" y="10" width="132" height="190" fill="#ffdf41"/><circle cx="150" cy="77" r="48" fill="#fa653e"/><path d="M91 124 149 53 205 124Z" fill="#7948ef"/><text x="150" y="166">ART</text></g>',
 '<rect x="28" y="22" width="244" height="164" rx="11" fill="white"/><path stroke="#18284a" stroke-width="9" d="M90 60h145M90 104h115M90 147h138"/><path fill="none" stroke="#278367" stroke-width="8" d="m46 55 11 12 19-22m-30 56 11 12 19-22"/><circle cx="60" cy="148" r="12" fill="#ffbd32"/>',
 '<rect x="67" y="55" width="166" height="119" rx="34" fill="#fed255"/><path stroke="#132551" stroke-width="7" d="M150 22v36M122 143h56"/><circle cx="150" cy="24" r="12" fill="#ff735c"/><rect x="84" y="78" width="132" height="48" rx="24" fill="#132551"/><circle cx="116" cy="102" r="11" fill="#9cf7d2"/><circle cx="184" cy="102" r="11" fill="#9cf7d2"/>'
 ]
 const root=$('#showcase')
 root.innerHTML=`<div class="menuSkills">${chips(catalog['Tech skills'],'skill',s=>s===name)}</div><div class="previewSkill"><svg viewBox="0 0 300 210" aria-hidden="true">${previews[index]}</svg><div><small>Project 0${index+1}</small><h3>${name}</h3><p>${projects[index]}</p><button data-find="${name}" data-group="Tech skills">Request lessons ${arrow}</button></div></div>`
}

