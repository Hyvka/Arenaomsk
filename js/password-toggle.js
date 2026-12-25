
(function () {
  'use strict';

  var input = document.getElementById('pass');
  var button = document.getElementById('eye');

  if (!input || !button) {
    return;
  }

  function toggle() {
    var willShow = input.type === 'password';
    input.type = willShow ? 'text' : 'password';
    button.setAttribute('aria-pressed', willShow ? 'true' : 'false');
    button.setAttribute('aria-label', willShow ? 'Скрыть пароль' : 'Показать пароль');
  }

  button.addEventListener('click', toggle);
})();
