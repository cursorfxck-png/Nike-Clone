// Astra API Client
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const handleResponse = async (response) => {
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || 'API request failed');
    }
    return data;
};

// Products API
export const productsAPI = {
    getAll: (filters) => {
        let url = `${API_BASE_URL}/api/products`;
        if (filters) {
            const params = new URLSearchParams(filters);
            url += `?${params}`;
        }
        return fetch(url).then(handleResponse);
    },
    getById: (id) =>
        fetch(`${API_BASE_URL}/api/products/${id}`).then(handleResponse),
    create: (data) =>
        fetch(`${API_BASE_URL}/api/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).then(handleResponse),
    update: (id, data) =>
        fetch(`${API_BASE_URL}/api/products/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).then(handleResponse),
    delete: (id) =>
        fetch(`${API_BASE_URL}/api/products/${id}`, {
            method: 'DELETE'
        }).then(handleResponse)
};

// Landing Page API
export const landingPageAPI = {
    getAll: () =>
        fetch(`${API_BASE_URL}/api/landing`).then(handleResponse),
    getSection: (name) =>
        fetch(`${API_BASE_URL}/api/landing/section/${name}`).then(handleResponse),
    create: (data) =>
        fetch(`${API_BASE_URL}/api/landing`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).then(handleResponse),
    update: (id, data) =>
        fetch(`${API_BASE_URL}/api/landing/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).then(handleResponse),
    delete: (id) =>
        fetch(`${API_BASE_URL}/api/landing/${id}`, {
            method: 'DELETE'
        }).then(handleResponse)
};

// Favorites API
export const favoritesAPI = {
    getByUser: (userId) =>
        fetch(`${API_BASE_URL}/api/favorites/${userId}`).then(handleResponse),
    add: (userId, productId) =>
        fetch(`${API_BASE_URL}/api/favorites`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, productId })
        }).then(handleResponse),
    remove: (userId, productId) =>
        fetch(`${API_BASE_URL}/api/favorites/${userId}/${productId}`, {
            method: 'DELETE'
        }).then(handleResponse)
};

// Orders API
export const ordersAPI = {
    getByUser: (userId) =>
        fetch(`${API_BASE_URL}/api/orders/${userId}`).then(handleResponse),
    getById: (orderId) =>
        fetch(`${API_BASE_URL}/api/orders/order/${orderId}`).then(handleResponse),
    create: (data) =>
        fetch(`${API_BASE_URL}/api/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).then(handleResponse),
    updateStatus: (orderId, status) =>
        fetch(`${API_BASE_URL}/api/orders/${orderId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        }).then(handleResponse)
};

// Auth API
export const authAPI = {
    signup: (email, password, name) =>
        fetch(`${API_BASE_URL}/api/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name })
        }).then(handleResponse),
    login: (email, password) =>
        fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        }).then(handleResponse),
    getProfile: (userId) =>
        fetch(`${API_BASE_URL}/api/auth/${userId}`).then(handleResponse),
    updateProfile: (userId, data) =>
        fetch(`${API_BASE_URL}/api/auth/${userId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).then(handleResponse)
};

// Payment API
export const paymentAPI = {
    createOrder: (amount, currency = 'INR') =>
        fetch(`${API_BASE_URL}/api/payment/create-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount, currency })
        }).then(handleResponse),
    verifyPayment: (razorpay_order_id, razorpay_payment_id, razorpay_signature) =>
        fetch(`${API_BASE_URL}/api/payment/verify-payment`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ razorpay_order_id, razorpay_payment_id, razorpay_signature })
        }).then(handleResponse)
};
