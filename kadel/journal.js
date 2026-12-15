// Public archive. Each reading edition has its own permanent URL.
const journal = (() => {
 const entries = [
  {
   slug:'waec', date:'22 June 2024', topic:'Exam preparation',
   title:'Cracking the Code: Everything You Need to Know About WAEC',
   intro:'You’ve picked up a past paper, opened the first page and drawn a blank. Where should you start?',
   sections:[
    ['Know the exam you’re preparing for','WAEC is the West African Examinations Council. One of the exams it runs is the West African Senior School Certificate Examination, or WASSCE. When you choose practice material, check the subject, the paper and the instructions. A question with four possible answers calls for a different kind of preparation from a question that asks you to show your working.'],
    ['Give a past paper a second life','Set aside twenty minutes for a few questions. Mark your work and write down the first point where you went wrong. Did you forget a formula, misread a word or run out of time? Your next revision session should start with that specific problem.','Suppose you used the diameter of a circle in place of its radius. Draw another circle, mark both lengths and explain their relationship aloud. Try a new example the following day without looking at your notes.'],
    ['Practise the decisions you’ll make on exam day','Read the instructions before starting the clock. Check how many questions you must answer and use the marks to divide your time. Leave a few minutes to review units, question numbers and any parts you skipped.'],
    ['After the paper','Make a short note of anything worth revising for the next paper. Then put this one away. Your next useful decision is what to practise tomorrow.']
   ],action:['#exam-0','Plan my WAEC revision']
  },
  {
   slug:'school-stages', date:'21 June 2024', topic:'For parents',
   title:'Demystifying the Nigerian Educational Structure: Navigating the Path to Success',
   intro:'From primary school to the next big choice after SS 3, each transition asks something different of a learner.',
   sections:[
    ['Primary school lays the groundwork','Reading, writing and number skills grow together. A child who can subtract confidently may still struggle to tell which figures matter in a word problem. Ask them to tell you the story in their own words before reaching for a pencil.'],
    ['The move to junior secondary','New subjects and several teachers can make a familiar routine feel complicated. Try a weekly timetable that includes assignments, revision and rest. At the end of each week, ask which lesson felt easiest to follow and where the learner first felt lost.'],
    ['Choosing senior secondary subjects','Use more than one result to guide the conversation. Lay three terms of reports side by side and look for patterns. Ask what the learner enjoys doing, both in class and outside it. A debating club, a design project or a practical task can reveal interests that a score alone misses.'],
    ['Planning beyond school','Compare the subjects required for courses at universities, polytechnics and colleges of education. Check current entry requirements with each institution before settling on a subject combination. A useful next step is to shortlist two courses and write down which subjects they have in common.']
   ],action:['#tutoring','Explore tutoring']
  },
  {
   slug:'education-in-nigeria', date:'20 June 2024', topic:'Learning and technology',
   title:'Revolutionizing Nigerian Education: Recent Developments and Promising Future',
   intro:'What difference does a digital classroom make when several children share one phone? A closer look at access, teachers and classroom practice.',
   sections:[
    ['Start with access','A video lesson can bring a difficult idea to life. For a family managing mobile data or sharing a device, the same video can be hard to revisit. A short written summary, a diagram and a downloadable task give the learner another way to work through the idea.'],
    ['Give the teacher room to respond','Imagine a class studying the water cycle. After a short animation, the teacher asks everyone to sketch what happens to a puddle after the rain. The drawings reveal who understands evaporation and who needs a second explanation.','Teachers need time to practise using new tools, compare notes with colleagues and decide what to change in the next lesson. That support matters as much as the equipment itself.'],
    ['Build skills through small projects','A school garden can become a science lesson, a spreadsheet exercise and a writing assignment. One group records plant growth, another plots the numbers, and a third writes a short report on the findings. Each learner should be able to explain one decision the team made.'],
    ['A question for families','After the next online lesson, ask your child to show you something they can now do independently. That small demonstration gives you and the tutor something concrete to build on.']
   ],action:['projects.html','Explore tech projects']
  }
 ]
 const art=[
  `<g transform="rotate(-11 180 115)"><rect x="96" y="36" width="155" height="177" rx="8" fill="#102957"/><rect x="88" y="28" width="155" height="177" rx="8" fill="white"/><path d="M112 60h70" stroke="#174fe0" stroke-width="12"/><path d="M112 84h103M112 100h83M112 116h93M112 132h62" stroke="#b9d2ff" stroke-width="6"/><path d="M115 164l10 10 20-23" fill="none" stroke="#00885c" stroke-width="7"/></g><g transform="rotate(28 254 121)"><rect x="241" y="35" width="26" height="149" rx="5" fill="#2356db"/><path d="M241 184h26l-13 30z" fill="#ffe4c1"/><path d="M249 202h10l-5 12z" fill="#102957"/><path d="M241 55h26" stroke="white" stroke-width="5"/></g>`,
  `<g stroke="#102957" stroke-width="4" stroke-linejoin="round"><path d="M72 160h212v37H72q-28-19 0-37Z" fill="#ffb69b"/><path d="M276 160H100q-25-18 0-37h176q-13 18 0 37Z" fill="#fff"/><path d="M87 123h155V86H87q-26 19 0 37Z" fill="#ffc94f"/><path d="M53 63l105-40 104 40-104 39z" fill="#164cdb"/><path d="M158 61l75 7v59" fill="none"/><path d="M225 145l8-26 8 26Z" fill="#ffc94f"/></g><path d="M89 179h83m-70-37h90" stroke="#102957" stroke-width="5"/>`,
  `<rect x="68" y="44" width="224" height="142" rx="14" fill="#102957"/><rect x="78" y="54" width="204" height="122" rx="6" fill="#fff"/><path d="M41 186h278l-18 17H59z" fill="#2654d7"/><path d="M108 82h82m-82 24h42m-42 24h68" stroke="#b6cbff" stroke-width="10"/><circle cx="227" cy="115" r="39" fill="#ffcc4e"/><path d="M217 98v34l26-17Z" fill="#102957"/><path d="M293 35l13-17m-2 36 24-6M273 28l-4-16" stroke="#164cdb" stroke-width="6"/>`
 ]
 const cover=i=>`<div class="cover cover${i}"><svg viewBox="0 0 360 230" aria-hidden="true">${art[i]}</svg></div>`
 const meta=e=>`<span class="byline">${e.topic} <span>·</span> ${e.date}</span>`
 const teaser=(e,i)=>`<a class="teaser" href="#blog-${e.slug}">${cover(i)}<div>${meta(e)}<h2>${e.title}</h2><p>${e.intro}</p><span class="readText">Read article</span></div></a>`
 const archive=`<section class="wrap journal"><h1>The Kadel <em>blog.</em></h1><div class="postList">${entries.map(teaser).join('')}</div></section>`
 function read(e,i){
  const next=entries[(i+1)%entries.length]
  return `<article class="wrap reader"><a class="link" href="#blog">All articles</a><h1>${e.title}</h1>${meta(e)}<p class="standfirst">${e.intro}</p>${cover(i)}
  <div class="prose"><p class="edition">Adapted from the Kadel Educational Consult archive.</p>${e.sections.map(([h,...body])=>`<h2>${h}</h2>${body.map(p=>`<p>${p}</p>`).join('')}`).join('')}
  <a href="${e.action[0]}" class="btn">${e.action[1]}</a><div class="further"><a href="#blog">All articles</a><a href="#blog-${next.slug}">Read next · ${next.topic}</a></div></div></article>`
 }
// Replace sample records with approved credits. Supply photo paths for each contributor.
 const works=[
  {id:'pattern',title:'Pattern studio',type:'Creative coding',sample:true,
   story:'Design a fabric print one square at a time. The editor mirrors every change across the centre line. Try drawing on just one side and watch the other half take shape.',
   tools:'JavaScript · CSS Grid',people:[{name:'Ada',role:'Pattern design and code',avatar:0}]},
  {id:'garden',title:'The smart garden',type:'Robotics',sample:true,
   story:'A classroom plant needs water when the soil dries out. Move the slider below 35% to test when the automatic pump would switch on. This simulation models a moisture sensor and a relay.',
   tools:'Sensors · Automation · Simulation',people:[{name:'Tomi',role:'Sensor logic',avatar:1},{name:'Zara',role:'Interface design',avatar:2},{name:'Emeka',role:'Testing and calibration',avatar:3}]}
 ]
 function portrait(person){
  if(person.photo)return `<img src="${person.photo}" alt="${person.name}" width="58" height="58" loading="lazy">`
  const n=person.avatar
  const hair=['<circle cx="16" cy="19" r="11"/><circle cx="46" cy="19" r="11"/>','<rect x="15" y="6" width="34" height="24" rx="11"/>','<circle cx="32" cy="27" r="23"/>','<path d="M16 30V13Q20 2 46 10L49 32Z"/>'][n]
  return `<svg class="portrait" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${['#ffde8d','#b3e8f8','#f7bfd9','#baf4d8'][n]}"/><g fill="#24182d">${hair}<ellipse cx="32" cy="25" rx="17" ry="16"/></g><path fill="${['#214bd0','#ee694f','#215940','#7040b7'][n]}" d="M8 64q3-16 24-16t24 16Z"/><path d="M18 25q10 0 15-8 5 7 13 8v9a14 15 0 0 1-28 0Z" fill="${['#ac6038','#7e412c','#c47a49','#995333'][n]}"/><g fill="#211427"><circle cx="26" cy="31" r="1.7"/><circle cx="38" cy="31" r="1.7"/></g><path d="M28 39q4 4 8 0" stroke="white" fill="none" stroke-width="1.8" stroke-linecap="round"/>${n===3?'<g stroke="#101e45" fill="none" stroke-width="1.6"><circle cx="25" cy="31" r="5"/><circle cx="39" cy="31" r="5"/><path d="M30 31h4"/></g>':''}</svg>`
 }
 const palette=['#fff8df','#17358c','#f4724d','#f7bc20','#12977e']
 const initial=[0,1,2,2,1,0,1,3,1,1,3,1,2,1,4,4,1,2,2,1,4,4,1,2,1,3,1,1,3,1,0,1,2,2,1,0]
 function demo(id){
  if(id==='pattern')return `<div class="playgroundPattern"><div class="pixels" aria-label="Pattern grid">${initial.map((v,i)=>`<button data-cell="${i}" aria-label="Row ${Math.floor(i/6)+1}, column ${i%6+1}" style="background:${palette[v]}"></button>`).join('')}</div><div class="demoBar"><span>Tap a square to change its colour</span><button data-reset-print>Reset</button></div></div>`
  return `<div class="garden"><svg viewBox="0 0 330 228" aria-hidden="true"><circle cx="166" cy="110" r="96" fill="#ffffff75"/><path d="M155 156Q163 76 148 36M157 123l42-57M156 107l-43-36" fill="none" stroke="#155943" stroke-width="6"/><path d="M149 79Q104 48 141 9q43 21 8 70ZM144 101Q72 118 71 51q56-4 73 50Z" fill="#138659"/><path d="M166 111Q160 38 227 43q-2 54-61 68Z" fill="#43b76c"/><path d="M107 139h102l-13 70h-75z" fill="#dd5c3d"/><rect x="98" y="130" width="120" height="20" rx="5" fill="#ff855c"/><path d="M254 130V93h-25" fill="none" stroke="#23406b" stroke-width="10" stroke-linejoin="round"/><path class="drip" d="M229 102q-16 22 0 22t0-22" fill="#1558dd"/></svg>
  <label for="moisture">Soil moisture <output id="moistureValue">50%</output></label><input id="moisture" type="range" min="0" max="100" value="50"><span class="pump" role="status">Pump off · Soil is moist</span></div>`
 }
 const projects=`<section class="wrap projectRoom"><h1>Student <em>projects.</em></h1>
 ${works.some(w=>w.sample)?'<p class="exampleNotice">Interactive previews with fictional names and illustrated profiles. These examples show how individual and group projects will appear.</p>':''}
 <div class="filters" role="group" aria-label="Filter projects">${['All projects','Individual','Group'].map((s,i)=>`<button data-work-filter="${i}" aria-pressed="${!i}">${s}</button>`).join('')}</div>
 ${works.map(w=>`<article class="studentWork" data-team="${w.people.length>1?2:1}"><div class="interactive">${w.image?`<img src="${w.image}" alt="${w.title} project preview" loading="lazy">`:demo(w.id)}</div><div class="projectInfo">
 <span class="byline">${w.type} · ${w.people.length>1?'Group':'Individual'}${w.sample?' example':''}</span><h2>${w.title}</h2><p>${w.story}</p><span class="usedTools">${w.tools}</span>
 <h3>${w.people.length>1?'Project team':'Project creator'}</h3><ul>${w.people.map(person=>`<li>${portrait(person)}<div><b>${person.name}</b><span>${person.role}</span></div></li>`).join('')}</ul></div></article>`).join('')}
 <a class="link" href="./?v=12#tech">Back to tech skills</a></section>`
 function mount(){
  const root=document.querySelector('.projectRoom')
  if(!root)return
  let cells=initial.slice()
  const buttons=[...root.querySelectorAll('[data-cell]')]
  function paint(){
   buttons.forEach((b,i)=>{
    b.style.background=palette[cells[i]]
    b.setAttribute('aria-label',`Row ${Math.floor(i/6)+1}, column ${i%6+1}, ${['cream','navy','coral','gold','green'][cells[i]]}`)
   })
  }
  paint()
  root.onclick=e=>{
   const b=e.target.closest('button')
   if(!b)return
   if(b.hasAttribute('data-work-filter')){
    const v=b.dataset.workFilter
    root.querySelectorAll('[data-work-filter]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
    root.querySelectorAll('[data-team]').forEach(a=>a.hidden=v!=='0'&&a.dataset.team!==v)
   }
   if(b.hasAttribute('data-cell')){
    const i=Number(b.dataset.cell)
    cells[i]=cells[i+5-2*(i%6)]=(cells[i]+1)%palette.length
    paint()
   }
   if(b.hasAttribute('data-reset-print')){cells=initial.slice();paint()}
  }
  const soil=root.querySelector('#moisture')
  if(soil)soil.oninput=()=>{
   const on=Number(soil.value)<35
   root.querySelector('#moistureValue').textContent=soil.value+'%'
   root.querySelector('.garden').classList.toggle('watering',on)
   root.querySelector('.pump').textContent=on?'Pump on · Watering the plant':'Pump off · Soil is moist'
  }
 }
 const pages={blog:archive,projects}
 const titles={blog:'The Kadel blog',projects:'Student tech projects'}
 entries.forEach((e,i)=>{pages['blog-'+e.slug]=read(e,i);titles['blog-'+e.slug]=e.title})
 return {pages,titles,mount}
})()
