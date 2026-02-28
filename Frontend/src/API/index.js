import axios from "axios";

const api = axios.create({
    baseURL: 'http://127.0.0.1:12345/api/',
    headers: {
        'Accept': 'application/json'
    }
});

export const getAPI = async (url) => {
    try {
        const token = localStorage.getItem('token');

        const response = await api.get(url, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        return response.data;
    } catch (error) {
        console.error("API Get Error:", error.response?.status);
        throw error;
    }
}

export const postAPI = async (url, data) => {
    try {
        const token = localStorage.getItem('token');
        const response = await api.post(url, data, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        console.error("API Post Error" , error);
        throw error;
    }
}