<template>
    <div class="content">
        <div class="d-flex align-items-start justify-content-between mb-4 fade-up">
            <div>
                <h1><span class="finance-title-finance">Finance</span> <span class="finance-title-tracker">Tracker</span></h1>
                <p style="color:var(--muted);font-size:.72rem;margin-top:.3rem">Salary auto-adds on the 10th &amp; 25th. Mark other income received. Pay your expenses manually.</p>
            </div>
            <div class="countdown-card fade-up d1">
                <div class="cd-icon"><i class="bi bi-calendar-event"></i></div>
                <div>
                    <div class="cd-label">Next Salary Payout</div>
                    <div class="cd-val" id="nextPayoutVal">—</div>
                    <div class="cd-note" id="nextPayoutNote">calculating...</div>
                </div>
            </div>
        </div>

        <div class="row g-3 mb-4 align-items-stretch">
            <div class="col-lg-6 fade-up d3">
                <div class="panel h-100 d-flex flex-column">
                    <div class="panel-head">
                        <div class="panel-title" style="color:var(--accent2)">
                            <i class="bi bi-arrow-down-circle-fill"></i> Income
                        </div>
                        <div style="font-size:.65rem;color:var(--muted)" id="incomeSummaryTag">0 entries</div>
                    </div>
                    <div class="panel-body" style="padding:0">
                        <table class="finance-table">
                            <thead>
                                <tr>
                                    <th style="padding-left:1.5rem">Title</th>
                                    <th>Freq</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="value in incomeData" :key="value">
                                    <td width="20%">
                                        <div style="color: var(--accent2); font-size: 0.66rem;">{{ value.title }}</div>
                                    </td>
                                    <td width="20%">
                                        <div style="color: var(--accent2); font-size: 0.66rem;">{{ value.frequency }}</div>
                                    </td>
                                    <td width="20%">
                                        <div style="color: var(--accent2); font-size: 0.66rem;">{{ value.amount }}</div>
                                    </td>
                                    <td width="20%">
                                        <div style="color: var(--accent2); font-size: 0.66rem;">{{ value.status }}</div>
                                    </td>
                                    <td>
                                        <i @click="approveIncome(1)" class="bi bi-check2 mx-2" style="cursor: pointer; color: var(--accent2); font-size: 1rem;"></i>
                                        <i @click="cancelIncome(2)" class="bi bi-x mx-2" style="cursor: pointer; color: var(--accent3); font-size: 1.1rem;"></i>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <div id="incomeEmpty" class="empty-state" style="display:none">
                            <i class="bi bi-inbox"></i>
                            No income entries yet
                        </div>
                    </div>
                    <div class="add-row mt-auto">
                        <input class="fi fi-md" v-model="iTitle" type="text" placeholder="e.g. Freelance" />
                        <input class="fi fi-sm" v-model="iAmount" type="number" placeholder="Amount" min="0" />
                        <select class="fi fi-sm" v-model="iFreq">
                            <option value="Monthly">Monthly</option>
                            <option value="Weekly">Weekly</option>
                            <option value="One-time">One-time</option>
                        </select>
                        <div v-if="iFreq != 'One-time'" style="display: inline-block;">
                            <input class="fi fi-sm" v-model="iDate" type="number" placeholder="Day (1-31)" min="1" max="31" />
                        </div>
                        <button class="btn-add-item income-add fi fi-xs" @click="addIncome">
                            <i class="bi bi-plus-lg"></i> Add
                        </button>
                    </div>
                </div>
            </div>

            <div class="col-lg-6 fade-up d4">
                <div class="panel h-100 d-flex flex-column">
                    <div class="panel-head">
                        <div class="panel-title" style="color:var(--accent3)">
                            <i class="bi bi-arrow-up-circle-fill"></i> Expenses
                        </div>
                        <div style="font-size:.65rem;color:var(--muted)" id="expenseSummaryTag">0 entries</div>
                    </div>
                    <div class="panel-body" style="padding:0">
                        <table class="finance-table">
                            <thead>
                                <tr>
                                    <th style="padding-left:1.5rem">Title</th>
                                    <th>Freq</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="value in expenseData" :key="value">
                                    <td width="20%">
                                        <div style="color: var(--accent2); font-size: 0.66rem;">{{ value.title }}</div>
                                    </td>
                                    <td width="20%">
                                        <div style="color: var(--accent2); font-size: 0.66rem;">{{ value.frequency }}</div>
                                    </td>
                                    <td width="20%">
                                        <div style="color: var(--accent2); font-size: 0.66rem;">{{ value.amount }}</div>
                                    </td>
                                    <td width="20%">
                                        <div style="color: var(--accent2); font-size: 0.66rem;">{{ value.status }}</div>
                                    </td>
                                    <td>
                                        <i @click="approveExpense(3)" class="bi bi-check2 mx-2" style="cursor: pointer; color: var(--accent2); font-size: 1rem;"></i>
                                        <i @click="cancelExpense(4)" class="bi bi-x mx-2" style="cursor: pointer; color: var(--accent3); font-size: 1.1rem;"></i>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <div id="expenseEmpty" class="empty-state" style="display:none">
                            <i class="bi bi-inbox"></i>No expenses yet
                        </div>
                    </div>
                    <div class="add-row mt-auto">
                        <input class="fi fi-md" v-model="eTitle" type="text" placeholder="e.g. Loan" />
                        <input class="fi fi-sm" v-model="eAmount" type="number" placeholder="Amount" min="0" />
                        <select class="fi fi-sm" v-model="eFreq">
                            <option value="Monthly">Monthly</option>
                            <option value="Weekly">Weekly</option>
                            <option value="One-time">One-time</option>
                        </select>
                        <div v-if="eFreq != 'One-time'" style="display: inline-block;">
                            <input class="fi fi-sm" v-model="eDate" type="number" placeholder="Day (1-31)" min="1" max="31" />
                        </div>
                        <button class="btn-add-item expense-add fi-xs" @click="addExpense">
                            <i class="bi bi-plus-lg"></i> Add
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="panel fade-up d5">
            <div class="panel-head">
                <div class="panel-title"><i class="bi bi-clock-history" style="color:var(--accent)"></i> Activity Log</div>
                <button onclick="clearLog()" style="background:none;border:none;color:var(--muted);font-size:.62rem;font-family:'DM Mono',monospace;cursor:pointer;letter-spacing:.04em">Clear</button>
            </div>
            <div class="panel-body">
                <div id="logList">
                    <div class="empty-state"><i class="bi bi-journal-text"></i>Activity will appear here</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { getAPI } from './API';

const eTitle = ref('');
const eAmount = ref('');
const eFreq = ref('Monthly');
const eDate = ref('');

const iTitle = ref('');
const iAmount = ref('');
const iFreq = ref('Monthly');
const iDate = ref('');

const data = ref([]);

const incomeData = ref([]);
const expenseData = ref([]);

const addIncome = () => {
    const formData = {
        title: iTitle.value,
        frequency: iFreq.value,
        amount: iAmount.value,
        date: iDate.value,
        status: 'Pending',
        role: 'Income',
    }

    console.log(formData)
}

const getFinance = async () => {
    const result = await getAPI('finances');
    incomeData.value = result.data.filter(res => res.role == 'Income');
    expenseData.value = result.data.filter(res => res.role == 'Expense');

    data.value = result.data;
}

const approveIncome = (id) => {
    console.log('Approved Income ID: ' + id)
}

const cancelIncome = (id) => {
    console.log('Cancelled Income ID: ' + id)
}

const addExpense = () => {
    const formData = {
        title: eTitle.value,
        freq: eAmount.value,
        amount: iAmount.value,
        date: eDate.value,
        status: 'Pending',
        role: 'Expense',
    }

    console.log(formData)
}

const approveExpense = (id) => {
    console.log('Approved Expense ID: ' + id)
}

const cancelExpense = (id) => {
    console.log('Cancelled Expense ID: ' + id)
}

onMounted(() => {
    getFinance();
})

</script>

<style>
*,
*::before,
*::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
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
    z-index: 200;
    padding-bottom: 1.5rem;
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

.badge-dot {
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
    background: rgba(10, 12, 16, .88);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    padding: .9rem 2rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    z-index: 100;
}

.topbar-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    flex: 1;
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

/* ── Summary cards ── */
.sum-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 1.3rem 1.5rem;
    transition: transform .2s;
}

.sum-card:hover {
    transform: translateY(-3px);
}

.sum-label {
    font-size: .6rem;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: .4rem;
}

.sum-val {
    font-family: 'Syne', sans-serif;
    font-size: 1.9rem;
    font-weight: 800;
    line-height: 1;
}

.sum-sub {
    font-size: .62rem;
    color: var(--muted);
    margin-top: .35rem;
}

/* ── Salary setup card ── */
.setup-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 1.4rem 1.6rem;
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
}

.setup-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: rgba(232, 255, 71, .1);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    color: var(--accent);
    flex-shrink: 0;
}

.setup-info {
    flex: 1;
    min-width: 160px;
}

.setup-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: .9rem;
    margin-bottom: .2rem;
}

.setup-desc {
    font-size: .65rem;
    color: var(--muted);
    line-height: 1.6;
}

.setup-inputs {
    display: flex;
    gap: .6rem;
    align-items: center;
    flex-wrap: wrap;
}

.fi {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 9px;
    padding: .55rem .85rem;
    color: var(--text);
    font-family: 'DM Mono', monospace;
    font-size: .75rem;
    outline: none;
    transition: border .2s;
}

.fi:focus {
    border-color: var(--accent);
}

.fi::placeholder {
    color: var(--muted);
}

.fi-salary {
    width: 140px;
    font-family: 'Syne', sans-serif;
    font-size: .95rem;
    font-weight: 700;
}

.btn-save {
    background: var(--accent);
    color: #000;
    border: none;
    border-radius: 9px;
    padding: .55rem 1.1rem;
    font-family: 'DM Mono', monospace;
    font-size: .72rem;
    font-weight: 500;
    cursor: pointer;
    transition: opacity .2s;
    white-space: nowrap;
}

.btn-save:hover {
    opacity: .85;
}

/* ── Next payout badge ── */
.payout-badge {
    display: inline-flex;
    align-items: center;
    gap: .5rem;
    background: rgba(232, 255, 71, .08);
    border: 1px solid rgba(232, 255, 71, .2);
    border-radius: 10px;
    padding: .5rem .9rem;
    font-size: .68rem;
    color: var(--accent);
}

.payout-badge i {
    font-size: .85rem;
}

.panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
}

.panel-head {
    padding: 1.2rem 1.5rem;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.panel-title {
    font-family: 'Syne', sans-serif;
    font-size: .9rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: .55rem;
}

.panel-body {
    padding: 1rem 1.5rem;
}

.add-row {
    display: flex;
    gap: .5rem;
    flex-wrap: wrap;
    align-items: center;
    padding: .9rem 0rem;
    border-top: 1px solid var(--border);
}

.fi-sm {
    width: 140px;
}

.fi-xs {
    width: 100px;
}

.btn-add-item {
    background: var(--surface);
    border: 1px dashed var(--border);
    border-radius: 9px;
    padding: .52rem .95rem;
    font-family: 'DM Mono', monospace;
    font-size: .7rem;
    color: var(--muted);
    cursor: pointer;
    transition: all .2s;
    display: flex;
    align-items: center;
    gap: .4rem;
}

.btn-add-item.income-add:hover {
    border-color: var(--accent2);
    color: var(--accent2);
}

.btn-add-item.expense-add:hover {
    border-color: var(--accent3);
    color: var(--accent3);
}

/* ── Table rows ── */
.finance-table {
    width: 100%;
    border-collapse: collapse;
}

.finance-table th {
    font-size: .58rem;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--muted);
    padding: .5rem .6rem;
    border-bottom: 1px solid var(--border);
    font-weight: 400;
    text-align: left;
}

.finance-table td {
    padding: .8rem .6rem;
    border-bottom: 1px solid rgba(30, 34, 48, .5);
    vertical-align: middle;
}

.finance-table tbody tr {
    transition: background .15s;
}

.finance-table tbody tr:hover {
    background: rgba(255, 255, 255, .02);
}

.finance-table tbody tr:last-child td {
    border-bottom: none;
}

.row-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.entry-title {
    font-size: .76rem;
    color: var(--text);
    font-weight: 500;
}

.entry-type {
    font-size: .6rem;
    color: var(--muted);
    margin-top: 2px;
}

.entry-freq {
    font-size: .62rem;
    background: var(--border);
    color: var(--muted);
    padding: .18rem .5rem;
    border-radius: 5px;
}

.entry-amount {
    font-family: 'Syne', sans-serif;
    font-size: .88rem;
    font-weight: 700;
}

/* Status badges */
.status-chip {
    display: inline-flex;
    align-items: center;
    gap: .35rem;
    font-size: .6rem;
    padding: .25rem .65rem;
    border-radius: 20px;
    font-weight: 500;
    letter-spacing: .04em;
    white-space: nowrap;
}

.chip-auto {
    background: rgba(232, 255, 71, .1);
    color: var(--accent);
}

.chip-pending {
    background: rgba(249, 115, 22, .12);
    color: var(--accent4);
}

.chip-received {
    background: rgba(61, 255, 192, .1);
    color: var(--accent2);
}

.chip-paid {
    background: rgba(61, 255, 192, .1);
    color: var(--accent2);
}

.chip-salary {
    background: rgba(232, 255, 71, .08);
    color: var(--accent);
    border: 1px solid rgba(232, 255, 71, .2);
}

/* Action buttons */
.btn-action {
    font-size: .62rem;
    font-family: 'DM Mono', monospace;
    letter-spacing: .04em;
    padding: .3rem .75rem;
    border-radius: 7px;
    border: none;
    cursor: pointer;
    transition: all .2s;
    display: inline-flex;
    align-items: center;
    gap: .3rem;
    white-space: nowrap;
}

.btn-receive {
    background: rgba(61, 255, 192, .1);
    color: var(--accent2);
}

.btn-receive:hover {
    background: rgba(61, 255, 192, .22);
}

.btn-pay {
    background: rgba(249, 115, 22, .1);
    color: var(--accent4);
}

.btn-pay:hover {
    background: rgba(249, 115, 22, .22);
}

.btn-done {
    background: transparent;
    color: var(--muted);
    cursor: default;
    font-size: .6rem;
}

.btn-del {
    background: none;
    border: none;
    color: var(--muted);
    cursor: pointer;
    padding: .25rem;
    border-radius: 5px;
    transition: all .15s;
    opacity: 0;
    font-size: .8rem;
}

tr:hover .btn-del {
    opacity: 1;
}

.btn-del:hover {
    color: var(--accent3);
    background: rgba(255, 77, 109, .1);
}

/* Pending highlight */
tr.is-pending td {
    background: rgba(249, 115, 22, .03);
}

/* Salary auto row */
tr.is-salary td {
    background: rgba(232, 255, 71, .025);
}

/* ── History log ── */
.log-item {
    display: flex;
    align-items: center;
    gap: .8rem;
    padding: .65rem 0;
    border-bottom: 1px solid rgba(30, 34, 48, .4);
}

.log-item:last-child {
    border-bottom: none;
}

.log-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
}

.log-text {
    font-size: .72rem;
    color: var(--text);
    flex: 1;
}

.log-date {
    font-size: .6rem;
    color: var(--muted);
}

.log-amt {
    font-family: 'Syne', sans-serif;
    font-size: .78rem;
    font-weight: 700;
    flex-shrink: 0;
}

/* ── Next payout countdown ── */
.countdown-card {
    background: var(--surface);
    border: 1px solid rgba(232, 255, 71, .2);
    border-radius: 14px;
    padding: 1.2rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 1rem;
}

.cd-icon {
    font-size: 1.8rem;
    color: var(--accent);
}

.cd-label {
    font-size: .6rem;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: var(--muted);
}

.cd-val {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--accent);
}

.cd-note {
    font-size: .62rem;
    color: var(--muted);
    margin-top: 2px;
}

/* Animations */
@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(14px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-up {
    animation: fadeUp .45s ease both;
}

.d1 {
    animation-delay: .05s
}

.d2 {
    animation-delay: .10s
}

.d3 {
    animation-delay: .15s
}

.d4 {
    animation-delay: .20s
}

.d5 {
    animation-delay: .25s
}

@keyframes rowIn {
    from {
        opacity: 0;
        transform: translateY(6px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Empty state */
.empty-state {
    text-align: center;
    padding: 2.5rem 1rem;
    color: var(--muted);
    font-size: .72rem;
}

.empty-state i {
    font-size: 2rem;
    display: block;
    margin-bottom: .6rem;
    opacity: .3;
}

@media(max-width:768px) {
    #sidebar {
        display: none
    }

    #main {
        margin-left: 0
    }

    .content {
        padding: 1rem
    }

    .setup-card {
        flex-direction: column
    }
}

.finance-title-finance {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
    line-height: 1.1;
    color: var(--accent2);
}

.finance-title-tracker {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
    line-height: 1.1;
    color: var(--accent3);
}
</style>