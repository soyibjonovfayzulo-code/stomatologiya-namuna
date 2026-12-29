const tinch = matchMedia('(prefers-reduced-motion: reduce)');

/* Oxiridagi 24 tish: hozirgi soatniki bo‘yalgan turadi */
const kun = document.getElementById('kun');
kun.innerHTML = Array.from({ length: 24 }, (_, i) => `<span style="--i:${i}"><svg viewBox="14 20 172 190"><path d="M100 38C78 18 30 16 22 62c-6 36 14 56 20 88 5 30 10 58 24 56 16-2 12-56 34-56s18 54 34 56c14 2 19-26 24-56 6-32 26-52 20-88-8-46-56-44-78-24Z"/></svg>${i}</span>`).join('');
function soatYoz() {
  const hozir = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit' });
  document.querySelectorAll('[data-soat]').forEach((e) => { e.textContent = hozir; });
  [...kun.children].forEach((e, i) => e.classList.toggle('shu', i === parseInt(hozir, 10)));
}
soatYoz();
setInterval(soatYoz, 5000);

/* Oydagi tish sichqonchaga qarab sal siljiydi */
const bosh = document.querySelector('.bosh');
if (!tinch.matches && matchMedia('(hover: hover) and (min-width: 901px)').matches) {
  bosh.addEventListener('pointermove', (e) => {
    bosh.style.setProperty('--mx', (0.5 - e.clientX / innerWidth) * 36);
    bosh.style.setProperty('--my', (0.5 - e.clientY / innerHeight) * 24);
  });
}

/* Tish xaritasi: raqamlar og‘izga qaragan shifokor ko‘zi bilan, bemorning o‘ng tomoni chapda turadi */
const TOMON = ['yuqori o‘ng', 'yuqori chap', 'pastki chap', 'pastki o‘ng'];
const NOM = ['markaziy kurak tish', 'yon kurak tish', 'qoziq tish', 'birinchi kichik oziq tish', 'ikkinchi kichik oziq tish', 'birinchi katta oziq tish', 'ikkinchi katta oziq tish', 'aql tishi'];
const jag = document.getElementById('jag');
const NUQTA = 720;
const ellips = Array.from({ length: NUQTA + 1 }, (_, i) => {
  const b = Math.PI + (i / NUQTA) * 2 * Math.PI;
  return [50 + 44 * Math.cos(b), 50 + 45.5 * Math.sin(b)];
});
const yol = ellips.reduce((y, p, i) => [...y, i ? y[i - 1] + Math.hypot(p[0] - ellips[i - 1][0], (p[1] - ellips[i - 1][1]) * 1.28) : 0], []);
const aylana = ['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28', '38', '37', '36', '35', '34', '33', '32', '31', '41', '42', '43', '44', '45', '46', '47', '48'];
const tishNomi = (r) => `${TOMON[r[0] - 1]} ${NOM[r[1] - 1]}`;
aylana.forEach((r, i) => {
  const [x, y] = ellips[yol.findIndex((u) => u >= ((i + 0.5) / 32) * yol[NUQTA])];
  const quti = document.createElement('label');
  quti.style.cssText = `--x:${x}%;--y:${y}%`;
  const tugma = Object.assign(document.createElement('input'), { type: 'radio', name: 'tish', value: r, checked: r === '46' });
  tugma.setAttribute('aria-label', `${r}, ${tishNomi(r)}`);
  quti.append(tugma, Object.assign(document.createElement('span'), { textContent: r }));
  jag.append(quti);
});
function tishYoz() {
  const r = jag.querySelector(':checked').value;
  const holat = document.querySelector('[name=holat]:checked').value;
  document.getElementById('tishnomi').textContent = `${r}-tish, ${tishNomi(r)}. Telefonda shunday deng:`;
  document.getElementById('gap').textContent = holat === 'plombasi tushdi' ? `«${r}-tishimning plombasi tushdi»` : `«${r}-tishim ${holat}»`;
}
document.querySelector('.xarita').addEventListener('change', tishYoz);
tishYoz();
