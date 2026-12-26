'use strict';

const p = document.getElementById('p');
const a = document.getElementById('a');
const b = document.getElementById('b');
const answer = document.getElementById('answer');
const dots = document.getElementById('dots');
const range = document.getElementById('range');

function update() {
  const n = Number(p.value);
  a.max = b.max = String(n - 1);
  const clamp = value => Math.max(0, Math.min(n - 1, Math.trunc(Number(value) || 0)));
  const x = clamp(a.value);
  const y = clamp(b.value);
  const z = x * y % n;
  a.value = x;
  b.value = y;
  range.textContent = `a、b：0〜${n - 1} の整数`;
  answer.textContent = `${x} × ${y} ≡ ${z} (mod ${n})`;
  dots.replaceChildren(...Array.from({ length: n }, (_, i) => {
    const cell = document.createElement('span');
    cell.textContent = i;
    if (i === z) cell.className = 'hit';
    return cell;
  }));
}
for (const field of [p, a, b]) field.addEventListener('change', update);
update();
