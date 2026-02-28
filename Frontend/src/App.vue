<script setup>
import { onMounted, ref, onUnmounted } from 'vue';
import Dashboard from './Dashboard.vue';
import Security from './Security.vue';
import { useSecurityStore } from './Stores/Security';
import Login from './Login.vue';
import Finance from './Finance.vue';

const sidebar = ref('dashboard');
const security = useSecurityStore();
let lastReset = 0;

const selectedtab = (tab_name) => {
    sidebar.value = tab_name
}

const handleActivity = () => {
    const now = Date.now();

    if (now - lastReset > 2000) {
        security.resetIdleTimer();
        lastReset = now;
    }
}

onMounted(() => {
    security.resetIdleTimer();
    const events = ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart'];
    events.forEach(event => {
        window.addEventListener(event, handleActivity);
    });
})

onUnmounted(() => {
    const events = ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart'];
    events.forEach(event => {
        window.removeEventListener(event, handleActivity);
    });
    security.stopIdleDetection();
});
</script>

<template>
    <div class="container-fluid" v-if="security.isCurrentActive">
        <nav id="sidebar">
            <div class="brand">
                <div class="brand-name">Shiro</div>
                <div class="brand-sub">Analytics Platform</div>
            </div>
            <div class="nav-label">Overview</div>
            <ul class="nav flex-column mb-1">
                <li class="nav-item">
                    <a class="nav-link" :class="{ active: sidebar === 'dashboard' }" href="#" @click="selectedtab('dashboard')">
                        <i class="bi bi-grid-1x2-fill"></i>
                        Dashboard
                    </a>
                </li>
            </ul>
            <div class="nav-label">Management</div>
            <ul class="nav flex-column mb-1">
                <li class="nav-item">
                    <a class="nav-link" :class="{ active: sidebar === 'finance' }" href="#" @click="selectedtab('finance')">
                        <i class="bi bi-people-fill"></i>
                        Finance
                    </a>
                </li>
            </ul>
            <div class="nav-label">System</div>
            <ul class="nav flex-column">
                <li class="nav-item">
                    <a class="nav-link" :class="{ active: sidebar === 'security' }" href="#" @click="selectedtab('security')">
                        <i class="bi bi-shield-fill-check"></i>
                        Security
                    </a>
                </li>
            </ul>
        </nav>
        <div id="main">
            <div class="topbar">
                <button class="topbar-btn d-md-none" onclick="document.getElementById('sidebar').classList.toggle('open')">
                    <i class="bi bi-list"></i>
                </button>
                <span class="topbar-title text-capitalize">{{ sidebar }}</span>
                <input class="search-box d-none d-md-block" type="text" placeholder="Search anything..." />
                <button class="topbar-btn">
                    <i class="bi bi-bell-fill"></i>
                    <span class="notif-dot"></span>
                </button>
                <div class="dropdown">
                    <button class="avatar avatar-title border-0" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">

                    </button>
                    <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                        <li>
                            <a class="dropdown-item" href="#" @click="security.logout()">Logout</a>
                        </li>
                    </ul>
                </div>

            </div>
            <Dashboard v-if="sidebar == 'dashboard'" />
            <Security v-if="sidebar == 'security'" />
            <Finance v-if="sidebar == 'finance'" />
        </div>
    </div>

    <Login v-if="!security.isCurrentActive" />


</template>

<style scoped>
@import 'bootstrap-icons/font/bootstrap-icons.css';

.container-fluid {
    background: #0a0c10;
}
</style>
