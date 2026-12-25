(() => {
  'use strict';
  const burger=document.querySelector('.burger');
  const menu=document.querySelector('.mobile-nav');
  const close=()=>{burger?.classList.remove('is-open');burger?.setAttribute('aria-expanded','false');menu?.classList.remove('is-open');document.body.style.overflow='';};
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&menu?.classList.contains('is-open')){close();burger?.focus();}
    if(event.key==='Escape')document.querySelectorAll('.nav-dropdown.is-open').forEach(el=>el.classList.remove('is-open'));
  });
  matchMedia('(max-width:900px)').addEventListener('change',event=>{if(!event.matches)close();});
  const groups={
    'naruzhnaya-reklama':[['Вывески','vyveski.html'],['Световые короба','svetovye-koroba.html'],['Стенды','stendy.html'],['Таблички','tablichki.html'],['Указатели','ukazateli.html'],['Дополнительные услуги','dop-uslugi.html'],['Монтаж','montazh.html'],['Наши работы','nashi-raboty-naruzhnaya.html']],
    'logotipy-odezhda':[['Термопечать (пленка)','termopechat.html'],['Термопечать (DTF-печать)','dtf-pechat.html'],['Вышивка','vyshivka.html'],['Каски и кепки','kaski-kepki.html'],['Наши работы','nashi-raboty-logotipy.html']],
    'ohrana-truda':[['Знаки безопасности','znaki-tb-perechen.html'],['Плакаты','plakaty-ohrana-perechen.html'],['Планы эвакуации','plany-evakuacii.html'],['Наши работы','nashi-raboty-ohrana.html']],
    'markirovka-trub':[['Самоклеющиеся маркеры','markirovka-trub.html#markery'],['Маркировочные ленты','markirovka-trub.html#lenty'],['Предупреждающие кольца','markirovka-trub.html#kolca'],['Руководство по ГОСТ','markirovka-trub.html#rukovodstvo'],['Нормативные документы','markirovka-trub.html#normativy']]
  };
  if(menu&&!menu.querySelector('.mobile-nav__contacts')){
    const box=document.createElement('div');box.className='mobile-nav__contacts';
    box.innerHTML='<p>Свяжитесь с нами</p><a href="tel:+73517710511">(351) 771-05-11</a><a href="tel:+73517710518">(351) 771-05-18</a><a class="mobile-nav__mail" href="mailto:v-s-reklama@mail.ru">v-s-reklama@mail.ru</a>';
    menu.append(box);
  }
  const group=groups[document.body.dataset.page];
  if(group){const nav=document.createElement('nav');nav.className='related-directions';nav.setAttribute('aria-label','Услуги направления');for(const [name,href] of group){const a=document.createElement('a');a.href=href;a.textContent=name;nav.append(a);}document.querySelector('.page-hero .container')?.append(nav);}
  const anchors=[...document.querySelectorAll('.related-directions a')].map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(([a,s])=>a.pathname===location.pathname&&s);
  if(anchors.length){
    const bar=document.createElement('div');bar.className='section-subnav';
    const inner=document.createElement('div');inner.className='container';
    const nav=anchors[0][0].parentElement;inner.append(nav);bar.append(inner);
    document.querySelector('.page-hero')?.after(bar);
    const target=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(target)addEventListener('load',()=>setTimeout(()=>target.scrollIntoView(),60),{once:true});
  }
  if(anchors.length&&'IntersectionObserver' in window){
    const mark=id=>anchors.forEach(([a,s])=>{const on=s.id===id;a.classList.toggle('is-active',on);on?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current');});
    const seen=new Map();
    const spy=new IntersectionObserver(entries=>{entries.forEach(e=>seen.set(e.target.id,e.isIntersecting));const cur=anchors.find(([,s])=>seen.get(s.id));mark(cur?cur[1].id:'');},{rootMargin:'-35% 0px -55% 0px'});
    anchors.forEach(([,s])=>spy.observe(s));
  }

  const formGrid=document.querySelector('.application-form__grid');
  const phoneField=formGrid?.querySelector('.phone-field');
  if(phoneField){
    const desktopNext=phoneField.nextElementSibling;
    const mobile=matchMedia('(max-width:600px)');
    const positionPhone=()=>{
      if(mobile.matches)formGrid.append(phoneField);
      else formGrid.insertBefore(phoneField,desktopNext);
    };
    positionPhone();
    mobile.addEventListener('change',positionPhone);
  }
})();
