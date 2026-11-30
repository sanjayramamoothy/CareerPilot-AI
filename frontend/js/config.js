// CareerPilot AI — Central API & Environment Configuration

// Production Render Backend URL
export const PRODUCTION_BACKEND_URL = "https://careerpilot-backend-787d.onrender.com";

function isPrivateOrLocalHost(hostname) {
    if (!hostname) return true;
    if (
        hostname === 'localhost' ||
        hostname === '127.0.0.1' ||
        hostname === '::1' ||
        hostname === '[::1]' ||
        hostname.endsWith('.local')
    ) {
        return true;
    }
    // RFC1918 private IPv4 ranges for local LAN testing (e.g. 10.x.x.x, 192.168.x.x, 172.16-31.x.x)
    if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true;
    if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true;
    const match172 = hostname.match(/^172\.(\d{1,3})\.\d{1,3}\.\d{1,3}$/);
    if (match172) {
        const secondOctet = Number(match172[1]);
        if (secondOctet >= 16 && secondOctet <= 31) return true;
    }
    return false;
}

// Determine whether running locally or in production (Vercel / custom domain)
const isLocalEnvironment = (
    typeof window !== 'undefined' && (
        window.location.protocol === 'file:' ||
        isPrivateOrLocalHost(window.location.hostname)
    )
);

function resolveLocalApiBaseUrl() {
    if (typeof window === 'undefined' || window.location.protocol === 'file:' || !window.location.hostname) {
        return 'http://127.0.0.1:5000';
    }
    // If served directly by Flask on port 5000, use same-origin to match localhost or LAN IP
    if (window.location.port === '5000') {
        return window.location.origin;
    }
    // If served on another local dev port (e.g. http-server on :3000), target Flask on :5000 on the same host
    return `${window.location.protocol}//${window.location.hostname}:5000`;
}

// In local development, target the active local Flask server (localhost or LAN IP).
// In production (Vercel), use the deployed Render backend URL.
export const API_BASE_URL = isLocalEnvironment
    ? resolveLocalApiBaseUrl()
    : (window.__CAREERPILOT_BACKEND_URL__ || PRODUCTION_BACKEND_URL);

// Ensure global accessibility for all modules
if (typeof window !== 'undefined') {
    window.API_BASE_URL = API_BASE_URL;
}
