import { defineStore } from "pinia";
import { ref } from "vue";
import Swal from "sweetalert2";
import CryptoJS from "crypto-js";
import { getAPI, postAPI } from "@/API";

const SECRET_KEY = 'MY-GIRLFRIEND-IS-A-SMALL-DRAGON';

export const useSecurityStore = defineStore('security', () => {
    const sessionTimeoutMs = ref(15 * 60 * 1000);
    const isSessionTimeoutEnabled = ref(false);
    const isBalanceVisible = ref(false);
    const isCurrentActive = ref(false);
    let idleTimer = null;

    const logout = async () => {
        const result = await postAPI('logout')

        if (result.status == 'success') {
            isCurrentActive.value = false;
            stopIdleDetection();
        }
    };

    const resetIdleTimer = async () => {
        if (!isSessionTimeoutEnabled.value || !isCurrentActive.value) return;

        if (idleTimer) clearTimeout(idleTimer);

        const result = await getAPI('auth-user');

        idleTimer = setTimeout(() => {
            logout();
        }, sessionTimeoutMs.value);
    };

    const stopIdleDetection = () => {
        if (idleTimer) clearTimeout(idleTimer);
    };

    const handleTimeoutToggle = () => {
        if (isSessionTimeoutEnabled.value) {
            resetIdleTimer();
        } else {
            stopIdleDetection();
        }
    };

    const toggleSessionTimeout = () => {
        isSessionTimeoutEnabled.value = !isSessionTimeoutEnabled.value;
        if (!isSessionTimeoutEnabled.value) stopIdleDetection();
    };

    const toggleBalanceVisibility = () => {
        isBalanceVisible.value = !isBalanceVisible.value;
        Swal.fire({
            title: isBalanceVisible.value ? 'Balance Visible' : 'Balance Hidden',
            text: isBalanceVisible.value ? 'Your balance is shown.' : 'Your balance is hidden.',
            icon: isBalanceVisible.value ? 'success' : 'info',
            timer: 2000,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
    };

    const enableCurrentActive = () => {
        isCurrentActive.value = true;
        resetIdleTimer();
    };

    return {
        sessionTimeoutMs, isSessionTimeoutEnabled, isBalanceVisible,
        isCurrentActive, enableCurrentActive, toggleBalanceVisibility,
        toggleSessionTimeout, resetIdleTimer, stopIdleDetection, logout,
        handleTimeoutToggle
    };
}, {
    persist: {
        serializer: {
            serialize: (value) => CryptoJS.AES.encrypt(JSON.stringify(value), SECRET_KEY).toString(),
            deserialize: (value) => {
                if (!value) return null;
                try {
                    const bytes = CryptoJS.AES.decrypt(value, SECRET_KEY);
                    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
                    return decrypted ? JSON.parse(decrypted) : null;
                } catch (e) {
                    return null;
                }
            }
        }
    }
});