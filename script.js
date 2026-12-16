// AC SERVICE POINT — site scripts
(function () {
  var $ = function (id) { return document.getElementById(id); };

  // Mobile menu
  var toggle = $('menuToggle'), nav = $('siteNav');
  if (toggle) toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  // Services dropdown
  var drop = $('serviceDropdown'), dropBtn = $('dropBtn');
  function setDrop(open) { drop.classList.toggle('open', open); dropBtn.setAttribute('aria-expanded', open); }
  if (dropBtn) {
    dropBtn.addEventListener('click', function () { setDrop(!drop.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!drop.contains(e.target)) setDrop(false); });
  }

  // Booking popup
  var modal = $('enquiryModal');
  function closeModal() { modal.classList.remove('open'); document.body.classList.remove('no-scroll'); }
  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-book]');
    if (opener && modal) {
      e.preventDefault();
      var wanted = opener.getAttribute('data-book');
      if (wanted) modal.querySelector('select').value = wanted;
      modal.classList.add('open');
      document.body.classList.add('no-scroll');
      modal.querySelector('input[name="name"]').focus();
    } else if (modal && (e.target === modal || e.target.closest('[data-close]'))) {
      closeModal();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal) closeModal();
  });

  // Booking forms (Web3Forms) -> thank-you.html
  document.querySelectorAll('form[data-lead]').forEach(function (form) {
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.innerHTML;
    function reset() { btn.innerHTML = label; btn.disabled = false; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      btn.textContent = 'Sending...';
      btn.disabled = true;
      fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(form) })
        .then(function (res) {
          return res.json().then(function (data) {
            if (res.ok) { window.location.href = 'thank-you.html'; return; }
            alert('Error: ' + data.message);
            reset();
          });
        })
        .catch(function () {
          alert('Something went wrong. Please try again.');
          reset();
        });
    });
    window.addEventListener('pageshow', reset);
  });
})();
