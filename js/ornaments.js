
(function () {
  'use strict';

  var ornaments = document.querySelectorAll('.orn');
  var factBox = document.getElementById('fact');

  function setLabel(ornament) {
    var text = ornament.textContent.trim();
    ornament.setAttribute('aria-label', 'Игрушка «' + text + '»: показать факт');
  }

  function select(ornament) {
    ornaments.forEach(function (item) {
      item.classList.remove('on');
    });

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
