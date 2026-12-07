const stars = document.getElementById('stars');
for (let i = 0; i < 80; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 3 + 's';
  stars.appendChild(star);
}
const intro = document.getElementById('intro');
const letter = document.getElementById('letter');
const openBtn = document.getElementById('open');
const musicBtn = document.getElementById('music');

openBtn.addEventListener('click', function () {
  intro.classList.add('hidden');
  letter.classList.add('visible');
  startMusic();
});
let ctx = null;
let timer = null;
let step = 0;
const chords = [
  [220, 261.63, 329.63],
  [174.61, 220, 261.63],
  [130.81, 164.81, 196],
  [196, 246.94, 293.66]
];
function playNote(freq) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 3);
}
function startMusic() {
  if (timer) return;
  ctx = ctx || new AudioContext();
  ctx.resume();
  const tick = function () {
    chords[step % chords.length].forEach(playNote);
    step++;
  };
  tick();
  timer = setInterval(tick, 3000);
  musicBtn.textContent = '🔊';
}

function stopMusic() {
  clearInterval(timer);
  timer = null;
  musicBtn.textContent = '🔇';
}

musicBtn.addEventListener('click', function () {
  if (timer) { stopMusic(); } else { startMusic(); }
});