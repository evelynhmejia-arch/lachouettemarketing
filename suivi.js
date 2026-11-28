// La Chouette Marketing : consentement, Google Analytics et pixel Meta.
// Rien ne se charge tant que la personne n'a pas cliqué sur « Accepter ».
(function () {
  var GA_ID = 'G-KHN1MNTPPH';
  var META_PIXEL_ID = '916591010871978';
  var CLE = 'lcm_consentement_v2';
  var actif = false;

  function lire() { try { return localStorage.getItem(CLE); } catch (e) { return null; } }
  function ecrire(v) { try { localStorage.setItem(CLE, v); } catch (e) {} }

  function script(src) {
    var s = document.createElement('script');
    s.async = true; s.src = src; document.head.appendChild(s);
  }

  function activer() {
    if (actif) return;
    actif = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID);
    script('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);

    if (META_PIXEL_ID) {
      var n = window.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      fbq('set', 'autoConfig', false, META_PIXEL_ID);
      fbq('init', META_PIXEL_ID);
      fbq('track', 'PageView');
      script('https://connect.facebook.net/en_US/fbevents.js');
    }
  }

  // Appelé par forms.js seulement quand le formulaire de contact est bien envoyé
  window.lcmLead = function () {
    if (!actif) return;
    gtag('event', 'generate_lead');
    if (window.fbq) fbq('track', 'Lead');
  };

  function effacerTemoins() {
    document.cookie.split(';').forEach(function (c) {
      var nom = c.split('=')[0].trim();
      if (/^(_ga|_gid|_fbp|_fbc)/.test(nom)) {
        ['', '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
          document.cookie = nom + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  function bandeau() {
    if (document.querySelector('.lcm-bandeau')) return;
    var css = document.createElement('style');
    css.textContent =
      '.lcm-bandeau{position:fixed;left:16px;right:16px;bottom:16px;z-index:1000;max-width:640px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px;background:#fff;color:#122C34;border-top:6px solid #FFD700;border-radius:6px;box-shadow:0 8px 40px rgba(18,44,52,.35);padding:12px 16px;font-family:Rasa,serif;font-size:17px;line-height:1.45}' +
      '.lcm-bandeau a{color:#122C34;text-decoration:underline}' +
      '.lcm-actions{display:flex;gap:10px;margin-left:auto}' +
      '.lcm-actions button{padding:7px 18px;font:700 17px Rasa,serif;border:2px solid #122C34;border-radius:4px;cursor:pointer;background:#fff;color:#122C34}' +
      '.lcm-actions button:hover,.lcm-actions button:focus-visible{background:#122C34;color:#fff}';
    document.head.appendChild(css);

    var b = document.createElement('div');
    b.className = 'lcm-bandeau';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Choix de confidentialité');
    b.innerHTML =
      '<span>Témoins pour mesurer nos visites et nos pubs. <a href="politique-confidentialite.html">Détails</a></span>' +
      '<div class="lcm-actions"><button type="button" data-choix="non">Refuser</button>' +
      '<button type="button" data-choix="oui">Accepter</button></div>';
    b.addEventListener('click', function (e) {
      var choix = e.target.getAttribute('data-choix');
      if (!choix) return;
      ecrire(choix);
      b.remove();
      if (choix === 'oui') activer();
      else if (actif) { effacerTemoins(); location.reload(); }
    });
    document.body.appendChild(b);
  }

  if (lire() === 'oui') activer();

  document.addEventListener('DOMContentLoaded', function () {
    if (!lire()) bandeau();
    var bas = document.querySelector('.footer-contact');
    if (bas) {
      var a = document.createElement('a');
      a.href = '#'; a.textContent = 'Modifier mes choix de témoins';
      a.addEventListener('click', function (e) { e.preventDefault(); bandeau(); });
      bas.appendChild(a);
      var p = document.createElement('a');
      p.href = 'politique-confidentialite.html'; p.textContent = 'Politique de confidentialité';
      bas.appendChild(p);
    }
  });
})();
