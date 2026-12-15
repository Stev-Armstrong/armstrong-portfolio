
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog'), content=$('#content'), menu=$('#menu')
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const find=(name='Find a tutor',subject='')=>`<button data-find="${subject}">${name} ${arrow}</button>`
const link=(to,label)=>`<a class="link" href="#${to}">${label} ${arrow}</a>`
const wa='https://wa.me/2348183496780?text='
const chat=(label,msg)=>`<a class="btn" target="_blank" rel="noopener" href="${wa+encodeURIComponent(msg)}">${label} ↗</a>`
const art=`<div class="art">
<img fetchpriority="high" src="student.webp" alt="Smiling student carrying her schoolbooks">
<svg aria-hidden="true" viewBox="0 0 600 600" fill="none" stroke-linejoin="round" stroke-linecap="round">
<g stroke="#1956dc" stroke-width="3.5" transform="translate(10 65) rotate(-12 80 60)">
<path fill="#e5f1ff" d="M29 34 148 8 87 96 74 60Z"/><path d="M74 60 148 8 62 46 53 79 74 60M53 79 55 49 29 34" fill="#fff"/></g>
<path d="M52 155C-38 250 133 237 96 190C68 159 -27 274 54 316" stroke="#1956dc" stroke-width="2.5" stroke-dasharray="7 9"/>
<path d="M436 53 458 24M451 71 495 52M464 91 491 94" stroke="#ffb318" stroke-width="7"/>
<path d="m526 222 8-25 7 24 26 6-25 9-8 26-7-26-25-7Z" stroke="#1956dc" stroke-width="4"/>
<path d="m565 179 4-14 4 14 14 4-14 4-4 14-4-14-14-4Z" fill="#ffbd23"/>
<path d="m23 377 28-22 1 22 29-24" stroke="#ffb318" stroke-width="7"/>
</svg></div>`
const schools=`<div class="schools"><div class="wrap"><strong>Schools our <br>students attend</strong>${[[1,'Dansol'],[8,'Temple School'],[9,'Corona Schools'],[11,'Avi-Cenna'],[3,'Grenville'],[12,'Wellspring College']].map(([n,a])=>`<img src="s${n}.webp" alt="${a}">`).join('')}</div></div>`
const steps=[['Tell us where it gets tricky','Bring a marked test, a report or simply a question to a free consultation. Together we agree on what your child should be able to do next.'],['Meet a tutor who fits','Kadel checks qualifications and references, then considers personality, subject knowledge, location and your family’s schedule.'],['Work through it together','Your child tries a problem, explains their thinking and practises with the tutor. Lessons move at their pace, at home or online.'],['See what’s changed','Monthly assessments inform an emailed report. You can see what your child has mastered, what still needs work and what comes next.']]
const faq=[['Where do lessons take place?','Choose online lessons or ask for a home tutor in Lagos. Kadel serves areas including Magodo, Ikeja GRA, Opebi, Alausa and Lekki. You can also enquire about sessions at the tutorial centre.'],['How much does tutoring cost?','The initial consultation is free. Share your subject, class, lesson format and preferred schedule so Kadel can confirm a fee before you commit.'],['How are tutors screened?','Kadel interviews tutors, reviews their qualifications and checks references before matching them with a family.'],['Can we follow a different curriculum?','Tell us whether your child follows the Nigerian, British or American curriculum. If you’re unsure, share the class and topics with the team.'],['How do I know the lessons are working?',steps[3][1]],['Can I arrange lessons from abroad?','Yes. You can arrange support for a child in Lagos or request online lessons. Include your time zone when discussing availability.']]
const accordion=items=>items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')
const questions=`<section class="wrap split section"><div><h2>Parents often ask</h2>${link('contact','Talk to Kadel')}</div><div>${accordion(faq)}</div></section>`
const levels={
'Primary':[['Mathematics','Use everyday objects to make number bonds, fractions and word problems easier to understand.'],['English','Practise reading aloud, finding clues in a passage and writing complete sentences.'],['Basic Science','Turn observations into predictions and explain what happened in simple words.'],['Common Entrance','Build speed and accuracy with numerical and verbal reasoning practice.']],
'Junior secondary':[['Mathematics','Bridge the gap between arithmetic and algebra with ratios, equations and geometry.'],['English','Identify the main idea, plan a paragraph and edit grammar in context.'],['Basic Science','Connect class topics to familiar examples of forces, energy and living things.'],['BECE','Review core subjects and practise answering questions under time limits.']],
'Senior secondary':[['Mathematics','Work through indices, trigonometry and probability with clear intermediate steps.'],['English','Develop precise summaries, stronger essays and comprehension skills.'],['Physics','Visualise forces, draw diagrams and check units before calculating.'],['Chemistry','Move from balancing equations to mole calculations and practical reasoning.'],['Biology','Interpret diagrams and explain systems using the right terms.'],['Economics','Read graphs and connect supply, demand and inflation to daily life.']],
'Languages & tech':[['French','Build vocabulary and listening skills through short conversations.'],['Coding','Break a project into small instructions and test each change.'],['Robotics','Explore sensors, simple controls and how to debug a sequence.']]}
const exams={'WAEC':'Plan for WASSCE theory, objective questions and practical work. Start with the parts of the marking scheme where you lose marks.','JAMB UTME':'Work on Use of English and your chosen subjects with timed sets and a review of missed questions.','NECO':'Use syllabus-based revision and practise showing the steps behind each answer.','GCE':'Organise independent revision around your subject papers and a weekly practice routine.','IGCSE':'Bring your syllabus code and recent work to plan structured answers and past-paper practice.','SAT':'Practise reading, writing and maths in timed modules. Review the reasoning behind each choice.','IELTS':'Focus on the skill that needs the most work across listening, reading, writing and speaking.','TOEFL':'Practise responding clearly to academic reading and listening tasks, aloud and in writing.','GRE':'Target gaps in verbal reasoning, quantitative reasoning and analytical writing.','GMAT':'Sharpen quantitative and verbal reasoning and practise interpreting data under time pressure.'}
const subjects=`<section class="wrap section"><h2>What’s your child learning?</h2><div class="tabs">${Object.keys(levels).map(l=>`<button data-level="${l}">${l}</button>`).join('')}</div><div id="subjects"></div></section>`
function choose(l){
 document.querySelectorAll('[data-level]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.level===l))
 $('#subjects').innerHTML=levels[l].map(([s,d])=>`<button class="subject" data-class="${l}" data-find="${s}"><strong>${s}</strong><span>${d}</span>${arrow}</button>`).join('')+`<p>Looking for another subject? ${link('contact','Ask our team')}</p>`
}
const testimonials=[['“Mr Ade from Kadel tutors has helped my mathematics, I finished first last term”','Year 5 pupil · Ogudu, Lagos'],['“Kadel’s monthly counselling sessions helped me a lot”','Former Kadel student'],['“The whole Kadel team has made me a better tutor”','Maths tutor · Lagos']]
let quote=0
function showQuote(){let [t,a]=testimonials[quote];$('#quote').innerHTML=`<blockquote>${t}</blockquote><strong>${a}</strong>`}
const stories=`<section class="stories"><div class="wrap"><div id="quote" aria-live="polite"></div><div class="actions"><button data-slide="-1" aria-label="Previous testimonial">${arrow}</button><button data-slide="1" aria-label="Next testimonial">${arrow}</button></div></div></section>`
const process=`<section id="process" class="wrap split section"><img loading="lazy" src="home.webp" alt="Tutor helping a pupil work through a question"><div><small>How it works</small><h2>From the first conversation to the monthly report.</h2>${accordion(steps.map(([s,d],i)=>['0'+(i+1)+'　'+s,d]))}<br>${find()}</div></section>`
const intro=(label,title,body,buttons='',photo='online')=>`<section class="wrap intro split"><div><small>${label}</small><h1>${title}</h1><p>${body}</p><div class="actions">${buttons}</div></div><img src="${photo}.webp" alt="${photo==='online'?'Student studying online':'One-to-one lesson at home'}"></section>`
const home=`<section class="wrap hero"><div class="copy">
<h1>The right tutor<br>makes all the<br><em>difference.<svg viewBox="0 0 390 26" aria-hidden="true"><path fill="#ffbf21" d="M1 20 Q135 -12 383 12 Q401 19 371 20 Q190 7 10 26 Z"/></svg></em></h1>
<p>Personalised, one-to-one tutoring at home in Lagos or online, with monthly progress reports for parents.</p>
<div class="actions">${find()}<a class="how" href="#process"><span aria-hidden="true"><svg width="13" height="14" viewBox="0 0 13 14"><path d="M2 1 12 7 2 13Z" fill="currentColor"/></svg></span>How it works</a></div>
<div class="checks"><span>Screened tutors</span><span>Free consultation</span></div></div>${art}</section>${schools}
${subjects}${process}${stories}${questions}`


const guides=[
['How to tell where maths went wrong','A correct answer can hide a lucky guess. Ask your child to explain one question without looking at the previous solution.','Try ¾ + ½. If they say ⁴⁄₆, draw two equal rectangles. Divide both into quarters and ask how many quarters make a half. Now combine three quarters and two quarters.','Try a fresh example tomorrow. Note whether your child can explain why the denominator stays the same. That explanation is more useful to a tutor than the mark alone.'],
['A seven-day revision plan for WAEC','Day 1 · Pick one subject and attempt a short set of past questions without notes. Mark the answers and group the mistakes by topic.','Days 2–4 · Work on one weak topic each day. Read one worked example, cover it, then solve a similar question independently.','Days 5–7 · Mix the topics, sit a timed set and correct it. Compare the types of errors with day one and take two unresolved questions to your tutor.'],
['Making online lessons count','Before the lesson, put a notebook beside the laptop and open the last marked assignment. Test sound and keep a phone nearby as a backup.','During the lesson, ask the learner to show their working and talk through one unfamiliar question. Give them time to think before offering help.','Afterwards, write down one thing that became clearer and one question to revisit. Bring both notes to the next session.']]
const pages={
 home,
 tutoring:intro('Private tutoring','Lessons built around your child.','A quiet learner may need time to think aloud. A confident one may need a harder problem. Choose a school stage below to see what a session can cover.',find(),'home')+subjects+`<section class="wrap split section"><div><h2>At home in Lagos</h2><p>Tell us your neighbourhood and when school finishes. We’ll check local tutor availability and plan around your family’s routine.</p>${find('Request home lessons','At home')}</div><div><h2>Online, wherever you are</h2><p>Work through examples with a tutor over a live call. Share your time zone, curriculum and the topics your child is covering at school.</p>${find('Request online lessons','Online')}</div></section>`+questions,
 exams:intro('Exam preparation','Make revision time count.','Start with a marked paper. Your tutor can help separate gaps in understanding from mistakes caused by timing or exam technique.',link('papers','Explore exams'))+`<section class="wrap section" id="papers"><h2>Choose your exam</h2>${Object.entries(exams).map(([s,d])=>`<details><summary>${s}</summary><p>${d}</p>${find('Prepare for '+s,s)}</details>`).join('')}</section>`+questions,
 about:intro('About Kadel','It started with a request from parents.','In 2013, families kept asking Adeoluwa Omonijo and his team for help finding a tutor they could trust. That need shaped De-Kadel Educational Consult, now supporting learners at home in Lagos and online.',link('contact','Meet the team by phone'),'home')+schools+process+stories,
 resources:intro('Study guides','Try this at the next study session.','Short, practical guides for families, from spotting a gap in fractions to planning a week of exam revision.',link('guides','Browse guides'))+`<section id="guides" class="wrap section">${guides.map(([s,...p],i)=>`<details><summary>${s}</summary>${p.map(v=>'<p>'+v+'</p>').join('')}</details>`).join('')}<p><a class="link" href="https://kadeltutors.com/tutors/">Original Kadel blog archive ↗</a></p></section>`+questions,
 teach:intro('Become a tutor','Teach one learner at a time.','We’re looking for tutors who listen carefully, explain difficult ideas in more than one way and keep parents informed. Prepare your CV and details of the subjects and classes you teach.','<a class="btn" href="https://kadeltutors.com/become-a-tutor/">Apply on Kadel’s site ↗</a>','home')+`<section class="wrap section"><h2>What to expect</h2>${accordion([['Application and interview','Use Kadel’s application form to submit your CV. Be ready to discuss your qualifications, teaching experience and availability.'],['Reference checks','Kadel checks references before matching tutors with learners. Ask your referees before sharing their details.'],['Working with families','Agree learning goals, assess understanding regularly and prepare a monthly report that families can act on.']])}</section>`,
 contact:`<section class="wrap section"><small>Contact Kadel</small><h1>Let’s talk about learning.</h1><div class="split"><div><h2>Call or message</h2><p><a href="tel:+2348183496780">+234 818 349 6780</a><br><a href="tel:+2348104525055">+234 810 452 5055</a><br><a href="mailto:info@kadeltutors.com">info@kadeltutors.com</a></p>${chat('Chat on WhatsApp','Hello Kadel, I have a question about tutoring.')}</div><div><h2>Free consultation</h2><p>Tell us which subject is proving difficult and what a good result would look like. We’ll help you decide where to start.</p>${find('Plan a consultation')}</div></div></section>`+questions,
 business:intro('Business hub','Work with Kadel.','If your school or organisation has an educational programme, resource or event for families, tell us who it serves, what you propose and how Kadel could help.',chat('Discuss a partnership','Hello Kadel, I’d like to discuss an education partnership.')),
 privacy:`<article class="wrap section"><h1>Privacy on this preview</h1><p>This preview is hosted on GitHub Pages. The host may log requests. We don’t use advertising trackers or save your selections to a database. Your tutoring preferences stay on this page until you open WhatsApp or email, which passes the draft to that service. Send it there to contact Kadel.</p><p>Please leave out children’s names, home addresses and medical details. Tutor applications and archived articles open on Kadel’s existing site. Other sites have their own privacy practices.</p>${link('contact','Contact Kadel')}</article>`
}
function closeMenu(){menu.setAttribute('aria-expanded','false');$('header').classList.remove('open')}
menu.onclick=()=>{let open=$('header').classList.toggle('open');menu.setAttribute('aria-expanded',open)}
function render(){
 closeMenu();modal.close()
 const key=location.hash.slice(1)||'home'
 if(['guides','questions','process','papers'].includes(key)){
 if(!$("#"+key)){main.innerHTML=pages[({guides:'resources',papers:'exams'})[key]||'home']}
 }else main.innerHTML=pages[key]||home
 if($('#subjects'))choose('Primary')
 if($('#quote'))showQuote()
 document.title=(main.querySelector('h1')?.innerText.replaceAll('\n',' ')||'Private tutoring')+' | Kadel Tutors'
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+key))
 main.focus({preventScroll:true})
 const target=['guides','questions','process','papers'].includes(key)&&document.getElementById(key)
 if(target)target.scrollIntoView();else scrollTo(0,0)
}
addEventListener('hashchange',render)
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 if(b.matches('a')){closeMenu();if(b.hash===location.hash&&b.hash){e.preventDefault();render()}}
 if(b.hasAttribute('data-find'))start(b.dataset.find,b.dataset.class)
 if(b.dataset.level)choose(b.dataset.level)
 if(b.dataset.slide){quote=(quote+Number(b.dataset.slide)+testimonials.length)%testimonials.length;showQuote()}
})
$('.close').onclick=()=>modal.close()
modal.onclose=()=>content.replaceChildren()
let state
function start(s,l){
 closeMenu()
 state={stage:l||(Object.hasOwn(exams,s)?'Exam preparation':''),subject:['Online','At home'].includes(s)?'':s,mode:['Online','At home'].includes(s)?s:'',days:'Flexible',curriculum:'Not sure',area:''}
 modal.showModal();step(1)
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const select=(n,label,list)=>`<label>${label}<select required name="${n}"><option value="">Choose one</option>${list.map(i=>`<option ${state[n]===i?'selected':''}>${i}</option>`).join('')}</select></label>`
function step(n){
 let title=['What do you need help with?','Where and when?','Review your request'][n-1]
 let text='Hello Kadel, I’d like a free consultation.\n'+[state.stage,state.subject,state.mode,state.area,state.days,'Curriculum: '+state.curriculum].filter(Boolean).join(' · ')+'\nPlease confirm availability and fees.'
 content.innerHTML=`<small>Find a tutor　${n} / 3</small><h2 id="title" tabindex="-1">${title}</h2><form>
 ${n===1?select('stage','Learning stage',[...Object.keys(levels),'Exam preparation','Other'])+`<label>Subjects or exams<input name="subject" required maxlength="90" pattern=".*\\S.*" value="${esc(state.subject)}" placeholder="e.g. Maths, English or JAMB" list="suggestions"><datalist id="suggestions">${[...new Set([...Object.values(levels).flat().map(a=>a[0]),...Object.keys(exams)])].map(s=>'<option>'+s+'</option>').join('')}</datalist></label>`+select('curriculum','Curriculum',['Nigerian','British','American','Other','Not sure']):n===2?select('mode','Lesson format',['At home','Online','Tutorial centre','Open to advice'])+`<label>Neighbourhood or time zone (optional)<input name="area" maxlength="60" placeholder="e.g. Lekki or GMT+1" value="${esc(state.area)}"></label>`+select('days','Preferred schedule',['Weekdays','Weekends','Weekdays and weekends','Flexible']):`<p class="draft">${esc(text)}</p><p>Open a draft and send it to Kadel to complete your enquiry. No message has been sent yet.</p>${chat('Continue to WhatsApp',text)}<p><a class="link" href="mailto:info@kadeltutors.com?subject=Tutoring%20enquiry&body=${encodeURIComponent(text)}">Use email instead ↗</a></p>`}
 ${n<3?'<p>Leave out children’s names and exact addresses.</p>':''}<div class="actions">${n>1?'<button class="back" type="button">Back</button>':''}${n<3?'<button>Continue '+arrow+'</button>':''}</div></form>`
 $('#title').focus();modal.scrollTop=0
 const form=content.querySelector('form')
 function save(){Object.assign(state,Object.fromEntries(new FormData(form)))}
 form.onsubmit=e=>{e.preventDefault();save();if(n<3)step(n+1)}
 if($('.back'))$('.back').onclick=()=>{save();step(n-1)}
}
render()

