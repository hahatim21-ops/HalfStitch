/**
 * Inline scripts for <head>, run before first paint.
 * Kept in a plain (non-"use client") module so the server sees the real strings.
 */

/** Applies the saved theme (dark by default). */
export const themeScript = `(function(){try{var t=localStorage.getItem('hs-theme');if(t==='light'){document.documentElement.setAttribute('data-theme','light')}}catch(e){}})();`;

/** Skips the preloader after the first visit in a session. */
export const seenScript = `(function(){try{if(sessionStorage.getItem('hs-seen')){document.documentElement.classList.add('hs-seen')}}catch(e){}})();`;
