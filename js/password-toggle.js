/**
 * Кнопка «глаз» у поля пароля: показывает и скрывает пароль.
 * По умолчанию поле имеет тип password, и символы видны точками.
 */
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
