document.addEventListener('DOMContentLoaded', ()=>{
  // Set dynamic year(s)
  const y = new Date().getFullYear();
  document.getElementById('year')?.textContent = y;
  document.getElementById('year-2')?.textContent = y;
  document.getElementById('year-3')?.textContent = y;
  document.getElementById('year-4')?.textContent = y;

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  navToggle?.setAttribute('aria-expanded','false');
  navToggle?.addEventListener('click', ()=>{
    const open = navList?.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Highlight active nav link based on current filename
  const links = document.querySelectorAll('.nav-link');
  const file = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a=>{
    const href = a.getAttribute('href');
    if(href === file || (href === 'index.html' && file === '')) a.classList.add('active');
    // close mobile nav when a link is clicked
    a.addEventListener('click', ()=>{
      if(navList?.classList.contains('open')){ navList.classList.remove('open'); navToggle.setAttribute('aria-expanded','false'); }
    });
  });

  // Gallery modal logic
  const gallery = document.getElementById('gallery');
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const closeBtn = document.getElementById('modal-close');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  if(gallery && modal && modalImg){
    const items = Array.from(gallery.querySelectorAll('.gallery-item'));
    let current = 0;
    function show(index){
      current = (index + items.length) % items.length;
      modalImg.src = items[current].src;
      modalImg.alt = items[current].alt || '';
      modal.setAttribute('aria-hidden','false');
    }
    function hide(){ modal.setAttribute('aria-hidden','true'); }
  items.forEach((it,i)=>it.addEventListener('click',()=>show(i)));
    closeBtn?.addEventListener('click', hide);
    prevBtn?.addEventListener('click', ()=>show(current-1));
    nextBtn?.addEventListener('click', ()=>show(current+1));
    modal?.addEventListener('click', (e)=>{ if(e.target===modal) hide(); });
    document.addEventListener('keydown',(e)=>{
      if(modal.getAttribute('aria-hidden')==='false'){
        if(e.key === 'Escape') hide();
        if(e.key === 'ArrowLeft') show(current-1);
        if(e.key === 'ArrowRight') show(current+1);
      }
    });
  }

  // Contact form validation
  const form = document.getElementById('contact-form');
  if(form){
    const status = document.getElementById('form-status');
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      status.style.color = 'crimson';
      if(!name){ status.textContent = 'Please enter your name.'; return; }
      if(!emailRe.test(email)){ status.textContent = 'Please enter a valid email.'; return; }
      if(message.length < 10){ status.textContent = 'Message should be at least 10 characters.'; return; }

      // No backend — simulate success and show a success state
      status.style.color='green';
      status.textContent = 'Message sent! Thank you — I will get back to you soon.';
      form.reset();
    });
  }
});
