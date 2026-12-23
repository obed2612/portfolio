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

/* Menu déroulant mobile 23/12/2026 : bouton Menu + panneau, desktop inchangé */
(function(){
  const topbar=document.querySelector('.topbar');
  const nav=document.querySelector('.mainnav');
  if(!topbar||!nav)return;
  if(!nav.id)nav.id='mainnav';
  const toggle=document.createElement('button');
  toggle.className='menu-toggle';
  toggle.type='button';
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-controls',nav.id);
  toggle.setAttribute('aria-label','Ouvrir le menu de navigation');
  toggle.innerHTML='<span class="menu-toggle-icon" aria-hidden="true"><span></span><span></span><span></span></span>Menu';
  topbar.insertBefore(toggle,nav);
  const back=document.querySelector('.back');
  if(back){
    const backItem=document.createElement('button');
    backItem.className='menu-back';
    backItem.type='button';
    backItem.textContent='← Retour';
    backItem.setAttribute('aria-label','Revenir à la page précédente');
    backItem.addEventListener('click',()=>history.back());
    nav.insertBefore(backItem,nav.firstChild);
  }
  topbar.classList.add('has-menu');
  const setOpen=open=>{
    topbar.classList.toggle('menu-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Fermer le menu de navigation':'Ouvrir le menu de navigation');
  };
  toggle.addEventListener('click',()=>setOpen(!topbar.classList.contains('menu-open')));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false);});
  document.addEventListener('click',e=>{if(topbar.classList.contains('menu-open')&&!topbar.contains(e.target))setOpen(false);});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&topbar.classList.contains('menu-open')){setOpen(false);toggle.focus();}
  });
  window.matchMedia('(min-width: 821px)').addEventListener('change',e=>{if(e.matches)setOpen(false);});
})();
