/**
 * github.js — Handles fetching data from the GitHub API via Vercel Serverless Function
 */

export async function initGithubData() {
  const preloaderLogs = document.getElementById('preloader-logs');
  const logToPreloader = (msg, isError = false) => {
    if (preloaderLogs) {
      const p = document.createElement('p');
      p.className = isError ? 'text-terminal-amber' : 'text-terminal-green';
      p.innerHTML = `> [SYS] ${msg}`;
      preloaderLogs.appendChild(p);
      preloaderLogs.scrollTop = preloaderLogs.scrollHeight;
    }
    if (isError) {
      console.error(msg);
    } else {
      console.log(msg);
    }
  };

  try {
    logToPreloader("Connecting to Vercel Serverless Function...");
    
    // Memanggil endpoint backend Vercel lokal (tidak perlu menyisipkan token di sini)
    const response = await fetch('/api/github');
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    logToPreloader("Database connection established. Parsing telemetry...");
    const data = await response.json();
    
    // Ekstrak data dari respons GraphQL
    const user = data.data.viewer;
    
    const archiveContainer = document.getElementById('archive-container');
    
    // Jika ada data Pinned Repositories dan container HTML ditemukan
    if (user.pinnedItems && user.pinnedItems.nodes && archiveContainer) {
        const repos = user.pinnedItems.nodes;
        let startIndex = 3; // Mulai dari FILE_003
        
        repos.forEach((repo, index) => {
            const fileNumber = startIndex + index;
            const fileString = fileNumber.toString().padStart(3, '0'); // 003, 004, dst
            
            // Render primary language block jika ada
            const languageBlock = repo.primaryLanguage ? `
              <div class="border border-terminal-border/50 inline-block mt-4">
                <div class="flex items-center px-3 py-1.5 bg-terminal-panel/80 border-b border-terminal-border/50">
                  <span class="font-mono text-xs text-terminal-amber uppercase tracking-wider">// MAIN_LANGUAGE</span>
                </div>
                <div class="flex items-center gap-2 p-3">
                  <span class="w-3 h-3 rounded-none" style="background-color: ${repo.primaryLanguage.color}"></span>
                  <span class="font-mono text-sm text-terminal-text">${repo.primaryLanguage.name}</span>
                </div>
              </div>
            ` : '';

            // Generate template HTML Brutalist
            const repoHTML = `
              <div class="group border border-terminal-border bg-terminal-bg hover:border-terminal-text transition-all duration-300">
                <!-- File header bar -->
                <div class="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 border-b border-terminal-border bg-terminal-panel">
                  <div class="flex flex-wrap items-center gap-3">
                    <span class="font-mono text-xs text-terminal-text font-bold">FILE_${fileString}</span>
                    <span class="font-mono text-xs text-terminal-faint break-all">/github/${repo.name.toLowerCase()}.sys</span>
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="bracket-tag">[OPEN_SOURCE]</span>
                  </div>
                </div>

                <!-- File body (Full width, no image) -->
                <div class="p-6 md:p-8 space-y-5">
                  <!-- Project ID & classification -->
                  <div class="flex items-center gap-3">
                    <span class="w-8 h-8 border border-terminal-text/40 bg-terminal-text/5 flex items-center justify-center font-mono text-xs text-terminal-text font-bold">${fileString.slice(-2)}</span>
                    <span class="font-mono text-xs text-terminal-faint uppercase tracking-wider">GitHub Repository</span>
                  </div>

                  <!-- Project title -->
                  <div>
                    <h3 class="font-pixel text-pixel-md md:text-pixel-lg text-terminal-text leading-tight">${repo.name}</h3>
                    <p class="font-mono text-sm text-terminal-dim mt-2 max-w-3xl leading-relaxed">${repo.description || 'Tidak ada deskripsi.'}</p>
                  </div>

                  ${languageBlock}

                  <!-- CTA -->
                  <div class="pt-2">
                    <a href="${repo.url}" target="_blank" rel="noopener noreferrer"
                      class="group/link inline-flex items-center gap-2 font-mono text-sm text-terminal-text font-semibold hover:text-terminal-green transition-all duration-200">
                      <span>&gt; ./view_source.sh</span>
                      <svg class="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1"
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                        stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            `;
            
            // Suntikkan ke dalam DOM
            archiveContainer.insertAdjacentHTML('beforeend', repoHTML);
        });
        
        console.log(`[SYS] Berhasil merender ${repos.length} repositori GitHub.`);
    }

    // Render Telemetry
    if (user.contributionsCollection) {
        const calendar = user.contributionsCollection.contributionCalendar;
        const totalElement = document.getElementById('github-total-contributions');
        if (totalElement) {
            totalElement.innerText = calendar.totalContributions;
        }

        const heatmapContainer = document.getElementById('github-heatmap');
        const logContainer = document.getElementById('github-activity-log');
        
        if (heatmapContainer && logContainer) {
            // Ambil 36 minggu terakhir (~8-9 bulan)
            const totalWeeks = calendar.weeks.length;
            const recentWeeks = calendar.weeks.slice(Math.max(totalWeeks - 36, 0));
            
            heatmapContainer.innerHTML = ''; // bersihkan loading state
            
            let logs = [];
            let currentMonth = null;
            
            // Render grid kolom
            recentWeeks.forEach(week => {
                const colDiv = document.createElement('div');
                colDiv.className = 'flex flex-col gap-1 relative';
                
                // --- Tambahan Label Bulan ---
                const monthDiv = document.createElement('div');
                monthDiv.className = 'h-4 relative w-full';
                
                if (week.contributionDays.length > 0) {
                    const firstDayDate = new Date(week.contributionDays[0].date);
                    const month = firstDayDate.toLocaleString('en-US', { month: 'short' });
                    
                    if (month !== currentMonth) {
                        currentMonth = month;
                        const span = document.createElement('span');
                        span.className = 'absolute left-0 bottom-1 font-mono text-[9px] text-terminal-faint uppercase whitespace-nowrap tracking-wider';
                        span.innerText = month;
                        monthDiv.appendChild(span);
                    }
                }
                colDiv.appendChild(monthDiv);
                // -----------------------------
                
                week.contributionDays.forEach(day => {
                    const count = day.contributionCount;
                    
                    if (count > 0) {
                        logs.push({ date: day.date, count: count });
                    }
                    
                    const cell = document.createElement('div');
                    cell.className = 'w-3 h-3 border border-terminal-border/20 transition-all duration-300 hover:scale-125';
                    cell.title = `${count} contributions on ${day.date}`;
                    
                    if (count === 0) {
                        cell.classList.add('bg-terminal-bg');
                    } else if (count < 3) {
                        cell.classList.add('bg-terminal-green/20', 'border-terminal-green/20');
                    } else if (count < 6) {
                        cell.classList.add('bg-terminal-green/40', 'border-terminal-green/40');
                    } else if (count < 10) {
                        cell.classList.add('bg-terminal-green/70', 'border-terminal-green/70');
                    } else {
                        cell.classList.add('bg-terminal-green', 'border-terminal-green', 'shadow-[0_0_5px_#10b981]');
                    }
                    
                    colDiv.appendChild(cell);
                });
                
                heatmapContainer.appendChild(colDiv);
            });
            
            // Render Logs (Terminal Activity Stream)
            logContainer.innerHTML = '';
            const recentLogs = logs.reverse().slice(0, 15); // Ambil 15 hari aktif terakhir
            
            if (recentLogs.length === 0) {
                logContainer.innerHTML = '<p class="text-terminal-dim">No recent activity detected.</p>';
            } else {
                let delay = 0;
                // Reverse balik agar log terlama dari 15 hari itu muncul duluan (dari atas ke bawah)
                recentLogs.reverse().forEach((log) => {
                    setTimeout(() => {
                        let statusText = log.count > 5 ? 'HIGH_ACTIVITY' : 'SYNC_OK';
                        let textColor = log.count > 5 ? 'text-terminal-amber' : 'text-terminal-green';
                        
                        const p = document.createElement('p');
                        p.className = 'text-terminal-faint opacity-0 transition-opacity duration-300';
                        p.innerHTML = `> [${log.date}] SYS_OP: ${log.count} payloads injected. <span class="${textColor}">[${statusText}]</span>`;
                        
                        logContainer.appendChild(p);
                        
                        // Fade in effect
                        setTimeout(() => {
                            p.classList.remove('opacity-0');
                            logContainer.scrollTop = logContainer.scrollHeight;
                        }, 50);
                        
                    }, delay);
                    delay += 200; // muncul berurutan tiap 200ms
                });
            }
        }
    }

  } catch (error) {
    if (typeof logToPreloader === 'function') {
      logToPreloader(`Gagal mengambil data GitHub: ${error.message}`, true);
    }
    throw error;
  }
}
