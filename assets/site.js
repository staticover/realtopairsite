// Top Air Heating and Air: mobile menu and estimate form. Tracking lives inline in each page.
(function () {
  var ham = document.getElementById('hamburger');
  var mob = document.getElementById('mobile-menu');
  if (ham && mob) {
    var setOpen = function (open) { mob.classList.toggle('open', open); ham.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    ham.addEventListener('click', function () { setOpen(!mob.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!ham.contains(e.target) && !mob.contains(e.target)) setOpen(false); });
    mob.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setOpen(false); });
  }

  var form = document.getElementById('estimate-form');
  var success = document.getElementById('form-success');
  if (form && success) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var fail = function () { alert(form.getAttribute('data-error') || 'Something went wrong. Please call us at (919) 351 5082.'); };
      try {
        var res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (res.ok) {
          form.style.display = 'none';
          success.style.display = 'block';
          if (window.topairTrackLead) window.topairTrackLead('form');
        } else { fail(); }
      } catch (err) { fail(); }
    });
  }
})();
