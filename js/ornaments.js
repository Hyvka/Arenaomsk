/**
 * Ёлочные игрушки: по нажатию подсвечивают игрушку
 * и показывают факт о клубе под ёлкой.
 */
(function () {
  'use strict';

  var ornaments = document.querySelectorAll('.orn');
  var factBox = document.getElementById('fact');

  /** Делает игрушку доступной для скринридеров: подпись берётся из текста шара. */
  function setLabel(ornament) {
    var text = ornament.textContent.trim();
    ornament.setAttribute('aria-label', 'Игрушка «' + text + '»: показать факт');
  }

  /** Снимает выделение со всех игрушек и подсвечивает выбранную. */
  function select(ornament) {
    ornaments.forEach(function (item) {
      item.classList.remove('on');
    });
    // Перезапуск CSS-анимации качания
    void ornament.offsetWidth;
    ornament.classList.add('on');
    factBox.textContent = ornament.getAttribute('data-fact');
  }

  ornaments.forEach(function (ornament) {
    setLabel(ornament);
    ornament.addEventListener('click', function () {
      select(ornament);
    });
  });
})();
