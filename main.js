// diosa. sign-up form: sends the email without leaving the page,
// then swaps the form for the thank-you line.
(function () {
  var form = document.querySelector('[data-signup]');
  if (!form) return;
  var thanks = document.querySelector('.thanks');
  var error = document.querySelector('.error');
  var button = form.querySelector('button');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    error.hidden = true;

    // Not connected yet: show the thank-you state so the page can be previewed.
    if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
      form.hidden = true;
      thanks.hidden = false;
      return;
    }

    button.disabled = true;
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('bad response');
        form.hidden = true;
        thanks.hidden = false;
      })
      .catch(function () {
        error.hidden = false;
        button.disabled = false;
      });
  });
})();
