// Play the examples only while visible. Respect manual pauses and reduced motion.
const demos = document.querySelectorAll('.news-body video');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pausedByReader = new WeakSet();
const visibleDemos = new Set();
function updateDemo(video) {
  if (motion.matches || !visibleDemos.has(video)) video.pause();
  else if (!pausedByReader.has(video)) video.play().catch(() => {});
}
const demoObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.intersectionRatio >= 0.3) visibleDemos.add(entry.target);
    else visibleDemos.delete(entry.target);
    updateDemo(entry.target);
  }
}, { threshold: 0.3 });
for (const video of demos) {
  video.addEventListener('pause', () => {
    if (visibleDemos.has(video) && !motion.matches) pausedByReader.add(video);
  });
  video.addEventListener('play', () => pausedByReader.delete(video));
  demoObserver.observe(video);
}
motion.addEventListener('change', () => demos.forEach(updateDemo));
