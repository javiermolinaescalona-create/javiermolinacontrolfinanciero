document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var btn = this.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Mensaje enviado. \u00a1Gracias!';
});
