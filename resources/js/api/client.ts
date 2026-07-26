import axios from 'axios';

const client = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

// Attach JWT from localStorage on every request
client.interceptors.request.use((config) => {
    const token = localStorage.getItem('flowcut_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// On 401, clear token and redirect to login
client.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('flowcut_token');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    },
);

export default client;
