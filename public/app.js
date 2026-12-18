const appGrid = document.querySelector('#apps');
const status = document.querySelector('#status');
const clock = document.querySelector('#clock');

function updateClock() { clock.textContent = new Intl.DateTimeFormat([], { weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date()); }
function openApp(app) { status.textContent = `Opening ${app.name}…`; window.location.href = app.url; }

window.RETROTV_APPS.forEach((app) => {
  const button = document.createElement('button');
  button.className = 'app';
  button.style.background = `linear-gradient(145deg, ${app.color}, #111827)`;
  button.setAttribute('aria-label', `Open ${app.name}`);
  button.innerHTML = `<span class="app-icon">${app.icon}</span><span><span class="app-name">${app.name}</span><br><span class="app-open">Open service ↗</span></span>`;
  button.addEventListener('click', () => openApp(app));
  appGrid.append(button);
});
updateClock();
setInterval(updateClock, 30000);

