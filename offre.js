// La Chouette Marketing : offre de fin d'année (disparaît seule le 1er janvier 2027)
(function () {
  if (new Date() >= new Date('2027-01-01T00:00:00-05:00')) return;
  var entete = document.querySelector('header');
  if (!entete) return;

  var css = document.createElement('style');
  css.textContent =
    '.lcm-offre{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:10px 16px;background:#F5F5F5;color:#122C34;border-bottom:3px solid #FFD700;padding:12px 20px;font:19px Rasa,serif;text-align:center}' +
    '.lcm-offre b{background:#FFD700;padding:2px 12px;border-radius:12px}' +
    '.lcm-offre button{background:none;border:0;font:700 18px Rasa,serif;color:#122C34;text-decoration:underline;cursor:pointer}' +
    '.lcm-modalites{margin:auto;width:min(480px,calc(100% - 32px));border:0;border-top:6px solid #FFD700;border-radius:6px;padding:24px;color:#122C34;font:18px/1.5 Rasa,serif}' +
    '.lcm-modalites::backdrop{background:rgba(18,44,52,.75)}' +
    '.lcm-modalites h2{font:600 22px Lora,serif;margin:0 0 12px}' +
    '.lcm-modalites ul{padding-left:20px;margin:0 0 18px}' +
    '.lcm-modalites .actions{display:flex;justify-content:space-between;align-items:center;gap:12px}' +
    '.lcm-modalites button{background:none;border:2px solid #122C34;border-radius:4px;padding:8px 18px;font:700 17px Rasa,serif;color:#122C34;cursor:pointer}';
  document.head.appendChild(css);

  var barre = document.createElement('div');
  barre.className = 'lcm-offre';
  barre.innerHTML = '<span><b>30 % de rabais</b> sur votre premier mandat, jusqu\'au 31 décembre</span>' +
    '<button type="button">Modalités</button>';
  entete.insertAdjacentElement('afterend', barre);

  var fenetre = document.createElement('dialog');
  fenetre.className = 'lcm-modalites';
  fenetre.setAttribute('aria-labelledby', 'lcm-modalites-titre');
  fenetre.innerHTML =
    '<h2 id="lcm-modalites-titre">Modalités de l\'offre</h2>' +
    '<ul>' +
      '<li>Pour un premier mandat avec La Chouette Marketing.</li>' +
      '<li>La rencontre doit avoir lieu au plus tard le 31 décembre 2026.</li>' +
      '<li>30 % de rabais sur un mandat jusqu\'à 1 500 $.</li>' +
      '<li>Mandat de plus de 1 500 $ : le rabais s\'applique sur les premiers 1 500 $, soit 450 $ au maximum.</li>' +
      '<li>Frais publicitaires, abonnements et licences non compris.</li>' +
    '</ul>' +
    '<div class="actions"><a href="contact.html">Réserver ma rencontre</a>' +
    '<form method="dialog"><button>Fermer</button></form></div>';
  document.body.appendChild(fenetre);

  barre.querySelector('button').addEventListener('click', function () { fenetre.showModal(); });
  fenetre.addEventListener('click', function (e) { if (e.target === fenetre) fenetre.close(); });
})();
