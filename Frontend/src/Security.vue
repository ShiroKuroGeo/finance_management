<template>
    <div class="content">
        <div class="d-flex align-items-center justify-content-between mb-4 fade-up">
            <div>
                <h1 style="font-family:'Syne',sans-serif;font-size:1.6rem;font-weight:800;margin:0;line-height:1.1">Security Center</h1>
                <p style="color:var(--muted);font-size:.72rem;margin-top:.3rem">Monitor threats, manage access, and harden your workspace.</p>
            </div>
        </div>
        <div class="row g-3 mb-4">
            <div class="col-lg-4 fade-up d1 h-100">
                <div class="score-card scan-wrap">
                    <div class="scanline"></div>
                    <div style="font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin-bottom:.4rem">Security Score</div>
                    <div class="score-number" id="scoreNum">{{ totalPercentage }}%</div>
                    <div class="score-label">out of 100</div>
                    <div class="score-status" :style="{
                        color: `var(--accent${totalPercentage >= 50 ? '2' : '3'})`,
                        background: `rgba(${totalPercentage >= 50 ? '25, 225, 25' : '225, 25, 25'}, .1)`
                    }">
                        <i class="bi" :class="totalPercentage >= 50 ? 'bi-patch-check-fill' : 'bi-shield-x'"></i>
                        {{ totalPercentage >= 50 ? 'Good Standing' : 'Bad Standing' }}
                    </div>

                    <div class="threat-bar-wrap mt-2">
                        <div class="threat-lbl">
                            <span>Auth Strength</span>
                            <span style="color:var(--accent4)">{{ totalPercentage }}%</span>
                        </div>
                        <div class="threat-bar-track">
                            <div class="threat-bar-fill" :style="'width: ' + totalPercentage + '%; background:var(--accent' + (totalPercentage >= 50 ? '2' : '3') + ')'"></div>
                        </div>
                    </div>
                    <div class="threat-bar-wrap mt-2">
                        <div class="threat-lbl">
                            <span>Hide Balance </span>
                            <span :style="'color: var(--accent' + (balanceHide ? '2' : '3') + ')'">
                                {{ balanceHide ? 'Good' : 'Bad' }}
                            </span>
                        </div>
                        <div class="threat-bar-track">
                            <div class="threat-bar-fill" :style="'width: 100%; background: var(--accent' + (balanceHide ? '2' : '3') + ')'"></div>
                        </div>
                    </div>
                    <div class="threat-bar-wrap mt-2">
                        <div class="threat-lbl">
                            <span>Auto Session Timeout</span>
                            <span :style="'color: var(--accent' + (session ? '2' : '3') + ')'">{{ session ? 'Good' : 'Bad' }}</span>
                        </div>
                        <div class="threat-bar-track">
                            <div class="threat-bar-fill" :style="'width: 100%; background: var(--accent' + (session ? '2' : '3') + ')'"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-8 ">
                <div class="row g-3 h-100">
                    <div class="col-6 fade-up d2">
                        <div class="stat-card">
                            <div class="stat-icon" style="background:rgba(255,77,109,.1);color:var(--accent3)"><i class="bi bi-exclamation-triangle-fill"></i></div>
                            <div class="stat-val" style="color:var(--accent3)">{{ totalThreats }}</div>
                            <div class="stat-desc">Active Threats Detected</div>
                            <div class="stat-trend" style="color:var(--accent3)"><i class="bi bi-arrow-up-right"></i>+3 since yesterday</div>
                        </div>
                    </div>
                    <div class="col-6 fade-up d3">
                        <div class="stat-card">
                            <div class="stat-icon" style="background:rgba(232,255,71,.1);color:var(--accent)"><i class="bi bi-shield-lock-fill"></i></div>
                            <div class="stat-val" style="color:var(--accent)">{{ totalOfLogs }}</div>
                            <div class="stat-desc">Total Log</div>
                            <div class="stat-trend" style="color:var(--accent2)"><i class="bi bi-arrow-down-right"></i>−12% vs avg</div>
                        </div>
                    </div>
                    <div class="col-6 fade-up d4">
                        <div class="stat-card">
                            <div class="stat-icon" style="background:rgba(61,255,192,.1);color:var(--accent2)"><i class="bi bi-key-fill"></i></div>
                            <div class="stat-val" style="color:var(--accent2)">{{ totalOfLoginAttempts }}</div>
                            <div class="stat-desc">Total of Login Attempts</div>
                            <div class="stat-trend" style="color:var(--muted)"><i class="bi bi-dash"></i>No change</div>
                        </div>
                    </div>
                    <div class="col-6 fade-up d5">
                        <div class="stat-card">
                            <div class="text-white d-flex justify-content-center align-items-center h-100">
                                <h1>No data</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="row g-3 mb-4">
            <div class="col-lg-8 fade-up d2">
                <div class="panel h-100">
                    <div class="panel-title">
                        Security Event Log
                        <a class="panel-title-action" href="#">Full Log →</a>
                    </div>
                    <div class="log-row log-head">
                        <span>Time</span><span>Event</span><span>Source IP</span><span>Result</span>
                    </div>
                    <div class="overflow">
                        <div class="log-row" v-for="value in logs" :key="value">
                            <span class="log-time">{{ value.created_at }}</span>
                            <span class="log-event">{{ value.description }}</span>
                            <span class="log-ip">{{ value.description }}</span>
                            <span style="width: 1002px;">
                                <span class="threat-badge text-capitalize" :class="value.status == 'success' ? 'badge-low' : 'badge-critical'" style="font-size:.58rem;">
                                    {{ value.status }}
                                </span>
                            </span>
                        </div>
                    </div>

                </div>
            </div>
            <div class="col-lg-4 fade-up d3">
                <div class="panel h-100" style="height: 100%;">
                    <div class="panel-title">Security Settings</div>
                    <div class="d-flex justify-content-between align-items-center py-2 border-bottom" style="border-color:rgba(30,34,48,.6)!important">
                        <div class="info-block">
                            <div style="font-size:.74rem;color:var(--text)">Hide Balance</div>
                            <div style="font-size:.6rem;color:var(--muted)">Means all money-related information is hidden.</div>
                        </div>

                        <div class="form-check form-switch mb-0">
                            <input class="form-check-input" v-model="security.isBalanceVisible" @click="security.toggleBalanceVisibility" type="checkbox" checked style="cursor: pointer" />
                        </div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center py-2">
                        <div>
                            <div style="font-size:.74rem;color:var(--text)">Auto Session Timeout</div>
                            <div style="font-size:.6rem;color:var(--muted)">Logout after 1 minute of idle</div>
                        </div>
                        <div class="form-check form-switch mb-0">
                            <input class="form-check-input" type="checkbox" v-model="security.isSessionTimeoutEnabled" @change="security.handleTimeoutToggle" style="cursor:pointer" />
                        </div>
                    </div>

                    <div class="p-3 rounded bottomness" style="background:rgba(255,77,109,.06);border:1px solid rgba(255,77,109,.2)">
                        <div style="font-size:.68rem;color:var(--accent3);font-weight:500;margin-bottom:.3rem"><i class="bi bi-exclamation-triangle-fill me-1"></i>Recommendation</div>
                        <div style="font-size:.63rem;color:var(--muted);line-height:1.6">Enable IP Allowlist to reduce your attack surface. 3 admin accounts currently have no IP restrictions.</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useSecurityStore } from './Stores/Security';

const security = useSecurityStore();
const balanceHide = security.isBalanceVisible;
const session = security.isSessionTimeoutEnabled;
const totalPercentage = ref(0);
const totalThreats = ref(0);
const totalOfLogs = ref(0);
const totalOfLoginAttempts = ref(0);


const totalSecurity = () => {
    const totalLogs = logs.value.length;

    const loginAttempts = logs.value.filter(dn => dn.description === 'Login Attempt').length;

    const allSuccess = logs.value.filter(dn => dn.status === 'success').length;

    const total = [
        { labels: 'Hide Balance', value: balanceHide ? 1 : 0 },
        { labels: 'Session', value: session ? 1 : 0 }
    ];

    const score = total.reduce((sum, item) => sum + item.value, 0) + allSuccess;

    const failedCount = totalLogs - allSuccess;
    totalThreats.value = totalLogs > 0 ? ((failedCount / totalLogs) * 100).toFixed(0) + '%' : '0%';

    totalOfLogs.value = totalLogs;
    totalOfLoginAttempts.value = loginAttempts;

    const maxScore = total.length + totalLogs;
    totalPercentage.value = (score / maxScore) * 100;
}

const logs = ref([
    {
        created_at: '00:41:09',
        description: 'Backup completed · S3',
        ip: '10.0.0.1',
        status: 'success',
    },
    {
        created_at: '04:41:09',
        description: 'Login Attempt',
        ip: '10.0.0.1',
        status: 'success',
    },
    {
        created_at: '04:41:09',
        description: 'Login Attempt',
        ip: '10.0.0.1',
        status: 'failed',
    },
]);

onMounted(() => {
    totalSecurity();
})
</script>

<style>
*,
*::before,
*::after {
    box-sizing: border-box;
}

body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Mono', monospace;
    min-height: 100vh;
    overflow-x: hidden;
}

/* ── Sidebar ── */
#sidebar {
    width: var(--sidebar-w);
    min-height: 100vh;
    background: var(--surface);
    border-right: 1px solid var(--border);
    position: fixed;
    top: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    z-index: 100;
    padding: 0 0 1.5rem;
    transition: transform .3s ease;
}

.brand {
    padding: 1.6rem 1.4rem 1.4rem;
    border-bottom: 1px solid var(--border);
    margin-bottom: .5rem;
}

.brand-name {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 1.35rem;
    letter-spacing: .08em;
    color: var(--accent);
    line-height: 1;
}

.brand-sub {
    font-size: .6rem;
    color: var(--muted);
    letter-spacing: .2em;
    text-transform: uppercase;
    margin-top: 2px;
}

.nav-label {
    font-size: .55rem;
    letter-spacing: .22em;
    text-transform: uppercase;
    color: var(--muted);
    padding: 1rem 1.4rem .3rem;
}

.nav-item {
    padding: .15rem .8rem;
}

.nav-link {
    color: var(--muted) !important;
    font-size: .78rem;
    letter-spacing: .04em;
    display: flex;
    align-items: center;
    gap: .65rem;
    padding: .55rem .7rem;
    border-radius: 8px;
    transition: all .2s;
    text-decoration: none;
}

.nav-link i {
    font-size: 1rem;
}

.nav-link:hover {
    background: var(--border);
    color: var(--text) !important;
}

.nav-link.active {
    background: rgba(232, 255, 71, .1);
    color: var(--accent) !important;
    font-weight: 500;
}

.nav-link .badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent3);
    margin-left: auto;
}

.sidebar-footer {
    margin-top: auto;
    padding: 0 1rem;
}

.user-card {
    background: var(--border);
    border-radius: 10px;
    padding: .75rem;
    display: flex;
    align-items: center;
    gap: .75rem;
}

.avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: .75rem;
    color: #000;
    flex-shrink: 0;
}

.user-name {
    font-size: .75rem;
    font-weight: 500;
    color: var(--text);
}

.user-role {
    font-size: .6rem;
    color: var(--muted);
}

/* ── Main ── */
#main {
    margin-left: var(--sidebar-w);
    min-height: 100vh;
}

.topbar {
    position: sticky;
    top: 0;
    background: rgba(10, 12, 16, .85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    padding: .9rem 2rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    z-index: 50;
}

.topbar-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: var(--text);
    flex: 1;
}

.search-box {
    background: var(--border);
    border: 1px solid transparent;
    border-radius: 8px;
    padding: .45rem .9rem;
    color: var(--text);
    font-family: 'DM Mono', monospace;
    font-size: .75rem;
    width: 200px;
    outline: none;
    transition: border .2s;
}

.search-box:focus {
    border-color: var(--accent);
}

.search-box::placeholder {
    color: var(--muted);
}

.topbar-btn {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: var(--border);
    border: none;
    color: var(--muted);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all .2s;
    font-size: .95rem;
    position: relative;
}

.topbar-btn:hover {
    background: var(--accent);
    color: #000;
}

.notif-dot {
    width: 7px;
    height: 7px;
    background: var(--accent3);
    border-radius: 50%;
    position: absolute;
    top: 6px;
    right: 6px;
    border: 1.5px solid var(--bg);
}

.content {
    padding: 2rem;
}

/* ── Security Score ── */
.score-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 2rem;
    position: relative;
    overflow: hidden;
}

.score-card::before {
    content: '';
    position: absolute;
    top: -60px;
    right: -60px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(232, 255, 71, .06), transparent 70%);
}

.score-number {
    font-family: 'Syne', sans-serif;
    font-size: 5rem;
    font-weight: 800;
    line-height: 1;
    color: var(--accent);
}

.score-label {
    font-size: .65rem;
    letter-spacing: .18em;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: .3rem;
}

.score-status {
    display: inline-flex;
    align-items: center;
    gap: .4rem;
    font-size: .68rem;
    padding: .3rem .8rem;
    border-radius: 20px;
    margin-top: .7rem;
}

.score-status i {
    font-size: .8rem;
}

/* ── Threat level bar ── */
.threat-bar-wrap {
    margin-top: 1.5rem;
}

.threat-bar-track {
    height: 8px;
    background: var(--border);
    border-radius: 8px;
    overflow: hidden;
    margin-top: .4rem;
}

.threat-bar-fill {
    height: 100%;
    border-radius: 8px;
    transition: width 1.2s cubic-bezier(.34, 1.1, .64, 1);
}

.threat-lbl {
    display: flex;
    justify-content: space-between;
    font-size: .62rem;
    color: var(--muted);
}

/* ── Stat cards ── */
.stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 1.3rem 1.4rem;
    height: 100%;
    transition: transform .2s, border-color .2s;
}

.stat-card:hover {
    transform: translateY(-3px);
    border-color: #2e3450;
}

.stat-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    margin-bottom: .9rem;
}

.stat-val {
    font-family: 'Syne', sans-serif;
    font-size: 1.8rem;
    font-weight: 800;
    line-height: 1;
}

.stat-desc {
    font-size: .65rem;
    color: var(--muted);
    margin-top: .3rem;
    letter-spacing: .04em;
}

.stat-trend {
    font-size: .62rem;
    margin-top: .5rem;
    display: flex;
    align-items: center;
    gap: .25rem;
}

/* ── Panel card ── */
.panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 1.5rem;
}

.panel-title {
    font-family: 'Syne', sans-serif;
    font-size: .85rem;
    font-weight: 700;
    margin-bottom: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.panel-title-action {
    font-family: 'DM Mono', monospace;
    font-size: .6rem;
    color: var(--accent);
    cursor: pointer;
    letter-spacing: .05em;
    text-decoration: none;
}

.panel-title-action:hover {
    text-decoration: underline;
}

/* ── Threat list ── */
.threat-item {
    display: flex;
    align-items: flex-start;
    gap: .9rem;
    padding: .85rem 0;
    border-bottom: 1px solid rgba(30, 34, 48, .6);
}

.threat-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
}

.threat-severity {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    margin-top: 5px;
    flex-shrink: 0;
}

.sev-critical {
    background: var(--accent3);
    box-shadow: 0 0 6px var(--accent3);
}

.sev-high {
    background: var(--accent4);
    box-shadow: 0 0 6px var(--accent4);
}

.sev-medium {
    background: var(--accent);
}

.sev-low {
    background: var(--accent2);
}

.threat-name {
    font-size: .75rem;
    color: var(--text);
    font-weight: 500;
}

.threat-meta {
    font-size: .62rem;
    color: var(--muted);
    margin-top: 2px;
}

.threat-badge {
    display: inline-block;
    width: 84px;
    margin-left: auto;
    font-size: .56rem;
    letter-spacing: .07em;
    padding: .2rem .85rem;
    border-radius: 20px;
    flex-shrink: 0;
    font-weight: 500;
}

.badge-critical {
    background: rgba(255, 77, 109, .15);
    color: var(--accent3);
}

.badge-high {
    background: rgba(249, 115, 22, .15);
    color: var(--accent4);
}

.badge-medium {
    background: rgba(232, 255, 71, .12);
    color: var(--accent);
}

.badge-low {
    background: rgba(61, 255, 192, .12);
    color: var(--accent2);
}

/* ── Event log ── */
.log-row {
    display: grid;
    grid-template-columns: 90px 1fr 80px 80px;
    gap: .5rem;
    align-items: center;
    padding: .65rem 0;
    border-bottom: 1px solid rgba(30, 34, 48, .5);
    font-size: .7rem;
}

.log-row:last-child {
    border-bottom: none;
}

.log-time {
    color: var(--muted);
    font-size: .62rem;
}

.log-event {
    color: var(--text);
}

.log-ip {
    color: var(--muted);
    font-size: .62rem;
}

.log-head {
    color: var(--muted);
    font-size: .58rem;
    letter-spacing: .14em;
    text-transform: uppercase;
    padding-bottom: .5rem;
    border-bottom: 1px solid var(--border);
    margin-bottom: .2rem;
}

/* ── 2FA / Devices ── */
.device-row {
    display: flex;
    align-items: center;
    gap: .9rem;
    padding: .8rem 0;
    border-bottom: 1px solid rgba(30, 34, 48, .5);
}

.device-row:last-child {
    border-bottom: none;
}

.device-icon {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    background: var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    flex-shrink: 0;
}

.device-name {
    font-size: .74rem;
    font-weight: 500;
    color: var(--text);
}

.device-sub {
    font-size: .6rem;
    color: var(--muted);
    margin-top: 1px;
}

.device-status {
    margin-left: auto;
    font-size: .62rem;
    display: flex;
    align-items: center;
    gap: .3rem;
}

.live-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent2);
    animation: pulse 1.5s infinite;
}

@keyframes pulse {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: .3;
    }
}

/* ── Toggle switch ── */
.form-check-input:checked {
    background-color: var(--accent);
    border-color: var(--accent);
}

.form-check-input:focus {
    box-shadow: 0 0 0 .25rem rgba(232, 255, 71, .15);
}

/* ── Mini map / IP block ── */
.ip-row {
    display: flex;
    align-items: center;
    gap: .8rem;
    padding: .65rem 0;
    border-bottom: 1px solid rgba(30, 34, 48, .5);
    font-size: .7rem;
}

.ip-row:last-child {
    border-bottom: none;
}

.flag {
    font-size: 1.1rem;
}

.ip-addr {
    color: var(--accent3);
    font-size: .68rem;
}

.ip-attempts {
    color: var(--muted);
    font-size: .62rem;
    margin-left: auto;
}

.block-btn {
    background: rgba(255, 77, 109, .12);
    color: var(--accent3);
    border: none;
    font-size: .58rem;
    font-family: 'DM Mono', monospace;
    padding: .2rem .55rem;
    border-radius: 6px;
    cursor: pointer;
    transition: background .2s;
    letter-spacing: .04em;
}

.block-btn:hover {
    background: rgba(255, 77, 109, .28);
}

/* Animations */
@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(18px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-up {
    animation: fadeUp .5s ease both;
}

.d1 {
    animation-delay: .06s;
}

.d2 {
    animation-delay: .12s;
}

.d3 {
    animation-delay: .18s;
}

.d4 {
    animation-delay: .24s;
}

.d5 {
    animation-delay: .30s;
}

.d6 {
    animation-delay: .36s;
}

/* Scan animation */
@keyframes scanline {
    0% {
        top: 0;
        opacity: .8;
    }

    100% {
        top: 100%;
        opacity: 0;
    }
}

.scan-wrap {
    position: relative;
    overflow: hidden;
}

.scanline {
    position: absolute;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--accent2), transparent);
    animation: scanline 3s linear infinite;
    pointer-events: none;
}

@media (max-width: 768px) {
    #sidebar {
        transform: translateX(-100%);
    }

    #sidebar.open {
        transform: translateX(0);
    }

    #main {
        margin-left: 0;
    }

    .content {
        padding: 1rem;
    }

    .score-number {
        font-size: 3.5rem;
    }

    .log-row {
        grid-template-columns: 70px 1fr 60px;
    }

    .log-ip {
        display: none;
    }
}

.overflow {
    height: 350px;
    overflow-y: auto;
    padding-right: 5px;
}

.overflow::-webkit-scrollbar {
    width: 8px;
}

.overflow::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 4px;
}

.overflow::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.3);
    border-radius: 4px;
}

.overflow::-webkit-scrollbar-thumb:hover {
    background-color: rgba(0, 0, 0, 0.5);
}

.overflow {
    scrollbar-width: thin;
    scrollbar-color: rgba(0, 0, 0, 0.3) transparent;
}

.bottomness {
    position: absolute;
    bottom: 0;
    margin-bottom: 30px;
}
</style>