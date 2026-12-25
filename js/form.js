/**
 * Форма брони: проверка полей, вывод ошибок и подтверждение.
 * Форма учебная, данные никуда не отправляются.
 * Зависит от validators.js.
 */
(function () {
  'use strict';

  var validators = window.ArenaValidators;
  var form = document.getElementById('f');
  var confirmBox = document.getElementById('ok');

  var FIELDS = ['name', 'mail', 'pass', 'game', 'agree'];
  // Поля, которые проверяются сразу при изменении, а не при уходе из поля
  var INSTANT_FIELDS = ['game', 'agree'];

  function fieldValue(id) {
    var element = document.getElementById(id);
    return id === 'agree' ? element.checked : element.value;
  }

  /** Проверяет одно поле, показывает ошибку рядом с ним. Возвращает true, если поле корректно. */
  function validateField(id) {
    var element = document.getElementById(id);
    var message = validators[id](fieldValue(id));
    document.getElementById('e-' + id).textContent = message;
    element.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  }

  function showConfirmation() {
    var name = form.name.value.trim();
    confirmBox.textContent = 'Готово, ' + name + '. Заявка на бронь принята, подтверждение придёт на ' + form.mail.value + '.';
    confirmBox.style.display = 'block';
    form.style.display = 'none';
  }

  function onSubmit(event) {
    event.preventDefault();
    var allValid = FIELDS.map(validateField).every(Boolean);
    if (!allValid) {
      // Переводим фокус на первое поле с ошибкой
      var firstInvalid = form.querySelector('[aria-invalid=true]');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }
    showConfirmation();
  }

  FIELDS.forEach(function (id) {
    var eventName = INSTANT_FIELDS.indexOf(id) !== -1 ? 'change' : 'blur';
    document.getElementById(id).addEventListener(eventName, function () {
      validateField(id);
    });
  });

  form.addEventListener('submit', onSubmit);
})();
