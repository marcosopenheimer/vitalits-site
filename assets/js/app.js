// Menu mobile + ARIA
const btn = document.getElementById('btnMenu');
const menu = document.getElementById('menu');
if (btn && menu){
  btn.addEventListener('click',()=>{
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown',(e)=>{
    if(e.key==='Escape' && menu.classList.contains('open')){
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
      btn.focus();
    }
  });
}

// Rolagem suave
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href');
    if(id.length>1){
      e.preventDefault();
      const el=document.querySelector(id);
      if(el) el.scrollIntoView({behavior:'smooth'});
      if(menu && menu.classList.contains('open')){
        menu.classList.remove('open');
        btn?.setAttribute('aria-expanded','false');
      }
    }
  });
});

// Animação de entrada
const obs=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('show'); } });
},{threshold:0.16});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// Validação simples do formulário de newsletter
const form = document.querySelector('.nl-form');
if (form) {
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const value = (input.value || '').trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if(!ok){
      alert('Digite um e-mail válido.');
      input.focus();
      return;
    }
    alert('Inscrição registrada. Obrigado!');
    form.reset();
  });
}
