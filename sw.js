/* Потрібен лише для кнопки «Встановити ярлик» у старіших версіях Chrome та Edge.
   Нічого не зберігає й не підміняє: сторінка завжди береться з сайту. */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});
