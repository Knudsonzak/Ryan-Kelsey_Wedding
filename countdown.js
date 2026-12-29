const countdown = document.querySelector('#countdown');
const weddingDay = Date.parse('2027-04-09T00:00:00-04:00');

function updateCountdown() {
  const remaining = Math.max(0, Math.ceil((weddingDay - Date.now()) / 1000));

  if (remaining === 0) {
    countdown.textContent = 'The countdown is complete.';
    return false;
  }

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;
  countdown.textContent = [
    [days, 'day'],
    [hours, 'hour'],
    [minutes, 'minute'],
    [seconds, 'second']
  ].map(([value, unit]) => `${value} ${unit}${value === 1 ? '' : 's'}`).join('  ·  ');
  return true;
}

if (updateCountdown()) {
  const timer = setInterval(() => {
    if (!updateCountdown()) clearInterval(timer);
  }, 1000);
}
