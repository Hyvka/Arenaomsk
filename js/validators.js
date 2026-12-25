/**
 * Правила проверки полей формы.
 * Каждая функция получает значение поля и возвращает текст ошибки
 * или пустую строку, если значение корректно.
 */
window.ArenaValidators = (function () {
  'use strict';

  var NAME_PATTERN = /^[A-Za-zА-Яа-яЁё]+([ -][A-Za-zА-Яа-яЁё]+)*$/;
  var MAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var NAME_MIN = 2;
  var NAME_MAX = 30;
  var MAIL_MAX = 254;
  var PASS_MIN = 8;
  var PASS_MAX = 32;

  /** Имя: 2-30 символов, буквы, пробел и дефис. */
  function name(value) {
    var text = value.trim();
    if (!text) {
      return 'Введите имя.';
    }
    if (text.length < NAME_MIN || text.length > NAME_MAX || !NAME_PATTERN.test(text)) {
      return 'Имя: от 2 до 30 символов, только буквы, пробел и дефис.';
    }
    return '';
  }

  /** Почта: вид имя@домен.зона. */
  function mail(value) {
    if (!value) {
      return 'Введите почту.';
    }
    if (value.length > MAIL_MAX || !MAIL_PATTERN.test(value)) {
      return 'Введите почту в формате name@mail.ru.';
    }
    return '';
  }

  /** Пароль: 8-32 символа, есть буква и цифра, нет пробелов. */
  function pass(value) {
    if (!value) {
      return 'Введите пароль.';
    }
    var tooShort = value.length < PASS_MIN;
    var tooLong = value.length > PASS_MAX;
    var hasSpace = /\s/.test(value);
    var hasLetter = /[A-Za-zА-Яа-яЁё]/.test(value);
    var hasDigit = /[0-9]/.test(value);
    if (tooShort || tooLong || hasSpace || !hasLetter || !hasDigit) {
      return 'Пароль: от 8 до 32 символов, минимум одна буква и одна цифра, без пробелов.';
    }
    return '';
  }

  /** Игра: должен быть выбран один из вариантов списка. */
  function game(value) {
    return value ? '' : 'Выберите вариант.';
  }

  /** Согласие: галочка обязательна. */
  function agree(checked) {
    return checked ? '' : 'Нужно согласие на обработку данных.';
  }

  return { name: name, mail: mail, pass: pass, game: game, agree: agree };
})();
