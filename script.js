const page = document.querySelector('.page');
const sculpture = document.querySelector('.sculpture');
const curvature = document.querySelector('#curvature');
const curvatureValue = document.querySelector('#curvature-value');
const motionToggle = document.querySelector('#motion-toggle');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

curvature.addEventListener('input', () => {
  const amount = Number(curvature.value);
  page.style.setProperty('--curve', -1.5 + amount * 0.025);
  // Preserve an interactive shape fallback where corner-shape is unavailable.
  if (!CSS.supports('corner-shape', 'superellipse(-0.5)')) {
    document.querySelectorAll('.petal').forEach(petal => {
      petal.style.borderRadius = `${12 + amount * 0.38}%`;
    });
  }
  curvatureValue.value = `${amount}%`;
});

const descriptions = {
  petal: 'coral and pink',
  citrus: 'lemon and tangerine',
  tidal: 'mint and deep teal'
};

document.querySelectorAll('.palette-button').forEach(button => {
  button.addEventListener('click', () => {
    const palette = button.dataset.palette;
    page.dataset.palette = palette;
    document.querySelectorAll('.palette-button').forEach(other => {
      other.setAttribute('aria-pressed', String(other === button));
    });
    sculpture.setAttribute('aria-label', `A layered flower sculpture with flowing ${descriptions[palette]} contours`);
  });
});

let paused = motionPreference.matches;
function updateMotion() {
  page.classList.toggle('is-paused', paused);
  page.classList.toggle('motion-enabled', !paused);
  motionToggle.setAttribute('aria-pressed', String(paused));
  motionToggle.querySelector('span').textContent = paused ? 'Resume motion' : 'Pause motion';
}

motionToggle.addEventListener('click', () => {
  paused = !paused;
  updateMotion();
});
motionPreference.addEventListener('change', event => {
  paused = event.matches;
  updateMotion();
});
updateMotion();
