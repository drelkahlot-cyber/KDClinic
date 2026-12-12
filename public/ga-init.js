// Google Analytics 4 (property: kahlotdental.com, account abdoelkahlot11).
// Kept in its own file (not inline in index.html) so the Content-Security-Policy
// in vercel.json can block every inline script.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-LFM5J0HK1Z');

// Booking clicks: every WhatsApp, phone and Vezeeta link on every page sends a
// "booking_click" event (method = whatsapp | phone | vezeeta). Mark it as a key
// event in GA4 (Admin > Events) to count bookings per page, country and source.
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a) return;
  var href = a.getAttribute('href') || '';
  var method = /wa\.me|whatsapp/i.test(href) ? 'whatsapp'
    : /^tel:/i.test(href) ? 'phone'
    : /vezeeta\.com/i.test(href) ? 'vezeeta' : null;
  if (!method) return;
  gtag('event', 'booking_click', {
    method: method,
    page_path: location.pathname,
    page_lang: document.documentElement.lang || 'ar',
    link_text: (a.textContent || '').trim().slice(0, 60),
    transport_type: 'beacon'
  });
}, true);
