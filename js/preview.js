const stages = ['An observation is recorded with its area and context.', 'The shift or safety team checks the observation and decides whether action is needed.', 'An owner is assigned and the open item is included in handover.'];
const controls = [...document.querySelectorAll('[data-demo]')];
function showStage(index) {
  document.getElementById('scenario-title').textContent = controls[index].textContent;
  document.getElementById('scenario-detail').textContent = stages[index];
  controls.forEach((button, position) => {
    button.classList.toggle('active', index === position);
    button.setAttribute('aria-pressed', String(index === position));
  });
}
controls.forEach((button, index) => button.addEventListener('click', () => showStage(index)));
showStage(0);