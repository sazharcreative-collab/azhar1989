const scenes = [...document.querySelectorAll('.scene')];
const drop = document.getElementById('drop');
const progressBar = document.getElementById('progressBar');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      scenes.forEach((s) => s.classList.remove('is-active'));
      entry.target.classList.add('is-active');
      const color = entry.target.dataset.color;
      document.documentElement.style.setProperty('--scene-color', color);
      drop.style.setProperty('--drop-color', color);
    });
  },
  { threshold: 0.5 }
);

scenes.forEach((scene) => observer.observe(scene));

function animate() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const t = Math.min(1, Math.max(0, scrollY / max));
  progressBar.style.width = `${t * 100}%`;

  const y = 16 + t * 68;
  const squeeze = 45 + Math.sin(t * Math.PI * 8) * 8;
  drop.style.top = `${y}vh`;
  drop.style.borderRadius = `${squeeze}% ${100 - squeeze}% 60% 40% / 40% 50% 50% 60%`;

  requestAnimationFrame(animate);
}
animate();
