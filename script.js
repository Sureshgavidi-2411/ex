/* Smooth page interactions, scroll reveal and nav active state.
   Uses IntersectionObserver for performant on-scroll animations.
*/

/* Smooth scroll for internal links */
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener('click', (e)=>{
    const target = link.getAttribute('href');
    if(target.length > 1){
      e.preventDefault();
      const el = document.querySelector(target);
      if(el) el.scrollIntoView({behavior:'smooth', block: 'start'});
      history.replaceState(null, '', target);
    }
  });
});

/* add basic slide-in reveal on sections & cards */
const revealOptions = {
  root: null,
  rootMargin: '0px 0px -8% 0px',
  threshold: 0.08
};
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('reveal-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, revealOptions);

/* apply to major blocks and cards */
document.querySelectorAll('.section, .card, .hero-content, .profile-card').forEach(el=>{
  el.classList.add('reveal-hidden');
  revealObserver.observe(el);
});

/* set current year */
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

/* small animation CSS injection for reveal (keeps CSS organized in JS) */
const style = document.createElement('style');
style.innerHTML = `
.reveal-hidden{opacity:0; transform:translateY(18px); transition:opacity 700ms cubic-bezier(.2,.9,.2,1), transform 700ms cubic-bezier(.2,.9,.2,1)}
.reveal-visible{opacity:1; transform:translateY(0)}
`;
document.head.appendChild(style);

/* Sticky nav active state (highlight link for visible section) */
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navLinks = Array.from(document.querySelectorAll('.main-nav a'));

const sectionObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const id = entry.target.id;
      navLinks.forEach(a=>{
        a.classList.toggle('active', a.getAttribute('href') === '#'+id);
      });
    }
  });
}, {threshold: 0.45});

sections.forEach(s => sectionObserver.observe(s));

/* small performance: reduce motion respect */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.reveal-hidden, .reveal-visible').forEach(el=>{
    el.style.transition = 'none';
  });
}
