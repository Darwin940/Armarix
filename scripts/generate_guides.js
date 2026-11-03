const fs = require('fs');
const path = require('path');

// Common CSS Styles used across both guides
function getCommonCSS(theme) {
  return `
    :root {
      --primary: ${theme.primary};
      --primary-dark: ${theme.primaryDark};
      --primary-light: ${theme.primaryLight};
      --secondary: ${theme.secondary};
      --bg: #0f172a;
      --card-bg: #ffffff;
      --surface: #f8fafc;
      --border: #e2e8f0;
      --border-dark: #cbd5e1;
      --text-main: #0f172a;
      --text-muted: #64748b;
      --success: #10b981;
      --success-bg: #ecfdf5;
      --warning: #f59e0b;
      --warning-bg: #fffbeb;
      --danger: #ef4444;
      --danger-bg: #fef2f2;
      --info: #0ea5e9;
      --info-bg: #f0f9ff;
      --code-bg: #1e293b;
      --radius: 12px;
      --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
      --shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
      --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background-color: #f1f5f9;
      color: var(--text-main);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }

    /* Top Bar */
    .topbar {
      background: #0b1120;
      color: #e2e8f0;
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 10px rgba(0,0,0,0.3);
    }
    .topbar .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 700;
      font-size: 1.15rem;
      letter-spacing: -0.02em;
    }
    .topbar .brand .badge {
      background: ${theme.primary};
      color: #fff;
      font-size: 0.75rem;
      padding: 3px 8px;
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .topbar .nav-links {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .topbar a {
      color: #94a3b8;
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.2s;
    }
    .topbar a:hover {
      color: #fff;
    }

    /* Container */
    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 32px 24px 80px 24px;
    }

    /* Hero Section */
    .hero {
      background: linear-gradient(135deg, ${theme.heroGradient});
      border-radius: var(--radius);
      padding: 40px;
      color: #ffffff;
      margin-bottom: 32px;
      box-shadow: var(--shadow-lg);
      position: relative;
      overflow: hidden;
    }
    .hero::after {
      content: '';
      position: absolute;
      top: -50px;
      right: -50px;
      width: 250px;
      height: 250px;
      background: radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%);
      border-radius: 50%;
    }
    .hero-meta {
      display: flex;
      gap: 10px;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 9999px;
      font-size: 0.8rem;
      font-weight: 600;
      background: rgba(255,255,255,0.15);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.2);
    }
    .hero h1 {
      font-size: 2.2rem;
      font-weight: 800;
      margin-bottom: 12px;
      line-height: 1.2;
    }
    .hero p {
      font-size: 1.05rem;
      color: #e2e8f0;
      max-width: 850px;
      line-height: 1.6;
      margin-bottom: 24px;
    }

    /* Global Progress Dashboard */
    .progress-dashboard {
      background: rgba(0, 0, 0, 0.25);
      border-radius: 10px;
      padding: 20px;
      border: 1px solid rgba(255,255,255,0.15);
    }
    .progress-bar-container {
      background: rgba(255,255,255,0.15);
      height: 16px;
      border-radius: 9999px;
      overflow: hidden;
      margin-bottom: 12px;
      position: relative;
    }
    .progress-bar-fill {
      background: linear-gradient(90deg, #10b981, #34d399);
      height: 100%;
      width: 0%;
      transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      border-radius: 9999px;
    }
    .progress-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 16px;
      text-align: center;
    }
    .stat-item .stat-num {
      font-size: 1.75rem;
      font-weight: 800;
      line-height: 1;
      margin-bottom: 4px;
    }
    .stat-item .stat-label {
      font-size: 0.8rem;
      color: #cbd5e1;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    /* Action Toolbar */
    .toolbar {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px 20px;
      margin-bottom: 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      box-shadow: var(--shadow-sm);
    }
    .search-box {
      flex: 1;
      min-width: 260px;
      position: relative;
    }
    .search-box input {
      width: 100%;
      padding: 10px 16px 10px 38px;
      border: 1px solid var(--border-dark);
      border-radius: 8px;
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .search-box input:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
    }
    .search-box svg {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
    }
    .filter-tabs {
      display: flex;
      gap: 6px;
      background: var(--surface);
      padding: 4px;
      border-radius: 8px;
      border: 1px solid var(--border);
    }
    .filter-btn {
      background: transparent;
      border: none;
      padding: 6px 14px;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--text-muted);
      cursor: pointer;
      transition: all 0.2s;
    }
    .filter-btn.active {
      background: #ffffff;
      color: var(--primary-dark);
      box-shadow: var(--shadow-sm);
    }
    .btn-group {
      display: flex;
      gap: 10px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid transparent;
      transition: all 0.2s;
    }
    .btn-secondary {
      background: #ffffff;
      border-color: var(--border-dark);
      color: var(--text-main);
    }
    .btn-secondary:hover {
      background: var(--surface);
      border-color: #94a3b8;
    }
    .btn-danger {
      background: #fff;
      border-color: #fca5a5;
      color: var(--danger);
    }
    .btn-danger:hover {
      background: var(--danger-bg);
    }

    /* Section Cards */
    .section-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 32px;
      margin-bottom: 32px;
      box-shadow: var(--shadow-sm);
    }
    .section-title {
      font-size: 1.4rem;
      font-weight: 700;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--text-main);
      border-bottom: 2px solid var(--surface);
      padding-bottom: 12px;
    }
    .section-title svg {
      color: var(--primary);
    }

    /* Phase Card & Header */
    .phase-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      margin-bottom: 28px;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      transition: box-shadow 0.2s;
    }
    .phase-card:hover {
      box-shadow: var(--shadow);
    }
    .phase-header {
      background: var(--surface);
      padding: 20px 24px;
      border-bottom: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .phase-title-group {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .phase-number {
      background: var(--primary);
      color: #fff;
      width: 36px;
      height: 36px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 1rem;
    }
    .phase-title-group h3 {
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--text-main);
    }
    .phase-title-group p {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-top: 2px;
    }
    .phase-progress-mini {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 200px;
    }
    .mini-bar {
      flex: 1;
      height: 8px;
      background: #e2e8f0;
      border-radius: 999px;
      overflow: hidden;
    }
    .mini-fill {
      height: 100%;
      background: ${theme.primary};
      width: 0%;
      transition: width 0.3s;
    }
    .mini-text {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--text-muted);
      min-width: 45px;
      text-align: right;
    }

    /* Tasks List */
    .task-list {
      padding: 12px 24px 20px 24px;
    }
    .task-item {
      border-bottom: 1px solid var(--border);
      padding: 20px 0;
      display: flex;
      gap: 16px;
      align-items: flex-start;
      transition: background 0.15s;
    }
    .task-item:last-child {
      border-bottom: none;
    }
    .task-checkbox-wrapper {
      padding-top: 2px;
    }
    .task-checkbox {
      width: 22px;
      height: 22px;
      cursor: pointer;
      accent-color: var(--primary);
      border-radius: 6px;
    }
    .task-content {
      flex: 1;
    }
    .task-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 8px;
      flex-wrap: wrap;
    }
    .task-title {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--text-main);
      cursor: pointer;
    }
    .task-item.completed .task-title {
      text-decoration: line-through;
      color: var(--text-muted);
    }
    .task-tags {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    .tag {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .tag-file {
      background: #f1f5f9;
      color: #334155;
      border: 1px solid #cbd5e1;
      font-family: monospace;
      text-transform: none;
    }
    .tag-rubric {
      background: #eff6ff;
      color: #1d4ed8;
      border: 1px solid #bfdbfe;
    }
    .tag-critical {
      background: #fef2f2;
      color: #b91c1c;
      border: 1px solid #fecaca;
    }

    .task-desc {
      color: #475569;
      font-size: 0.95rem;
      margin-bottom: 14px;
      line-height: 1.5;
    }

    /* Alerts */
    .alert {
      padding: 14px 18px;
      border-radius: 8px;
      margin: 14px 0;
      font-size: 0.9rem;
      display: flex;
      gap: 12px;
      align-items: flex-start;
    }
    .alert-info {
      background: var(--info-bg);
      border: 1px solid #bae6fd;
      color: #0369a1;
    }
    .alert-warning {
      background: var(--warning-bg);
      border: 1px solid #fde68a;
      color: #b45309;
    }
    .alert-success {
      background: var(--success-bg);
      border: 1px solid #a7f3d0;
      color: #047857;
    }

    /* Code Blocks */
    .code-wrapper {
      margin: 14px 0;
      border-radius: 8px;
      overflow: hidden;
      background: var(--code-bg);
      border: 1px solid #334155;
    }
    .code-header {
      background: #0f172a;
      padding: 8px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: monospace;
      font-size: 0.8rem;
      color: #94a3b8;
      border-bottom: 1px solid #334155;
    }
    .copy-btn {
      background: rgba(255,255,255,0.1);
      border: none;
      color: #e2e8f0;
      padding: 4px 10px;
      border-radius: 4px;
      font-size: 0.75rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 5px;
      transition: background 0.2s;
    }
    .copy-btn:hover {
      background: rgba(255,255,255,0.2);
    }
    pre {
      padding: 16px;
      overflow-x: auto;
      font-family: "JetBrains Mono", Consolas, "Courier New", monospace;
      font-size: 0.85rem;
      line-height: 1.5;
      color: #e2e8f0;
    }

    /* Tables */
    .styled-table {
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0;
      font-size: 0.9rem;
    }
    .styled-table th {
      background: var(--surface);
      color: var(--text-main);
      text-align: left;
      padding: 12px 16px;
      border-bottom: 2px solid var(--border);
      font-weight: 700;
    }
    .styled-table td {
      padding: 12px 16px;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    .styled-table tr:hover td {
      background-color: #f8fafc;
    }
    .badge-method {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 0.75rem;
      font-family: monospace;
    }
    .method-get { background: #dcfce7; color: #15803d; }
    .method-post { background: #dbeafe; color: #1d4ed8; }
    .method-put { background: #fef9c3; color: #a16207; }
    .method-delete { background: #fee2e2; color: #b91c1c; }

    /* Toast Notification */
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #0f172a;
      color: #fff;
      padding: 12px 20px;
      border-radius: 8px;
      box-shadow: var(--shadow-lg);
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 10px;
      transform: translateY(100px);
      opacity: 0;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 999;
    }
    .toast.show {
      transform: translateY(0);
      opacity: 1;
    }

    /* Print Styles */
    @media print {
      .topbar, .toolbar, .copy-btn, .btn-group, .task-checkbox-wrapper {
        display: none !important;
      }
      body {
        background: #fff;
        color: #000;
      }
      .container {
        padding: 0;
        max-width: 100%;
      }
      .hero {
        background: #fff !important;
        color: #000 !important;
        border: 2px solid #000;
        box-shadow: none;
      }
      .hero p, .hero h1 {
        color: #000 !important;
      }
      .phase-card {
        page-break-inside: avoid;
        border: 1px solid #ccc;
        box-shadow: none;
        margin-bottom: 20px;
      }
      pre {
        background: #f8fafc !important;
        color: #000 !important;
        border: 1px solid #ccc;
      }
    }
  `;
}

// Common Client-side JavaScript for Interactive TodoList, LocalStorage and Live Stats
function getCommonJS(storageKey) {
  return `
    document.addEventListener('DOMContentLoaded', () => {
      const STORAGE_KEY = '${storageKey}';
      const checkboxes = document.querySelectorAll('.task-checkbox');
      const searchInput = document.getElementById('taskSearch');
      const filterBtns = document.querySelectorAll('.filter-btn');
      const resetBtn = document.getElementById('resetBtn');
      const printBtn = document.getElementById('printBtn');
      const exportBtn = document.getElementById('exportBtn');
      const toast = document.getElementById('toast');

      let currentFilter = 'all';

      // Load saved state
      function loadSavedProgress() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          try {
            const checkedIds = JSON.parse(saved);
            checkboxes.forEach(cb => {
              if (checkedIds.includes(cb.dataset.id)) {
                cb.checked = true;
                cb.closest('.task-item').classList.add('completed');
              } else {
                cb.checked = false;
                cb.closest('.task-item').classList.remove('completed');
              }
            });
          } catch (e) {
            console.error('Error loading progress:', e);
          }
        }
        updateStats();
      }

      // Save state to localStorage
      function saveProgress() {
        const checkedIds = [];
        checkboxes.forEach(cb => {
          if (cb.checked) {
            checkedIds.push(cb.dataset.id);
          }
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
        updateStats();
      }

      // Recalculate statistics (Global and Per Phase)
      function updateStats() {
        const total = checkboxes.length;
        let completed = 0;

        checkboxes.forEach(cb => {
          if (cb.checked) completed++;
        });

        const pending = total - completed;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

        // Update Global Stats
        document.getElementById('statTotal').textContent = total;
        document.getElementById('statCompleted').textContent = completed;
        document.getElementById('statPending').textContent = pending;
        document.getElementById('statPercent').textContent = percentage + '%';
        document.getElementById('globalProgressBar').style.width = percentage + '%';

        // Update Phase Progress
        document.querySelectorAll('.phase-card').forEach(phase => {
          const phaseCbs = phase.querySelectorAll('.task-checkbox');
          const pTotal = phaseCbs.length;
          let pCompleted = 0;
          phaseCbs.forEach(cb => {
            if (cb.checked) pCompleted++;
          });
          const pPercent = pTotal > 0 ? Math.round((pCompleted / pTotal) * 100) : 0;
          const fill = phase.querySelector('.mini-fill');
          const text = phase.querySelector('.mini-text');
          if (fill) fill.style.width = pPercent + '%';
          if (text) text.textContent = pCompleted + '/' + pTotal + ' (' + pPercent + '%)';
        });

        applyFilters();
      }

      // Checkbox changes
      checkboxes.forEach(cb => {
        cb.addEventListener('change', (e) => {
          const taskItem = cb.closest('.task-item');
          if (cb.checked) {
            taskItem.classList.add('completed');
          } else {
            taskItem.classList.remove('completed');
          }
          saveProgress();
          showToast(cb.checked ? 'Tarea marcada como completada' : 'Tarea desmarcada');
        });
      });

      // Filter and Search logic
      function applyFilters() {
        const query = searchInput.value.toLowerCase().trim();

        document.querySelectorAll('.phase-card').forEach(phase => {
          let visibleCount = 0;
          const tasks = phase.querySelectorAll('.task-item');

          tasks.forEach(task => {
            const cb = task.querySelector('.task-checkbox');
            const isCompleted = cb.checked;
            const text = task.textContent.toLowerCase();
            const matchesQuery = query === '' || text.includes(query);

            let matchesFilter = true;
            if (currentFilter === 'pending' && isCompleted) matchesFilter = false;
            if (currentFilter === 'completed' && !isCompleted) matchesFilter = false;

            if (matchesQuery && matchesFilter) {
              task.style.display = 'flex';
              visibleCount++;
            } else {
              task.style.display = 'none';
            }
          });

          // Show or hide entire phase based on visible tasks
          phase.style.display = visibleCount > 0 ? 'block' : 'none';
        });
      }

      searchInput.addEventListener('input', applyFilters);

      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          filterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentFilter = btn.dataset.filter;
          applyFilters();
        });
      });

      // Reset progress
      resetBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de reiniciar todas las tareas a pendientes?')) {
          localStorage.removeItem(STORAGE_KEY);
          checkboxes.forEach(cb => {
            cb.checked = false;
            cb.closest('.task-item').classList.remove('completed');
          });
          updateStats();
          showToast('Progreso reiniciado correctamente');
        }
      });

      // Export progress as JSON
      exportBtn.addEventListener('click', () => {
        const saved = localStorage.getItem(STORAGE_KEY) || '[]';
        const blob = new Blob([saved], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '${storageKey}_backup.json';
        a.click();
        URL.revokeObjectURL(url);
        showToast('Archivo JSON de progreso descargado');
      });

      // Print action
      printBtn.addEventListener('click', () => {
        window.print();
      });

      // Copy Code to Clipboard
      document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const pre = btn.closest('.code-wrapper').querySelector('pre');
          navigator.clipboard.writeText(pre.textContent).then(() => {
            showToast('Código copiado al portapapeles');
          }).catch(err => {
            console.error('Error copying text:', err);
          });
        });
      });

      // Toast notification helper
      function showToast(msg) {
        if (!toast) return;
        toast.querySelector('.toast-msg').textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
          toast.classList.remove('show');
        }, 2500);
      }

      // Initial load
      loadSavedProgress();
    });
  `;
}

console.log('Common generator modules initialized successfully.');
module.exports = { getCommonCSS, getCommonJS };
