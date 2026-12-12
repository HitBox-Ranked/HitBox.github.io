// Spec 045: keeps the install prompt event. Chrome may fire `beforeinstallprompt` before React has
// hydrated; the install button (src/components/pwa/installStore.ts) reads window.__pwaInstallEvent on mount.
(function(){window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__pwaInstallEvent=e});
window.addEventListener("appinstalled",function(){window.__pwaInstallEvent=null})})();
