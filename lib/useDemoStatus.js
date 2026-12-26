import { useEffect, useState } from 'react';

// Wakes sleeping demo servers (free Render instances sleep when idle) as soon as someone
// opens the portfolio, so a recruiter rarely waits after clicking "Live demo".
// Each demo gets one lightweight request per page view. The answer can't be read
// (no-cors), but the request finishing tells us the server is up.
//   checking -> nothing known yet (first 2.5 s)
//   waking   -> still loading after 2.5 s: the server is starting
//   ready    -> it answered
//   down     -> no answer within 90 s, or a network error
const WAKING_AFTER_MS = 2500;
const GIVE_UP_AFTER_MS = 90000;

const listeners = new Set();
const states = {};
let started = false;

function set(url, state) {
    states[url] = state;
    listeners.forEach((fn) => fn({ ...states }));
}

function ping(url) {
    set(url, 'checking');
    const controller = new AbortController();
    const waking = setTimeout(() => states[url] === 'checking' && set(url, 'waking'), WAKING_AFTER_MS);
    const giveUp = setTimeout(() => controller.abort(), GIVE_UP_AFTER_MS);
    fetch(url, { mode: 'no-cors', cache: 'no-store', credentials: 'omit', signal: controller.signal })
        .then(() => set(url, 'ready'))
        .catch(() => set(url, 'down'))
        .finally(() => {
            clearTimeout(waking);
            clearTimeout(giveUp);
        });
}

function startAll(urls) {
    if (started) return;
    started = true;
    // Respect data-saver mode: no background requests
    if (typeof navigator !== 'undefined' && navigator.connection && navigator.connection.saveData) return;
    const go = () => urls.forEach(ping);
    // Let the page finish loading first, so the pings never slow it down
    if ('requestIdleCallback' in window) window.requestIdleCallback(go, { timeout: 2000 });
    else setTimeout(go, 800);
}

// Returns { [url]: state } and starts the pings once per page view.
export function useDemoStatus(urls) {
    const [snapshot, setSnapshot] = useState({});
    useEffect(() => {
        listeners.add(setSnapshot);
        startAll(urls);
        setSnapshot({ ...states });
        return () => listeners.delete(setSnapshot);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return snapshot;
}
