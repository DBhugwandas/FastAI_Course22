'use strict';

// --- Chart data ---
const chartData = {
  week: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [1200, 1950, 1700, 2400, 2100, 1600, 900],
  },
  month: {
    labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'],
    data: [8200, 9400, 11000, 10200],
  },
  year: {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    data: [32000,28000,35000,41000,38000,44000,51000,47000,52000,49000,55000,60000],
  },
};

// --- Table data ---
const tableRows = [
  { user: 'Alice M.',   action: 'Login',      page: '/dashboard',  time: '2 min ago',   status: 'success' },
  { user: 'Bob K.',     action: 'Upload',     page: '/reports',    time: '5 min ago',   status: 'success' },
  { user: 'Carol T.',   action: 'Export',     page: '/analytics',  time: '12 min ago',  status: 'warning' },
  { user: 'David R.',   action: 'Delete',     page: '/users',      time: '18 min ago',  status: 'error'   },
  { user: 'Eve S.',     action: 'View',       page: '/overview',   time: '24 min ago',  status: 'success' },
  { user: 'Frank N.',   action: 'Update',     page: '/settings',   time: '31 min ago',  status: 'success' },
  { user: 'Grace L.',   action: 'Login',      page: '/dashboard',  time: '45 min ago',  status: 'warning' },
  { user: 'Hank P.',    action: 'Logout',     page: '/auth',       time: '1 hr ago',    status: 'success' },
];

// --- Build chart ---
const ctx = document.getElementById('chart').getContext('2d');
const gradient = ctx.createLinearGradient(0, 0, 0, 220);
gradient.addColorStop(0, 'rgba(108, 99, 255, 0.4)');
gradient.addColorStop(1, 'rgba(108, 99, 255, 0)');

const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: chartData.week.labels,
    datasets: [{
      label: 'Visitors',
      data: chartData.week.data,
      fill: true,
      backgroundColor: gradient,
      borderColor: '#6c63ff',
      borderWidth: 2,
      pointBackgroundColor: '#6c63ff',
      pointRadius: 4,
      pointHoverRadius: 6,
      tension: 0.4,
    }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: '#2a2d3e' }, ticks: { color: '#8892a4' } },
      y: { grid: { color: '#2a2d3e' }, ticks: { color: '#8892a4' } },
    },
  },
});

// --- Tab switching ---
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    const range = btn.dataset.range;
    chart.data.labels = chartData[range].labels;
    chart.data.datasets[0].data = chartData[range].data;
    chart.update();
  });
});

// --- Render table ---
function renderTable(filter = '') {
  const tbody = document.getElementById('table-body');
  const filtered = tableRows.filter(r =>
    Object.values(r).some(v => v.toLowerCase().includes(filter.toLowerCase()))
  );
  tbody.innerHTML = filtered.map(r => `
    <tr>
      <td>${r.user}</td>
      <td>${r.action}</td>
      <td><code style="color:#8892a4;font-size:12px">${r.page}</code></td>
      <td style="color:#8892a4">${r.time}</td>
      <td><span class="status ${r.status}">${r.status}</span></td>
    </tr>
  `).join('');
}

renderTable();

document.getElementById('search').addEventListener('input', e => renderTable(e.target.value));

// --- Live counter animation ---
function animateValue(id, target, prefix = '', suffix = '') {
  const el = document.getElementById(id);
  const duration = 1200;
  const start = Date.now();
  const from = 0;
  const tick = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (target - from) * eased);
    el.textContent = prefix + current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

animateValue('users', 12480);
animateValue('revenue', 48320, '$');
animateValue('sessions', 1042);
animateValue('bounce', 24.6, '', '%');

document.getElementById('bounce').textContent = '24.6%';
