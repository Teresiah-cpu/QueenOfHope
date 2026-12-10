
export const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    'https://queen-of-hope-backend.onrender.com';

let csrfToken = null;

export function setCsrfToken(token) {
    if (token) {
        csrfToken = token;
    }
}

export async function getCsrfToken() {
    const response = await fetch(
        `${API_BASE_URL}/api/accounts/csrf/`,
        {
            method: 'GET',
            credentials: 'include',
            headers: {
                Accept: 'application/json',
            },
        }
    );

    const data = await response.json();

    if (!response.ok || !data.csrfToken) {
        throw new Error(
            'Unable to verify your session. Please refresh and try again.'
        );
    }

    setCsrfToken(data.csrfToken);

    return csrfToken;
}

export async function apiFetch(endpoint, options = {}) {
    const method = (options.method || 'GET').toUpperCase();

    const headers = {
        Accept: 'application/json',
        ...options.headers,
    };

    if (!['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method)) {
        const token = await getCsrfToken();
        headers['X-CSRFToken'] = token;
    }

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            ...options,
            method,
            credentials: 'include',
            headers,
        }
    );

    return response;
}

export async function apiRequest(endpoint, options = {}) {
    const response = await apiFetch(endpoint, options);

    const data = await response.json().catch(() => ({}));

    if (data.csrfToken) {
        setCsrfToken(data.csrfToken);
    }

    if (!response.ok) {
        const errorMessage =
            data.error ||
            Object.values(data)
                .flat()
                .filter(Boolean)
                .join(' ') ||
            'Something went wrong. Please try again.';

        throw new Error(errorMessage);
    }

    return data;
}
