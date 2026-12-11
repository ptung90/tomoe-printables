// Adds a small "← Mục lục" link back to the catalogue on every page. Hidden when printing.
// When framed (Tomoe desktop app): no link, reports its URL to the parent, and prints on request.
(function(){
  var framed=window.parent!==window;
  if(!framed){
  var a=document.createElement('a');
  a.href='../';a.textContent='← Mục lục';a.className='tp-back';
  var s=document.createElement('style');
  s.textContent='.tp-back{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:9999;'+
    'font:600 13px/1 "Be Vietnam Pro",system-ui,sans-serif;color:#173736;background:rgba(255,255,255,.92);border:1px solid #d3e0da;'+
    'padding:8px 12px;border-radius:999px;text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,.12)}.tp-back:hover{border-color:#2f7d8a}'+
    '@media print{.tp-back{display:none!important}}';
  document.head.appendChild(s);document.body.appendChild(a);
  }
  // fallback favicon for pages that don't declare one in <head>
  if(!document.querySelector('link[rel~="icon"]')){
    var i=document.createElement('link');
    i.rel='icon';i.type='image/svg+xml';i.href='../assets/logo-tomoe-t.svg';
    document.head.appendChild(i);
  }
  if(framed){
    var report=function(){try{window.parent.postMessage({tomoe:'page',url:location.href},'*');}catch(x){}};
    ['replaceState','pushState'].forEach(function(m){
      var orig=history[m];
      history[m]=function(){var r=orig.apply(this,arguments);report();return r;};
    });
    window.addEventListener('message',function(e){
      if(e.source===window.parent&&e.data&&e.data.tomoe==='print')window.print();
    });
    window.addEventListener('keydown',function(e){
      if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&(e.key==='p'||e.key==='P'||e.code==='KeyP')){e.preventDefault();window.print();}
    });
    report();
  }
})();

// Collapsible option bar, shared by every page. Finds the page's top bar (.ws-ui, .controls, .toolbar,
// .tp-bar or .bar), adds a ▴/▾ button at its end, and when collapsed keeps only the title and the print
// button(s) on one thin line. The choice is remembered across pages (localStorage). Colours come from the page.
(function(){
  var KEY='tp-bar-collapsed';
  var BAR_SEL='.ws-ui,body>.controls,.wrap>.controls,body>.toolbar,body>.tp-bar,body>.bar';
  var TITLE_SEL='h1,.name,.tp-bar>b,.bar>span';
  var PRINT_SEL='[onclick*="print"],[data-act="print"],#print,#printbtn,.print,.print-btns';

  function init(){
    var bar=document.querySelector(BAR_SEL);
    if(!bar||bar.querySelector('.tp-toggle'))return;
    bar.classList.add('tp-bar-host');

    var css=document.createElement('style');
    css.textContent=
      // !important: some pages style every `button` inside their bar
      '.tp-bar-host .tp-toggle{flex:none!important;align-self:center;width:24px!important;height:24px!important;margin:0 0 0 4px!important;'+
        'padding:0!important;border-radius:50%!important;cursor:pointer;border:1px solid rgba(0,0,0,.18)!important;background:transparent!important;'+
        'color:#555!important;font:700 11px/1 system-ui,sans-serif!important;box-shadow:none!important;opacity:.8}'+
      '.tp-bar-host .tp-toggle:hover{opacity:1;border-color:currentColor!important}'+
      '.tp-toggle:focus-visible{outline:2px solid currentColor;outline-offset:2px}'+
      '.tp-bar-host.tp-collapsed{flex-wrap:nowrap!important}'+
      '.tp-bar-host.tp-collapsed .tp-hide{display:none!important}'+
      '.tp-bar-host.tp-collapsed .tp-hold{flex-wrap:nowrap!important}'+
      '.tp-bar-host.tp-collapsed .tp-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
      '.tp-bar-host.tp-collapsed .tp-first-print{margin-left:auto!important}'+
      '@media print{.tp-toggle{display:none!important}}';
    document.head.appendChild(css);

    // the flex row the items live in: the bar itself, or its .inner wrapper
    var row=bar.querySelector(':scope>.inner')||bar;
    var title=bar.querySelector(TITLE_SEL);
    if(title)title.classList.add('tp-title');
    var prints=[].slice.call(bar.querySelectorAll(PRINT_SEL)).concat([].filter.call(bar.querySelectorAll('button'),function(b){
      return /^\s*(🖨\s*)?In(\s|\/|$)/.test(b.textContent);
    }));

    var btn=document.createElement('button');
    btn.type='button';btn.className='tp-toggle';
    // sit right after the print button (end of the first line on most pages), else at the very end
    var anchor=prints[0];
    while(anchor&&anchor.parentElement!==row)anchor=anchor.parentElement;
    if(anchor&&anchor.parentElement===row)row.insertBefore(btn,anchor.nextSibling);else row.appendChild(btn);

    // mark what to hide: every element that neither is, holds, nor sits inside something we keep
    function mark(){
      var keep=[btn].concat(prints);if(title)keep.push(title);
      [].forEach.call(bar.querySelectorAll('.tp-hide,.tp-hold,.tp-first-print'),function(e){e.classList.remove('tp-hide','tp-hold','tp-first-print');});
      (function walk(el){
        [].forEach.call(el.children,function(c){
          if(keep.some(function(k){return k===c;}))return;
          if(keep.some(function(k){return c.contains(k);})){c.classList.add('tp-hold');walk(c);}
          else c.classList.add('tp-hide');
        });
      })(bar);
      var firstPrint=prints.filter(function(p){return !prints.some(function(q){return q!==p&&q.contains(p);});})[0];
      if(firstPrint){var top=firstPrint;while(top.parentElement&&top.parentElement!==row&&top.parentElement!==bar)top=top.parentElement;top.classList.add('tp-first-print');}
    }

    function set(collapsed,save){
      if(collapsed)mark();
      bar.classList.toggle('tp-collapsed',collapsed);
      btn.textContent=collapsed?'▾':'▴';
      btn.title=collapsed?'Mở thanh tùy chọn':'Thu gọn thanh tùy chọn';
      btn.setAttribute('aria-label',btn.title);
      btn.setAttribute('aria-expanded',String(!collapsed));
      if(save){try{localStorage.setItem(KEY,collapsed?'1':'0');}catch(e){}}
      // pages that fit their preview to the window listen for resize
      try{window.dispatchEvent(new Event('resize'));}catch(e){}
    }
    // nothing worth folding away (only the title, print and maybe an (i)): no toggle at all
    mark();
    var foldable=[].filter.call(bar.querySelectorAll('.tp-hide'),function(e){return e.tagName!=='DETAILS';}).length;
    if(!foldable){btn.remove();bar.classList.remove('tp-bar-host');[].forEach.call(bar.querySelectorAll('.tp-hide,.tp-hold,.tp-first-print,.tp-title'),function(e){e.classList.remove('tp-hide','tp-hold','tp-first-print','tp-title');});return;}
    btn.addEventListener('click',function(){set(!bar.classList.contains('tp-collapsed'),true);});

    // pages that rebuild parts of the bar while collapsed: re-mark the new elements
    var pending=false;
    new MutationObserver(function(){
      if(!bar.classList.contains('tp-collapsed')||pending)return;
      pending=true;setTimeout(function(){pending=false;mark();},0);
    }).observe(bar,{childList:true,subtree:true});

    var saved='0';try{saved=localStorage.getItem(KEY)||'0';}catch(e){}
    set(saved==='1',false);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
