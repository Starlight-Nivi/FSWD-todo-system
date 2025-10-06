const api = {
  base: '/api',
  get token() { return localStorage.getItem('token'); },
  set token(v) { localStorage.setItem('token', v); },
  clearToken() { localStorage.removeItem('token'); },
  headers() {
    const h = { 'Content-Type': 'application/json' };
    if (this.token) h['Authorization'] = `Bearer ${this.token}`;
    return h;
  }
};

const $ = (id) => document.getElementById(id);
const toast = (msg) => {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
};

const state = { email: localStorage.getItem('email'), tasks: [], filter: 'all' };

function logout() {
  api.clearToken();
  localStorage.removeItem('email');
  state.email = null;
  onAuthChange();
}

async function fetchTasks() {
  const res = await fetch(`${api.base}/tasks`, { headers: api.headers() });
  if (!res.ok) { toast('Failed to load tasks'); return; }
  const tasks = await res.json();
  state.tasks = tasks;
  render();
}

async function addTask() {
  const title = $('task-title').value.trim();
  const description = $('task-desc').value.trim();
  if (!title) return toast('Title required');
  const res = await fetch(`${api.base}/tasks`, {
    method: 'POST', headers: api.headers(), body: JSON.stringify({ title, description })
  });
  if (!res.ok) return toast('Failed to add');
  $('task-title').value = '';
  $('task-desc').value = '';
  fetchTasks();
}

async function updateTask(id, updates) {
  const res = await fetch(`${api.base}/tasks/${id}`, {
    method: 'PUT', headers: api.headers(), body: JSON.stringify(updates)
  });
  if (!res.ok) return toast('Update failed');
  fetchTasks();
}

async function deleteTask(id) {
  const res = await fetch(`${api.base}/tasks/${id}`, { method: 'DELETE', headers: api.headers() });
  if (!res.ok) return toast('Delete failed');
  fetchTasks();
}

function renderTasks(tasks) {
  const ul = $('task-list');
  ul.innerHTML = '';
  for (const t of tasks) {
    const li = document.createElement('li');
    li.className = 'task' + (t.completed ? ' done' : '');

    const left = document.createElement('div');
    left.className = 'left';
    const chk = document.createElement('input');
    chk.type = 'checkbox'; chk.checked = t.completed;
    chk.addEventListener('change', () => updateTask(t._id, { completed: chk.checked }));

    const title = document.createElement('input');
    title.value = t.title; title.className = 'title';
    title.addEventListener('change', () => updateTask(t._id, { title: title.value }));

    const desc = document.createElement('input');
    desc.value = t.description || ''; desc.className = 'desc';
    desc.addEventListener('change', () => updateTask(t._id, { description: desc.value }));

    left.append(chk, title, desc);

    const right = document.createElement('div');
    right.className = 'right';
    const del = document.createElement('button'); del.textContent = 'Delete';
    del.addEventListener('click', () => deleteTask(t._id));
    right.appendChild(del);

    li.append(left, right);
    ul.appendChild(li);
  }
}

function applyFilter(tasks) {
  switch (state.filter) {
    case 'completed':
      return tasks.filter(t => !!t.completed);
    case 'active':
      return tasks.filter(t => !t.completed);
    default:
      return tasks;
  }
}

function render() {
  const filtered = applyFilter(state.tasks);
  renderTasks(filtered);
}

function onAuthChange() {
  const authed = !!api.token;
  if (!authed) {
    // If the user isn't authenticated, go to login page
    window.location.href = '/login';
    return;
  }
  document.getElementById('app-section').classList.remove('hidden');
  $('user-email').textContent = state.email || '';
  fetchTasks();
}

// Events
$('btn-logout').addEventListener('click', logout);
$('btn-add').addEventListener('click', addTask);
const filterEl = document.getElementById('filter-status');
if (filterEl) {
  state.filter = filterEl.value || 'all';
  filterEl.addEventListener('change', (e) => {
    state.filter = e.target.value;
    render();
  });
}

// Initialize
onAuthChange();

