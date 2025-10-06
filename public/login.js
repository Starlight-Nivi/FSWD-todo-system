const api = {
  base: '/api',
  get token() { return localStorage.getItem('token'); },
  set token(v) { localStorage.setItem('token', v); },
  headers() { return { 'Content-Type': 'application/json' }; }
};

const $ = (id) => document.getElementById(id);
const toast = (msg) => {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
};

function redirectIfAuthed() {
  if (api.token) {
    window.location.href = '/';
  }
}

async function login() {
  const email = $('log-email').value.trim();
  const password = $('log-password').value;
  if (!email || !password) return toast('Enter email and password');
  const res = await fetch(`${api.base}/auth/login`, {
    method: 'POST', headers: api.headers(), body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) return toast(data.message || data.errors?.[0]?.msg || 'Login failed');
  localStorage.setItem('token', data.token);
  localStorage.setItem('email', email);
  window.location.href = '/';
}

$('btn-login').addEventListener('click', login);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') login();
});

redirectIfAuthed();
