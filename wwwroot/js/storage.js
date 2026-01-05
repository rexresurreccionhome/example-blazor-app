// LocalStorage operations
export function setLocalItem(key, value) {
    localStorage.setItem(key, value);
}

export function getLocalItem(key) {
    return localStorage.getItem(key);
}

export function removeLocalItem(key) {
    localStorage.removeItem(key);
}

export function clearLocalStorage() {
    localStorage.clear();
}

// SessionStorage operations
export function setSessionItem(key, value) {
    sessionStorage.setItem(key, value);
}

export function getSessionItem(key) {
    return sessionStorage.getItem(key);
}

export function removeSessionItem(key) {
    sessionStorage.removeItem(key);
}

export function clearSessionStorage() {
    sessionStorage.clear();
}

// Get all keys
export function getAllLocalKeys() {
    return Object.keys(localStorage);
}

export function getAllSessionKeys() {
    return Object.keys(sessionStorage);
}
