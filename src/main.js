// Entry: styles, i18n, animations, and all page interactions.
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyLang, toggleLang } from './i18n.js';
import { initDemo } from './demo.js';

gsap.registerPlugin(ScrollTrigger);

applyLang();
document.getElementById('langBtn')?.addEventListener('click', toggleLang);

/* hero title letter cascade: gradient PAPER + outlined MAN */
(function(){
  const title = document.getElementById('heroTitle');
  if (!title) return;
  [['PAPER','hword-solid'],['MAN','hword-line']].forEach(([word, cls], pi)=>{
    const w = document.createElement('span');
    w.className = cls;
    word.split('').forEach(ch=>{
      const s = document.createElement('span');
      s.className = 'hletter'; s.textContent = ch;
      w.appendChild(s);
    });
    title.appendChild(w);
    if (pi === 0){
      const sp = document.createElement('span');
      sp.innerHTML = '&nbsp;&nbsp;';
      title.appendChild(sp);
    }
  });
  gsap.from('.hletter', { y: 90, opacity: 0, rotateX: -65, duration: 1.05, stagger: .07, ease: 'back.out(1.6)', delay: .35 });
})();

/* scroll reveals */
document.querySelectorAll('.reveal').forEach((el, i)=>{
  gsap.to(el, { opacity: 1, y: 0, duration: .9, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 90%' }, delay: (i % 3) * 0.05 });
});

/* hero: ken burns drift + mouse parallax */
const heroImg = document.getElementById('heroImg');
const cover = document.getElementById('cover');
if (heroImg && cover){
  gsap.to(heroImg, { scale: 1.09, duration: 16, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: 'center 40%' });
  cover.addEventListener('mousemove', e=>{
    const x = (e.clientX / innerWidth - .5) * 14, y = (e.clientY / innerHeight - .5) * 8;
    gsap.to(heroImg, { x, y, duration: 1.2, ease: 'power2.out' });
  });
}

/* side dots scroll-spy */
(function(){
  const box = document.getElementById('dots');
  if (!box) return;
  const ids = [...document.querySelectorAll('section[id], header[id]')].map(el => el.id);
  ids.forEach(id=>{
    const a = document.createElement('a');
    a.href = '#' + id; a.dataset.sec = id;
    box.appendChild(a);
  });
  const links = box.querySelectorAll('a');
  const spy = new IntersectionObserver(es=>{
    es.forEach(e=>{
      if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.dataset.sec === e.target.id));
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  ids.forEach(id=>{ const el = document.getElementById(id); if (el) spy.observe(el); });
})();

/* lightbox */
const lb = document.getElementById('lightbox');
if (lb){
  const lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  document.querySelectorAll('.zoomable').forEach(f=>{
    f.addEventListener('click', ()=>{
      const img = f.querySelector('img');
      lbImg.src = img.src; lbImg.alt = img.alt;
      lbCap.textContent = img.alt || '';
      lb.classList.add('open');
      gsap.fromTo(lbImg, { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: 'power3.out' });
    });
  });
  lb.addEventListener('click', ()=>lb.classList.remove('open'));
  document.addEventListener('keydown', e=>{ if (e.key === 'Escape') lb.classList.remove('open'); });
}

/* video modal */
const vb = document.getElementById('videobox');
if (vb){
  const vbVideo = document.getElementById('vbVideo');
  document.getElementById('videoBtn')?.addEventListener('click', ()=>{
    vb.classList.add('open');
    gsap.fromTo(vbVideo, { scale: .9, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, ease: 'power3.out' });
    vbVideo.currentTime = 0; vbVideo.play().catch(()=>{});
  });
  function closeVideo(){ vb.classList.remove('open'); vbVideo.pause(); }
  vb.addEventListener('click', e=>{ if (e.target === vb || e.target.id === 'vbClose') closeVideo(); });
  document.addEventListener('keydown', e=>{ if (e.key === 'Escape') closeVideo(); });
}

initDemo();

/* background music toggle */
(function(){
  const bgm = document.getElementById('bgm'), btn = document.getElementById('bgmToggle');
  if (!bgm || !btn) return;
  const onIcon = '<path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>';
  const offIcon = '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 3L9.91 5.09 12 7.18V3z"/>';
  let userToggled = false;

  function setPlaying(playing){
    btn.classList.toggle('muted', !playing);
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (playing ? onIcon : offIcon) + '</svg>';
    btn.setAttribute('aria-label', playing ? '关闭背景音乐' : '播放背景音乐');
    btn.title = playing ? '关闭背景音乐' : '播放背景音乐';
  }
  function tryPlay(){ bgm.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false)); }

  btn.addEventListener('click', ()=>{
    userToggled = true;
    if (bgm.paused){ tryPlay(); } else { bgm.pause(); setPlaying(false); }
  });

  // attempt autoplay on load; browsers may block until a user gesture, so keep fallbacks
  tryPlay();
  function autoStart(){ if (!userToggled) tryPlay(); }
  document.addEventListener('click', autoStart, { once: true });
  document.addEventListener('scroll', autoStart, { once: true });
  document.addEventListener('keydown', autoStart, { once: true });
  document.addEventListener('visibilitychange', ()=>{
    if (!document.hidden && !userToggled && bgm.paused) tryPlay();
  });
})();
