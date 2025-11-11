// script.js - corrected countdown

// 1) Use an explicit UTC ISO timestamp for the launch date.
//    This is unambiguous: December 1, 2025 at 00:00:00 UTC.
const launchDate = new Date('2025-12-01T00:00:00Z');

function pad(n) { return String(n).padStart(2, '0'); }

function updateCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const countdownWrapper = document.getElementById('countdown');

  // If any element missing, stop to avoid errors
  if (!countdownWrapper || !daysEl || !hoursEl || !minutesEl || !secondsEl) {
    console.warn('Countdown: one or more elements not found in DOM.');
    return;
  }

  const now = new Date();
  const diffMs = launchDate.getTime() - now.getTime();

  if (diffMs <= 0) {
    // show live status (replace the boxes with a single "LIVE" box)
    countdownWrapper.innerHTML = `
      <div class="count-box">
        <span>00</span>
        <small>LIVE</small>
      </div>
    `;
    return;
  }

  const secs = Math.floor(diffMs / 1000);
  const days = Math.floor(secs / (60 * 60 * 24));
  const hours = Math.floor((secs % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((secs % (60 * 60)) / 60);
  const seconds = Math.floor(secs % 60);

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

// Run every second, but update immediately first call
updateCountdown();
const countdownInterval = setInterval(updateCountdown, 1000);

// Clean up interval if page is unloaded (optional)
window.addEventListener('beforeunload', () => clearInterval(countdownInterval));

// Simple form handler (keeps previous behavior)
function handleSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('email');
  if (!input) return;
  const email = input.value.trim();
  if (!email) {
    alert('Please enter a valid email.');
    return false;
  }
  alert('Thanks! We will notify you when we launch.');
  e.target.reset();
  return false;
}
