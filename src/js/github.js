/**
 * github.js — Fetches GitHub contribution telemetry asynchronously.
 * Pinned repos are intentionally excluded from Proyek pilihan.
 */

export async function initGithubData() {
  const heatmapContainer = document.getElementById('github-heatmap');
  const logContainer = document.getElementById('github-activity-log');
  const totalElement = document.getElementById('github-total-contributions');

  if (!heatmapContainer && !logContainer) return;

  try {
    const response = await fetch('/api/github', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    const calendar = data?.data?.viewer?.contributionsCollection?.contributionCalendar;
    if (!calendar) throw new Error('Data kalender tidak tersedia');

    if (totalElement) {
      totalElement.textContent = calendar.totalContributions.toLocaleString('id-ID');
    }

    if (!heatmapContainer || !logContainer) return;

    const totalWeeks = calendar.weeks.length;
    const recentWeeks = calendar.weeks.slice(Math.max(totalWeeks - 36, 0));

    heatmapContainer.textContent = '';

    const logs = [];
    let currentMonth = null;
    let lastLabelIndex = -2;
    const weekMonth = (w) =>
      w?.contributionDays?.length
        ? new Date(w.contributionDays[0].date).toLocaleString('id-ID', { month: 'short' })
        : null;

    recentWeeks.forEach((week, index) => {
      const colDiv = document.createElement('div');
      colDiv.className = 'flex flex-col gap-1';

      const monthDiv = document.createElement('div');
      monthDiv.className = 'h-4 relative w-full';

      const month = weekMonth(week);
      const nextMonth = weekMonth(recentWeeks[index + 1]);
      // Skip partial leading/adjacent month so labels never collide
      if (month && month !== currentMonth && index - lastLabelIndex >= 2 && !(index === 0 && nextMonth && nextMonth !== month)) {
        currentMonth = month;
        lastLabelIndex = index;
        const span = document.createElement('span');
        span.className = 'absolute left-0 bottom-0.5 font-mono text-[11px] text-ink-muted whitespace-nowrap';
        span.textContent = month;
        monthDiv.appendChild(span);
      } else if (month && month !== currentMonth) {
        currentMonth = month;
      }
      colDiv.appendChild(monthDiv);

      week.contributionDays.forEach((day) => {
        const count = day.contributionCount;
        if (count > 0) logs.push({ date: day.date, count });

        const cell = document.createElement('div');
        cell.className = 'w-3 h-3 border border-line';
        cell.title = `${count} kontribusi · ${day.date}`;

        if (count === 0) {
          cell.classList.add('bg-canvas');
        } else if (count < 3) {
          cell.classList.add('bg-accent/25');
        } else if (count < 6) {
          cell.classList.add('bg-accent/45');
        } else if (count < 10) {
          cell.classList.add('bg-accent/70');
        } else {
          cell.classList.add('bg-accent');
        }

        colDiv.appendChild(cell);
      });

      heatmapContainer.appendChild(colDiv);
    });

    logContainer.textContent = '';
    const recentLogs = logs.slice(-6).reverse();

    if (recentLogs.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'text-ink-muted text-[13px]';
      empty.textContent = 'Belum ada aktivitas publik terbaru';
      logContainer.appendChild(empty);
      return;
    }

    recentLogs.forEach((log) => {
      const row = document.createElement('div');
      row.className = 'flex items-center justify-between gap-4 py-1.5 border-b border-line last:border-b-0 tabular-nums';

      const dateSpan = document.createElement('span');
      dateSpan.className = 'font-mono text-xs text-ink-muted';
      dateSpan.textContent = log.date;

      const countSpan = document.createElement('span');
      countSpan.className = 'font-mono text-xs text-ink-secondary';
      countSpan.textContent = `${log.count} commit`;

      row.appendChild(dateSpan);
      row.appendChild(countSpan);
      logContainer.appendChild(row);
    });
  } catch {
    if (totalElement) totalElement.textContent = '-';
    if (heatmapContainer) {
      heatmapContainer.textContent = '';
      const msg = document.createElement('p');
      msg.className = 'text-[13px] text-ink-muted';
      msg.textContent = 'Grafik kontribusi live aktif saat terhubung ke endpoint Vercel (/api/github)';
      heatmapContainer.appendChild(msg);
    }
    if (logContainer) {
      logContainer.textContent = '';
      const msg = document.createElement('p');
      msg.className = 'text-[13px] text-ink-muted';
      msg.textContent = 'Riwayat kode publik tersedia di github.com/Yorskies';
      logContainer.appendChild(msg);
    }
  }
}
