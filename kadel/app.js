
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
exams['Common Entrance']='Build confidence in maths, English and reasoning before the move to secondary school.'
const examIds=['waec','jamb','neco','gce','igcse','sat','ielts','toefl','gre','gmat','common']
catalog.Exams=Object.keys(exams)

const cats=Object.keys(catalog)
const projects=['Sketch a school timetable and turn it into a clickable prototype.','Build a portfolio that works on phones and laptops.','Make a quiz that checks answers and updates the score.','Write a guessing game using conditions, loops and hints.','Create a club website with pages, articles and a menu.','Design an event poster using type, colour and composition.','Build a revision planner with reusable components.','Use a sensor to tell a robot when to change direction.']
const photo=(id,alt='')=>`<img src="${id}.webp" alt="${alt}" loading="lazy">`
const ball=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4V96M4 50H96M18 18L82 82M18 82L82 18" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round"/></svg>`
const explore=`<section class="wrap section pathways"><small>Our programmes</small><h2>Where would you like to <em>start?</em></h2><div class="paths">
${[['primary','Primary school','Reading, number skills and Common Entrance practice.','primary'],['senior','Secondary school','From the first term of JSS 1 to the final exams in SS 3.','secondary'],['robot','Tech & design','Build a website, design an app or programme a robot.','tech']].map(([pic,title,p,url])=>`<a class="path reveal" href="#${url}"><div>${photo(pic)}</div><article><b>${title}</b><p>${p}</p><i>${arrow}</i></article></a>`).join('')}</div></section>`
const prep=`<section class="prep"><div class="wrap"><div><small>Exam preparation</small><h2>One exam.<br>One clear plan.</h2><p>Choose an exam to see what to practise first and how a tutor can help.</p><a href="#exams" class="btn">Explore exam prep ${arrow}</a></div><div class="papers reveal">${Object.keys(exams).map((e,i)=>`<a href="#exam-${i}">${e} ${arrow}</a>`).join('')}<a href="practice.html" class="freePaper">Free past questions ${arrow}</a></div></div></section>`
const process=`<section id="process" class="wrap section journey"><div class="pin"><small>How it works</small><h2>Learning at <em>their pace.</em></h2>${photo('home','A tutor helping a pupil')}</div><div class="steps">${steps.map(([s,d],i)=>`<article><b>0${i+1}</b><h3>${s}</h3><p>${d}</p></article>`).join('')}${find('Get started')}</div></section>`
const questions=`<section id="questions" class="wrap section split faq"><div><small>Common questions</small><h2>Parents often ask</h2>${chat('Ask on WhatsApp','Hello Kadel, I have a question about lessons.')}</div><div>${accordion(faq)}</div></section>`
const end=`<section class="end"><div class="wrap">${ball}<div><h2>Tell us what you’d like to learn.</h2><p>Choose as many subjects as you need in one request.</p></div>${find()}</div></section>`
const lab=`<section class="wrap section split playground"><div><small>Try a mini lesson</small><h2>Can you turn a square into a circle?</h2><p>Drag the slider. This line of CSS controls the corners of the shape. At 50%, each corner reaches the middle of its side.</p>${link('tech','Discover tech skills')}</div><div class="lab"><div class="labtop"><i></i><i></i><i></i> <span>style.css</span></div><div class="experiment"><div id="sample">K</div></div><label>border-radius: <output>12%</output><input aria-label="Corner radius" type="range" min="0" max="50" value="12"></label></div></section>`
const courses=`<section class="wrap section"><small>Project ideas</small><h2>What will you make first?</h2><div id="showcase"></div></section>`



const ink={
 book:'M5 14Q17 8 32 18Q47 8 59 14V51Q46 46 32 55Q17 46 5 51ZM32 18V55M12 23L24 26M12 32L24 35M40 26L52 22M40 35L52 31',
 code:'M18 16L3 32L18 48M46 16L61 32L46 48M39 7L25 57',
 clock:'M32 13a22 22 0 1 0 .1 0M25 5H39M32 5V13M49 19L55 13M32 22V35L42 40',
 heart:'M32 55C25 48 5 34 5 21C5 5 24 3 32 18C40 3 59 5 59 21C59 34 39 48 32 55ZM13 21Q13 15 18 15',
 pencil:'M7 56L10 41L45 6Q48 3 51 6L58 13Q60 16 57 19L23 53ZM10 41L23 53M39 12L51 24M17 47L45 18M33 57H60',
 talk:'M7 10H57V46H32L15 58V46H7ZM17 22H46M17 32H37',
 bulb:'M22 43C21 34 12 33 12 23A20 20 0 0 1 52 23C52 33 43 34 42 43ZM22 50H42M27 57H37M32 43V30L24 23M32 30L40 23',
 home:'M4 29L32 5L60 29M11 24V56H53V24M25 56V36H39V56',
 screen:'M10 44V10H54V44M4 44H60L54 54H10ZM27 21L39 27L27 33Z',
 school:'M5 21L32 6L59 21ZM12 29V47M25 29V47M39 29V47M52 29V47M7 48H57M3 56H61',
 check:'M8 34L24 50L57 12', lock:'M11 26H53V57H11ZM20 26V17A12 12 0 1 1 44 17V26M32 38V46'}
const sketch=id=>`<svg viewBox="0 0 64 64" class="pen" aria-hidden="true"><path d="${ink[id]}" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/></svg>`
const stamp=(id,text)=>`<aside aria-hidden="true" class="stamp">${sketch(id)}${text}</aside>`
const hero=(name,title,p,button,img,alt,icon,caption)=>`<section class="banner"><div class="wrap"><div><small>${name}</small><h1>${title}</h1><p>${p}</p>${button}</div><figure>${photo(img,alt)}${ball}${stamp(icon,caption)}<svg class="flourish" viewBox="0 0 120 100" aria-hidden="true"><path d="M5 55 29 7M33 70 89 23M50 91 111 74" stroke="currentColor" stroke-linecap="round" stroke-width="9" pathLength="1" fill="none"/></svg></figure></div></section>`
const gotoSection=(id,title)=>`<button data-jump="${id}">${title} ${arrow}</button>`
const lessons=`<section class="wash"><div class="wrap section"><small>Lesson formats</small><h2>A lesson that fits your week.</h2><div class="options formats">${[['At home','A tutor comes to your home in Lagos. Tell us your neighbourhood and when school finishes.','home'],['Online','Work through examples live with a tutor. Share your time zone if you’re joining from abroad.','screen'],['Tutorial centre','Ask about the location, timetable and available places for your subject before you travel.','school']].map(([m,p,icon])=>`<article>${sketch(icon)}<h3>${m}</h3><p>${p}</p>${find('Choose '+m.toLowerCase(),m)}</article>`).join('')}</div></div></section>`
const dark=(label,title,inside)=>`<section class="night"><div class="wrap section split"><div><small>${label}</small><h2>${title}</h2></div><div class="reveal">${inside}</div></div></section>`
const photoStory=(id,alt,tag,title,content)=>`<section class="wrap section split feature"><div class="reveal">${photo(id,alt)}</div><div><small>${tag}</small><h2>${title}</h2>${content}</div></section>`
const reportData=[
 ['Mathematics','Fractions','Finds a common denominator without a prompt.','Choosing the right operation in a word problem.','Ask how much pizza is left if you eat ¼ and a friend eats ½.'],
 ['English','Reading comprehension','Finds the main idea and summarises it in one sentence.','Using a quote from the passage to support an opinion.','Read a short story together. Ask which line gives a clue about how the character feels.'],
 ['Python','Loops','Uses a loop to repeat an action a fixed number of times.','Knowing when a loop should stop.','Ask for a countdown from ten and a prediction of the last number printed.']]
const reports=dark('Monthly feedback','What does progress look like?',`<div class="sheet"><small>Sample report</small><div id="report"></div></div>`)
const guideList=`<section id="guides" class="wrap section"><small>Study guides</small><h2>One idea to try <em>today.</em></h2><div class="options reading">${guides.map(([s],i)=>`<article><small>${['Maths','Revision','Study habits'][i]}</small><strong aria-hidden="true">${['¾','7d','Aa'][i]}</strong><h3>${s}</h3><button data-guide="${i}">Read guide ${arrow}</button></article>`).join('')}</div><a class="link archiveLink" href="https://kadeltutors.com/tutors/">Explore Kadel’s blog archive ${arrow}</a></section>`
const decks=[['Fractions','What is ¾ + ½?','1¼','Write ½ as ²⁄₄. Three quarters plus two quarters gives five quarters.'],['English','Which word is the adverb in “Ada closed the door quietly”?','Quietly','It tells us how Ada closed the door.'],['Physics','A bike covers 60 metres in 12 seconds. What is its average speed?','5 m/s','Divide the distance by the time. 60 ÷ 12 = 5.'],['Python','What does print(3 ** 2) display?','9','In Python, ** raises a number to a power. Three squared is nine.']]
const flash=dark('Quick practice','Can you explain your answer?',`<div class="deck" id="flash" aria-live="polite"></div>`)
const apply='<a class="btn" href="https://kadeltutors.com/become-a-tutor/">Open tutor application →</a>'
const checks=`<section class="wrap section split onboarding"><div><small>Before you apply</small><h2>Put your teaching experience on paper.</h2><p>Use this checklist to prepare. You’ll submit your CV through the existing Kadel application form.</p>${apply}</div><div class="sheet reveal"><small>Application checklist</small><progress max="4" value="0"></progress>${['Update your CV with your qualifications.','List subjects, classes and curricula you teach.','Note your location and weekly availability.','Ask your referees before sharing their details.'].map(s=>`<label><input type="checkbox">${s}</label>`).join('')}<output aria-live="polite">0 of 4 ready</output></div></section>`
const contactPanel=(partner=false)=>`<section id="message" class="wrap section split compose"><div><small>${partner?'Partnership enquiry':'Contact options'}</small><h2>${partner?'What do you have in mind?':'Choose how to reach us.'}</h2>${partner?'<p>Tell us about your school, event or resource, who it’s for and what you’d like Kadel to contribute.</p>':'<a href="tel:+2348104525055">+234 810 452 5055</a><a href="tel:+2348183496780">+234 818 349 6780</a>'}<a href="mailto:info@kadeltutors.com">info@kadeltutors.com</a></div><div class="composer"><label>Topic<select id="topic">${(partner?['School programme','Educational event','Learning resource','Other partnership']:['Private tutoring','Exam preparation','Tech lessons','Becoming a tutor','Existing lessons','Other enquiry']).map(t=>'<option>'+t+'</option>').join('')}</select></label><label>Your message<textarea maxlength="500" id="words" rows="4" placeholder="${partner?'Our school is planning…':'I would like to ask about…'}"></textarea></label><p>Leave out children’s private details. Review and send your draft in the app you choose.</p><div id="drafts" class="actions"></div></div></section>`

const awards=[
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/TIWA-JAMB-768x439.jpg",
  "group": "JAMB 2026",
  "label": "333 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/NAZA-JAMB-768x439.jpg",
  "group": "JAMB 2026",
  "label": "284 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/JOSHUA-JAMB-768x439.jpg",
  "group": "JAMB 2026",
  "label": "273 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/DANIELLA-JAMB-768x439.jpg",
  "group": "JAMB 2026",
  "label": "265 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/ISRAEL-JAMB-768x439.jpg",
  "group": "JAMB 2026",
  "label": "218 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-04-21-at-1.18.57-PM-768x809.jpeg",
  "group": "WAEC 2025",
  "label": "A1 in Physics"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.18.49-AM-768x809.jpeg",
  "group": "WAEC 2025",
  "label": "A1 in Commerce"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.18.51-AM-768x809.jpeg",
  "group": "WAEC 2025",
  "label": "A1 in General Mathematics"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.18.52-AM-1-768x809.jpeg",
  "group": "WAEC 2025",
  "label": "A1 in Chemistry"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.18.52-AM-768x809.jpeg",
  "group": "WAEC 2025",
  "label": "A1 in Technical Drawing"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.18.53-AM-768x809.jpeg",
  "group": "WAEC 2025",
  "label": "A1 in Government"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.19.04-AM-1-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "329 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.19.03-AM-1-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "326 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.19.05-AM-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "325 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-04-21-at-1.49.57-PM-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "279 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.19.06-AM-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "273 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.19.02-AM-1-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "272 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.19.03-AM-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "256 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.19.07-AM-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "248 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.19.02-AM-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "233 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-1.19.04-AM-768x960.jpeg",
  "group": "JAMB 2025",
  "label": "219 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2024/06/KADEL-JAMB-CONGRATULATION-TEMPLATE-768x735.jpg",
  "group": "JAMB 2024",
  "label": "290 / 400"
 },
 {
  "url": "https://kadeltutors.com/wp-content/uploads/2024/06/CHOLE-768x735.jpg",
  "group": "JAMB 2024",
  "label": "287 / 400"
 }
]
const groups=['All results','JAMB 2026','WAEC 2025','JAMB 2025','JAMB 2024']

const names='Tiwa Naza Joshua Daniella Israel Oluwamotiwa Daniel Mesoma David Ezekiel Gbemisola Caleb Ezekiel Daniel Elohor Joy Mosope Gbemisola Luther David Mesoma Tiffany Chloe'.split(' ')
const windows=[
 [125,101,184],[124,96,188],[121,96,192],[127,101,183],[128,101,182],
 [65,240,226],[65,244,226],[60,251,228],[59,251,226],[66,245,224],[57,251,232],
 [115,276,245],[115,275,218],[111,283,224],[142,274,188],[98,316,263],[125,349,237],[97,348,267],[151,336,184],[95,299,267],[101,274,255],
 [70,213,240],[70,213,240]]
awards.forEach((a,i)=>{a.first=names[i];a.crop=windows[i]})
const featured=[0,3,11,21,1,15,4,12,2]
 .map(i=>awards[i])
const accent=`<svg class="rays" viewBox="0 0 52 50" aria-hidden="true"><path d="M7 28 15 5M20 34 39 13M28 45 49 39" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`
const featureResults=`<section class="honours" id="achievers"><div class="wrap"><div class="alumni"><small>Student achievements</small><h2>Meet our <em>achievers.${accent}</em></h2><a href="#results" class="link">Explore all 23 results ${arrow}</a></div><div class="spotlight reveal"><button data-shift="-1" aria-label="Previous featured results">${arrow}</button><div id="featured" aria-live="polite"></div><button data-shift="1" aria-label="Next featured results">${arrow}</button></div></div></section>`
const archive=`<section class="wrap archiveHead"><div class="archiveTitle"><div><small>Kadel Educational Consult</small><h1>Student <em>achievements${accent}</em></h1></div><span id="numResults" aria-live="polite"></span></div><div class="switchbar"><select id="cohortMobile" aria-label="Filter by exam and year">${groups.map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select><div class="cohorts">${groups.map((s,i)=>`<button data-cohort="${i}" aria-pressed="${i===0}">${s}</button>`).join('')}</div><div class="viewChoice"><button data-layout="grid" aria-label="Grid view" title="Grid view" aria-pressed="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"/></svg></button><button data-layout="rows" aria-label="List view" title="List view" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M3 5h18M3 12h18M3 19h18" stroke="currentColor" stroke-width="2.5"/></svg></button></div></div><div id="resultGrid" tabindex="-1"></div><div id="galleryPages" class="resultTools" hidden></div><p class="credit">Original posters from <a href="https://kadeltutors.com/" target="_blank" rel="noopener noreferrer">Kadel’s achievement gallery</a>. For enquiries, use <a href="https://wa.me/2348104525055">WhatsApp +234 810 452 5055</a>.</p></section>`
let showing=awards,featureNumber=0,lightList=[],lightPosition=0
function awardImage(a,full=false){
 return `<img src="${a.url}" alt="${full?a.first+' · '+a.group+' · '+a.label:''}" referrerpolicy="no-referrer" loading="${full?'eager':'lazy'}">`
}
// Observe the cropped portrait, not the much larger source poster.
const smallGallery=matchMedia('(max-width: 980px)')
let galleryPage=0
function requestPortrait(el){
 if(!el.isConnected||!el.dataset.source)return
 const src=el.dataset.source
 delete el.dataset.source
 const img=new Image()
 img.alt=''
 img.referrerPolicy='no-referrer'
 img.decoding='async'
 el.appendChild(img)
 img.src=src
}
const portraits=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(entry.isIntersecting&&entry.intersectionRatio>0){
   portraits.unobserve(entry.target)
   requestPortrait(entry.target)
  }
 })
},{threshold:0.01})
function checkVisible(){
 if(portraits)return
 all('.photoArea[data-source]').forEach(el=>{
  const r=el.getBoundingClientRect()
  if(r.bottom>0&&r.top<innerHeight)requestPortrait(el)
 })
}
if(!portraits){
 addEventListener('scroll',checkVisible,{passive:true})
 addEventListener('resize',checkVisible)
}
function observePortraits(){
 if(portraits){
  portraits.disconnect()
  all('.photoArea[data-source]').forEach(el=>portraits.observe(el))
 }else requestAnimationFrame(checkVisible)
}
function card(a,i,homeCard=false){
 const [x,y,w]=a.crop
 const waec=a.group.startsWith('WAEC')
 const grade=waec?`<strong>A1</strong> <span>${a.label.slice(6)}</span>`:`<strong>${a.label.split(' ')[0]}</strong><span> / 400</span>`
 const portrait=`<span class="photoArea" data-source="${a.url}" style="--zoom:${76800/w}%;--left:${-100*x/w}%;--top:${-100*y/w}%"><span>${a.first[0]}</span></span>`
 return `<button class="${homeCard?'snapshot':'poster'}" data-poster="${i}" aria-label="Open ${a.first} · ${a.group} · ${a.label}" data-year="${a.group}">${portrait}<span class="who"><b>${a.first}</b><span>${a.group}</span></span><span class="mark">${grade}</span>${homeCard?'':arrow}</button>`
}
function spotlight(i){
 featureNumber=(i+featured.length)%featured.length
 $('#featured').innerHTML=[0,1,2].map(n=>{const j=(featureNumber+n)%featured.length;return card(featured[j],j,true)}).join('')
 observePortraits()
}
function drawGrid(i){
 $('#cohortMobile').value=String(i)
 $('#cohortMobile').onchange=e=>drawGrid(+e.target.value)
 showing=i?awards.filter(a=>a.group===groups[i]):awards
 all('[data-cohort]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.cohort===i))
 $('#numResults').textContent=showing.length+' results'
 galleryPage=0
 showGalleryPage()
}
function showGalleryPage(){
 const size=smallGallery.matches?4:showing.length
 const pages=Math.ceil(showing.length/size)
 const start=galleryPage*size
 $('#resultGrid').innerHTML=showing.slice(start,start+size).map((a,i)=>card(a,start+i)).join('')
 const pager=$('#galleryPages')
 pager.hidden=pages<=1
 pager.innerHTML=pages<=1?'':`<button data-page-step="-1" aria-label="Previous page" ${galleryPage===0?'disabled':''}>${arrow}</button><span aria-live="polite">Page ${galleryPage+1} of ${pages}</span><button data-page-step="1" aria-label="Next page" ${galleryPage===pages-1?'disabled':''}>${arrow}</button>`
 observePortraits()
}
function resizeGallery(){
 if($('#resultGrid')){galleryPage=0;showGalleryPage()}
}
if(smallGallery.addEventListener)smallGallery.addEventListener('change',resizeGallery)
else smallGallery.addListener(resizeGallery)
function changePage(delta){
 galleryPage+=delta
 showGalleryPage()
 const grid=$('#resultGrid')
 grid.focus({preventScroll:true})
 if(grid.getBoundingClientRect().top<80)grid.scrollIntoView({block:'start'})
}

function openPoster(i){
 lightPosition=(i+lightList.length)%lightList.length
 const a=lightList[lightPosition]
 modal.classList.add('viewer')
 content.innerHTML=`<h2 id="title" aria-live="polite">${a.first} · ${a.group} · ${a.label}</h2><a class="enlarged" href="${a.url}" target="_blank" rel="noopener noreferrer">${awardImage(a,true)}</a><div class="resultTools"><button data-turn="-1" aria-label="Previous result">${arrow}</button><span>${lightPosition+1} / ${lightList.length}</span><button data-turn="1" aria-label="Next result">${arrow}</button></div><a class="link" href="${a.url}" target="_blank" rel="noopener noreferrer">Open original poster ${arrow}</a>`
 if(!modal.hasAttribute('open'))modal.showModal()
 modal.scrollTop=0
}
document.addEventListener('error',e=>{
 const img=e.target
 if(img.tagName==='IMG'&&img.closest('.photoArea')){img.remove();return}
 if(img.tagName==='IMG'&&img.closest('.enlarged'))img.replaceWith(document.createTextNode('Poster unavailable. Try the original link.'))
},true)
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if('shift'in d)spotlight(featureNumber+3*Number(d.shift))
 if('layout'in d){$('#resultGrid').classList.toggle('rows',d.layout==='rows');all('[data-layout]').forEach(el=>el.setAttribute('aria-pressed',el===b))}
 if('pageStep'in d)changePage(Number(d.pageStep))
 if('cohort'in d)drawGrid(+d.cohort)
 if('poster'in d){lightList=$('#featured')?featured:showing;openPoster(+d.poster)}
 if('turn'in d){openPoster(lightPosition+Number(d.turn));$('[data-turn="'+d.turn+'"]').focus({preventScroll:true})}
})
document.addEventListener('keydown',e=>{
 if(!modal.hasAttribute('open')||!modal.classList.contains('viewer'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();openPoster(lightPosition+(e.key==='ArrowRight'?1:-1))}
})
let touchX,touchY
document.addEventListener('touchstart',e=>{
 touchX=touchY=null
 if(e.touches.length===1&&e.target.closest('.enlarged,#featured')){
 touchX=e.touches[0].clientX;touchY=e.touches[0].clientY}
},{passive:true})
document.addEventListener('touchend',e=>{
 if(touchX===null||touchX===undefined||e.touches.length)return
 const dx=touchX-e.changedTouches[0].clientX,dy=touchY-e.changedTouches[0].clientY
 touchX=null
 if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.5)return
 const dir=dx>0?1:-1
 if(modal.hasAttribute('open'))openPoster(lightPosition+dir);else if($('#featured'))spotlight(featureNumber+3*dir)
},{passive:true})
modal.addEventListener('close',()=>{if(!modal.hasAttribute('open')){modal.classList.remove('viewer');content.innerHTML=''}})
if(typeof modal.showModal!=='function'||typeof modal.close!=='function'){
 modal.classList.add('legacy')
 let previous
 modal.showModal=()=>{previous=document.activeElement;modal.setAttribute('open','');document.body.classList.add('withDialog');$('.close').focus()}
 modal.close=()=>{if(!modal.hasAttribute('open'))return;modal.removeAttribute('open');document.body.classList.remove('withDialog');modal.dispatchEvent(new Event('close'));if(previous)previous.focus()}
 document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.close()})
}


const pages={
 results:archive,
 home:home+explore+prep+featureResults+process+lab+stories+questions,
 tutoring:hero('Private tutoring','A tutor who <em>gets your child.</em>','From tricky fractions to a first line of code, choose the subjects your child needs and the setting that helps them focus.',gotoSection('picker','Build a shortlist'),'online','A learner attending an online class','book','One to one')+'<section class="wrap section" id="picker"></section>'+lessons+dark('A starting point','What should I bring to a consultation?','<p>A recently marked assignment is a good place to start. Circle one question your child found difficult and one they solved confidently. A tutor can learn a lot from the difference.</p>'+find('Plan a free consultation')),
 tech:hero('Kadel tech skills','From first sketch to <em>working app.</em>','Try coding, digital design or robotics. Choose a project and see which tools you’ll learn to use.',gotoSection('skills','Explore projects'),'design','Learner creating a digital illustration','code','Create & build')+courses.replace('<section ','<section id="skills" ')+photoStory('makers','Learners working together on a prototype','Choosing a course','Where should I start?','<p>Choose what you’d like to make. We’ll suggest a starting point and a skill to explore next.</p><div id="match"></div>')+dark('Try a coding challenge','What will this Python code print?','<div id="codequiz"></div>'),
 exams:hero('Exam preparation','Make every <em>study day</em> count.','Pick your exam, turn the time you have into a revision plan and take the topics you find hardest to a tutor.',`<div class="actions examActions"><a class="btn" href="practice.html">Free past questions ${arrow}</a>${gotoSection('examplan','Plan my revision')}</div>`,'exam','A student completing a written test','clock','Exam prep')+'<section class="wrap section" id="examplan"></section>'+'<div class="wrap examResults"><a class="link" href="#results">Explore student results '+arrow+'</a></div>'+dark('A practice routine','What to do with a wrong answer.','<ol class="numbered"><li>Mark where you first went off track.</li><li>Close the solution and try again.</li><li>Tomorrow, solve a new question on the same topic.</li></ol>'+link('resources','Try the study guides')),
 resources:hero('Resources','A little practice <em>goes a long way.</em>','Learn how to spot a maths mistake, organise a revision week or get more from an online lesson.',gotoSection('guides','Browse study guides'),'guides','Notepad and geometry tools','pencil','Study notes')+guideList+flash,
 about:hero('Our story','It started with <em>parents asking.</em>','In 2013, families kept asking Adeoluwa Omonijo and his team for help finding tutors. Today Kadel Educational Consult supports learners at home in Lagos and online.',link('contact','Talk to the team'),'about','An education consultation','heart','Since 2013')+photoStory('family','Father and daughter working together','Our approach','Who will sit beside your child?','<p>Subject knowledge matters. So does how a tutor responds when a child says, “I still don’t understand.”</p><p>We interview tutors and check their qualifications and references. When we match a family, we also consider personality, learning style, location and schedule.</p>'+link('tutoring','Explore tutoring'))+reports,
 teach:hero('Become a tutor','Help someone say <em>“I get it.”</em>','We look for tutors who listen closely, explain difficult ideas in different ways and give parents feedback they can use.',gotoSection('checklist','Prepare my application'),'teach','A tutor explaining a lesson','bulb','Teach with us')+checks.replace('<section ','<section id="checklist" ')+dark('Joining Kadel','What happens after I apply?','<ol class="numbered"><li><b>Interview</b> Discuss how you teach and the classes you know best.</li><li><b>References</b> Kadel checks references before introducing tutors to families.</li><li><b>Matching</b> The team considers subject, location, schedule and learning style.</li></ol>'+link('contact','Ask about teaching')),
 contact:hero('Contact Kadel','Let’s talk about <em>learning.</em>','Have a question about subjects, fees or an existing lesson? Talk to our team on WhatsApp or draft a message below.',chat('Chat on WhatsApp','Hello Kadel, I have a question about lessons.'),'support','Education support specialist answering a call','talk','Talk to us')+contactPanel()+questions,
 business:hero('Business hub','Let’s build something <em>for learners.</em>','Planning a school workshop, a revision programme or an educational event? Tell us how you’d like to work together.',gotoSection('message','Propose a partnership'),'partners','Two educators discussing workshop materials','bulb','Partnerships')+contactPanel(true),
 privacy:`<section class="wrap section privacy"><div>${sketch('lock')}<small>Privacy on this preview</small><h1>Your information, <em>step by step.</em></h1></div><div>${[['On this site','GitHub Pages hosts this preview and may log page requests. Results posters load directly from kadeltutors.com, which receives image requests from your browser. We don’t use advertising trackers. Your form choices and notes stay in page memory until you refresh or close the page. Free exam practice saves your latest attempt per exam in this browser when storage is available. You can clear attempts on the practice page.'],['When you open a draft','Opening WhatsApp or email shares your draft with that service. Send it there to contact Kadel. Avoid including children’s names, diagnoses or exact addresses.'],['When you apply to teach','The application and blog links open the existing Kadel website. Other sites and messaging services have their own privacy practices.']].map(([h,p])=>`<article><h3>${h}</h3><p>${p}</p></article>`).join('')}${link('contact','Contact Kadel')}</div></section>`
}

function closeMenu(){menu.setAttribute('aria-expanded','false');$('header').classList.remove('open')}
menu.onclick=()=>{let open=$('header').classList.toggle('open');menu.setAttribute('aria-expanded',open)}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')
const select=(n,label,list)=>`<label>${label}<select required name="${n}"><option value="">Choose one</option>${list.map(i=>`<option ${state[n]===i?'selected':''}>${i}</option>`).join('')}</select></label>`

let state={stage:'',mode:'',days:'Flexible',curriculum:'Not sure',area:'',count:'1',duration:'2 hours',gender:'No preference',start:'',notes:''}
let group='Primary',picked=new Set(),category='Primary'
const modes=['At home','Online','Tutorial centre','Open to advice']
const all=(q,root=document)=>Array.from(root.querySelectorAll(q))
const chips=(list,attr,active)=>list.map((s,i)=>`<button type="button" data-${attr}="${i}" aria-pressed="${active(s)}">${s}</button>`).join('')

function picker(g){
 category=g
 $('#picker').innerHTML=`<small>Subject finder</small><h2>Build your <em>shortlist.</em></h2><div class="builder"><div><div class="filters">${chips(cats,'cat',x=>x===g)}</div><div class="choices">${chips(catalog[g],'pick',x=>picked.has(x))}</div></div><aside><small>My lessons</small><div id="basket" aria-live="polite"></div><button id="continuePlan">Review choices ${arrow}</button></aside></div>`
 syncBasket()
}
function syncBasket(){
 if(!$('#basket'))return
 all('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',picked.has(catalog[category][b.dataset.pick])))
 $('#basket').innerHTML=picked.size?Array.from(picked).map(s=>`<button data-drop="${s}" aria-label="Remove ${s}">${s} ×</button>`).join(''):'<p>Pick subjects from any category. You can combine school, language and tech lessons.</p>'
 $('#continuePlan').disabled=!picked.size
}
let weeks=4,subjectIndex=0
const targets=['a theory question and a practical topic','Use of English and one subject you find difficult','a calculation or structured answer','a past paper from your chosen subject','a topic from your syllabus code','a short maths or reading and writing set','a writing task or a recorded speaking response','a listening or reading exercise','a quantitative or verbal reasoning set','a data interpretation or reasoning set']
const drills=[
 'Alternate a written question with a practical task or diagram where relevant. Check whether each step is labelled clearly.',
 'Rotate Use of English with your other subjects. For each wrong answer, explain why the distractor looked convincing.',
 'Show every step of a calculation or structured answer. Check units, key terms and conclusions against the marking guide.',
 'Group past questions by topic and command word. Practise the difference between listing, describing and explaining.',
 'Choose a recurring command word in your syllabus. Compare your response with the mark scheme and rewrite it in your own words.',
 'Alternate maths and reading and writing practice. Sort each miss into a concept gap, a misread question or a timing slip.',
 'Record a speaking response and listen for pauses. Then outline a writing answer and check each paragraph supports the main point.',
 'Take notes from a short listening passage. Summarise the main idea aloud, then check which supporting details you missed.',
 'Alternate quantitative comparisons with text completion. State your reasoning before checking the choices.',
 'Use charts and tables to practise data interpretation. Write down which figures matter before doing any calculations.'
]
targets.push('a maths problem and a verbal reasoning question')
drills.push('Alternate number patterns and word problems with short passages. Explain each choice aloud before checking the answer.')
function examPlan(i){
 subjectIndex=i
 let exam=catalog.Exams[i]
 $('#examplan').innerHTML=`<small>Revision planner</small><h2>Choose your exam.</h2><div class="filters">${chips(catalog.Exams,'exam',s=>s===exam)}</div><div class="plan"><div><b>${exam}</b><p>${exams[exam]}</p><a class="link tryExam" href="practice.html?exam=${examIds[i]}">Free ${exam} practice ${arrow}</a><label>Time to prepare<select id="weeks">${[1,2,4,6,8,12].map(w=>`<option value="${w}" ${w===weeks?'selected':''}>${w} week${w>1?'s':''}</option>`).join('')}</select></label>${find('Prepare for '+exam,exam)}</div><article id="schedule" aria-live="polite"></article></div>`
 schedule()
}
function schedule(){
 const w=weeks,range=(a,b)=>a===b?'Week '+a:'Weeks '+a+'–'+b
 const slots=w===1?['Day 1','Days 2–5','Days 6–7']:w===2?['Days 1–2','Days 3–10','Days 11–14']:['Week 1',range(2,w-1),'Week '+w]
 $('#schedule').innerHTML=`<small>Suggested study plan</small>${[`Start with ${targets[subjectIndex]}. Mark where you lost time or needed help.`,drills[subjectIndex],'Complete a timed practice set. Revisit your error log and plan a lighter final evening.'].map((s,i)=>`<div><strong>${slots[i]}</strong><p>${s}</p></div>`).join('')}<button id="printPlan">Print or save plan ${arrow}</button>`
 $('#weeks').onchange=e=>{weeks=+e.target.value;schedule()}
 $('#printPlan').onclick=()=>window.print()
}
function match(i){
 const options=['A website','An app','A game','A robot','A poster']
 const [a,b]=[[1,2],[0,6],[3,2],[7,3],[5,0]][i]
 const [first,next]=[a,b].map(j=>catalog['Tech skills'][j])
 $('#match').innerHTML=`<div class="filters">${chips(options,'goal',x=>x===options[i])}</div><p>Start with <b>${first}</b>. Explore <b>${next}</b> next.</p><button data-find="${first}" data-group="Tech skills">Choose ${first} ${arrow}</button>`
}
function report(i){
 const [subject,topic,skill,task,home]=reportData[i]
 $('#report').innerHTML=`<div class="filters">${chips(reportData.map(r=>r[0]),'report',s=>s===subject)}</div><h3>${topic}</h3>${[skill,task,home].map((s,j)=>`<p><b>${['Now working independently','Next focus','Try at home'][j]}</b>${s}</p>`).join('')}`
}
function flashCard(i,answer=false){
 const [topic,q,a,why]=decks[i]
 $('#flash').innerHTML=`<small>${topic}　${i+1} / ${decks.length}</small><h3>${answer?a:q}</h3>${answer?'<p>'+why+'</p>':''}<div class="actions"><button data-flip="${i}" aria-pressed="${answer}">${answer?'Show question':'Check answer'}</button><button class="plain" data-next="${(i+1)%decks.length}">${i===decks.length-1?'Start again':'Next card'} ${arrow}</button></div>`
}
function compose(){
 const msg='Hello Kadel, I’m getting in touch about '+$('#topic').value.toLowerCase()+'.\n'+$('#words').value.trim()
 $('#drafts').innerHTML=chat('WhatsApp',msg)+`<a class="link" href="mailto:info@kadeltutors.com?subject=${encodeURIComponent($('#topic').value)}&body=${encodeURIComponent(msg)}">Use email ${arrow}</a>`
}
function initPages(){
 if($('#flash'))flashCard(0)
 if($('#report'))report(0)
 if($('#match'))match(0)
 if($('#codequiz'))$('#codequiz').innerHTML=`<pre><code>score = 2
for round_no in range(3):
    score += 2
print(score)</code></pre><div class="filters">${chips(['4','6','8','10'],'answer',()=>false)}</div><div aria-live="polite" id="feedback">Pick an answer to check your reasoning.</div>`
 if($('#words')){compose();$('#words').oninput=compose;$('#topic').onchange=compose}
 if($('.onboarding'))$('.onboarding').onchange=()=>{
 const n=all('.onboarding input:checked').length
 $('progress').value=n
 $('output').textContent=n===4?'Ready to apply. Your checklist is complete.':n+' of 4 ready'
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.jump)document.getElementById(d.jump).scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
 if('pick'in d){
 const s=catalog[category][d.pick]
 if(picked.has(s))picked.delete(s);else picked.add(s)
 syncBasket()
 }
 if('drop'in d){picked.delete(d.drop);syncBasket()}
 if(b.id==='continuePlan')start('',category)
 if('goal'in d)match(+d.goal)
 if('report'in d)report(+d.report)
 if('flip'in d)flashCard(+d.flip,b.getAttribute('aria-pressed')!=='true')
 if('next'in d)flashCard(+d.next)
 if('answer'in d){
 all('[data-answer]').forEach(x=>x.setAttribute('aria-pressed',x===b))
 $('#feedback').textContent=+d.answer===2?'Correct! Starting at 2, the loop adds 2 three times. The score goes from 2 to 4, 6 and finally 8.':'Try again. The score starts at 2, and range(3) runs the loop three times.'
 }
 for(let key of ['goal','report','next','flip','cat','exam','pick']){
 if(key in d){const dest=key==='next'?'[data-flip]':'[data-'+key+'="'+d[key]+'"]';if($(dest))$(dest).focus({preventScroll:true})}
 }
})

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
 const text=['Hello Kadel, I’d like a free consultation.',...($('#weeks')&&picked.has(catalog.Exams[subjectIndex])?['Study plan: '+catalog.Exams[subjectIndex]+' · '+$('#weeks').selectedOptions[0].text]:[]),'Subjects and exams: '+[...picked].join(', '),'Learners: '+state.count+' · '+state.stage,'Curriculum: '+state.curriculum,'Format: '+state.mode+(state.area?' · '+state.area:''),'Schedule: '+state.days+' · '+state.duration,'Tutor preference: '+state.gender,state.start?'Start: '+state.start:'',state.notes,'Please confirm availability and fees.'].filter(Boolean).join('\n')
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
const observer=typeof IntersectionObserver==='undefined'?{observe:el=>el.classList.add('visible'),disconnect:()=>{}}:new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}))
function render(){
 cancelAnimationFrame(motion);closeMenu();modal.close();observer.disconnect();if(portraits)portraits.disconnect()
 const k=location.hash.slice(1)||'home'
 const examIndex=/^exam-(?:[0-9]|10)$/.test(k)?+k.slice(5):-1
 const key=examIndex>=0?'exams':['primary','secondary'].includes(k)?'tutoring':k==='guides'?'resources':Object.prototype.hasOwnProperty.call(pages,k)?k:'home'
 main.innerHTML=pages[key]+(['teach','privacy','business'].includes(key)?'':end)
 main.dataset.page=key
 if($('#featured'))spotlight(0)
 if($('#resultGrid'))drawGrid(0)
 if($('#picker'))picker(k==='secondary'?cats[1]:cats[0])
 if($('#examplan'))examPlan(Math.max(0,examIndex))
 initPages();if($('#showcase'))showcase(0)
 if($('#quote'))showQuote()
 if($('#sample'))$('.lab input').oninput=e=>{$('#sample').style.borderRadius=$('output').textContent=e.target.value+'%'}
 all('.reveal,.options article,.projects button,.lab,.banner figure').forEach(e=>observer.observe(e))
 document.title=({home:'Private tutoring in Lagos and online',tech:'Tech skills',exams:'Exam prep',teach:'Become a tutor'})[key]||key.charAt(0).toUpperCase()+key.slice(1)
 document.title+=' | Kadel Educational Consult'
 all('nav a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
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
 if('exam'in d){examPlan(+d.exam);history.replaceState(null,'','#exam-'+d.exam)}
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
$('.close').onclick=()=>modal.close();modal.addEventListener('close',syncBasket)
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

