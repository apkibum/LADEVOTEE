// Shared gallery logic for all pages
const IMAGES = [
  {
    file: 'huh.jpg', title: 'huh', caption: 'huh',
    dialogues: [
      {side: 'RIGHT', text: 'Huh?'},
      {side: 'RIGHT', text: "It's pretty cold outside, I can see my breath"},
      {side: 'LEFT', text: 'Huh?'},
      {side: 'RIGHT', text: 'Huh?'},
      {side: 'RIGHT', text: 'Who said that?'},
      {side: 'LEFT', text: 'Me Dude...'}
    ]
  },
  {
    file: 'DUDESTOPIT.jpg', title: 'dudestopit', caption: 'DUDESTOPIT',
    dialogues: [
      {side: 'RIGHT', text: 'dude.. WHAT IS HAPPENING'},
      {side: 'LEFT', text: 'WUUUH...'},
      {side: 'RIGHT', text: 'DUDE STOP IT...'},
      {side: 'LEFT', text: 'I LITERALLY CAAAANNNTTTTTT'}
    ]
  },
  {
    file: 'la metro copy.jpg', title: 'metro ride', caption: 'metro ride',
    dialogues: [
      {side: 'RIGHT', text: "Whens our stop?"},
      {side: 'LEFT', text: "I dont know"},
      {side: 'RIGHT', text: "Whens our stop"},
      {side: 'LEFT', text: "I. Dont. Know."},
      {side: 'RIGHT', text: "this is so boring"},
      {side: 'LEFT', text: "haven't you been alive longer?"},
      {side: 'RIGHT', text: "that doesn't mean I live here anymore..."},
      {side: 'LEFT', text: "What? You don't?"},
      {side: 'RIGHT', text: "no dude i moved awhile ago..????"},
      {side: 'LEFT', text: "weeeeiirddd..."}
    ]
  },
  {
    file: 'Screenshot 2025-12-15 at 9.25.37\u202FAM.jpg', title: 'dinner42', caption: 'dinner42',
    dialogues: [
      {side: 'RIGHT', text: 'can i have a bite of ur burger?'},
      {side: 'LEFT', text: 'no'},
      {side: 'RIGHT', text: 'can i have a bite of your burger?'},
      {side: 'LEFT', text: 'no'},
      {side: 'RIGHT', text: "you're so lame"},
      {side: 'LEFT', text: 'dude youre literally ancient asking me for a bite of my burger?'},
      {side: 'RIGHT', text: 'i paid for your burger dude you have no bands'},
      {side: 'LEFT', text: 'okay?'}
    ]
  },
  {
    file: 'possible.jpg', title: 'possible', caption: 'possible',
    dialogues: [
      {side: 'LEFT', text: 'its cold dude'},
      {side: 'RIGHT', text: 'nah its perfect.'},
      {side: 'LEFT', text: 'im freezing.'},
      {side: 'RIGHT', text: 'no one told you to wear that'},
      {side: 'LEFT', text: 'I DIDNT HAVE A CHOICE DUDE'},
      {side: 'RIGHT', text: 'no one told you to split off of me.'},
      {side: 'LEFT', text: 'ughhhhh'},
      {side: 'RIGHT', text: 'do you see it all? the city?'},
      {side: 'LEFT', text: "it's beautiful, i cant believe you left."},
      {side: 'RIGHT', text: "i didn't have a choice"},
      {side: 'LEFT', text: 'you always have a choice'},
      {side: 'RIGHT', text: 'i really didnt, not this time at least.'},
      {side: 'LEFT', text: '?'},
      {side: 'RIGHT', text: "you wouldn't get it. \nyou're too busy playing games"},
      {side: 'LEFT', text: 'im too busy surviving.'},
      {side: 'RIGHT', text: "you don't know what surivival is."}
    ]
  },
  {
    file: 'idkwherehomeis.jpg', title: 'idkwherehomeis', caption: 'idkwherehomeis',
    dialogues: [
      {side: 'RIGHT', text: "idk where home is anymore."},
      {side: 'RIGHT', text: "i don't belong here."},
      {side: 'RIGHT', text: "i've moved around too much."},
      {side: 'RIGHT', text: "but its my life, and im happy with it."},
      {side: 'RIGHT', text: "ill fit in somewhere."}
    ]
  },
  {
    file: 'idkwherehomeispast.jpg', title: 'idkwherehomeis2', caption: 'idkwherehomeis2',
    dialogues: [
      {side: 'LEFT', text: 'idk where home is anymore.'},
      {side: 'LEFT', text: "i don't belong here."},
      {side: 'LEFT', text: 'i dont think ill ever belong anywhere'},
      {side: 'LEFT', text: 'no one cares about me. no one will care if i just dissapeared.'}
    ]
  },
  {
    file: 'itsok.jpg', title: 'its ok', caption: 'its ok',
    dialogues: [
      {side: 'LEFT', text: 'is it ok?'},
      {side: 'RIGHT', text: 'what?'},
      {side: 'LEFT', text: "that we're like this."},
      {side: 'RIGHT', text: "i dunno\nyou're a part of me i can never get rid of."},
      {side: 'LEFT', text: "guess you're right."}
    ]
  }
];

function encodeSrc(name){
  return encodeURI('pieces/' + name);
}

function setupGallery(initialIndex = 0){
  const gallery = document.querySelector('.gallery');
  if(!gallery) return;
  const main = document.getElementById('mainImage');
  const tabs = document.getElementById('tabs');

  IMAGES.forEach((meta, i) => {
    const btn = document.createElement('button');
    btn.className = 'thumb-btn';
    btn.setAttribute('aria-label', meta.title);
    btn.dataset.index = i;
    const wrap = document.createElement('span');
    wrap.className = 'thumb-wrap';
    const img = document.createElement('img');
    img.alt = meta.title;
    img.src = encodeSrc(meta.file);
    const cap = document.createElement('span');
    cap.className = 'thumb-caption';
    cap.textContent = meta.caption;
    wrap.appendChild(img);
    wrap.appendChild(cap);
    btn.appendChild(wrap);
    btn.addEventListener('click', ()=> showImage(i));
    tabs.appendChild(btn);
  });

  // create side arrow buttons (inject into the .stage) if not already present
  const stageEl = gallery.querySelector('.stage');
  if(stageEl && !stageEl.querySelector('.nav-arrow')){
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'nav-arrow left';
    prevBtn.setAttribute('aria-label', 'Previous image');
    prevBtn.innerHTML = '◀';
    prevBtn.addEventListener('click', ()=>{
      const idx = Number(main.dataset.index || 0);
      showImage((idx - 1 + IMAGES.length) % IMAGES.length);
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'nav-arrow right';
    nextBtn.setAttribute('aria-label', 'Next image');
    nextBtn.innerHTML = '▶';
    nextBtn.addEventListener('click', ()=>{
      const idx = Number(main.dataset.index || 0);
      showImage((idx + 1) % IMAGES.length);
    });

    stageEl.appendChild(prevBtn);
    stageEl.appendChild(nextBtn);
  }

  function showImage(i){
    const meta = IMAGES[i];
    const src = encodeSrc(meta.file);
    // fade out current image, preload next, then fade back in
    if(main){
      main.style.transition = main.style.transition || 'opacity .48s ease';
      main.style.opacity = 0;
    }
    const loader = new Image();
    loader.crossOrigin = 'Anonymous';
    loader.src = src;
    loader.onload = ()=>{
      if(main){
        main.src = src;
        main.alt = meta.title;
        main.dataset.index = i;
        // ensure transition runs
        requestAnimationFrame(()=> requestAnimationFrame(()=> { main.style.opacity = 1; }));
      }
      // show main caption and add a button to open modal captions on piece pages
      const mainCap = document.getElementById('mainCaption');
      if(mainCap){
        mainCap.textContent = meta.caption;
        const pageName = location.pathname.split('/').pop();
        if(pageName && pageName !== '' && pageName !== 'index.html'){
          // remove previous button if present
          const old = mainCap.querySelector('.full-captions-link');
          if(old) old.remove();
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.textContent = 'Open Captions';
          btn.className = 'full-captions-link';
          btn.addEventListener('click', ()=> openCaptionModal(meta.title, meta.dialogues));
          mainCap.appendChild(document.createElement('br'));
          mainCap.appendChild(btn);
        }
      }
    };
    Array.from(tabs.children).forEach((b,idx)=> b.classList.toggle('active', idx === i));
    colorizeBackground(src);
  }

  // prev/next via keyboard
  document.addEventListener('keydown', (e)=>{
    const idx = Number(main.dataset.index || 0);
    if(e.key === 'ArrowLeft') showImage((idx - 1 + IMAGES.length) % IMAGES.length);
    if(e.key === 'ArrowRight') showImage((idx + 1) % IMAGES.length);
  });

  // show initial
  showImage(initialIndex);
}

function colorizeBackground(src){
  // Only colorize the background on the main/index page; piece pages use a fixed gradient.
  if(!document.body.classList.contains('index-page')) return;
  const img = new Image();
  img.crossOrigin = 'Anonymous';
  img.src = src;
  img.onload = ()=>{
    try{
      const w = 32, h = 32;
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const data = ctx.getImageData(0,0,w,h).data;
      let r=0,g=0,b=0,count=0;
      for(let i=0;i<data.length;i+=4){
        const alpha = data[i+3];
        if(alpha===0) continue;
        r += data[i]; g += data[i+1]; b += data[i+2]; count++;
      }
      if(count===0) return;
      r=Math.round(r/count); g=Math.round(g/count); b=Math.round(b/count);
      const body = document.body;
      body.style.background = `rgb(${r}, ${g}, ${b})`;
      const brightness = (r*299 + g*587 + b*114)/1000;
      body.style.color = brightness > 140 ? '#000' : '#fff';
    }catch(err){
      // silent
    }
  };
}

// Modal: create/inject and open caption modal with dialogue lines
function openCaptionModal(title, dialogues){
  // remove existing modal if present
  const existing = document.querySelector('.caption-modal-overlay');
  if(existing) existing.remove();
  const overlay = document.createElement('div');
  overlay.className = 'caption-modal-overlay';
  overlay.tabIndex = -1;
  const modal = document.createElement('div');
  modal.className = 'caption-modal';
  const header = document.createElement('div');
  header.className = 'caption-modal-header';
  const h = document.createElement('h3');
  h.textContent = title;
  const close = document.createElement('button');
  close.className = 'caption-modal-close';
  close.innerHTML = '✕';
  close.addEventListener('click', ()=> overlay.remove());
  header.appendChild(h);
  header.appendChild(close);
  modal.appendChild(header);
  const content = document.createElement('div');
  content.className = 'caption-modal-content';
  dialogues.forEach(d => {
    const line = document.createElement('div');
    line.className = 'dialog-line ' + (d.side === 'RIGHT' ? 'right' : 'left');
    const p = document.createElement('p');
    p.textContent = d.text;
    line.appendChild(p);
    content.appendChild(line);
  });
  modal.appendChild(content);
  overlay.appendChild(modal);
  overlay.addEventListener('click', (e)=>{ if(e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
  // close on ESC
  const esc = (e)=>{ if(e.key === 'Escape'){ overlay.remove(); document.removeEventListener('keydown', esc); }};
  document.addEventListener('keydown', esc);
}

document.addEventListener('DOMContentLoaded', ()=>{
  const gallery = document.querySelector('.gallery');
  if(!gallery) return;
  const initial = Number(gallery.dataset.initialIndex || 0);
  setupGallery(initial);
});
