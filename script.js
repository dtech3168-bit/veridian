// Mobile nav toggle
document.addEventListener('click', (e) => {
  const burger = e.target.closest('.nav-burger');
  if (burger) {
    document.querySelector('.nav-mobile')?.classList.toggle('open');
  }
});

// Mark active nav link
(function(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach(a=>{
    if(a.getAttribute('data-nav') === path) a.classList.add('active');
  });
})();

// Quote calculator
(function(){
  const sqftEl = document.getElementById('qc-sqft');
  if(!sqftEl) return;
  const sqftVal = document.getElementById('qc-sqft-val');
  const priceEl = document.getElementById('qc-price');
  let type='standard', freq='biweekly';

  function update(){
    const sqft = +sqftEl.value;
    sqftVal.textContent = sqft.toLocaleString();
    const base = type==='standard'?0.1:type==='deep'?0.16:0.2;
    const fm = freq==='weekly'?0.85:freq==='biweekly'?0.9:freq==='monthly'?1:1.1;
    priceEl.textContent = '$' + Math.round(80 + sqft*base*fm);
  }
  sqftEl.addEventListener('input',update);
  document.querySelectorAll('[data-type]').forEach(b=>b.addEventListener('click',()=>{
    type=b.dataset.type;
    document.querySelectorAll('[data-type]').forEach(x=>x.classList.toggle('active',x===b));
    update();
  }));
  document.querySelectorAll('[data-freq]').forEach(b=>b.addEventListener('click',()=>{
    freq=b.dataset.freq;
    document.querySelectorAll('[data-freq]').forEach(x=>x.classList.toggle('active',x===b));
    update();
  }));
  update();
})();

// Before/after slider
(function(){
  const range = document.getElementById('ba-range');
  if(!range) return;
  const before = document.querySelector('.ba-before');
  const handle = document.querySelector('.ba-handle');
  const beforeImg = before.querySelector('img');
  function update(){
    const p = +range.value;
    before.style.width = p + '%';
    handle.style.left = p + '%';
    beforeImg.style.width = (100/(p/100||0.01)) + '%';
  }
  range.addEventListener('input',update);
  update();
})();

// Testimonial carousel
(function(){
  const dots = document.querySelectorAll('[data-rev]');
  const cards = document.querySelectorAll('.tcard');
  if(!dots.length) return;
  dots.forEach(d=>d.addEventListener('click',()=>{
    const i = +d.dataset.rev;
    dots.forEach((x,j)=>x.classList.toggle('active',i===j));
    cards.forEach((c,j)=>c.style.display = i===j?'block':'none');
  }));
})();

// FAQ toggle + search + filter
(function(){
  const items = document.querySelectorAll('.faq-item');
  if(!items.length) return;
  items.forEach(it=>{
    it.querySelector('.faq-q').addEventListener('click',()=>it.classList.toggle('open'));
  });
  const search = document.getElementById('faq-search');
  const chips = document.querySelectorAll('.chip[data-cat]');
  let cat='All', q='';
  function filter(){
    items.forEach(it=>{
      const c=it.dataset.cat, text=(it.dataset.text||'').toLowerCase();
      const ok=(cat==='All'||cat===c) && text.includes(q);
      it.style.display = ok?'block':'none';
    });
  }
  if(search) search.addEventListener('input',e=>{q=e.target.value.toLowerCase();filter();});
  chips.forEach(ch=>ch.addEventListener('click',()=>{
    cat=ch.dataset.cat;
    chips.forEach(x=>x.classList.toggle('active',x===ch));
    filter();
  }));
})();

// Services checklist accordion
(function(){
  document.querySelectorAll('.check-item').forEach(it=>{
    it.querySelector('.check-head').addEventListener('click',()=>{
      it.classList.toggle('open');
      it.querySelector('.plus').textContent = it.classList.contains('open')?'−':'+';
    });
  });
})();

// Contact form
(function(){
  const form = document.getElementById('booking-form');
  if(!form) return;
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    form.style.display='none';
    document.getElementById('booking-success').style.display='block';
  });
})();

// Footer year
(function(){
  const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();
})();
