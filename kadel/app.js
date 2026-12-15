
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog'), content=$('#content'), menu=$('#menu')
const find=(name='Find a tutor',subject='')=>`<button data-find="${subject}">${name}</button>`
const link=(to,label)=>`<a class="link" href="#${to}">${label}</a>`
const wa='https://wa.me/2348104525055?text='
const chat=(label,msg)=>`<a class="btn" target="_blank" rel="noopener" href="${wa+encodeURIComponent(msg)}">${label}</a>`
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
const steps=[['Tell us where it gets tricky','Have a marked assignment and the last three terms’ results ready for your free consultation. Together we agree on what your child should be able to do next.'],['Meet a tutor who fits','Kadel checks qualifications and references, then considers personality, subject knowledge, location and your family’s schedule.'],['Work through it together','Your child tries a problem, explains their thinking and practises with the tutor. Lessons move at their pace, at home or online.'],['See what’s changed','Monthly assessments inform an emailed report. You can see what your child has mastered, what still needs work and what comes next.']]
const faq=[['Where do lessons take place?','Choose online lessons or ask for a home tutor in Lagos. Kadel serves areas including Magodo, Ikeja GRA, Opebi, Alausa and Lekki. You can also enquire about sessions at the tutorial centre.'],['How much does tutoring cost?','The initial consultation is free. Share your subject, class, lesson format and preferred schedule so Kadel can confirm a fee before you commit.'],['How are tutors screened?','Kadel interviews tutors, reviews their qualifications and checks references before matching them with a family.'],['Can we follow a different curriculum?','Tell us whether your child follows the Nigerian, British or American curriculum. If you’re unsure, share the class and topics with the team.'],['How do I know the lessons are working?',steps[3][1]],['Can I arrange lessons from abroad?','Yes. You can arrange support for a child in Lagos or request online lessons. Include your time zone when discussing availability.']]
const accordion=items=>items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')
const exams={'WAEC':'Plan for WASSCE theory, objective questions and practical work. Start with the parts of the marking scheme where you lose marks.','JAMB UTME':'Work on Use of English and your chosen subjects with timed sets and a review of missed questions.','NECO':'Use syllabus-based revision and practise showing the steps behind each answer.','GCE':'Organise independent revision around your subject papers and a weekly practice routine.','IGCSE':'Bring your syllabus code and recent work to plan structured answers and past-paper practice.','SAT':'Practise reading, writing and maths in timed modules. Review the reasoning behind each choice.','IELTS':'Focus on the skill that needs the most work across listening, reading, writing and speaking.','TOEFL':'Practise responding clearly to academic reading and listening tasks, aloud and in writing.','GRE':'Target gaps in verbal reasoning, quantitative reasoning and analytical writing.','GMAT':'Sharpen quantitative and verbal reasoning and practise interpreting data under time pressure.'}
const testimonials=[['“Mr Ade from Kadel tutors has helped my mathematics, I finished first last term”','Year 5 pupil · Ogudu, Lagos'],['“Kadel’s monthly counselling sessions helped me a lot”','Former Kadel student'],['“The whole Kadel team has made me a better tutor”','Maths tutor · Lagos']]
let quote=0
function showQuote(){let [t,a]=testimonials[quote];$('#quote').innerHTML=`<blockquote>${t}</blockquote><strong>${a}</strong>`}
const stories=`<section class="stories"><div class="wrap"><div id="quote" aria-live="polite"></div><div class="actions"><button data-slide="-1" aria-label="Previous testimonial">Previous</button><button data-slide="1" aria-label="Next testimonial">Next</button></div></div></section>`
const home=`<section class="wrap hero"><div class="copy">
<h1>The right tutor<br>makes all the<br><em>difference.<svg viewBox="0 0 390 26" aria-hidden="true"><path fill="#ffbf21" d="M1 20 Q135 -12 383 12 Q401 19 371 20 Q190 7 10 26 Z"/></svg></em></h1>
<p>Personalised, one-to-one tutoring at home in Lagos or online, with monthly progress reports for parents.</p>
<div class="actions">${find()}<a class="how" href="#process">How it works</a></div>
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
const explore=`<section class="wrap section pathways"><h2>Where would you like to <em>start?</em></h2><div class="paths">
${[['primary','Primary school','Reading, number skills and Common Entrance practice.','primary'],['senior','Secondary school','From the first term of JSS 1 to the final exams in SS 3.','secondary'],['robot','Tech & design','Build a website, design an app or programme a robot.','tech']].map(([pic,title,p,url])=>`<a class="path reveal" href="#${url}"><div>${photo(pic)}</div><article><b>${title}</b><p>${p}</p></article></a>`).join('')}</div></section>`
// Small line drawings for the home page exam links.
const paperMarks={
 waec:'M3 5h6l3 2 3-2h6v14h-6l-3 2-3-2H3z M12 7v14 M6 9h3m-3 4h3m6-4h3m-3 4h3',
 jamb:'M3 4h18v13H3z M8 21h8m-4-4v4 M8 10l3 3 5-5',
 neco:'M8 5H4v16h16V5h-4 M8 3h8v4H8z M8 11h8m-8 4h5',
 gce:'M3 21l1-5L17 3q1-1 2 0l2 2q1 1 0 2L8 20z M14 6l4 4M4 16l4 4M13 21h8',
 igcse:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M3 12h18 M12 3q-8 9 0 18 8-9 0-18',
 sat:'M5 2.5h14v19H5z M8 6h8v3H8z M9 13h.2m5.6 0h.2M9 17h.2m5.6 0h.2',
 ielts:'M3 14v-2a9 9 0 0 1 18 0v2 M3 13h4v7H5q-2 0-2-2z M21 13h-4v7h2q2 0 2-2z',
 toefl:'M5 4h14q2 0 2 2v9q0 2-2 2h-8l-6 4v-4q-2 0-2-2V6q0-2 2-2z M7 10h.2m4.7 0h.2m4.7 0h.2',
 gre:'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v8',
 gmat:'M3 20h18 M5 17v-6h3v6m3 0V4h3v13m3 0V8h3v9',
 common:'M2 10l10-7 10 7 M5 9v12h14V9 M10 21v-6h4v6 M12 9v2m-1-1h2',
 practice:'M4 3h12v4M4 3v16h4 M8 7h12v15H8z M11 14l2 2 4-4'
}
const paperMark=key=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paperMarks[key]}"/></svg>`
const prep=`<section class="prep"><div class="wrap"><div><h2>One exam.<br>One clear plan.</h2><p>Choose an exam to see what to practise first and how a tutor can help.</p><a href="#exams" class="btn">Explore exam prep</a></div><div class="papers reveal">${Object.keys(exams).map((e,i)=>`<a href="#exam-${i}"><span>${e}</span>${paperMark(examIds[i])}</a>`).join('')}<a href="practice.html" class="freePaper"><span>Free past questions</span>${paperMark("practice")}</a></div></div></section>`
const process=`<section id="process" class="wrap section journey"><div class="pin"><h2>Learning at <em>their pace.</em></h2>${photo('home','A tutor helping a pupil')}</div><div class="steps">${steps.map(([s,d],i)=>`<article><b>0${i+1}</b><h3>${s}</h3><p>${d}</p></article>`).join('')}${find('Get started')}</div></section>`
const questions=`<section id="questions" class="wrap section split faq"><div><h2>Parents often ask</h2>${chat('Ask on WhatsApp','Hello Kadel, I have a question about lessons.')}</div><div>${accordion(faq)}</div></section>`
const end=`<section class="end"><div class="wrap">${ball}<div><h2>Tell us what you’d like to learn.</h2><p>Choose as many subjects as you need in one request.</p></div>${find()}</div></section>`
const lab=`<section class="wrap section split playground"><div><h2>Can you turn a square into a circle?</h2><p>Drag the slider. This line of CSS controls the corners of the shape. At 50%, each corner reaches the middle of its side.</p>${link('tech','Discover tech skills')}</div><div class="lab"><div class="labtop"><i></i><i></i><i></i> <span>style.css</span></div><div class="experiment"><div id="sample">K</div></div><label>border-radius: <output>12%</output><input aria-label="Corner radius" type="range" min="0" max="50" value="12"></label></div></section>`
const courses=`<section class="wrap section"><h2>What will you make first?</h2><div id="showcase"></div></section>`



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
const hero=(name,title,p,button,img,alt,icon,caption)=>`<section class="banner"><div class="wrap"><div><h1>${title}</h1><p>${p}</p>${button}</div><figure>${photo(img,alt)}${ball}${stamp(icon,caption)}<svg class="flourish" viewBox="0 0 120 100" aria-hidden="true"><path d="M5 55 29 7M33 70 89 23M50 91 111 74" stroke="currentColor" stroke-linecap="round" stroke-width="9" pathLength="1" fill="none"/></svg></figure></div></section>`
const gotoSection=(id,title)=>`<button data-jump="${id}">${title}</button>`
const lessons=`<section class="wash"><div class="wrap section"><h2>A lesson that fits your week.</h2><div class="options formats">${[['At home','A tutor comes to your home in Lagos. Tell us your neighbourhood and when school finishes.','home'],['Online','Work through examples live with a tutor. Share your time zone if you’re joining from abroad.','screen'],['Tutorial centre','Ask about the location, timetable and available places for your subject before you travel.','school']].map(([m,p,icon])=>`<article>${sketch(icon)}<h3>${m}</h3><p>${p}</p>${find('Choose '+m.toLowerCase(),m)}</article>`).join('')}</div></div></section>`
const dark=(label,title,inside)=>`<section class="night"><div class="wrap section split"><div><h2>${title}</h2></div><div class="reveal">${inside}</div></div></section>`
const photoStory=(id,alt,tag,title,content)=>`<section class="wrap section split feature"><div class="reveal">${photo(id,alt)}</div><div><h2>${title}</h2>${content}</div></section>`
const reportData=[
 ['Mathematics','Fractions','Finds a common denominator without a prompt.','Choosing the right operation in a word problem.','Ask how much pizza is left if you eat ¼ and a friend eats ½.'],
 ['English','Reading comprehension','Finds the main idea and summarises it in one sentence.','Using a quote from the passage to support an opinion.','Read a short story together. Ask which line gives a clue about how the character feels.'],
 ['Python','Loops','Uses a loop to repeat an action a fixed number of times.','Knowing when a loop should stop.','Ask for a countdown from ten and a prediction of the last number printed.']]
const reports=dark('Monthly feedback','What does progress look like?',`<div class="sheet"><b>Sample report</b><div id="report"></div></div>`)
const guideList=`<section id="guides" class="wrap section"><h2>One idea to try <em>today.</em></h2><div class="options reading">${guides.map(([s],i)=>`<article><strong aria-hidden="true">${['¾','7d','Aa'][i]}</strong><h3>${s}</h3><button data-guide="${i}">Read guide</button></article>`).join('')}</div><a class="link archiveLink" href="#blog">Explore Kadel’s blog archive</a></section>`
const decks=[['Fractions','What is ¾ + ½?','1¼','Write ½ as ²⁄₄. Three quarters plus two quarters gives five quarters.'],['English','Which word is the adverb in “Ada closed the door quietly”?','Quietly','It tells us how Ada closed the door.'],['Physics','A bike covers 60 metres in 12 seconds. What is its average speed?','5 m/s','Divide the distance by the time. 60 ÷ 12 = 5.'],['Python','What does print(3 ** 2) display?','9','In Python, ** raises a number to a power. Three squared is nine.']]
const flash=dark('Quick practice','Can you explain your answer?',`<div class="deck" id="flash" aria-live="polite"></div>`)
const apply='<button data-enquiry="apply">Apply to teach</button>' 
const checks=`<section class="wrap section split onboarding"><div><h2>Put your teaching experience on paper.</h2><p>Complete your application here, then send it with your CV in the same WhatsApp chat.</p>${apply}</div><div class="sheet reveal"><b>Application checklist</b><progress max="4" value="0"></progress>${['Update your CV with your qualifications.','List subjects, classes and curricula you teach.','Note your location and weekly availability.','Ask your referees before sharing their details.'].map(s=>`<label><input type="checkbox">${s}</label>`).join('')}<output aria-live="polite">0 of 4 ready</output></div></section>`
const contactPanel=(partner=false)=>`<section id="message" class="wrap section split compose"><div><h2>${partner?'What do you have in mind?':'Choose how to reach us.'}</h2>${partner?'<p>Tell us about your school, event or resource, who it’s for and what you’d like Kadel to contribute.</p>':'<a href="tel:+2348104525055">+234 810 452 5055</a><a href="tel:+2348183496780">+234 818 349 6780</a>'}<a href="mailto:info@kadeltutors.com">info@kadeltutors.com</a></div><div class="composer"><label>Topic<select id="topic">${(partner?['School programme','Educational event','Learning resource','Other partnership']:['Private tutoring','Exam preparation','Tech lessons','Becoming a tutor','Existing lessons','Other enquiry']).map(t=>'<option>'+t+'</option>').join('')}</select></label><label>Your message<textarea maxlength="500" id="words" rows="4" placeholder="${partner?'Our school is planning…':'I would like to ask about…'}"></textarea></label><p>Leave out children’s private details. Review and send your draft in the app you choose.</p><div id="drafts" class="actions"></div></div></section>`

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
const featureResults=`<section class="honours" id="achievers"><div class="wrap"><div class="alumni"><h2>Meet our <em>achievers.${accent}</em></h2><a href="#results" class="link">Explore all 23 results</a></div><div class="spotlight reveal"><button data-shift="-1" aria-label="Previous featured results">Previous</button><div id="featured" aria-live="polite"></div><button data-shift="1" aria-label="Next featured results">Next</button></div></div></section>`
const archive=`<section class="wrap archiveHead"><div class="archiveTitle"><div><h1>Student <em>achievements${accent}</em></h1></div><span id="numResults" aria-live="polite"></span></div><div class="switchbar"><select id="cohortMobile" aria-label="Filter by exam and year">${groups.map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select><div class="cohorts">${groups.map((s,i)=>`<button data-cohort="${i}" aria-pressed="${i===0}">${s}</button>`).join('')}</div><div class="viewChoice"><button data-layout="grid" aria-label="Grid view" title="Grid view" aria-pressed="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"/></svg></button><button data-layout="rows" aria-label="List view" title="List view" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M3 5h18M3 12h18M3 19h18" stroke="currentColor" stroke-width="2.5"/></svg></button></div></div><div id="resultGrid" tabindex="-1"></div><div id="galleryPages" class="resultTools" hidden></div><p class="credit">Original posters from <a href="https://kadeltutors.com/" target="_blank" rel="noopener noreferrer">Kadel’s achievement gallery</a>. For enquiries, use <a href="https://wa.me/2348104525055">WhatsApp +234 810 452 5055</a>.</p></section>`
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
 return `<button class="${homeCard?'snapshot':'poster'}" data-poster="${i}" aria-label="Open ${a.first} · ${a.group} · ${a.label}" data-year="${a.group}">${portrait}<span class="who"><b>${a.first}</b><span>${a.group}</span></span><span class="mark">${grade}</span></button>`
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
 pager.innerHTML=pages<=1?'':`<button data-page-step="-1" aria-label="Previous page" ${galleryPage===0?'disabled':''}>Previous</button><span aria-live="polite">Page ${galleryPage+1} of ${pages}</span><button data-page-step="1" aria-label="Next page" ${galleryPage===pages-1?'disabled':''}>Next</button>`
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
 content.innerHTML=`<h2 id="title" aria-live="polite">${a.first} · ${a.group} · ${a.label}</h2><a class="enlarged" href="${a.url}" target="_blank" rel="noopener noreferrer">${awardImage(a,true)}</a><div class="resultTools"><button data-turn="-1" aria-label="Previous result">Previous</button><span>${lightPosition+1} / ${lightList.length}</span><button data-turn="1" aria-label="Next result">Next</button></div><a class="link" href="${a.url}" target="_blank" rel="noopener noreferrer">Open original poster</a>`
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
 ...journal.pages,
 results:archive,
 home:home+explore+prep+featureResults+process+lab+stories+questions,
 tutoring:hero('Private tutoring','A tutor who <em>gets your child.</em>','From tricky fractions to a first line of code, choose the subjects your child needs and the setting that helps them focus.',gotoSection('picker','Build a shortlist'),'online','A learner attending an online class','book','One to one')+'<section class="wrap section" id="picker"></section>'+lessons+dark('A starting point','What should I bring to a consultation?','<p>A recently marked assignment is a good place to start. Circle one question your child found difficult and one they solved confidently. A tutor can learn a lot from the difference.</p><p>Bring your child’s results for the last three consecutive terms, or have them available during the call. They help us spot patterns and decide where to start.</p><button data-enquiry="consult">Plan a free consultation</button>' ),
 tech:hero('Kadel tech skills','From first sketch to <em>working app.</em>','Try coding, digital design or robotics. Explore individual and group projects, then choose a skill to learn.','<a class="btn" href="projects.html">Explore projects</a>','design','Learner creating a digital illustration','code','Create & build')+courses.replace('<section ','<section id="skills" ')+photoStory('makers','Learners working together on a prototype','Choosing a course','Where should I start?','<p>Choose what you’d like to make. We’ll suggest a starting point and a skill to explore next.</p><div id="match"></div>')+dark('Try a coding challenge','What will this Python code print?','<div id="codequiz"></div>'),
 exams:hero('Exam preparation','Make every <em>study day</em> count.','Pick your exam, turn the time you have into a revision plan and take the topics you find hardest to a tutor.',`<div class="actions examActions"><a class="btn" href="practice.html">Free past questions</a>${gotoSection('examplan','Plan my revision')}</div>`,'exam','A student completing a written test','clock','Exam prep')+'<section class="wrap section" id="examplan"></section>'+'<div class="wrap examResults"><a class="link" href="#results">Explore student results</a></div>'+dark('A practice routine','What to do with a wrong answer.','<ol class="numbered"><li>Mark where you first went off track.</li><li>Close the solution and try again.</li><li>Tomorrow, solve a new question on the same topic.</li></ol>'+link('resources','Try the study guides')),
 resources:hero('Resources','A little practice <em>goes a long way.</em>','Learn how to spot a maths mistake, organise a revision week or get more from an online lesson.',gotoSection('guides','Browse study guides'),'guides','Notepad and geometry tools','pencil','Study notes')+guideList+flash,
 about:hero('Our story','It started with <em>parents asking.</em>','In 2013, families kept asking Adeoluwa Omonijo and his team for help finding tutors. Today Kadel Educational Consult supports learners at home in Lagos and online.',link('contact','Talk to the team'),'about','An education consultation','heart','Since 2013')+photoStory('family','Father and daughter working together','Our approach','Who will sit beside your child?','<p>Subject knowledge matters. So does how a tutor responds when a child says, “I still don’t understand.”</p><p>We interview tutors and check their qualifications and references. When we match a family, we also consider personality, learning style, location and schedule.</p>'+link('tutoring','Explore tutoring'))+reports,
 teach:hero('Become a tutor','Help someone say <em>“I get it.”</em>','We look for tutors who listen closely, explain difficult ideas in different ways and give parents feedback they can use.',apply,'teach','A tutor explaining a lesson','bulb','Teach with us')+checks.replace('<section ','<section id="checklist" ')+dark('Joining Kadel','What happens after I apply?','<ol class="numbered"><li><b>Interview</b> Discuss how you teach and the classes you know best.</li><li><b>References</b> Kadel checks references before introducing tutors to families.</li><li><b>Matching</b> The team considers subject, location, schedule and learning style.</li></ol>'+link('contact','Ask about teaching')),
 contact:hero('Contact Kadel','Let’s talk about <em>learning.</em>','Have a question about subjects, fees or an existing lesson? Talk to our team on WhatsApp or draft a message below.',chat('Chat on WhatsApp','Hello Kadel, I have a question about lessons.'),'support','Education support specialist answering a call','talk','Talk to us')+contactPanel()+questions,
 business:hero('Business hub','Let’s build something <em>for learners.</em>','Planning a school workshop, a revision programme or an educational event? Tell us how you’d like to work together.',gotoSection('message','Propose a partnership'),'partners','Two educators discussing workshop materials','bulb','Partnerships')+contactPanel(true),
 privacy:`<section class="wrap section privacy"><div>${sketch('lock')}<h1>Your information, <em>step by step.</em></h1></div><div>${[['On this site','GitHub Pages hosts this preview and may log page requests. Results posters load directly from kadeltutors.com, which receives image requests from your browser. We don’t use advertising trackers. Your form choices and notes stay in page memory until you refresh or close the page. Free exam practice saves your latest attempt per exam in this browser when storage is available. You can clear attempts on the practice page.'],['When you open a draft','Opening WhatsApp or email shares your draft with that service. Send it there to contact Kadel.'],['When you apply to teach','Review your application here. WhatsApp handles your message and any CV you attach in the chat.']].map(([h,p])=>`<article><h3>${h}</h3><p>${p}</p></article>`).join('')}${link('contact','Contact Kadel')}</div></section>`
}

function closeMenu(){menu.setAttribute('aria-expanded','false');$('header').classList.remove('open')}
menu.onclick=()=>{let open=$('header').classList.toggle('open');menu.setAttribute('aria-expanded',open)}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')
let state={stage:'',mode:'',days:'Flexible',curriculum:'Not sure',count:'1',duration:'2 hours',gender:'No preference',start:''}
let group='Primary',picked=new Set(),category='Primary'
const modes=['At home','Online','Tutorial centre','Open to advice']
const all=(q,root=document)=>Array.from(root.querySelectorAll(q))
const chips=(list,attr,active)=>list.map((s,i)=>`<button type="button" data-${attr}="${i}" aria-pressed="${active(s)}">${s}</button>`).join('')

function picker(g){
 category=g
 $('#picker').innerHTML=`<h2>Build your <em>shortlist.</em></h2><div class="builder"><div><div class="filters">${chips(cats,'cat',x=>x===g)}</div><div class="choices">${chips(catalog[g],'pick',x=>picked.has(x))}</div></div><aside><b class="basketTitle">My lessons</b><div id="basket" aria-live="polite"></div><button id="continuePlan">Review choices</button></aside></div>`
 syncBasket()
}
function syncBasket(){
 if(!$('#basket'))return
 all('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',picked.has(catalog[category][b.dataset.pick])))
 $('#basket').innerHTML=picked.size?Array.from(picked).map(s=>`<button data-drop="${s}" aria-label="Remove ${s}">${s} ×</button>`).join(''):'<p>Pick subjects from any category. You can combine school, language and tech lessons.</p>'
 $('#continuePlan').disabled=!picked.size
}
let weeks=4,subjectIndex=0
// Each exam has a diagnostic, four skills, a timed exercise and a review task.
const studyTasks={
 waec:[
 'Try ten objective questions and one theory question from the same subject.',
 'Group wrong answers by topic. Write a one-line rule for the most common mistake.',
 'Underline the command words in three theory questions. Match the number of points you write to the marks available.',
 'Draw and label a diagram from memory or outline a worked example for a subject without diagrams.',
 'Write two full theory answers and use a marking guide to spot missing steps or evidence.',
 'Time an objective section and a theory answer separately. Record where you ran short of time.',
 'Rewrite the answer that lost the most marks. Check labels, units and key terms.'
 ],
 jamb:[
 'Try a short Use of English passage and five questions from each of your other three subjects.',
 'Answer comprehension questions and underline the phrase that supports each choice.',
 'Practise ten questions from your lowest-scoring subject. Explain each rejected option.',
 'Rotate through your other two subjects. Flag any question that slows you down and return to it at the end.',
 'Complete a mixed computer-based set. Practise moving between subjects and reviewing flagged questions.',
 'Run a timed four-subject practice test. Record your score and minutes used per subject.',
 'Revisit guessed answers, including the ones you got right. Explain each choice without looking at the options.'
 ],
 neco:[
 'Try eight objective questions and one structured question in your hardest subject.',
 'Write out the given information and the required answer for three problems. Include units where relevant.',
 'Turn two short answers into fully explained responses. Compare the steps with a marking guide.',
 'Practise a table, graph or labelled diagram from your subject. Check each heading and scale.',
 'Answer one multi-part question without notes. Mark each part separately and recover any missing steps.',
 'Complete a timed mix of objective and written questions. Keep the last five minutes for checking.',
 'Redo the weakest written answer from a blank page. Check the reasoning as well as the final answer.'
 ],
 gce:[
 'Choose a private-candidate paper for your subject. Try one question from each section.',
 'Sort six prompts by what they ask you to list, describe or explain. Outline the points required.',
 'Write a complete answer for the topic you usually avoid. Mark it against the examiner’s guidance.',
 'Compare two papers from different years. Answer one question on a recurring topic from each.',
 'Practise selecting optional questions. Plan your answers before writing and check the mark allocation.',
 'Sit a timed section from an unused paper, following its instructions on question choice.',
 'Mark the section and rewrite two incomplete responses using precise subject terms.'
 ],
 igcse:[
 'Match a paper to your syllabus code and component. Attempt one short and one extended question.',
 'Compare questions that ask you to state, explain or evaluate. Write a model opening for each.',
 'Work through a data or source question. Quote the relevant evidence before explaining its meaning.',
 'Complete a longer response. Mark each point using the mark scheme for that component.',
 'Try the same skill on a different paper variant. Compare where the marks were awarded.',
 'Complete a timed component using its printed instructions and permitted materials.',
 'Check the examiner’s report for common errors and correct two of your responses.'
 ],
 sat:[
 'Try five Math and five Reading and Writing questions. Note the time spent on each section.',
 'Solve a set of linear equations. Check each answer by substitution.',
 'Choose the strongest evidence for three reading answers. Explain why the closest distractor fails.',
 'Practise punctuation and transitions. Read each completed sentence aloud to check the logic.',
 'Work through a graph, a percentage change and a nonlinear equation. Check your calculator entries.',
 'Time one digital practice module. Flag uncertain choices and reserve time to revisit them.',
 'Redo the questions you guessed. Label each error as a reading, calculation or timing issue.'
 ],
 ielts:[
 'Read a short passage, outline a writing response and record a one-minute speaking sample.',
 'Try a listening extract once. Compare missed words with the transcript and check spelling.',
 'Practise True, False and Not Given questions. Mark the line that supports or contradicts each claim.',
 'Plan a Task 2 essay. Write two paragraphs, each with a clear example supporting your position.',
 'Record a two-minute talk from a cue card. Listen back for long pauses and repeated words.',
 'Complete a timed writing task for your test type. Check that you addressed every part of the prompt.',
 'Rewrite the least convincing paragraph and record a clearer answer to one speaking prompt.'
 ],
 toefl:[
 'Read a campus notice and listen to a short talk. Summarise each in two sentences.',
 'Read an academic paragraph. Identify the main claim and two supporting details.',
 'Take notes on a short lecture. Explain the speaker’s purpose before checking the transcript.',
 'Listen to short sentences and repeat them accurately. Compare your recording with the original.',
 'Write a short email responding to a campus request. Check that every requested detail is included.',
 'Try a timed reading and listening set. Record a short spoken response to a follow-up question.',
 'Replay the part you misunderstood. Correct your notes and record a more precise response.'
 ],
 gre:[
 'Try three quantitative comparisons and three text completions. Note which took longest.',
 'Test positive, negative and fractional values in quantitative comparisons when the conditions allow.',
 'Predict the missing word before reading the options in five text completions.',
 'Read two dense passages. Separate the author’s position from the evidence being discussed.',
 'Outline an issue essay with a counterexample. Write the introduction and one supporting paragraph.',
 'Time a quantitative and a verbal set separately. Track accuracy and unanswered questions.',
 'Solve two missed comparisons a second way and explain the clues behind two verbal answers.'
 ],
 gmat:[
 'Try two questions each from Quantitative Reasoning, Verbal Reasoning and Data Insights.',
 'Solve percentage and ratio problems without a calculator. Estimate the answer before working it out.',
 'Identify the conclusion and hidden assumption in three critical reasoning arguments.',
 'Read a table and a chart. Check units and denominators before comparing figures.',
 'Test each statement in a data sufficiency question independently before combining them.',
 'Time a set in each of the three sections. Note which questions cost the most minutes.',
 'Rework the slowest calculation and explain why an attractive wrong verbal answer fails.'
 ],
 common:[
 'With an adult, try five maths questions and read a short passage. Circle tricky words.',
 'Make up a shopping problem with naira amounts. Work out the change and check by adding back.',
 'Read a story aloud. Find the words that tell you who, where and why.',
 'Complete four number patterns and four word pairs. Say the rule for each one.',
 'Draw a clock face and solve two journey-time problems. Explain each step to an adult.',
 'Try a short mixed paper with a timer. Leave a little time to check names, numbers and answers.',
 'Show an adult how to solve the two questions you found hardest. Try a similar one on your own.'
 ]
}
function buildPlan(key,w){
 const [test,a,b,c,d,mock,correct]=studyTasks[key]
 const daily=w<=2
 const plans={
  1:[
   ['Find the gap',test+' Pick just one weak area for tomorrow.'],
   ['Fix one mistake','Study one worked example from that area. Close your notes and repeat it unaided.'],
   ['Practise the basics',a],
   ['Check understanding',b],
   ['Try a short test',mock],
   ['Recover lost marks',correct],
   ['Keep it light','Recall three things you learnt this week. Check your exam materials and finish early.']
  ],
  2:[
   ['Set a starting score',test+' Mark your work and choose two priorities.'],
   ['First priority',a+' Repeat the exercise the next day without notes.'],
   ['Second priority',b+' Compare both attempts and write down one correction.'],
   ['Change the format',c],
   ['Mix the skills',d+' Finish with a question from your first session.'],
   ['Rehearse under time',mock+' Mark the set the next day.'],
   ['Make corrections',correct+' Leave the final evening free.']
  ],
  4:[
   ['Find your starting point',test+' Choose one topic to revisit this week. '+a],
   ['Build accuracy',b+' Try a fresh example two days later.'],
   ['Apply what you know',c+' Then try a short set with a timer.'],
   ['Rehearse and review',mock+' '+correct]
  ],
  6:[
   ['Map your weak areas',test+' Rank three topics by marks lost.'],
   ['Work without a timer',a+' Explain the method to someone else.'],
   ['Check your recall',b+' Retest last week’s topic without notes.'],
   ['Combine skills',c+' Add one question from each earlier week.'],
   ['Practise at exam pace',d+' Record how long each task takes.'],
   ['Final rehearsal',mock+' '+correct]
  ],
  8:[
   ['Set a benchmark',test+' Keep the marked work for a halfway comparison.'],
   ['Build the foundations',a+' Practise on two separate days.'],
   ['Expand your range',b+' Write down the rule you used most often.'],
   ['Halfway check','Repeat the opening exercise with fresh questions. Compare your score and time with week 1.'],
   ['Tackle your weakest skill',c+' Ask for feedback on the part that still feels unclear.'],
   ['Practise independently',d+' Repeat the hardest part after a two-day break.'],
   ['Timed rehearsal',mock+' Separate mistakes caused by rushing from gaps in understanding.'],
   ['Check your progress',correct+' Compare your final work with week 4 and prepare a single revision sheet.']
  ],
  12:[
   ['Assess your starting point',test+' Keep your results and list the skills that need attention.'],
   ['Plan your revision','Match the mistakes to your exam topics. Choose three priorities and collect a worked example for each.'],
   ['Master the first skill',a+' Repeat with new questions later in the week.'],
   ['Practise a second skill',b+' Keep one corrected answer as a model.'],
   ['Apply a new method',c+' Explain your approach before checking the solution.'],
   ['Midpoint assessment','Repeat the week 1 exercise on new material. Compare results and move the weakest skill to the top of your list.'],
   ['Close the gap','Spend two sessions on that skill. Use a worked example first, then attempt a similar task unaided.'],
   ['Extend your practice',d+' Check your work against a sample answer.'],
   ['Mix familiar and new tasks','Alternate exercises from weeks 3, 4, 5 and 8. Record accuracy and time for each skill.'],
   ['First rehearsal',mock+' Save your answers for a detailed review.'],
   ['Correct and retest',correct+' Repeat the timed exercise on fresh material.'],
   ['Consolidate','Compare the two rehearsals. Redo three recurring mistakes, then review your notes in short sessions and finish early.']
  ]
 }
 return plans[w].map(([title,task],i)=>({
  period:daily?(w===1?'Day '+(i+1):'Days '+(2*i+1)+'–'+(2*i+2)):'Week '+(i+1),
  title,task
 }))
}
function examPlan(i){
 subjectIndex=i
 let exam=catalog.Exams[i]
 $('#examplan').innerHTML=`<h2>Choose your exam.</h2><div class="filters">${chips(catalog.Exams,'exam',s=>s===exam)}</div><div class="plan"><div><b>${exam}</b><p>${exams[exam]}</p><a class="link tryExam" href="practice.html?exam=${examIds[i]}">Free ${exam} practice</a><label>Time to prepare<select id="weeks">${[1,2,4,6,8,12].map(w=>`<option value="${w}" ${w===weeks?'selected':''}>${w} week${w>1?'s':''}</option>`).join('')}</select></label>${find('Prepare for '+exam,exam)}</div><article id="schedule" aria-live="polite"></article></div>`
 schedule()
}
function schedule(){
 const tasks=buildPlan(examIds[subjectIndex],weeks)
 const count=tasks.length
 const rows=tasks.map(({period,title,task})=>`<div><strong>${period} · ${title}</strong><p>${task}</p></div>`)
 const extra=count>4
 $('#schedule').innerHTML=`<b class="planTitle">${catalog.Exams[subjectIndex]} · ${weeks}-week plan</b>
 ${rows.slice(0,extra?3:count).join('')}
 ${extra?`<section id="laterTasks" hidden>${rows.slice(3).join('')}</section><button id="expandPlan" aria-expanded="false" aria-controls="laterTasks">Show full plan</button>`:''}
 <button id="printPlan">Print or save plan</button>`
 if(extra)$('#expandPlan').onclick=e=>{
  const btn=e.currentTarget, more=$('#laterTasks')
  more.hidden=!more.hidden
  btn.setAttribute('aria-expanded',String(!more.hidden))
  btn.textContent=more.hidden?'Show full plan':'Show less'
  if(more.hidden)$('#schedule').scrollIntoView({block:'start'})
 }
 $('#weeks').onchange=e=>{weeks=+e.target.value;schedule()}
 $('#printPlan').onclick=()=>window.print()
}
function match(i){
 const options=['A website','An app','A game','A robot','A poster']
 const [a,b]=[[1,2],[0,6],[3,2],[7,3],[5,0]][i]
 const [first,next]=[a,b].map(j=>catalog['Tech skills'][j])
 $('#match').innerHTML=`<div class="filters">${chips(options,'goal',x=>x===options[i])}</div><p>Start with <b>${first}</b>. Explore <b>${next}</b> next.</p><button data-find="${first}" data-group="Tech skills">Choose ${first}</button>`
}
function report(i){
 const [subject,topic,skill,task,home]=reportData[i]
 $('#report').innerHTML=`<div class="filters">${chips(reportData.map(r=>r[0]),'report',s=>s===subject)}</div><h3>${topic}</h3>${[skill,task,home].map((s,j)=>`<p><b>${['Now working independently','Next focus','Try at home'][j]}</b>${s}</p>`).join('')}`
}
function flashCard(i,answer=false){
 const [topic,q,a,why]=decks[i]
 $('#flash').innerHTML=`<small>${topic}　${i+1} / ${decks.length}</small><h3>${answer?a:q}</h3>${answer?'<p>'+why+'</p>':''}<div class="actions"><button data-flip="${i}" aria-pressed="${answer}">${answer?'Show question':'Check answer'}</button><button class="plain" data-next="${(i+1)%decks.length}">${i===decks.length-1?'Start again':'Next card'}</button></div>`
}
function compose(){
 const msg='Hello Kadel, I’m getting in touch about '+$('#topic').value.toLowerCase()+'.\n'+$('#words').value.trim()
 $('#drafts').innerHTML=chat('WhatsApp',msg)+`<a class="link" href="mailto:info@kadeltutors.com?subject=${encodeURIComponent($('#topic').value)}&body=${encodeURIComponent(msg)}">Use email</a>`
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
// Country and city mappings from the public-domain IANA time zone database.
const locationsByCountry={"Andorra": ["Europe/Andorra"], "United Arab Emirates": ["Asia/Dubai"], "Afghanistan": ["Asia/Kabul"], "Antigua & Barbuda": ["America/Antigua"], "Anguilla": ["America/Anguilla"], "Albania": ["Europe/Tirane"], "Armenia": ["Asia/Yerevan"], "Angola": ["Africa/Luanda"], "Antarctica": ["Antarctica/McMurdo", "Antarctica/Casey", "Antarctica/Davis", "Antarctica/DumontDUrville", "Antarctica/Mawson", "Antarctica/Palmer", "Antarctica/Rothera", "Antarctica/Syowa", "Antarctica/Troll", "Antarctica/Vostok"], "Argentina": ["America/Argentina/Buenos_Aires", "America/Argentina/Cordoba", "America/Argentina/Salta", "America/Argentina/Jujuy", "America/Argentina/Tucuman", "America/Argentina/Catamarca", "America/Argentina/La_Rioja", "America/Argentina/San_Juan", "America/Argentina/Mendoza", "America/Argentina/San_Luis", "America/Argentina/Rio_Gallegos", "America/Argentina/Ushuaia"], "Samoa (American)": ["Pacific/Pago_Pago"], "Austria": ["Europe/Vienna"], "Australia": ["Australia/Lord_Howe", "Antarctica/Macquarie", "Australia/Hobart", "Australia/Melbourne", "Australia/Sydney", "Australia/Broken_Hill", "Australia/Brisbane", "Australia/Lindeman", "Australia/Adelaide", "Australia/Darwin", "Australia/Perth", "Australia/Eucla"], "Aruba": ["America/Aruba"], "Åland Islands": ["Europe/Mariehamn"], "Azerbaijan": ["Asia/Baku"], "Bosnia & Herzegovina": ["Europe/Sarajevo"], "Barbados": ["America/Barbados"], "Bangladesh": ["Asia/Dhaka"], "Belgium": ["Europe/Brussels"], "Burkina Faso": ["Africa/Ouagadougou"], "Bulgaria": ["Europe/Sofia"], "Bahrain": ["Asia/Bahrain"], "Burundi": ["Africa/Bujumbura"], "Benin": ["Africa/Porto-Novo"], "St Barthelemy": ["America/St_Barthelemy"], "Bermuda": ["Atlantic/Bermuda"], "Brunei": ["Asia/Brunei"], "Bolivia": ["America/La_Paz"], "Caribbean NL": ["America/Kralendijk"], "Brazil": ["America/Noronha", "America/Belem", "America/Fortaleza", "America/Recife", "America/Araguaina", "America/Maceio", "America/Bahia", "America/Sao_Paulo", "America/Campo_Grande", "America/Cuiaba", "America/Santarem", "America/Porto_Velho", "America/Boa_Vista", "America/Manaus", "America/Eirunepe", "America/Rio_Branco"], "Bahamas": ["America/Nassau"], "Bhutan": ["Asia/Thimphu"], "Botswana": ["Africa/Gaborone"], "Belarus": ["Europe/Minsk"], "Belize": ["America/Belize"], "Canada": ["America/St_Johns", "America/Halifax", "America/Glace_Bay", "America/Moncton", "America/Goose_Bay", "America/Blanc-Sablon", "America/Toronto", "America/Iqaluit", "America/Atikokan", "America/Winnipeg", "America/Resolute", "America/Rankin_Inlet", "America/Regina", "America/Swift_Current", "America/Edmonton", "America/Cambridge_Bay", "America/Inuvik", "America/Vancouver", "America/Creston", "America/Dawson_Creek", "America/Fort_Nelson", "America/Whitehorse", "America/Dawson"], "Cocos (Keeling) Islands": ["Indian/Cocos"], "Congo (Dem. Rep.)": ["Africa/Kinshasa", "Africa/Lubumbashi"], "Central African Rep.": ["Africa/Bangui"], "Congo (Rep.)": ["Africa/Brazzaville"], "Switzerland": ["Europe/Zurich"], "Côte d’Ivoire": ["Africa/Abidjan"], "Cook Islands": ["Pacific/Rarotonga"], "Chile": ["America/Santiago", "America/Coyhaique", "America/Punta_Arenas", "Pacific/Easter"], "Cameroon": ["Africa/Douala"], "China": ["Asia/Shanghai", "Asia/Urumqi"], "Colombia": ["America/Bogota"], "Costa Rica": ["America/Costa_Rica"], "Cuba": ["America/Havana"], "Cape Verde": ["Atlantic/Cape_Verde"], "Curaçao": ["America/Curacao"], "Christmas Island": ["Indian/Christmas"], "Cyprus": ["Asia/Nicosia", "Asia/Famagusta"], "Czech Republic": ["Europe/Prague"], "Germany": ["Europe/Berlin", "Europe/Busingen"], "Djibouti": ["Africa/Djibouti"], "Denmark": ["Europe/Copenhagen"], "Dominica": ["America/Dominica"], "Dominican Republic": ["America/Santo_Domingo"], "Algeria": ["Africa/Algiers"], "Ecuador": ["America/Guayaquil", "Pacific/Galapagos"], "Estonia": ["Europe/Tallinn"], "Egypt": ["Africa/Cairo"], "Western Sahara": ["Africa/El_Aaiun"], "Eritrea": ["Africa/Asmara"], "Spain": ["Europe/Madrid", "Africa/Ceuta", "Atlantic/Canary"], "Ethiopia": ["Africa/Addis_Ababa"], "Finland": ["Europe/Helsinki"], "Fiji": ["Pacific/Fiji"], "Falkland Islands": ["Atlantic/Stanley"], "Micronesia": ["Pacific/Chuuk", "Pacific/Pohnpei", "Pacific/Kosrae"], "Faroe Islands": ["Atlantic/Faroe"], "France": ["Europe/Paris"], "Gabon": ["Africa/Libreville"], "United Kingdom": ["Europe/London"], "Grenada": ["America/Grenada"], "Georgia": ["Asia/Tbilisi"], "French Guiana": ["America/Cayenne"], "Guernsey": ["Europe/Guernsey"], "Ghana": ["Africa/Accra"], "Gibraltar": ["Europe/Gibraltar"], "Greenland": ["America/Nuuk", "America/Danmarkshavn", "America/Scoresbysund", "America/Thule"], "Gambia": ["Africa/Banjul"], "Guinea": ["Africa/Conakry"], "Guadeloupe": ["America/Guadeloupe"], "Equatorial Guinea": ["Africa/Malabo"], "Greece": ["Europe/Athens"], "South Georgia & the South Sandwich Islands": ["Atlantic/South_Georgia"], "Guatemala": ["America/Guatemala"], "Guam": ["Pacific/Guam"], "Guinea-Bissau": ["Africa/Bissau"], "Guyana": ["America/Guyana"], "Hong Kong": ["Asia/Hong_Kong"], "Honduras": ["America/Tegucigalpa"], "Croatia": ["Europe/Zagreb"], "Haiti": ["America/Port-au-Prince"], "Hungary": ["Europe/Budapest"], "Indonesia": ["Asia/Jakarta", "Asia/Pontianak", "Asia/Makassar", "Asia/Jayapura"], "Ireland": ["Europe/Dublin"], "Israel": ["Asia/Jerusalem"], "Isle of Man": ["Europe/Isle_of_Man"], "India": ["Asia/Kolkata"], "British Indian Ocean Territory": ["Indian/Chagos"], "Iraq": ["Asia/Baghdad"], "Iran": ["Asia/Tehran"], "Iceland": ["Atlantic/Reykjavik"], "Italy": ["Europe/Rome"], "Jersey": ["Europe/Jersey"], "Jamaica": ["America/Jamaica"], "Jordan": ["Asia/Amman"], "Japan": ["Asia/Tokyo"], "Kenya": ["Africa/Nairobi"], "Kyrgyzstan": ["Asia/Bishkek"], "Cambodia": ["Asia/Phnom_Penh"], "Kiribati": ["Pacific/Tarawa", "Pacific/Kanton", "Pacific/Kiritimati"], "Comoros": ["Indian/Comoro"], "St Kitts & Nevis": ["America/St_Kitts"], "Korea (North)": ["Asia/Pyongyang"], "Korea (South)": ["Asia/Seoul"], "Kuwait": ["Asia/Kuwait"], "Cayman Islands": ["America/Cayman"], "Kazakhstan": ["Asia/Almaty", "Asia/Qyzylorda", "Asia/Qostanay", "Asia/Aqtobe", "Asia/Aqtau", "Asia/Atyrau", "Asia/Oral"], "Laos": ["Asia/Vientiane"], "Lebanon": ["Asia/Beirut"], "St Lucia": ["America/St_Lucia"], "Liechtenstein": ["Europe/Vaduz"], "Sri Lanka": ["Asia/Colombo"], "Liberia": ["Africa/Monrovia"], "Lesotho": ["Africa/Maseru"], "Lithuania": ["Europe/Vilnius"], "Luxembourg": ["Europe/Luxembourg"], "Latvia": ["Europe/Riga"], "Libya": ["Africa/Tripoli"], "Morocco": ["Africa/Casablanca"], "Monaco": ["Europe/Monaco"], "Moldova": ["Europe/Chisinau"], "Montenegro": ["Europe/Podgorica"], "St Martin (French)": ["America/Marigot"], "Madagascar": ["Indian/Antananarivo"], "Marshall Islands": ["Pacific/Majuro", "Pacific/Kwajalein"], "North Macedonia": ["Europe/Skopje"], "Mali": ["Africa/Bamako"], "Myanmar (Burma)": ["Asia/Yangon"], "Mongolia": ["Asia/Ulaanbaatar", "Asia/Hovd"], "Macau": ["Asia/Macau"], "Northern Mariana Islands": ["Pacific/Saipan"], "Martinique": ["America/Martinique"], "Mauritania": ["Africa/Nouakchott"], "Montserrat": ["America/Montserrat"], "Malta": ["Europe/Malta"], "Mauritius": ["Indian/Mauritius"], "Maldives": ["Indian/Maldives"], "Malawi": ["Africa/Blantyre"], "Mexico": ["America/Mexico_City", "America/Cancun", "America/Merida", "America/Monterrey", "America/Matamoros", "America/Chihuahua", "America/Ciudad_Juarez", "America/Ojinaga", "America/Mazatlan", "America/Bahia_Banderas", "America/Hermosillo", "America/Tijuana"], "Malaysia": ["Asia/Kuala_Lumpur", "Asia/Kuching"], "Mozambique": ["Africa/Maputo"], "Namibia": ["Africa/Windhoek"], "New Caledonia": ["Pacific/Noumea"], "Niger": ["Africa/Niamey"], "Norfolk Island": ["Pacific/Norfolk"], "Nigeria": ["Africa/Lagos"], "Nicaragua": ["America/Managua"], "Netherlands": ["Europe/Amsterdam"], "Norway": ["Europe/Oslo"], "Nepal": ["Asia/Kathmandu"], "Nauru": ["Pacific/Nauru"], "Niue": ["Pacific/Niue"], "New Zealand": ["Pacific/Auckland", "Pacific/Chatham"], "Oman": ["Asia/Muscat"], "Panama": ["America/Panama"], "Peru": ["America/Lima"], "French Polynesia": ["Pacific/Tahiti", "Pacific/Marquesas", "Pacific/Gambier"], "Papua New Guinea": ["Pacific/Port_Moresby", "Pacific/Bougainville"], "Philippines": ["Asia/Manila"], "Pakistan": ["Asia/Karachi"], "Poland": ["Europe/Warsaw"], "St Pierre & Miquelon": ["America/Miquelon"], "Pitcairn": ["Pacific/Pitcairn"], "Puerto Rico": ["America/Puerto_Rico"], "Palestine": ["Asia/Gaza", "Asia/Hebron"], "Portugal": ["Europe/Lisbon", "Atlantic/Madeira", "Atlantic/Azores"], "Palau": ["Pacific/Palau"], "Paraguay": ["America/Asuncion"], "Qatar": ["Asia/Qatar"], "Réunion": ["Indian/Reunion"], "Romania": ["Europe/Bucharest"], "Serbia": ["Europe/Belgrade"], "Russia": ["Europe/Kaliningrad", "Europe/Moscow", "Europe/Kirov", "Europe/Volgograd", "Europe/Astrakhan", "Europe/Saratov", "Europe/Ulyanovsk", "Europe/Samara", "Asia/Yekaterinburg", "Asia/Omsk", "Asia/Novosibirsk", "Asia/Barnaul", "Asia/Tomsk", "Asia/Novokuznetsk", "Asia/Krasnoyarsk", "Asia/Irkutsk", "Asia/Chita", "Asia/Yakutsk", "Asia/Khandyga", "Asia/Vladivostok", "Asia/Ust-Nera", "Asia/Magadan", "Asia/Sakhalin", "Asia/Srednekolymsk", "Asia/Kamchatka", "Asia/Anadyr"], "Ukraine": ["Europe/Simferopol", "Europe/Kyiv"], "Rwanda": ["Africa/Kigali"], "Saudi Arabia": ["Asia/Riyadh"], "Solomon Islands": ["Pacific/Guadalcanal"], "Seychelles": ["Indian/Mahe"], "Sudan": ["Africa/Khartoum"], "Sweden": ["Europe/Stockholm"], "Singapore": ["Asia/Singapore"], "St Helena": ["Atlantic/St_Helena"], "Slovenia": ["Europe/Ljubljana"], "Svalbard & Jan Mayen": ["Arctic/Longyearbyen"], "Slovakia": ["Europe/Bratislava"], "Sierra Leone": ["Africa/Freetown"], "San Marino": ["Europe/San_Marino"], "Senegal": ["Africa/Dakar"], "Somalia": ["Africa/Mogadishu"], "Suriname": ["America/Paramaribo"], "South Sudan": ["Africa/Juba"], "Sao Tome & Principe": ["Africa/Sao_Tome"], "El Salvador": ["America/El_Salvador"], "St Maarten (Dutch)": ["America/Lower_Princes"], "Syria": ["Asia/Damascus"], "Eswatini (Swaziland)": ["Africa/Mbabane"], "Turks & Caicos Is": ["America/Grand_Turk"], "Chad": ["Africa/Ndjamena"], "French S. Terr.": ["Indian/Kerguelen"], "Togo": ["Africa/Lome"], "Thailand": ["Asia/Bangkok"], "Tajikistan": ["Asia/Dushanbe"], "Tokelau": ["Pacific/Fakaofo"], "East Timor": ["Asia/Dili"], "Turkmenistan": ["Asia/Ashgabat"], "Tunisia": ["Africa/Tunis"], "Tonga": ["Pacific/Tongatapu"], "Turkey": ["Europe/Istanbul"], "Trinidad & Tobago": ["America/Port_of_Spain"], "Tuvalu": ["Pacific/Funafuti"], "Taiwan": ["Asia/Taipei"], "Tanzania": ["Africa/Dar_es_Salaam"], "Uganda": ["Africa/Kampala"], "US minor outlying islands": ["Pacific/Midway", "Pacific/Wake"], "United States": ["America/New_York", "America/Detroit", "America/Kentucky/Louisville", "America/Kentucky/Monticello", "America/Indiana/Indianapolis", "America/Indiana/Vincennes", "America/Indiana/Winamac", "America/Indiana/Marengo", "America/Indiana/Petersburg", "America/Indiana/Vevay", "America/Chicago", "America/Indiana/Tell_City", "America/Indiana/Knox", "America/Menominee", "America/North_Dakota/Center", "America/North_Dakota/New_Salem", "America/North_Dakota/Beulah", "America/Denver", "America/Boise", "America/Phoenix", "America/Los_Angeles", "America/Anchorage", "America/Juneau", "America/Sitka", "America/Metlakatla", "America/Yakutat", "America/Nome", "America/Adak", "Pacific/Honolulu"], "Uruguay": ["America/Montevideo"], "Uzbekistan": ["Asia/Samarkand", "Asia/Tashkent"], "Vatican City": ["Europe/Vatican"], "St Vincent": ["America/St_Vincent"], "Venezuela": ["America/Caracas"], "Virgin Islands (UK)": ["America/Tortola"], "Virgin Islands (US)": ["America/St_Thomas"], "Vietnam": ["Asia/Ho_Chi_Minh"], "Vanuatu": ["Pacific/Efate"], "Wallis & Futuna": ["Pacific/Wallis"], "Samoa (western)": ["Pacific/Apia"], "Yemen": ["Asia/Aden"], "Mayotte": ["Indian/Mayotte"], "South Africa": ["Africa/Johannesburg"], "Zambia": ["Africa/Lusaka"], "Zimbabwe": ["Africa/Harare"], "Kosovo": ["Europe/Belgrade"]}
const countries=['Nigeria',...Object.keys(locationsByCountry).filter(c=>c!=='Nigeria').sort((a,b)=>a.localeCompare(b,'en'))]
const stages=[...cats.slice(0,3),'Mixed levels','Other / Adult','Not sure']
const enquiryDrafts={lesson:state,consult:{},apply:{}}

function localDate(zone){
 try{
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:zone||undefined,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date())
  return ['year','month','day'].map(type=>parts.find(p=>p.type===type).value).join('-')
 }catch{return new Date().toISOString().slice(0,10)}
}
function zoneName(zone,date){
 const city=zone.split('/').pop().replace(/_/g,' ')
 try{
  const day=date?new Date(date+'T12:00:00Z'):new Date()
  const label=style=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,timeZoneName:style}).formatToParts(day).find(p=>p.type==='timeZoneName').value
  return city+' · '+label('shortOffset').replace('GMT','UTC')+' · '+label('long')
 }catch{return city+' · '+zone}
}
function populateZones(form,preferred){
 const country=form.elements.country.value,zone=form.elements.zone
 const list=locationsByCountry[country]||[]
 const date=form.elements.start?.value
 zone.replaceChildren(new Option(country?'Choose a time zone':'Choose a country first',''))
 list.forEach(id=>zone.add(new Option(zoneName(id,date),id)))
 zone.value=list.includes(preferred)?preferred:list.length===1?list[0]:''
 zone.disabled=!country
 if(form.elements.start)form.elements.start.min=localDate(zone.value)
}
function focusScreen(){
 if(!modal.open&&!modal.hasAttribute('open'))modal.showModal()
 $('#title').focus({preventScroll:true})
 modal.scrollTop=0
}
function formFields(kind){
 const data=enquiryDrafts[kind]
 const value=k=>esc(data[k]||'')
 const field=(key,label,hint,max=90,attrs='')=>`<label>${label}<input required name="${key}" maxlength="${max}" placeholder="${hint}" value="${value(key)}" ${attrs}></label>`
 const choose=(key,title,items)=>`<label>${title}<select required name="${key}"><option value="">Choose one</option>${items.map(item=>`<option ${data[key]===item?'selected':''}>${esc(item)}</option>`).join('')}</select></label>`
 const long=(key,title,hint,example)=>`<label class="wide">${title}<span class="fieldHint">${hint}</span><textarea required name="${key}" rows="3" maxlength="300" placeholder="${example}">${value(key)}</textarea></label>`
 const place=choose('country','Country of residence',countries)+'<label>Time zone<select required name="zone"></select></label>'
 const date=`<label>Preferred ${kind==='consult'?'date':'start'}<input type="date" name="start" ${kind==='consult'?'required':''} min="${localDate(data.zone)}" value="${value('start')}"></label>`
 const identity=field('person',kind==='apply'?'Full name':'Your name','Full name',75,'autocomplete="name"')+field('phone','WhatsApp number','e.g. +234 801 234 5678',24,'type="tel" autocomplete="tel"')
 if(kind==='consult')return identity+choose('stage','Learning stage',stages)+choose('topic','What would you like to discuss?',['School performance','Exam preparation','Choosing a tutor','Study habits','Learning a new skill','Other'])+place+date+field('time','Preferred time','',10,'type="time"')+long('concern','What would you like help with?','Tell us what you’ve noticed and what you’d like to discuss on the call.','e.g. My child understands maths in class but struggles during tests.')
 if(kind==='apply')return identity+place+field('city','City or town','e.g. Lagos')+choose('mode','Teaching format',['Online','In person','Online and in person'])+field('qualification','Highest qualification','e.g. B.Ed. Mathematics')+choose('experience','Teaching experience',['Less than 1 year','1–2 years','3–5 years','6–10 years','Over 10 years'])+field('subjects','Subjects and levels','e.g. Maths, JSS 1 to SS 3',150)+field('curriculum','Curricula taught','e.g. Nigerian and British')+field('availability','Weekly availability','e.g. Mon to Thu, 3–6 pm',100)+choose('hours','Hours available per week',['1–5','6–10','11–20','More than 20'])+long('approach','Teaching approach','Describe a learning difficulty you helped a student overcome. How did you know they had improved?','Share a brief example.')
 return choose('stage','Learning stage',stages)+choose('count','Learners',['1','2','3','4','5+'])+choose('mode','Lesson format',modes)+choose('curriculum','Curriculum',['Nigerian','British','American','Other','Not sure'])+choose('frequency','Lessons per week',Array.from({length:7},(_,i)=>(i+1)+(i?' lessons':' lesson')))+choose('duration','Lesson length per child',['2 hours','3 hours','4 hours','5+ hours','Flexible'])+'<p class="wide" id="perChild" aria-live="polite" hidden></p>'+choose('days','Availability',['Weekdays','Weekends','Weekdays and weekends','Flexible'])+choose('gender','Tutor preference',['No preference','Male','Female'])+place+date+field('city','City or town (optional)','e.g. Ikeja',65).replace('input required','input')+long('goals','Lesson goals','What should the learner be able to do after tutoring?','e.g. Solve fraction problems independently.')+long('outcome','What would show you it’s working?','Describe a change you could observe or measure.','e.g. Get 8 out of 10 fraction questions right without help.')
}
function wireDetails(kind,form){
 const data=enquiryDrafts[kind],fields=form.elements
 function lengthHint(){
  if(kind!=='lesson')return
  const hint=form.querySelector('#perChild'), count=fields.count.value, length=fields.duration.value
  hint.hidden=!count||count==='1'||!length
  hint.textContent=hint.hidden?'':length==='Flexible'?'We’ll agree on a lesson length for each child.':count==='5+'?'Each child gets '+length+' per lesson.':'Each of the '+count+' children gets '+length+' per lesson.'
 }
 lengthHint()
 function save(){
  lengthHint()
  Object.assign(data,Object.fromEntries(new FormData(form)))
  data.zone=fields.zone.value
 }
 populateZones(form,data.zone)
 function validate(input){
  input.setCustomValidity('')
  if(input.required&&input.value&&!input.value.trim())input.setCustomValidity('Enter a response before continuing.')
  if(input.name==='phone'&&input.value&&(!/^[+]?[0-9 ()-]+$/.test(input.value)||!/^\d{7,15}$/.test(input.value.replace(/\D/g,''))))input.setCustomValidity('Check your phone number, including the country code.')
  if(fields.time&&fields.start.value&&fields.time.value&&fields.zone.value){
   try{
    const clock=new Intl.DateTimeFormat('en-GB',{timeZone:fields.zone.value,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())
    fields.time.setCustomValidity(fields.start.value===localDate(fields.zone.value)&&fields.time.value<=clock?'Choose a future time for your call.':'')
   }catch{}
  }else if(fields.time)fields.time.setCustomValidity('')
 }
 form.oninput=e=>{validate(e.target);save()}
 form.onchange=e=>{
  const key=e.target.name
  if(key==='country'||key==='start')populateZones(form,key==='country'?'':fields.zone.value)
  if(fields.start)fields.start.min=localDate(fields.zone.value)
  validate(e.target);save()
 }
 form.onsubmit=e=>{
  e.preventDefault()
  all('input,textarea',form).forEach(validate)
  if(!form.reportValidity())return
  save()
  review(kind)
 }
 if(kind==='lesson')form.querySelector('.back').onclick=()=>{save();step(1)}
}
function detailsForm(kind){
 const lesson=kind==='lesson',consult=kind==='consult'
 const heading=lesson?'Plan your lessons':consult?'Plan a free consultation':'Apply to teach at Kadel'
 const intro=lesson?'':consult?'Choose a time in your local time zone. Kadel will confirm your call on WhatsApp.':'Share your experience and availability. You can attach your CV in WhatsApp after reviewing your application.'
 content.innerHTML=`<small>Step ${lesson?2:1} of ${lesson?3:2}</small><h2 id="title" tabindex="-1">${heading}</h2>${intro?'<p>'+intro+'</p>':''}
 <form class="requestForm"><div class="fields">${formFields(kind)}</div><div class="actions formbar">${lesson?'<button type="button" class="back">Back</button>':'<button type="button" class="back" data-cancel>Cancel</button>'}<button>Review ${kind==='apply'?'application':'request'}</button></div></form>`
 if(!lesson)$('[data-cancel]').onclick=()=>modal.close()
 wireDetails(kind,content.querySelector('form'))
 focusScreen()
}
function requestText(kind){
 const d=enquiryDrafts[kind]
 const place=['Country of residence: '+d.country,'Time zone: '+zoneName(d.zone,d.start)+' ('+d.zone+')']
 const person=['Name: '+d.person,'WhatsApp: '+d.phone]
 let lines
 if(kind==='consult')lines=['Hello Kadel, I’d like to arrange a free consultation.',...person,'Learning stage: '+d.stage,'Topic: '+d.topic,...place,'Preferred call: '+d.start+' at '+d.time+' local time','I’d like to discuss: '+d.concern,'Please confirm a suitable time.']
 else if(kind==='apply')lines=['Hello Kadel, I’d like to apply as a tutor.',...person,...place,'City: '+d.city,'Teaching format: '+d.mode,'Qualification: '+d.qualification,'Experience: '+d.experience,'Subjects and levels: '+d.subjects,'Curricula: '+d.curriculum,'Availability: '+d.availability,'Hours per week: '+d.hours,'Teaching approach: '+d.approach]
 else lines=['Hello Kadel, I’d like to find a tutor.',...($('#weeks')&&picked.has(catalog.Exams[subjectIndex])?['Study plan: '+catalog.Exams[subjectIndex]+' · '+$('#weeks').selectedOptions[0].text]:[]),'Subjects and exams: '+[...picked].join(', '),'Learners: '+d.count+' · '+d.stage,'Curriculum: '+d.curriculum,'Format: '+d.mode,...place,d.city?'City: '+d.city:'','Lessons per week: '+d.frequency,'Lesson length per child: '+d.duration,'Availability: '+d.days,'Tutor preference: '+d.gender,d.start?'Start: '+d.start:'','Lesson goals: '+d.goals,'Signs of progress: '+d.outcome,'Please confirm availability and fees.']
 return lines.filter(Boolean).join('\n')
}
function review(kind){
 const n=kind==='lesson'?3:2,text=requestText(kind)
 content.innerHTML=`<small>Step ${n} of ${n}</small><h2 id="title" tabindex="-1">Review your ${kind==='apply'?'application':'request'}</h2><p class="draft">${esc(text)}</p><p>Open WhatsApp and tap <b>Send</b> to reach Kadel on <b>+234 810 452 5055</b>.${kind==='apply'?' Attach your CV in the same chat.':''}</p>
 <div class="actions formbar"><button type="button" class="back">Back</button>${chat('Open WhatsApp',text)}</div>`
 content.querySelector('.back').onclick=()=>detailsForm(kind)
 content.querySelector('.btn').addEventListener('click',()=>setTimeout(()=>{if(modal.hasAttribute('open')&&content.querySelector('.draft'))handoff(kind,text)},0))
 focusScreen()
}
function handoff(kind,text){
 content.innerHTML=`<div class="handoff"><svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#d5f7e6"/><path d="M26 48a24 24 0 1 1 12 21l-13 4 4-13q-3-6-3-12Z" fill="white" stroke="#08684a" stroke-width="3"/><g fill="#08684a"><circle cx="40" cy="48" r="3"/><circle cx="50" cy="48" r="3"/><circle cx="60" cy="48" r="3"/></g></svg>
 <h2 id="title" tabindex="-1">Finish in WhatsApp</h2><p>Tap <b>Send</b> in your chat with Kadel.${kind==='apply'?' Attach your CV in the chat.':''} Once you’ve sent your ${kind==='apply'?'application':'request'}, the team will follow up on WhatsApp.</p>
 ${chat('Reopen WhatsApp',text)}<button class="back" type="button">Review again</button><p>If WhatsApp didn’t open, copy the message and send it to <b>+234 810 452 5055</b>.</p><button id="copyMessage">Copy message</button><p role="status"></p></div>`
 content.querySelector('.back').onclick=()=>review(kind)
 $('#copyMessage').onclick=async()=>{
  const status=content.querySelector('[role=status]')
  try{await navigator.clipboard.writeText(text);status.textContent='Message copied.'}
  catch{status.innerHTML='<textarea readonly aria-label="Message to copy">'+esc(text)+'</textarea>';status.firstChild.select()}
 }
 focusScreen()
}
function step(n){
 if(n===2)return detailsForm('lesson')
 content.innerHTML=`<small>Step 1 of 3</small><h2 id="title" tabindex="-1">What would you like to learn?</h2><form>
 <p>Select multiple subjects across any of the groups below.</p><div class="filters">${chips(cats,'groupindex',s=>s===group)}</div><div id="items" class="choices"></div><div id="chosen" aria-live="polite"></div><div id="error" role="alert"></div>
 <div class="actions formbar"><button type="button" class="back" data-reset>Clear all</button><button>Continue</button></div></form>`
 selections()
 content.querySelector('form').onsubmit=e=>{e.preventDefault();if(!picked.size){$('#error').textContent='Select at least one subject or exam.';return}step(2)}
 focusScreen()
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
 const k=location.hash.slice(1)||main.dataset.startPage||'home'
 const examIndex=/^exam-(?:[0-9]|10)$/.test(k)?+k.slice(5):-1
 const key=examIndex>=0?'exams':['primary','secondary'].includes(k)?'tutoring':k==='guides'?'resources':Object.prototype.hasOwnProperty.call(pages,k)?k:'home'
 main.innerHTML=pages[key]+(['teach','privacy','business'].includes(key)?'':end)
 main.dataset.page=key
 if($('#featured'))spotlight(0)
 if($('#resultGrid'))drawGrid(0)
 if($('#picker'))picker(k==='secondary'?cats[1]:cats[0])
 if($('#examplan'))examPlan(Math.max(0,examIndex))
 initPages();journal.mount();if($('#showcase'))showcase(0)
 if($('#quote'))showQuote()
 if($('#sample'))$('.lab input').oninput=e=>{$('#sample').style.borderRadius=$('output').textContent=e.target.value+'%'}
 all('.reveal,.options article,.projects button,.lab,.banner figure').forEach(e=>observer.observe(e))
 document.title=journal.titles[key]||({home:'Private tutoring in Lagos and online',tech:'Tech skills',exams:'Exam prep',teach:'Become a tutor'})[key]||key.charAt(0).toUpperCase()+key.slice(1)
 document.title+=' | Kadel Educational Consult'
 const activePage=key.startsWith('blog')?'resources':key==='projects'?'tech':key
 all('nav a').forEach(a=>a.hash==='#'+activePage?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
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
 if('enquiry'in d){closeMenu();detailsForm(d.enquiry)}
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
 if('guide'in d){const [s,...p]=guides[d.guide];content.innerHTML=`<h2 id="title">${s}</h2>${p.map(t=>'<p>'+t+'</p>').join('')}`;modal.showModal();modal.scrollTop=0}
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
 root.innerHTML=`<div class="menuSkills">${chips(catalog['Tech skills'],'skill',s=>s===name)}</div><div class="previewSkill"><svg viewBox="0 0 300 210" aria-hidden="true">${previews[index]}</svg><div><h3>${name}</h3><p>${projects[index]}</p><button data-find="${name}" data-group="Tech skills">Request lessons</button></div></div>`
}

