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
