const STORAGE_KEY = 'warframe_endgame_tracker_v2';
const LEGACY_KEY = 'warframe_essential_mods_v1';
const WF_STORAGE_KEY = 'wf_arsenal_tracker_v44_1';
const COLLAPSED_STORAGE_KEY = 'wf_collapsed_sections_v1';
const MAX_SEARCH_PULSES = 5;

const hideState = { mods: false, daily: false, weekly: false, incarnons: false };
const CHECKLIST_CB_SELECTOR = '#tab-mods input[type="checkbox"], #tab-daily input[type="checkbox"], #tab-weekly input[type="checkbox"], #tab-incarnons input[type="checkbox"]';

let wfUserState = safeParseJson(localStorage.getItem(WF_STORAGE_KEY), {});
let wfCurrentFilter = 'all';
let wfSearchQuery = '';
const _savedCollapsed = safeParseJson(localStorage.getItem(COLLAPSED_STORAGE_KEY), {});
const collapsedSections = new Set(Array.isArray(_savedCollapsed.sections) ? _savedCollapsed.sections : []);
const wfCollapsedFrames = new Set(Array.isArray(_savedCollapsed.warframes) ? _savedCollapsed.warframes : []);
let syndicateState = {};

function safeParseJson(raw, fallback) {
    if (!raw) return fallback;
    try {
        const parsed = JSON.parse(raw);
        return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
    } catch {
        return fallback;
    }
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// ==================== INCARNON GENESIS (DYNAMIC ROTATION DATES) ====================
function formatUtcRange(startMs, endMs) {
    const start = new Date(startMs);
    const end = new Date(endMs);
    const startOpts = { month: 'short', day: 'numeric', timeZone: 'UTC' };
    const endOpts = { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' };
    if (start.getUTCFullYear() !== end.getUTCFullYear()) {
        startOpts.year = 'numeric';
    }
    const startStr = start.toLocaleDateString('en-US', startOpts);
    const endStr = end.toLocaleDateString('en-US', endOpts);
    return `${startStr} – ${endStr}`;
}

function renderIncarnons() {
    const container = document.getElementById('incarnon-weeks');
    if (!container) return;

    const baseStart = Date.parse(INCARNON_ROTATION[0].startUtc);
    const weekMs = 7 * 24 * 60 * 60 * 1000;
    const now = Date.now();
    const totalWeeks = INCARNON_ROTATION.length;
    const elapsedWeeks = now >= baseStart ? Math.floor((now - baseStart) / weekMs) : 0;
    const currentIdx = elapsedWeeks % totalWeeks;

    container.innerHTML = INCARNON_ROTATION.map((group, idx) => {
        const isCurrent = idx === currentIdx;
        const offsetWeeks = (idx - currentIdx + totalWeeks) % totalWeeks;
        const cycleStartMs = baseStart + (elapsedWeeks + offsetWeeks) * weekMs;
        const cycleEndMs = cycleStartMs + weekMs;
        const dynamicDates = formatUtcRange(cycleStartMs, cycleEndMs);
        const badge = isCurrent ? '<span class="current-badge">Current</span>' : '';

        const listItems = group.items.map(item => {
            const slotClass = item.slot.toLowerCase();
            return `
                <li class="mod-item incarnon-item" onclick="toggleIncarnonRow(this, event)">
                    <div class="incarnon-checks">
                        <label class="check-pill" onclick="event.stopPropagation()">
                            <input type="checkbox" id="${item.id}" data-role="acquired" onchange="onIncarnonCheck(this)">
                            <span>Acquired</span>
                        </label>
                        <label class="check-pill installed" onclick="event.stopPropagation()">
                            <input type="checkbox" id="${item.id}-installed" data-role="installed" onchange="onIncarnonCheck(this)">
                            <span>Installed</span>
                        </label>
                    </div>
                    <div class="mod-info">
                        <span class="mod-name">${escapeHtml(item.name)} Incarnon Genesis</span>
                        <span class="mod-meta">${escapeHtml(item.type)}</span>
                        <span class="tag ${slotClass}">${escapeHtml(item.slot)}</span>
                    </div>
                </li>
            `;
        }).join('');

        return `
            <section class="category${isCurrent ? ' current-week' : ''}">
                <div class="category-header">
                    <h2 class="category-title">${escapeHtml(group.week)}${badge}</h2>
                    <span class="category-source">${dynamicDates} (00:00 UTC)</span>
                </div>
                <ul class="mod-list">
                    ${listItems}
                </ul>
            </section>
        `;
    }).join('');
}

// ==================== MOD TOOLTIPS ====================
let modTooltipEl = null;

function attachTooltips() {
    modTooltipEl = document.getElementById('mod-tooltip');
    if (!modTooltipEl) return;

    document.querySelectorAll('#tab-mods .mod-item').forEach(item => {
        const cb = item.querySelector('input[type="checkbox"]');
        const data = cb ? MOD_DETAILS[cb.id] : null;
        if (!data) return;

        item.addEventListener('mouseenter', (e) => {
            document.getElementById('tt-name').textContent = data.name;
            document.getElementById('tt-pol-symbol').textContent = data.symbol;
            document.getElementById('tt-drain').textContent = data.drain;
            document.getElementById('tt-rank').textContent = `Max Rank (${data.rank})`;
            document.getElementById('tt-effect').textContent = data.effect;
            const sourceEl = document.getElementById('tt-source');
            if (sourceEl) {
                if (data.source) {
                    sourceEl.innerHTML = `<strong>Where to Farm:</strong> ${escapeHtml(data.source)}`;
                    sourceEl.style.display = 'block';
                } else {
                    sourceEl.style.display = 'none';
                }
            }
            document.getElementById('tt-pol-name').textContent = `Polarity: ${data.polarity}`;
            document.getElementById('tt-pol-halved').textContent = `Matched Slot: ${Math.ceil(data.drain / 2)}`;

            modTooltipEl.classList.add('visible');
            positionTooltip(e);
        });

        item.addEventListener('mousemove', positionTooltip);

        item.addEventListener('mouseleave', () => {
            modTooltipEl.classList.remove('visible');
        });
    });
}

function positionTooltip(e) {
    if (!modTooltipEl) return;
    const pad = 16;
    const ttRect = modTooltipEl.getBoundingClientRect();
    const ttWidth = ttRect.width || 310;
    const ttHeight = ttRect.height || 150;

    let left = e.clientX + pad;
    let top = e.clientY + pad;

    if (left + ttWidth > window.innerWidth - 10) {
        left = e.clientX - ttWidth - pad;
    }
    if (top + ttHeight > window.innerHeight - 10) {
        top = e.clientY - ttHeight - pad;
    }

    modTooltipEl.style.left = `${Math.max(10, left)}px`;
    modTooltipEl.style.top = `${Math.max(10, top)}px`;
}

// ==================== TAB NAVIGATION ====================
function switchTab(tabId, btnElement) {
    if (modTooltipEl) modTooltipEl.classList.remove('visible');
    const wfTt = document.getElementById('wf-tooltip');
    if (wfTt) wfTt.style.display = 'none';
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));

    document.getElementById(`tab-${tabId}`).classList.add('active');
    btnElement.classList.add('active');
    updateCollapseAllBtn();
}

// ==================== CHECKLIST STATE & SPECIAL WEEKLY MECHANICS ====================
function loadState() {
    let saved = safeParseJson(localStorage.getItem(STORAGE_KEY), null);
    if (!saved) {
        saved = safeParseJson(localStorage.getItem(LEGACY_KEY), {});
        if (Object.keys(saved).length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        }
    }

    document.querySelectorAll(CHECKLIST_CB_SELECTOR).forEach(cb => {
        cb.checked = !!saved[cb.id];
    });
    document.querySelectorAll('.mod-item').forEach(item => {
        if (item.dataset.pulseGroup) return;
        const cbs = Array.from(item.querySelectorAll('input[type="checkbox"]'));
        const allChecked = cbs.length > 0 && cbs.every(cb => cb.checked);
        item.classList.toggle('checked', allChecked);
    });
    updateSearchPulses();
    updateHexCalendar();
    updateIcebind();
    updateAllProgress();
}

function getChecklistStateObject() {
    const state = {};
    document.querySelectorAll(CHECKLIST_CB_SELECTOR).forEach(cb => {
        if (cb.checked) state[cb.id] = true;
    });
    return state;
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(getChecklistStateObject()));
}

function updateHexCalendar() {
    const cbs = Array.from(document.querySelectorAll('#tab-weekly input[data-hex-cal]'));
    if (cbs.length === 0) return;
    let done = 0;
    cbs.forEach(cb => {
        if (cb.checked) done++;
        const pill = cb.closest('.pulse-pill');
        if (pill) pill.classList.toggle('checked-pulse', cb.checked);
    });
    const countEl = document.getElementById('hex-cal-count');
    if (countEl) countEl.textContent = `${done} / ${cbs.length} Done`;

    const row = document.getElementById('wk-hex-calendar-row');
    if (row) {
        const allDone = done === cbs.length;
        row.classList.toggle('checked', allDone);
        if (hideState.weekly) {
            row.style.display = allDone ? 'none' : 'flex';
        }
    }
}

function onHexCalendarChange() {
    updateHexCalendar();
    saveState();
    updateSectionProgress('weekly');
}

function updateIcebind() {
    const cbs = Array.from(document.querySelectorAll('#tab-weekly input[data-icebind-bell]'));
    if (cbs.length === 0) return;
    let used = 0;
    cbs.forEach(cb => {
        if (cb.checked) used++;
        const pill = cb.closest('.pulse-pill');
        if (pill) pill.classList.toggle('checked-pulse', cb.checked);
    });
    const countEl = document.getElementById('icebind-count');
    if (countEl) countEl.textContent = `${used} / ${cbs.length} Cryobells`;

    const row = document.getElementById('wk-icebind-row');
    if (row) {
        const allDone = used === cbs.length;
        row.classList.toggle('checked', allDone);
        if (hideState.weekly) {
            row.style.display = allDone ? 'none' : 'flex';
        }
    }
}

function onIcebindChange() {
    updateIcebind();
    saveState();
    updateSectionProgress('weekly');
}

function getPulseUsed() {
    let used = 0;
    document.querySelectorAll('#tab-weekly input[data-pulse-cost]:checked').forEach(cb => {
        used += parseInt(cb.dataset.pulseCost, 10) || 0;
    });
    return used;
}

function updateSearchPulses() {
    const pulseCbs = Array.from(document.querySelectorAll('#tab-weekly input[data-pulse-cost]'));
    if (pulseCbs.length === 0) return;

    let used = 0;
    const pipClasses = [];
    pulseCbs.forEach(cb => {
        if (cb.checked) {
            const cost = parseInt(cb.dataset.pulseCost, 10) || 1;
            used += cost;
            const type = cb.dataset.pulseType || 'netracell';
            for (let i = 0; i < cost; i++) pipClasses.push(`used-${type}`);
        }
    });

    const remaining = Math.max(0, MAX_SEARCH_PULSES - used);

    const pips = document.querySelectorAll('#search-pulses-pips .pulse-pip');
    pips.forEach((pip, idx) => {
        pip.className = 'pulse-pip' + (pipClasses[idx] ? ` ${pipClasses[idx]}` : '');
    });

    const textEl = document.getElementById('search-pulses-text');
    if (textEl) {
        textEl.textContent = `${used} / ${MAX_SEARCH_PULSES} Used (${remaining} remaining)`;
    }

    pulseCbs.forEach(cb => {
        const cost = parseInt(cb.dataset.pulseCost, 10) || 1;
        const pill = cb.closest('.pulse-pill');
        if (pill) {
            const shouldDisable = !cb.checked && cost > remaining;
            cb.disabled = shouldDisable;
            pill.classList.toggle('checked-pulse', cb.checked);
            pill.classList.toggle('disabled-pulse', shouldDisable);
        } else {
            // Never disable EDA / ETA — both can be run in the same week
            cb.disabled = false;
            const row = cb.closest('.mod-item');
            if (row) {
                row.classList.toggle('checked', cb.checked);
                row.classList.remove('pulse-disabled');
            }
        }
    });

    const netraRow = document.querySelector('#tab-weekly .mod-item[data-pulse-group="netracells"]');
    if (netraRow) {
        const allSpent = used >= MAX_SEARCH_PULSES;
        netraRow.classList.toggle('checked', allSpent);
        if (hideState.weekly) {
            netraRow.style.display = allSpent ? 'none' : 'flex';
        }
    }
}

function onSearchPulseChange(cb) {
    let used = getPulseUsed();
    if (cb.checked && used > MAX_SEARCH_PULSES) {
        if (!cb.closest('.pulse-pill')) {
            // Checking EDA or ETA frees pulses from trailing Netracell runs automatically
            const netraCbs = Array.from(document.querySelectorAll('#tab-weekly input[data-pulse-type="netracell"]:checked')).reverse();
            for (const ncb of netraCbs) {
                if (used <= MAX_SEARCH_PULSES) break;
                ncb.checked = false;
                used -= parseInt(ncb.dataset.pulseCost, 10) || 1;
            }
        }
        if (used > MAX_SEARCH_PULSES) {
            cb.checked = false;
            return;
        }
    }
    updateSearchPulses();
    if (hideState.weekly && cb.checked && !cb.closest('.pulse-pill')) {
        cb.closest('.mod-item').style.display = 'none';
    }
    saveState();
    updateSectionProgress('weekly');
}

function togglePulseRow(liElement, e) {
    const cb = liElement.querySelector('input[type="checkbox"]');
    if (!cb || cb.disabled) return;
    if (e && e.target === cb) return;
    cb.checked = !cb.checked;
    onSearchPulseChange(cb);
}

function onIncarnonCheck(cb) {
    const item = cb.closest('.mod-item');
    const cbs = Array.from(item.querySelectorAll('input[type="checkbox"]'));
    const allChecked = cbs.length > 0 && cbs.every(c => c.checked);
    item.classList.toggle('checked', allChecked);

    if (hideState.incarnons && allChecked) {
        item.style.display = 'none';
    }

    saveState();
    updateSectionProgress('incarnons');
}

function toggleIncarnonRow(liElement, e) {
    if (e && e.target.closest('label')) return;
    const acqCb = liElement.querySelector('input[data-role="acquired"]');
    if (!acqCb) return;
    acqCb.checked = !acqCb.checked;
    onIncarnonCheck(acqCb);
}

function toggleItem(liElement, e) {
    const cb = liElement.querySelector('input[type="checkbox"]');
    if (!cb) return;
    if (!e || e.target !== cb) {
        cb.checked = !cb.checked;
    }
    liElement.classList.toggle('checked', cb.checked);

    const tabContainer = liElement.closest('.tab-content');
    const section = tabContainer.id.replace('tab-', '');
    if (hideState[section] && cb.checked) {
        liElement.style.display = 'none';
        if (modTooltipEl) modTooltipEl.classList.remove('visible');
    }

    saveState();
    updateSectionProgress(section);
}

function updateSectionProgress(section) {
    const container = document.getElementById(`tab-${section}`);
    if (!container) return;

    if (section === 'incarnons') {
        const total = container.querySelectorAll('.mod-item').length;
        const acquired = container.querySelectorAll('input[data-role="acquired"]:checked').length;
        const installed = container.querySelectorAll('input[data-role="installed"]:checked').length;
        const pct = total === 0 ? 0 : Math.round(((acquired + installed) / (total * 2)) * 100);
        document.getElementById('progress-text-incarnons').textContent =
            `Acquired: ${acquired}/${total} • Installed: ${installed}/${total} (${pct}%)`;
        document.getElementById('progress-bar-incarnons').style.width = `${pct}%`;
        return;
    }
    if (section === 'weekly') {
        // Count standard weekly items only (exclude Special Timers section)
        const items = Array.from(container.querySelectorAll('section.category:not([data-timer-group="special"]) .mod-item'));
        const total = items.length;
        const usedPulses = getPulseUsed();
        let checked = 0;
        items.forEach(item => {
            if (item.dataset.pulseGroup === 'netracells') {
                if (usedPulses >= MAX_SEARCH_PULSES) checked++;
            } else {
                const cbs = Array.from(item.querySelectorAll('input[type="checkbox"]'));
                if (cbs.length > 0 && cbs.every(cb => cb.checked)) checked++;
            }
        });
        const pct = total === 0 ? 0 : Math.round((checked / total) * 100);
        document.getElementById('progress-text-weekly').textContent =
            `${checked} / ${total} (${pct}%) • Pulses: ${usedPulses}/${MAX_SEARCH_PULSES}`;
        document.getElementById('progress-bar-weekly').style.width = `${pct}%`;
        return;
    }
    const total = container.querySelectorAll('input[type="checkbox"]').length;
    const checked = container.querySelectorAll('input[type="checkbox"]:checked').length;
    const pct = total === 0 ? 0 : Math.round((checked / total) * 100);
    document.getElementById(`progress-text-${section}`).textContent = `${checked} / ${total} (${pct}%)`;
    document.getElementById(`progress-bar-${section}`).style.width = `${pct}%`;
}

function updateAllProgress() {
    ['mods', 'daily', 'weekly', 'incarnons'].forEach(updateSectionProgress);
}

function toggleHide(section) {
    hideState[section] = !hideState[section];
    const btn = document.getElementById(`hide-btn-${section}`);
    btn.textContent = hideState[section] ? 'Show Completed' : 'Hide Completed';

    const container = document.getElementById(`tab-${section}`);
    const usedPulses = section === 'weekly' ? getPulseUsed() : 0;
    container.querySelectorAll('.mod-item').forEach(item => {
        let isDone;
        if (item.dataset.pulseGroup === 'netracells') {
            isDone = usedPulses >= MAX_SEARCH_PULSES;
        } else {
            const cbs = Array.from(item.querySelectorAll('input[type="checkbox"]'));
            isDone = cbs.length > 0 && cbs.every(cb => cb.checked);
        }
        item.style.display = (hideState[section] && isDone) ? 'none' : 'flex';
    });
}

function resetSection(section, confirmMsg) {
    if (!confirm(confirmMsg)) return;
    const container = document.getElementById(`tab-${section}`);
    const selector = section === 'weekly'
        ? 'section.category:not([data-timer-group="special"]) input[type="checkbox"]'
        : 'input[type="checkbox"]';

    container.querySelectorAll(selector).forEach(cb => {
        cb.checked = false;
        cb.disabled = false;
        const item = cb.closest('.mod-item');
        if (item) {
            item.classList.remove('checked', 'pulse-disabled');
            item.style.display = 'flex';
        }
    });
    hideState[section] = false;
    document.getElementById(`hide-btn-${section}`).textContent = 'Hide Completed';
    if (section === 'weekly') {
        updateSearchPulses();
        updateHexCalendar();
        updateIcebind();
    }
    saveState();
    updateSectionProgress(section);
}

function resetSpecialTimers() {
    if (!confirm('Reset all Special Timers (Baro, 4-Day Shops, Resurgence & Events)?')) return;
    const section = document.querySelector('#tab-weekly section[data-timer-group="special"]');
    if (!section) return;
    section.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
        const item = cb.closest('.mod-item');
        if (item) {
            item.classList.remove('checked');
            item.style.display = 'flex';
        }
    });
    saveState();
}

// ==================== WARFRAMES ARSENAL & FOUNDRY TRACKER ====================
function wfSaveState() {
    localStorage.setItem(WF_STORAGE_KEY, JSON.stringify(wfUserState));
    wfUpdateStats();
}

function wfGetFrameState(name) {
    if (!wfUserState[name] || typeof wfUserState[name] !== 'object') {
        wfUserState[name] = { base: false, prime: false, parts: {} };
    }
    if (!wfUserState[name].parts || typeof wfUserState[name].parts !== 'object') {
        wfUserState[name].parts = {};
    }
    return wfUserState[name];
}

function wfSyncDynamicCounts() {
    const totalFrames = WARFRAMES.length;
    const tabBtn = document.getElementById('tab-btn-warframes');
    if (tabBtn) tabBtn.textContent = `Warframes (${totalFrames})`;

    const allFilterBtn = document.querySelector('#wf-filter-buttons [data-filter="all"]');
    if (allFilterBtn) allFilterBtn.textContent = `All (${totalFrames})`;

    const headerTitle = document.getElementById('wf-header-title');
    if (headerTitle) headerTitle.textContent = `Warframe Arsenal & Foundry (Update 45: Tau • ${totalFrames} Frames)`;
}

function wfUpdateStats() {
    let baseCount = 0;
    let primeCount = 0;
    let readyCount = 0;
    const totalPrimes = WARFRAMES.filter(w => w.hasPrime).length;

    WARFRAMES.forEach(wf => {
        const st = wfGetFrameState(wf.name);
        if (st.base) baseCount++;
        if (wf.hasPrime && st.prime) primeCount++;
        const partKeys = Object.keys(wf.parts);
        const allParts = partKeys.length > 0 && partKeys.every(k => st.parts[k]);
        if (allParts && !st.base) readyCount++;
    });

    document.getElementById('wf-stat-base').textContent = `${baseCount} / ${WARFRAMES.length}`;
    document.getElementById('wf-stat-prime').textContent = `${primeCount} / ${totalPrimes}`;
    document.getElementById('wf-stat-ready').textContent = readyCount;
}

function wfMatchesFilters(wf, st) {
    const partKeys = Object.keys(wf.parts);
    const hasAllParts = partKeys.length > 0 && partKeys.every(k => st.parts[k]);
    const statusLower = wf.primeStatus.toLowerCase();

    if (wfCurrentFilter === 'missing-base' && st.base) return false;
    if (wfCurrentFilter === 'missing-prime' && (!wf.hasPrime || st.prime)) return false;
    if (wfCurrentFilter === 'active-prime' && !statusLower.includes('active')) return false;
    if (wfCurrentFilter === 'prime-legends' && !statusLower.includes('prime legends')) return false;
    if (wfCurrentFilter === 'parts-ready' && !hasAllParts) return false;
    if (wfCurrentFilter === 'completed' && !(st.base && (!wf.hasPrime || st.prime))) return false;

    const q = wfSearchQuery.toLowerCase().trim();
    if (q) {
        const searchableText = [
            wf.name,
            wf.primeStatus,
            ...Object.values(wf.parts),
            ...Object.values(wf.primeParts || {}),
            ...wf.resources.map(r => r.name + ' ' + r.loc)
        ].join(' ').toLowerCase();
        if (!searchableText.includes(q)) return false;
    }
    return true;
}

function wfBuildCardElement(wf) {
    const st = wfGetFrameState(wf.name);
    const partKeys = Object.keys(wf.parts);
    const card = document.createElement('div');
    const statusLower = wf.primeStatus.toLowerCase();

    let cardClass = 'wf-card';
    if (st.base && (!wf.hasPrime || st.prime)) cardClass += ' owned-both';
    else if (st.base) cardClass += ' owned-base-only';
    if (wfCollapsedFrames.has(wf.name)) cardClass += ' collapsed';
    card.className = cardClass;
    card.dataset.frameName = wf.name;

    let primeBadgeClass = 'wf-prime-none';
    if (statusLower.includes('prime legends')) primeBadgeClass = 'wf-prime-legends';
    else if (statusLower.includes('active')) primeBadgeClass = 'wf-prime-active';
    else if (wf.hasPrime) primeBadgeClass = 'wf-prime-vaulted';

    const partsHTML = partKeys.map(partKey => {
        const isChecked = !!st.parts[partKey];
        const baseDrop = wf.parts[partKey];
        const primeDrop = (wf.primeParts && wf.primeParts[partKey]) ? wf.primeParts[partKey] : '';
        return `
            <label class="wf-part-chip ${isChecked ? 'has-part' : ''}"
                   data-wf-tt-title="${escapeHtml(wf.name)} — ${escapeHtml(partKey)}"
                   data-wf-tt-body="<strong>Base Drop:</strong> ${escapeHtml(baseDrop)}"
                   data-wf-tt-sub="${primeDrop ? '<strong>Prime Relic:</strong> ' + escapeHtml(primeDrop) : ''}">
                <input type="checkbox" ${isChecked ? 'checked' : ''} data-frame="${escapeHtml(wf.name)}" data-part="${escapeHtml(partKey)}">
                <span class="wf-part-name">${escapeHtml(partKey)}</span>
                <span class="wf-info-dot">&#9432;</span>
            </label>
        `;
    }).join('');

    const resourcesHTML = wf.resources.map(res => `
        <span class="wf-res-pill"
              data-wf-tt-title="${escapeHtml(res.name)}"
              data-wf-tt-body="<strong>Where to Farm:</strong> ${escapeHtml(res.loc)}"
              data-wf-tt-sub="">
            ${escapeHtml(res.name)}
        </span>
    `).join('');

    card.innerHTML = `
        <div class="wf-card-header">
            <div>
                <div class="wf-frame-title">${escapeHtml(wf.name)}</div>
                <span class="wf-prime-tag ${primeBadgeClass}">${escapeHtml(wf.primeStatus)}</span>
            </div>
            <div class="wf-ownership-toggles">
                <label class="wf-toggle-label ${st.base ? 'checked-base' : ''}">
                    <input type="checkbox" ${st.base ? 'checked' : ''} data-frame="${escapeHtml(wf.name)}" data-own="base">
                    Base
                </label>
                <label class="wf-toggle-label prime-toggle ${!wf.hasPrime ? 'disabled' : (st.prime ? 'checked-prime' : '')}">
                    <input type="checkbox" ${!wf.hasPrime ? 'disabled' : ''} ${st.prime ? 'checked' : ''} data-frame="${escapeHtml(wf.name)}" data-own="prime">
                    Prime
                </label>
            </div>
        </div>

        <div>
            <div class="wf-section-label">
                <span>Blueprints &amp; Parts (Hover for Drop Source)</span>
                <span class="wf-parts-count">${partKeys.filter(k => st.parts[k]).length}/${partKeys.length}</span>
            </div>
            <div class="wf-parts-grid">
                ${partsHTML}
            </div>
        </div>

        <div>
            <div class="wf-section-label">
                <span>Total Crafting Resources (Hover for Farm Location)</span>
            </div>
            <div class="wf-resources-list">
                ${resourcesHTML}
            </div>
        </div>
    `;

    return card;
}

function wfUpdateCardInPlace(card, wf) {
    const st = wfGetFrameState(wf.name);
    if (!wfMatchesFilters(wf, st)) {
        card.remove();
        return;
    }

    card.classList.toggle('owned-both', st.base && (!wf.hasPrime || st.prime));
    card.classList.toggle('owned-base-only', st.base && wf.hasPrime && !st.prime);

    const baseLabel = card.querySelector('input[data-own="base"]')?.closest('.wf-toggle-label');
    if (baseLabel) baseLabel.classList.toggle('checked-base', !!st.base);

    const primeLabel = card.querySelector('input[data-own="prime"]')?.closest('.wf-toggle-label');
    if (primeLabel && wf.hasPrime) primeLabel.classList.toggle('checked-prime', !!st.prime);

    const partKeys = Object.keys(wf.parts);
    card.querySelectorAll('input[data-part]').forEach(cb => {
        const chip = cb.closest('.wf-part-chip');
        if (chip) chip.classList.toggle('has-part', cb.checked);
    });

    const countEl = card.querySelector('.wf-parts-count');
    if (countEl) {
        countEl.textContent = `${partKeys.filter(k => st.parts[k]).length}/${partKeys.length}`;
    }
}

function wfRenderGrid() {
    const grid = document.getElementById('warframe-grid');
    if (!grid) return;
    const frag = document.createDocumentFragment();

    WARFRAMES.forEach(wf => {
        const st = wfGetFrameState(wf.name);
        if (!wfMatchesFilters(wf, st)) return;
        frag.appendChild(wfBuildCardElement(wf));
    });

    grid.innerHTML = '';
    grid.appendChild(frag);
}

function initWarframesTracker() {
    const grid = document.getElementById('warframe-grid');
    if (!grid) return;

    wfSyncDynamicCounts();

    grid.addEventListener('change', (e) => {
        const target = e.target;
        if (target.tagName !== 'INPUT') return;

        const frameName = target.dataset.frame;
        const wf = WARFRAMES.find(w => w.name === frameName);
        if (!wf) return;

        const st = wfGetFrameState(frameName);
        if (target.dataset.own === 'base') {
            st.base = target.checked;
        } else if (target.dataset.own === 'prime') {
            st.prime = target.checked;
        } else if (target.dataset.part) {
            st.parts[target.dataset.part] = target.checked;
        }

        wfSaveState();
        const card = target.closest('.wf-card');
        if (card) {
            wfUpdateCardInPlace(card, wf);
        } else {
            wfRenderGrid();
        }
    });

    document.getElementById('wf-filter-buttons').addEventListener('click', (e) => {
        if (!e.target.classList.contains('wf-filter-btn')) return;
        document.querySelectorAll('.wf-filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        wfCurrentFilter = e.target.dataset.filter;
        wfRenderGrid();
        updateCollapseAllBtn();
    });

    document.getElementById('wf-search-box').addEventListener('input', (e) => {
        wfSearchQuery = e.target.value;
        wfRenderGrid();
        updateCollapseAllBtn();
    });

    const wfTooltip = document.getElementById('wf-tooltip');
    const wfTtTitle = document.getElementById('wf-tt-title');
    const wfTtBody = document.getElementById('wf-tt-body');
    const wfTtSub = document.getElementById('wf-tt-sub');

    grid.addEventListener('mouseover', (e) => {
        const el = e.target.closest('[data-wf-tt-title]');
        if (!el) return;

        wfTtTitle.textContent = el.dataset.wfTtTitle;
        wfTtBody.innerHTML = el.dataset.wfTtBody;
        if (el.dataset.wfTtSub) {
            wfTtSub.innerHTML = el.dataset.wfTtSub;
            wfTtSub.style.display = 'block';
        } else {
            wfTtSub.style.display = 'none';
        }
        wfTooltip.style.display = 'block';
    });

    grid.addEventListener('mousemove', (e) => {
        if (wfTooltip.style.display !== 'block') return;
        const pad = 14;
        let x = e.clientX + pad;
        let y = e.clientY + pad;

        const rect = wfTooltip.getBoundingClientRect();
        if (x + rect.width > window.innerWidth - 10) {
            x = e.clientX - rect.width - pad;
        }
        if (y + rect.height > window.innerHeight - 10) {
            y = e.clientY - rect.height - pad;
        }

        wfTooltip.style.left = `${Math.max(10, x)}px`;
        wfTooltip.style.top = `${Math.max(10, y)}px`;
    });

    grid.addEventListener('mouseout', (e) => {
        const el = e.target.closest('[data-wf-tt-title]');
        if (el && !el.contains(e.relatedTarget)) {
            wfTooltip.style.display = 'none';
        }
    });

    grid.addEventListener('click', (e) => {
        const header = e.target.closest('.wf-card-header');
        if (!header || e.target.closest('.wf-ownership-toggles')) return;
        const card = header.closest('.wf-card');
        if (!card) return;
        const collapsed = card.classList.toggle('collapsed');
        const name = card.dataset.frameName;
        if (collapsed) wfCollapsedFrames.add(name);
        else wfCollapsedFrames.delete(name);
        saveCollapsedState();
        updateCollapseAllBtn();
    });

    wfUpdateStats();
    wfRenderGrid();
}

// ==================== COLLAPSIBLE SECTIONS ====================
function saveCollapsedState() {
    localStorage.setItem(COLLAPSED_STORAGE_KEY, JSON.stringify({
        sections: Array.from(collapsedSections),
        warframes: Array.from(wfCollapsedFrames)
    }));
}

function getCategoryCollapseKey(categoryEl) {
    const tab = categoryEl.closest('.tab-content');
    const tabId = tab ? tab.id : 'global';
    const titleEl = categoryEl.querySelector('.category-title');
    if (!titleEl) return null;
    const rawTitle = (titleEl.childNodes[0] && titleEl.childNodes[0].nodeType === 3)
        ? titleEl.childNodes[0].textContent.trim()
        : titleEl.textContent.replace(/\bCurrent\b/i, '').trim();
    return `${tabId}::${rawTitle}`;
}

function applyCollapsedSections(root) {
    const scope = root || document;
    scope.querySelectorAll('.category').forEach(cat => {
        const key = getCategoryCollapseKey(cat);
        if (key && collapsedSections.has(key)) {
            cat.classList.add('collapsed');
        }
    });
}

function getActiveSections() {
    const activeTab = document.querySelector('.tab-content.active');
    if (!activeTab) return [];
    if (activeTab.id === 'tab-warframes') {
        return Array.from(activeTab.querySelectorAll('.wf-card'));
    }
    return Array.from(activeTab.querySelectorAll('.category'));
}

function updateCollapseAllBtn() {
    const btn = document.getElementById('collapse-all-btn');
    if (!btn) return;
    const sections = getActiveSections();
    const allCollapsed = sections.length > 0 && sections.every(s => s.classList.contains('collapsed'));
    btn.textContent = allCollapsed ? 'Expand All' : 'Collapse All';
}

function toggleCollapseAll() {
    const sections = getActiveSections();
    if (sections.length === 0) return;
    const shouldCollapse = !sections.every(s => s.classList.contains('collapsed'));
    sections.forEach(s => {
        s.classList.toggle('collapsed', shouldCollapse);
        if (s.classList.contains('wf-card') && s.dataset.frameName) {
            if (shouldCollapse) wfCollapsedFrames.add(s.dataset.frameName);
            else wfCollapsedFrames.delete(s.dataset.frameName);
        } else if (s.classList.contains('category')) {
            const key = getCategoryCollapseKey(s);
            if (key) {
                if (shouldCollapse) collapsedSections.add(key);
                else collapsedSections.delete(key);
            }
        }
    });
    saveCollapsedState();
    updateCollapseAllBtn();
}

function initCollapsibles() {
    applyCollapsedSections(document);
    document.addEventListener('click', (e) => {
        const header = e.target.closest('.category-header');
        if (!header) return;
        const category = header.closest('.category');
        if (!category) return;
        const collapsed = category.classList.toggle('collapsed');
        const key = getCategoryCollapseKey(category);
        if (key) {
            if (collapsed) collapsedSections.add(key);
            else collapsedSections.delete(key);
            saveCollapsedState();
        }
        updateCollapseAllBtn();
    });
    updateCollapseAllBtn();
}

// ==================== SYNDICATES & REPUTATION TRACKER ====================
function loadSyndicateState() {
    const saved = safeParseJson(localStorage.getItem(SYNDICATES_STORAGE_KEY), {});
    syndicateState = {};
    ALL_SYNDICATES.forEach(s => {
        const entry = saved[s.id];
        syndicateState[s.id] = {
            rank: (entry && typeof entry.rank === 'number') ? entry.rank : (s.defaultRank ?? 0),
            standing: (entry && typeof entry.standing === 'number') ? entry.standing : 0
        };
    });
}

function saveSyndicateState() {
    localStorage.setItem(SYNDICATES_STORAGE_KEY, JSON.stringify(syndicateState));
}

function getSyndicateCap(syn, rank) {
    if (syn.noStanding) return 0;
    if (syn.fixedCap) return syn.fixedCap;
    return RANK_STANDING_CAPS[String(rank)] || 0;
}

function formatCompactStanding(n) {
    if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
    return String(n);
}

function renderSyndicates() {
    const container = document.getElementById('syndicates-container');
    if (!container) return;

    container.innerHTML = SYNDICATE_GROUPS.map(group => {
        const rows = group.items.map(syn => {
            const st = syndicateState[syn.id];
            const isMax = !syn.noRank && st.rank >= syn.maxRank;
            const cap = getSyndicateCap(syn, st.rank);
            const pct = cap > 0 ? Math.min(100, Math.round((st.standing / cap) * 100)) : (isMax ? 100 : 0);

            let rankControl = '';
            if (!syn.noRank) {
                const options = [];
                for (let r = syn.minRank; r <= syn.maxRank; r++) {
                    const label = r === syn.maxRank ? `Rank ${r} (Max)` : `Rank ${r}`;
                    options.push(`<option value="${r}"${st.rank === r ? ' selected' : ''}>${label}</option>`);
                }
                rankControl = `
                    <select class="syn-rank-select" onchange="onSyndicateRankChange('${syn.id}', this.value)">
                        ${options.join('')}
                    </select>
                `;
            }

            let standingControl = '';
            if (!syn.noStanding) {
                standingControl = `
                    <div class="syn-standing-wrap">
                        <div class="syn-standing-row">
                            <input type="number" class="syn-standing-input" min="0" max="${cap}" step="100"
                                   value="${st.standing}"
                                   onchange="onSyndicateStandingChange('${syn.id}', this.value)">
                            <span>/ ${cap.toLocaleString()}</span>
                        </div>
                        <div class="syn-bar-bg">
                            <div class="syn-bar-fill" style="width: ${pct}%"></div>
                        </div>
                    </div>
                `;
            }

            const statusBadge = isMax
                ? '<span class="rep-rank-badge is-max">Max Rank</span>'
                : (!syn.noRank ? `<span class="rep-rank-badge">Rank ${st.rank} / ${syn.maxRank}</span>` : '');

            return `
                <li class="syn-row${isMax ? ' is-max' : ''}">
                    <div class="syn-info">
                        <div class="syn-name-row">
                            <span class="syn-name">${escapeHtml(syn.name)}</span>
                            ${statusBadge}
                        </div>
                        <span class="syn-loc">${escapeHtml(syn.loc)}</span>
                    </div>
                    <div class="syn-controls">
                        ${rankControl}
                        ${standingControl}
                    </div>
                </li>
            `;
        }).join('');

        return `
            <section class="category">
                <div class="category-header">
                    <h2 class="category-title">${escapeHtml(group.title)}</h2>
                    <span class="category-source">${escapeHtml(group.source)}</span>
                </div>
                <ul class="mod-list">
                    ${rows}
                </ul>
            </section>
        `;
    }).join('');

    applyCollapsedSections(container);
    updateSyndicateSummary();
    updateDailyRepBadges();
}

function updateSyndicateSummary() {
    const rankable = ALL_SYNDICATES.filter(s => !s.noRank && !s.isRelay);
    const maxed = rankable.filter(s => syndicateState[s.id].rank >= s.maxRank).length;
    const relayMaxed = ALL_SYNDICATES.filter(s => s.isRelay && syndicateState[s.id].rank >= s.maxRank).length;
    const pct = rankable.length === 0 ? 0 : Math.round((maxed / rankable.length) * 100);
    const textEl = document.getElementById('progress-text-syndicates');
    const barEl = document.getElementById('progress-bar-syndicates');
    if (textEl) textEl.textContent = `${maxed} / ${rankable.length} Hub Max Rank (${pct}%) • Relay Maxed: ${relayMaxed}`;
    if (barEl) barEl.style.width = `${pct}%`;
}

function updateDailyRepBadges() {
    document.querySelectorAll('[data-rep-badge]').forEach(badge => {
        const key = badge.dataset.repBadge;
        badge.className = 'rep-rank-badge';

        if (key === 'relay') {
            const relays = ALL_SYNDICATES.filter(s => s.isRelay);
            const maxed = relays.filter(s => syndicateState[s.id].rank >= s.maxRank);
            const positive = relays.filter(s => syndicateState[s.id].rank > 0);
            if (maxed.length > 0) {
                badge.textContent = `${maxed.length} Maxed`;
                badge.classList.add('is-max');
            } else if (positive.length > 0) {
                badge.textContent = `${positive.length} Active`;
            } else {
                badge.textContent = 'Set in Syndicates';
            }
            return;
        }

        const syn = ALL_SYNDICATES.find(s => s.id === key);
        if (!syn) return;
        const st = syndicateState[syn.id];

        if (syn.noRank) {
            const cap = getSyndicateCap(syn, 0);
            badge.textContent = `${formatCompactStanding(st.standing)} / ${formatCompactStanding(cap)}`;
            if (st.standing >= cap) badge.classList.add('is-max');
            return;
        }

        if (st.rank >= syn.maxRank) {
            badge.textContent = `Rank ${st.rank} (Max)`;
            badge.classList.add('is-max');
        } else {
            const cap = getSyndicateCap(syn, st.rank);
            const standingPart = (!syn.noStanding && st.standing > 0)
                ? ` • ${formatCompactStanding(st.standing)}/${formatCompactStanding(cap)}`
                : '';
            badge.textContent = `Rank ${st.rank}/${syn.maxRank}${standingPart}`;
        }
    });
}

function onSyndicateRankChange(id, value) {
    const syn = ALL_SYNDICATES.find(s => s.id === id);
    if (!syn) return;
    const rank = parseInt(value, 10);
    const cap = getSyndicateCap(syn, rank);
    syndicateState[id].rank = rank;
    if (cap > 0 && syndicateState[id].standing > cap) {
        syndicateState[id].standing = cap;
    }
    saveSyndicateState();
    renderSyndicates();
}

function onSyndicateStandingChange(id, value) {
    const syn = ALL_SYNDICATES.find(s => s.id === id);
    if (!syn) return;
    const cap = getSyndicateCap(syn, syndicateState[id].rank);
    const num = Math.max(0, Math.min(cap, parseInt(value, 10) || 0));
    syndicateState[id].standing = num;
    saveSyndicateState();
    renderSyndicates();
}

function resetSyndicates() {
    if (!confirm('Reset all Syndicate ranks and standing progress?')) return;
    localStorage.removeItem(SYNDICATES_STORAGE_KEY);
    loadSyndicateState();
    renderSyndicates();
}

// ==================== UNIFIED BACKUP / RESTORE MODAL ====================
function buildFullBackupPayload() {
    return {
        version: 4,
        exportedAt: new Date().toISOString(),
        checklists: getChecklistStateObject(),
        warframes: wfUserState,
        syndicates: syndicateState,
        builds: typeof savedBuilds !== 'undefined' ? savedBuilds : []
    };
}

function setBackupStatus(message, type) {
    const statusEl = document.getElementById('backup-status');
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = 'modal-status' + (type ? ` ${type}` : '');
}

function openBackupModal() {
    const modal = document.getElementById('backup-modal');
    const textarea = document.getElementById('backup-textarea');
    if (!modal || !textarea) return;
    textarea.value = JSON.stringify(buildFullBackupPayload(), null, 2);
    setBackupStatus('Full backup generated (Essential Mods, Daily, Weekly, Incarnons, Syndicates & Warframes).', '');
    modal.classList.add('open');
}

function closeBackupModal() {
    const modal = document.getElementById('backup-modal');
    if (modal) modal.classList.remove('open');
}

function copyBackupJson() {
    const textarea = document.getElementById('backup-textarea');
    if (!textarea) return;
    const text = textarea.value;

    const fallbackCopy = () => {
        textarea.focus();
        textarea.select();
        try {
            const ok = document.execCommand('copy');
            if (ok) {
                setBackupStatus('Backup JSON copied to clipboard!', 'success');
            } else {
                setBackupStatus('Clipboard blocked by browser. Press Ctrl+C while the JSON is selected, or use Download .json.', 'error');
            }
        } catch {
            setBackupStatus('Clipboard unavailable. Press Ctrl+C while selected, or use Download .json.', 'error');
        }
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text)
            .then(() => setBackupStatus('Backup JSON copied to clipboard!', 'success'))
            .catch(fallbackCopy);
    } else {
        fallbackCopy();
    }
}

function downloadBackupFile() {
    const json = JSON.stringify(buildFullBackupPayload(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `warframe-tracker-backup-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setBackupStatus(`Downloaded warframe-tracker-backup-${dateStamp}.json`, 'success');
}

function applyBackupJson(raw) {
    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch {
        setBackupStatus('Invalid JSON format. Please check the pasted text or file.', 'error');
        return;
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        setBackupStatus('Invalid backup structure (expected a JSON object).', 'error');
        return;
    }

    // Unified v3+ backup format
    if (parsed.checklists || parsed.warframes || parsed.syndicates) {
        if (parsed.checklists && typeof parsed.checklists === 'object') {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed.checklists));
            loadState();
        }
        if (parsed.warframes && typeof parsed.warframes === 'object') {
            wfUserState = parsed.warframes;
            wfSaveState();
            wfRenderGrid();
        }
        if (parsed.syndicates && typeof parsed.syndicates === 'object') {
            localStorage.setItem(SYNDICATES_STORAGE_KEY, JSON.stringify(parsed.syndicates));
            loadSyndicateState();
            renderSyndicates();
        }
        if (Array.isArray(parsed.builds) && typeof saveBuildsState === 'function') {
            localStorage.setItem(BUILDS_STORAGE_KEY, JSON.stringify(parsed.builds));
            loadBuildsState();
            renderBuildsTab();
        }
        setBackupStatus('Full tracker progress imported successfully!', 'success');
        return;
    }

    // Backwards-compatible legacy Warframes-only JSON format
    const sampleKeys = Object.keys(parsed);
    const looksLikeLegacyWf = sampleKeys.length === 0 || sampleKeys.some(k => {
        const v = parsed[k];
        return v && typeof v === 'object' && ('base' in v || 'prime' in v || 'parts' in v);
    });
    if (looksLikeLegacyWf) {
        wfUserState = parsed;
        wfSaveState();
        wfRenderGrid();
        setBackupStatus('Legacy Warframes-only backup imported successfully!', 'success');
        return;
    }

    setBackupStatus('Unrecognized JSON format. Could not find tracker data.', 'error');
}

function initBackupModal() {
    const modal = document.getElementById('backup-modal');
    if (!modal) return;

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeBackupModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeBackupModal();
        }
    });

    const fileInput = document.getElementById('backup-file-input');
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                const text = String(reader.result || '');
                document.getElementById('backup-textarea').value = text;
                applyBackupJson(text);
            };
            reader.onerror = () => setBackupStatus('Failed to read file.', 'error');
            reader.readAsText(file);
            fileInput.value = '';
        });
    }
}

function importBackupFromTextarea() {
    const textarea = document.getElementById('backup-textarea');
    if (!textarea || !textarea.value.trim()) {
        setBackupStatus('Paste backup JSON into the box first, or load a .json file.', 'error');
        return;
    }
    applyBackupJson(textarea.value.trim());
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    renderIncarnons();
    loadSyndicateState();
    renderSyndicates();
    loadState();
    attachTooltips();
    initWarframesTracker();
    if (typeof initBuildsTab === 'function') {
        initBuildsTab();
    }
    initCollapsibles();
    initBackupModal();
    if (typeof initAlecaFrameSync === 'function') {
        initAlecaFrameSync();
    }
});
