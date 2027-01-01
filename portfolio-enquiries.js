(() => {const recruitment=new URLSearchParams(location.search).get("reason")==="recruitment";const paths=document.querySelectorAll(".ac-enquiry-paths .ac-actions a");paths[recruitment?1:0]?.setAttribute("aria-current","page");if(!recruitment)return;const form=document.querySelector(".acd-form");if(!form)return;form.setAttribute("aria-label","Recruitment enquiry");document.getElementById("ac-enquiry-legend").textContent="Engagement type";const values=["Remote full-time","Remote contract","Freelance","Other remote role","To be discussed"];form.querySelectorAll("[name=project_type]").forEach((input,i)=>{input.value=values[i];input.nextElementSibling.textContent=values[i]});document.getElementById("acd-message").placeholder="Company, role, location or time zone, and expected start date";})();
(() => {
  const toggle=document.getElementById("ac-email-toggle"),panel=document.getElementById("ac-recruiter-email");
  if(!toggle||!panel)return;
  const show=()=>{panel.hidden=false;toggle.setAttribute("aria-expanded","true");panel.focus({preventScroll:true});panel.scrollIntoView({block:"nearest",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});};
  const hide=()=>{panel.hidden=true;toggle.setAttribute("aria-expanded","false");};
  if(location.hash==="#ac-recruiter-email"){show();}else{hide();}
  toggle.addEventListener("click",event=>{event.preventDefault();if(panel.hidden)show();else{hide();toggle.focus();}});
  const copy=document.getElementById("ac-email-copy"),status=document.getElementById("ac-email-status"),address=document.getElementById("ac-email-address");
  copy.addEventListener("click",async()=>{try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(address.textContent.trim());status.textContent="Email address copied."; }catch{const selection=window.getSelection(),range=document.createRange();range.selectNodeContents(address);selection.removeAllRanges();selection.addRange(range);status.textContent="Select Copy from your browser menu, or copy the highlighted address manually."; }});
})();
