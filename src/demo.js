// Playable mechanic demo: draw the line, walk the path, grab the key.
// Ported from the v3.9 single-file site canvas demo.
import gsap from 'gsap';
import { t } from './i18n.js';

export function initDemo(){
  const cv = document.getElementById('demoCv');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = 900, H = 340, GY = 262;
  const LEDGE_L = { x0: 40, x1: 190 }, LEDGE_R = { x0: 700, x1: 860 };
  const KEY = { x: 790, y: 225 };
  const MAXLEN = 430;
  let path = [], ink = 1, drawing = false, state = 'idle',
      man = { x: 150, y: GY }, msg = '', msgColor = '#e0a458', anim = null, keyGot = false;

  function seg(a, b){ return Math.hypot(b[0] - a[0], b[1] - a[1]); }
  function pathLen(){ let s = 0; for (let i = 1; i < path.length; i++) s += seg(path[i - 1], path[i]); return s; }
  function pointAt(d){
    let acc = 0;
    for (let i = 1; i < path.length; i++){
      const l = seg(path[i - 1], path[i]);
      if (acc + l >= d){
        const k = (d - acc) / l;
        return [path[i - 1][0] + (path[i][0] - path[i - 1][0]) * k, path[i - 1][1] + (path[i][1] - path[i - 1][1]) * k];
      }
      acc += l;
    }
    return path[path.length - 1] || [man.x, man.y];
  }
  function toXY(e){
    const r = cv.getBoundingClientRect();
    const p = e.touches ? e.touches[0] : e;
    return [(p.clientX - r.left) * W / r.width, (p.clientY - r.top) * H / r.height];
  }
  function setMsg(k, c){ msg = t(k); msgColor = c || '#e0a458'; }

  function reset(){
    path = []; ink = 1; state = 'idle'; man = { x: 150, y: GY }; msg = ''; keyGot = false;
    if (anim) cancelAnimationFrame(anim);
  }

  function start(e){
    if (state === 'walk') return;
    reset();
    drawing = true;
    path = [[man.x, man.y - 6]];
    path.push(toXY(e));
    e.preventDefault();
  }
  function move(e){
    if (!drawing) return;
    const p = toXY(e);
    const last = path[path.length - 1];
    const d = seg(last, p);
    if (d < 4) return;
    if (pathLen() + d > MAXLEN){ drawing = false; setMsg('demo.fall', '#c97b63'); return; }
    path.push(p);
    ink = Math.max(0, 1 - pathLen() / MAXLEN);
    e.preventDefault();
  }
  function end(){ drawing = false; }

  function go(){
    if (state === 'walk') return;
    if (path.length < 2){ setMsg('demo.need', '#c97b63'); return; }
    state = 'walk';
    const total = pathLen(); let dist = 0;
    const speed = 2.6;
    function step(){
      dist += speed;
      if (dist < total){
        const [x, y] = pointAt(dist);
        man.x = x; man.y = y + 6;
        anim = requestAnimationFrame(step);
      } else {
        const endP = path[path.length - 1];
        if (endP[0] >= LEDGE_R.x0 - 6 && Math.abs(endP[1] - GY) < 46){
          state = 'done'; keyGot = true;
          gsap.to({ v: ink }, { v: 1, duration: .8, onUpdate(){ ink = this.targets()[0].v; } });
          setMsg('demo.win', '#8fc97f');
        } else {
          state = 'fall';
          gsap.to(man, { y: H + 60, rotation: .8, duration: .9, ease: 'power2.in',
            onComplete(){ setMsg('demo.fall', '#c97b63'); state = 'idle'; } });
        }
      }
    }
    step();
  }

  function drawMan(x, y, tick){
    ctx.strokeStyle = '#f0be78'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    const bob = state === 'walk' ? Math.sin(tick * .35) * 3 : 0;
    ctx.beginPath(); ctx.arc(x, y - 26 + bob * .3, 8, 0, 7); ctx.stroke();          // head
    ctx.beginPath(); ctx.moveTo(x, y - 18 + bob * .3); ctx.lineTo(x, y + 2); ctx.stroke(); // torso
    const sw = state === 'walk' ? Math.sin(tick * .35) * 6 : 3;
    ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.lineTo(x - 8, y - 4 + sw * .4); ctx.moveTo(x, y - 12); ctx.lineTo(x + 8, y - 4 - sw * .4); ctx.stroke(); // arms
    ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x - 7, y + 16 - sw); ctx.moveTo(x, y + 2); ctx.lineTo(x + 7, y + 16 + sw); ctx.stroke(); // legs
  }

  let tick = 0;
  function frame(){
    tick++;
    ctx.clearRect(0, 0, W, H);
    // dotted bg
    ctx.fillStyle = 'rgba(224,164,88,.07)';
    for (let gx = 30; gx < W; gx += 46) for (let gy = 26; gy < H; gy += 46){ ctx.fillRect(gx, gy, 2, 2); }
    // ledges
    ctx.fillStyle = '#3d342a';
    ctx.fillRect(LEDGE_L.x0, GY, LEDGE_L.x1 - LEDGE_L.x0, 12);
    ctx.fillRect(LEDGE_R.x0, GY, LEDGE_R.x1 - LEDGE_R.x0, 12);
    ctx.fillStyle = 'rgba(224,164,88,.5)';
    ctx.fillRect(LEDGE_L.x0, GY, LEDGE_L.x1 - LEDGE_L.x0, 3);
    ctx.fillRect(LEDGE_R.x0, GY, LEDGE_R.x1 - LEDGE_R.x0, 3);
    // key
    if (!keyGot){
      const ky = KEY.y + Math.sin(tick * .06) * 4;
      ctx.strokeStyle = '#e0a458'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(KEY.x, ky, 7, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(KEY.x + 7, ky); ctx.lineTo(KEY.x + 16, ky); ctx.moveTo(KEY.x + 13, ky); ctx.lineTo(KEY.x + 13, ky + 5); ctx.stroke();
    }
    // drawn path
    if (path.length > 1){
      ctx.strokeStyle = '#e0a458'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.shadowColor = 'rgba(224,164,88,.55)'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(path[0][0], path[0][1]);
      for (let i = 1; i < path.length; i++) ctx.lineTo(path[i][0], path[i][1]);
      ctx.stroke(); ctx.shadowBlur = 0;
    }
    drawMan(man.x, man.y, tick);
    // ink meter
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(20, 16, 200, 10);
    ctx.fillStyle = ink > .3 ? '#e0a458' : '#c97b63'; ctx.fillRect(20, 16, 200 * ink, 10);
    ctx.fillStyle = '#998d7d'; ctx.font = '12px "Noto Sans SC"';
    ctx.fillText(t('demo.meter') + ' ' + Math.round(ink * 100) + '%', 230, 25);
    // message
    if (msg){
      ctx.fillStyle = msgColor; ctx.font = 'bold 16px "Noto Sans SC"'; ctx.textAlign = 'center';
      ctx.fillText(msg, W / 2, 44); ctx.textAlign = 'left';
    }
    requestAnimationFrame(frame);
  }
  frame();

  cv.addEventListener('pointerdown', start);
  cv.addEventListener('pointermove', move);
  addEventListener('pointerup', end);
  document.getElementById('demoGo').addEventListener('click', go);
  document.getElementById('demoReset').addEventListener('click', reset);
  document.addEventListener('keydown', e=>{
    const panel = document.getElementById('demoPanel');
    if ((e.key === 'r' || e.key === 'R')
        && panel.getBoundingClientRect().top < innerHeight
        && panel.getBoundingClientRect().bottom > 0
        && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) reset();
  });
}
