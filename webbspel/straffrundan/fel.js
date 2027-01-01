// I appen: skicka fel till terminalen, så att de syns när den startas från datorn
if (window.__TAURI_INTERNALS__) { const fel = (m) => window.__TAURI_INTERNALS__.invoke('note', { line: 'FEL ' + m }).catch(() => {}); addEventListener('error', (e) => fel(e.message + ' ' + (e.error?.stack ?? '')), true); addEventListener('unhandledrejection', (e) => fel(String(e.reason?.stack ?? e.reason))); }
