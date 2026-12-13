// Paper silhouettes echo the fold marks. The details remain fully usable without scripting.
const planes = document.querySelector('.planes');
const shapes = [
 Array.from(planes.children, p => p.getAttribute('d')),
 ['M16 161 110 44 92 161Z','M110 44 155 108 92 161Z','M92 161 202 16 165 161Z','M202 16 253 86 165 161Z','M165 161 253 86 299 161Z','M155 108 110 44 137 86Z'],
 ['M16 116 118 148 79 166Z','M79 166 118 148 239 168Z','M109 137 166 28 162 135Z','M170 14 244 129 165 135Z','M118 148 284 114 239 168Z','M165 135 244 129 212 147Z'],
 ['M154 10 91 90 154 73Z','M154 10 218 90 154 73Z','M154 58 72 131 154 115Z','M154 58 238 131 154 115Z','M154 98 54 172 154 160Z','M154 98 258 172 154 160Z']
];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.specialty').forEach((item, index) => {
 item.addEventListener('toggle', () => {
  if (!item.open || !shapes[index]) return;
  shapes[index].forEach((shape,i) => planes.children[i].setAttribute('d',shape));
  if (!reduceMotion.matches) planes.animate?.([{opacity:.25},{opacity:1}],{duration:190});
 });
});

// The poster is also the paper texture. Keep the hand in the DOM and only
// composite the crane while it is moving. All coordinates use the 1254px artboard.
(() => {
 const stage = document.querySelector('.sculpture');
 const poster = stage.querySelector('picture');
 const img = poster.querySelector('img');
 const control = document.querySelector('.flight-control');
 const progress = control.querySelector('.elapsed');
 const canvas = document.createElement('canvas');
 const ctx = canvas.getContext('2d');
 if (!ctx || !CSS.supports('clip-path','polygon(0 0,100% 0,100% 100%)')) return;

 const size = 1254;
 const edge = [[0,335],[204,335],[213,315],[218,309],[226,306],[239,305],
               [252,306],[266,309],[280,312],[302,316],[320,319],[325,319],
               [339,314],[556,264],[size,264]];
 const hand = [...edge,[size,size],[0,size]].map(([x,y])=>x/size*100+'% '+y/size*100+'%');
 const mask = 'polygon('+hand.join(',')+')';
 const bird = new Path2D('M0 0H1254L'+edge.slice().reverse().join(' ')+'Z');
 const body = new Path2D('M28 174 109 106 151 116 203 212 216 235 244 195 286 226 391 220 344 253 544 164 544 323H165L120 143Z');
 const front = new Path2D('M222 305 243 193 261 155 279 136 320 105 399 64 510 11 412 154 390 221 285 229Z');
 const back = new Path2D('M183 253 239 141 380 47 344 197 323 233 227 278Z');
 const lightPatch = new Path2D('M213 317Q216 304 239 305L300 315V373H213Z');
 const root = new Path2D('M173 247 245 194 222 305 197 313Z');
 const duration = 8400;
 const {sin,cos,PI} = Math;
 let rise, travel, elapsed = 0, frame = 0, previous, mode;
 const smooth = t => t<=0 ? 0 : t>=1 ? 1 : t*t*(3-2*t);

 function measure() {
  const rect = stage.getBoundingClientRect();
  const cover = stage.parentNode;
  const mobile = matchMedia('(max-width:700px)').matches;
  const ceiling = mobile ? cover.querySelector('.hero-actions').getBoundingClientRect().bottom+8 :
                           cover.getBoundingClientRect().top+16;
  const units = size / rect.width;
  rise = Math.min(248, 86+(rect.top-ceiling)*units);
  const left = mobile ? cover.getBoundingClientRect().left+16 :
                        cover.querySelector('h1').getBoundingClientRect().right+20;
  travel = Math.max(36, Math.min(330,(rect.left-left)*units+77));
  const resolution = Math.min(1.35, Math.max(.7, 1.15*devicePixelRatio/units));
  canvas.width = Math.round(size*resolution);
  canvas.height = Math.round(.6*size*resolution);
 }

 function paint(ms) {
  const t = ms/1000;
  const lift = smooth((t-.96)/2.8) * smooth((8-t)/2.65);
  const beat = smooth((t-.55)/.96)*smooth((8.25-t)/1.05);
  const phase = 2*PI*((t-.55)/1.84 + .052*sin(1.65*(t-.55)));
  const stroke = (.5-.5*cos(phase))*beat;
  const glide = smooth((t-1.18)/3.98)*smooth((8.02-t)/2.75);
  const x = 238 - travel*glide;
  const y = 305 - rise*lift + (9*cos(phase-.65)+9*sin(t*2.2))*lift;
  const scale = 1-.33*lift;
  const pitch = .086*sin(2*PI*(t-.95)/7)*beat + .026*sin(phase)*beat;
  const yaw = .25*sin((t-1.25)*1.07)*lift;

  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.setTransform(canvas.width/size,0,0,canvas.height/(size*.6),canvas.width*.3,canvas.height/3);
  // As the feet leave the fingertip its contact shadow softens.
  const light = smooth(lift*7);
  if (light) {
   const glow = ctx.createRadialGradient(233,306,3,240,312,52);
   glow.addColorStop(0,'#ffebce');
   glow.addColorStop(.4,'rgba(255,228,188,.77)');
   glow.addColorStop(1,'rgba(250,224,183,0)');
   ctx.globalAlpha = light;
   ctx.fillStyle = glow;
   ctx.fill(lightPatch);
   ctx.globalAlpha = 1;
  }
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  ctx.rotate(pitch);

  // Rigid panels turn around the longitudinal crease. A point at distance d
  // above a hinge has height d and depth d*tan(inclination) at rest.
  // Rotate this pair in 3D, then project the foreshortened planes together.
  const view = .46+yaw;
  const length = cos(view)/cos(.46);
  function panel(shape, hinge=305, inclination=0, angle=0, light=0, tilt=0) {
   const height = cos(inclination+angle)/cos(inclination);
   const depth = sin(inclination+angle)/cos(inclination);
   const slope = sin(view)*depth - length*sin(.46)*Math.tan(inclination);
   ctx.save();
   ctx.scale(length,1);
   ctx.translate(-16,hinge-305);
   ctx.rotate(tilt);
   ctx.transform(1,0,-slope/length,height,0,0);
   ctx.rotate(-tilt);
   ctx.translate(-222,-hinge);
   ctx.clip(bird);
   ctx.clip(shape);
   ctx.drawImage(img,0,0,550,330,0,0,550,330);
   if (light) {
    ctx.fillStyle = light>0 ? 'rgba(255,180,85,'+light+')' : 'rgba(94,22,0,'+(-light)+')';
    ctx.fillRect(0,0,550,330);
   }
   ctx.restore();
  }
  panel(back,255,-.39,-.98*stroke,.14*stroke);
  panel(body);
  panel(root);
  const down = (.86+.24*lift)*stroke;
  panel(front,305,.27,down,.18*sin(2.25*down),.32);
 }

 function state(next) {
  mode = control.dataset.state = next;
  control.title = {running:'暫停',paused:'繼續',ended:'重播'}[next]+'紙鶴動畫';
  control.setAttribute('aria-label',control.title);
  control.hidden = false;
 }
 function stop() {
  cancelAnimationFrame(frame);
  previous = undefined;
  poster.style.clipPath = '';
  canvas.remove();
  progress.style.strokeDashoffset = 1;
 }
 function fly(now) {
  if (previous !== undefined) elapsed += now-previous;
  previous = now;
  if (elapsed>=duration) {
   stop();
   state('ended');
   return;
  }
  paint(elapsed);
  progress.style.strokeDashoffset = 1-elapsed/duration;
  frame = requestAnimationFrame(fly);
 }
 function schedule() {
  cancelAnimationFrame(frame);
  previous = undefined;
  if (!document.hidden && mode==='running') frame = requestAnimationFrame(fly);
 }
 function start() {
  stop();
  if (reduceMotion.matches || !img.naturalWidth) {
   mode = null;
   control.hidden = true;
   return;
  }
  elapsed = 0;
  measure();
  paint(0);
  stage.append(canvas);
  poster.style.clipPath = mask;
  state('running');
  schedule();
 }
 control.addEventListener('click',()=>{
  if (mode==='ended') return start();
  state(mode==='running'?'paused':'running');
  schedule();
 });
 document.addEventListener('visibilitychange',schedule);
 reduceMotion.addEventListener('change',start);
 new ResizeObserver(()=>{
  if (!canvas.isConnected) return;
  measure();
  paint(elapsed);
 }).observe(stage.parentNode);
 if (img.complete) start();
 else img.addEventListener('load',start,{once:true});
})();
