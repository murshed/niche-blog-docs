(function(){
  var doc=document.getElementById('doc'),left=document.getElementById('left'),right=document.getElementById('right');
  var root=document.documentElement;
  var heads=[].slice.call(doc.querySelectorAll('h2'));
  var navLinks=[];
  // Left navigation: groups come from <p class="part"> markers, items from h2 headings.
  var els=[].slice.call(doc.querySelectorAll('p.part, h2')),cls='';
  els.forEach(function(el){
    if(el.tagName==='P'){
      cls=el.classList.contains('pro')?'pro':'';
      var g=document.createElement('div');g.className='grp '+cls;g.textContent=el.textContent;left.appendChild(g);
    }else{
      var a=document.createElement('a');a.href='#'+el.id;a.className=cls;a.textContent=el.textContent.replace(/\s*(FREE|PRO)$/,'');
      a._id=el.id;left.appendChild(a);navLinks.push(a);
    }
  });
  // Right: on this page = h3 of the section in view.
  var h3s=[].slice.call(doc.querySelectorAll('h2,h3'));
  function buildRight(secId){
    right.innerHTML='';var on=false,count=0,t=document.createElement('b');t.textContent='On this page';right.appendChild(t);
    h3s.forEach(function(h){
      if(h.tagName==='H2'){on=(h.id===secId);return}
      if(on){var a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;right.appendChild(a);count++}
    });
    right.style.visibility=count?'visible':'hidden';
  }
  var cur=null;
  function spy(){
    var y=scrollY+110,c=heads[0];
    heads.forEach(function(h){if(h.offsetTop<=y)c=h});
    if(c&&c.id!==cur){cur=c.id;navLinks.forEach(function(a){a.classList.toggle('on',a._id===cur)});buildRight(cur)}
  }
  addEventListener('scroll',spy,{passive:true});spy();
  // Search filters the left navigation and highlights matching sections.
  document.getElementById('q').addEventListener('input',function(e){
    var v=e.target.value.trim().toLowerCase();
    navLinks.forEach(function(a){
      var sec=document.getElementById(a._id),txt=(a.textContent+' '+(sec?sec.parentNode===doc?'':'':'')).toLowerCase();
      var body='';var n=sec&&sec.nextElementSibling;
      while(n&&n.tagName!=='H2'){body+=' '+n.textContent;n=n.nextElementSibling}
      a.style.display=(!v||(txt+body.toLowerCase()).indexOf(v)>-1)?'':'none';
    });
  });
  // Dark mode and mobile menu.
  var mode=document.getElementById('mode');
  function label(){mode.textContent=root.dataset.theme==='dark'?'Light':'Dark'}label();
  mode.addEventListener('click',function(){var n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('nbd-theme',n)}catch(e){}label()});
  document.getElementById('menu').addEventListener('click',function(){left.classList.toggle('open')});
  left.addEventListener('click',function(e){if(e.target.tagName==='A')left.classList.remove('open')});
})();
