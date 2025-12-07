document.addEventListener('DOMContentLoaded', function () {
  function toggleButton(btnId, inputId) {
    const btn = document.getElementById(btnId);
    const input = document.getElementById(inputId);
    if (!btn || !input) return;
    btn.addEventListener('click', () => {
      if (input.type === 'password') {
        input.type = 'text';
        btn.querySelector('i').classList.remove('bi-eye');
        btn.querySelector('i').classList.add('bi-eye-slash');
      } else {
        input.type = 'password';
        btn.querySelector('i').classList.remove('bi-eye-slash');
        btn.querySelector('i').classList.add('bi-eye');
      }
    });
  }
  toggleButton('togglePass1', 'id_password1');
  toggleButton('togglePass2', 'id_password2');

  const pwd = document.getElementById('id_password1');
  const bar = document.getElementById('pwdStrength');
  if (pwd && bar) {
    pwd.addEventListener('input', () => {
      const val = pwd.value;
      let score = 0;
      if (val.length >= 8) score += 1;
      if (/[A-ZА-Я]/.test(val)) score += 1;
      if (/[0-9]/.test(val)) score += 1;
      if (/[\W_]/.test(val)) score += 1;
      const pct = (score / 4) * 100;
      bar.style.width = pct + '%';
      bar.className = 'progress-bar';
      if (pct < 50) {
        bar.classList.add('bg-danger');
      } else if (pct < 75) {
        bar.classList.add('bg-warning');
      } else {
        bar.classList.add('bg-success');
      }
    });
  }
});
