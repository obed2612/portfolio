document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{}));

const typewriterText=document.querySelector('.typewriter-text');
if(typewriterText && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const texts=['Technophile','Data Engineer','Data Analyst','Data Scientist','Développeur IA','Ingénieur IA','DevOps','Cloud Engineer','MLOps Engineer','Architecte Data','Analyste BI','Développeur Web','développeur front-end','développeur back-end','Concepteur','Développeur logiciel','Cryptographe','Passionné de la Tech'];
  let textIndex=0,charIndex=texts[0].length,deleting=true;
  const tick=()=>{
    const current=texts[textIndex];
    if(deleting){
      charIndex--;
      typewriterText.textContent=current.substring(0,charIndex);
      if(charIndex===0){deleting=false;textIndex=(textIndex+1)%texts.length;setTimeout(tick,250);return;}
      setTimeout(tick,45);
    }else{
      const next=texts[textIndex];
      charIndex++;
      typewriterText.textContent=next.substring(0,charIndex);
      if(charIndex===next.length){deleting=true;setTimeout(tick,1900);return;}
      setTimeout(tick,85);
    }
  };
  setTimeout(tick,1900);
}
