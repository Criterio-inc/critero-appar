// I appen finns ingen webbläsare att gå tillbaka från, så där blir länkar utåt vanlig text
if ('__TAURI_INTERNALS__' in window || location.protocol === 'tauri:') document.querySelectorAll('a[href^="http"], a[href^="mailto"]').forEach((a) => a.replaceWith(a.textContent));
