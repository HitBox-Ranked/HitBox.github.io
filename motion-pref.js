// Motion preference before the first paint: <html data-motion="full|reduced">. The hitbox:motion key wins, else the device setting.
(function(){try{var m;try{m=localStorage.getItem("hitbox:motion")}catch(e){}
if(m!=="full"&&m!=="reduced")m=typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?"reduced":"full";
document.documentElement.setAttribute("data-motion",m)}catch(e){}})();
