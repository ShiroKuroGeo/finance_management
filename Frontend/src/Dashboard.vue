<template>

        <div class="content">
            <div class="d-flex align-items-center justify-content-between mb-4 fade-up">
                <div>
                    <h1 class="dashboard-title"> {{ greeting }}, {{ name }} 👋</h1>
                    <p class="workspace">Here's what's happening across your workspace today.</p>
                </div>
            </div>
            <div class="row g-3 mb-4">
                <div v-for="(card, index) in cards" :key="index" class="col-6 col-xl-3 fade-up">
                    <div class="kpi-card">
                        <div class="kpi-label">{{ card.title }}</div>
                        <div class="kpi-value">{{ card.value }}</div>
                        <div class="kpi-delta" :class="card.trend === 'up' ? 'up' : 'down'">
                            <i :class="[
                                'bi',
                                card.trend === 'up'
                                    ? 'bi-arrow-up-right'
                                    : 'bi-arrow-down-right'
                            ]"></i>
                            {{ card.delta }}
                        </div>
                        <div class="kpi-bar">
                            <div class="kpi-bar-fill" :style="{
                                width: card.percentage + '%',
                                background: card.color
                            }"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row g-3">
                <div class="col-lg-8 fade-up delay-5">
                    <div class="chart-card h-100">
                        <div class="chart-title">
                            Revenue Overview
                        </div>
                        <Bar />
                    </div>
                </div>
                <div class="col-lg-4 fade-up delay-6">
                    <div class="chart-card h-100 d-flex flex-column">
                        <div class="chart-title">Goal Progress</div>
                        <Pie />
                    </div>
                </div>
            </div>
            <!-- <div class="row g-3">
                <div class="col-lg-7 fade-up delay-1">
                    <div class="chart-card">
                        <div class="chart-title">Recent Campaigns</div>
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Campaign</th>
                                    <th>Channel</th>
                                    <th>Reach</th>
                                    <th>CTR</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="color: var(--text);">Summer Drop 2025</td>
                                    <td style="color:var(--muted)">Email</td>
                                    <td style="color: var(--text);">42,100</td>
                                    <td style="color:var(--accent2)">8.4%</td>
                                    <td style="color: var(--text);"><span class="status-badge status-active">Active</span></td>
                                </tr>
                                <tr>
                                    <td style="color: var(--text);">Retargeting Flow A</td>
                                    <td style="color:var(--muted)">Paid</td>
                                    <td style="color: var(--text);">18,320</td>
                                    <td style="color:var(--accent)">5.2%</td>
                                    <td style="color: var(--text);"><span class="status-badge status-pending">Pending</span></td>
                                </tr>
                                <tr>
                                    <td style="color: var(--text);">Brand Awareness Q2</td>
                                    <td style="color:var(--muted)">Social</td>
                                    <td style="color: var(--text);">91,500</td>
                                    <td style="color:var(--accent2)">3.1%</td>
                                    <td style="color: var(--text);"><span class="status-badge status-active">Active</span></td>
                                </tr>
                                <tr>
                                    <td style="color: var(--text);">Influencer Collab #7</td>
                                    <td style="color:var(--muted)">TikTok</td>
                                    <td style="color: var(--text);">220,000</td>
                                    <td style="color:var(--accent3)">1.8%</td>
                                    <td style="color: var(--text);"><span class="status-badge status-paused">Paused</span></td>
                                </tr>
                                <tr>
                                    <td style="color: var(--text);">Welcome Series v3</td>
                                    <td style="color:var(--muted)">Email</td>
                                    <td style="color: var(--text);">9,800</td>
                                    <td style="color:var(--accent2)">11.2%</td>
                                    <td style="color: var(--text);"><span class="status-badge status-active">Active</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="col-lg-5 fade-up delay-2">
                    <div class="chart-card">
                        <div class="chart-title">Activity Feed</div>
                        <div class="activity-item">
                            <div class="act-dot" style="background:var(--accent2)"></div>
                            <div>
                                <div class="act-text">New signup via <strong>Referral</strong> — Kira Nakamura joined the platform</div>
                                <div class="act-time">2 minutes ago</div>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="act-dot" style="background:var(--accent)"></div>
                            <div>
                                <div class="act-text">Campaign <strong>Summer Drop 2025</strong> reached 42K impressions</div>
                                <div class="act-time">18 minutes ago</div>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="act-dot" style="background:var(--accent3)"></div>
                            <div>
                                <div class="act-text">Alert: conversion rate dipped below threshold on <strong>Retargeting Flow A</strong></div>
                                <div class="act-time">1 hour ago</div>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="act-dot" style="background:#a78bfa"></div>
                            <div>
                                <div class="act-text">New report generated: <strong>Q2 Audience Insights</strong></div>
                                <div class="act-time">3 hours ago</div>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="act-dot" style="background:var(--accent2)"></div>
                            <div>
                                <div class="act-text">Revenue milestone reached — <strong>$80K</strong> for the month</div>
                                <div class="act-time">Yesterday</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> -->
        </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import Bar from './Components/Charts/Bar.vue';
import Pie from './Components/Charts/Pie.vue';

const greeting = computed(() => {
    const hour = new Date().getHours();

    if (hour < 12) {
        return 'Good Morning'
    }
    if (hour < 18) {
        return 'Good Afternoon'
    }

    return 'Good Evening'
});
const name = ref('Shiro George Alfeser')
const cards = ref([
    {
        title: 'Total Income',
        value: '$84,200',
        delta: '+12.4% vs last month',
        trend: 'up',
        percentage: 72,
        color: 'var(--accent)',
        icon: 'bi-currency-dollar'
    },
    {
        title: 'Total Expenses',
        value: '$51,680',
        delta: '+4.2% vs last month',
        trend: 'up',
        percentage: 61,
        color: 'var(--accent3)',
        icon: 'bi-receipt'
    },
    {
        title: 'Total Savings',
        value: '$32,520',
        delta: '+18.7% vs last month',
        trend: 'up',
        percentage: 48,
        color: 'var(--accent2)',
        icon: 'bi-piggy-bank'
    },
    {
        title: 'Net Balance',
        value: '$32,520',
        delta: '+6.3% vs last month',
        trend: 'up',
        percentage: 68,
        color: 'var(--accent)',
        icon: 'bi-wallet2'
    }
])
</script>

<style>
:root {
    --bg: #0a0c10;
    --surface: #111318;
    --border: #1e2230;
    --accent: #4F46E5;
    --accent2: #22C55E;
    --accent3: #EF4444;
    --text: #f0f0f0;
    --muted: #989aa7;
    --sidebar-w: 230px;
}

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

.dashboard-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
    margin: 0;
    line-height: 1.1;
    color: var(--text);
}

.workspace {
    color: var(--muted);
    font-size: .72rem;
    margin-top: .3rem
}

.avatar-title {
    width: 36px;
    height: 36px;
    font-size: .7rem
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
    padding: 0;
}

/* ── Topbar ── */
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

/* ── Content ── */
.content {
    padding: 0.90rem 2rem;
}

/* ── KPI Cards ── */
.kpi-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 1.4rem 1.5rem;
    position: relative;
    overflow: hidden;
    transition: transform .2s, border-color .2s;
}

.kpi-card::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 60px;
    height: 60px;
    border-radius: 0 14px 0 60px;
    background: rgba(255, 255, 255, .025);
}

.kpi-card:hover {
    transform: translateY(-3px);
    border-color: #2e3450;
}

.kpi-label {
    font-size: .62rem;
    letter-spacing: .15em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: .5rem;
}

.kpi-value {
    font-family: 'Syne', sans-serif;
    font-size: 2rem;
    font-weight: 800;
    line-height: 1;
    color: var(--text);
}

.kpi-delta {
    font-size: .68rem;
    margin-top: .4rem;
    display: flex;
    align-items: center;
    gap: .25rem;
}

.kpi-delta.up {
    color: var(--accent2);
}

.kpi-delta.down {
    color: var(--accent3);
}

.kpi-icon {
    position: absolute;
    top: 1.2rem;
    right: 1.3rem;
    font-size: 1.4rem;
    opacity: .18;
}

.kpi-bar {
    height: 3px;
    border-radius: 3px;
    margin-top: .9rem;
    background: var(--border);
    overflow: hidden;
}

.kpi-bar-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 1s ease;
}

/* ── Chart placeholder ── */
.chart-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 1.5rem;
}

.chart-title {
    font-family: 'Syne', sans-serif;
    font-size: .85rem;
    font-weight: 700;
    margin-bottom: 1.2rem;
    display: flex;
    color: var(--text);
    align-items: center;
    justify-content: space-between;
}

.chart-pill {
    font-size: .6rem;
    font-family: 'DM Mono', monospace;
    background: var(--border);
    padding: .25rem .7rem;
    border-radius: 20px;
    color: var(--muted);
    cursor: pointer;
    border: none;
}

.chart-pill.active {
    background: rgba(232, 255, 71, .15);
    color: var(--accent);
}

/* SVG bar chart */
.bar-chart {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    height: 130px;
}

.bar-wrap {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
}

.bar {
    width: 100%;
    border-radius: 5px 5px 0 0;
    transition: height .6s cubic-bezier(.34, 1.56, .64, 1), background .2s;
    cursor: pointer;
}

.bar:hover {
    filter: brightness(1.3);
}

.bar-lbl {
    font-size: .55rem;
    color: var(--muted);
    letter-spacing: .05em;
}

/* Sparkline */
.sparkline-row {
    display: flex;
    align-items: center;
    gap: .7rem;
}

svg.spark {
    overflow: visible;
}

/* ── Table ── */
.data-table {
    width: 100%;
    border-collapse: collapse;
}

.data-table thead tr th {
    font-size: .6rem;
    letter-spacing: .15em;
    text-transform: uppercase;
    color: var(--muted);
    border-bottom: 1px solid var(--border);
    padding: .6rem .5rem;
    font-weight: 400;
}

.data-table tbody tr {
    border-bottom: 1px solid rgba(30, 34, 48, .6);
    transition: background .15s;
    cursor: pointer;
}

.data-table tbody tr:hover {
    background: rgba(255, 255, 255, .03);
}

.data-table td {
    padding: .75rem .5rem;
    font-size: .75rem;
}

.status-badge {
    display: inline-block;
    font-size: .58rem;
    letter-spacing: .08em;
    padding: .2rem .55rem;
    border-radius: 20px;
    font-weight: 500;
}

.status-active {
    background: rgba(61, 255, 192, .12);
    color: var(--accent2);
}

.status-pending {
    background: rgba(232, 255, 71, .12);
    color: var(--accent);
}

.status-paused {
    background: rgba(255, 77, 109, .12);
    color: var(--accent3);
}

/* ── Activity ── */
.activity-item {
    display: flex;
    gap: .8rem;
    padding: .75rem 0;
    border-bottom: 1px solid rgba(30, 34, 48, .5);
}

.activity-item:last-child {
    border-bottom: none;
}

.act-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-top: 5px;
    flex-shrink: 0;
}

.act-text {
    font-size: .73rem;
    color: var(--text);
    line-height: 1.5;
}

.act-time {
    font-size: .6rem;
    color: var(--muted);
    margin-top: 2px;
}

/* ── Progress ring ── */
.ring-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
}

.ring-label {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
    margin-top: .5rem;
}

.ring-sub {
    font-size: .6rem;
    color: var(--muted);
    letter-spacing: .12em;
    text-transform: uppercase;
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

.delay-1 {
    animation-delay: .07s;
}

.delay-2 {
    animation-delay: .14s;
}

.delay-3 {
    animation-delay: .21s;
}

.delay-4 {
    animation-delay: .28s;
}

.delay-5 {
    animation-delay: .35s;
}

.delay-6 {
    animation-delay: .42s;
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
}
</style>