(function () {
  var nameInput = document.getElementById('card-venue');
  var rewardInput = document.getElementById('card-reward');
  var countInput = document.getElementById('card-count');
  var printButton = document.getElementById('print-cards');
  var cards = document.querySelectorAll('.punch-card');

  function clampCount(value) {
    var n = parseInt(value, 10);
    if (isNaN(n)) return 8;
    return Math.min(12, Math.max(4, n));
  }

  function paint() {
    var name = nameInput ? nameInput.value.trim() : '';
    var reward = rewardInput ? rewardInput.value.trim() : '';
    var count = clampCount(countInput ? countInput.value : 8);
    cards.forEach(function (card) {
      var nameEl = card.querySelector('.punch-card__name');
      var rewardEl = card.querySelector('.punch-card__reward');
      var dots = card.querySelector('.punch-card__dots');
      nameEl.textContent = name || 'Your venue';
      nameEl.classList.toggle('is-empty', !name);
      rewardEl.textContent = reward || 'Your reward';
      rewardEl.classList.toggle('is-empty', !reward);
      dots.innerHTML = '';
      for (var i = 1; i <= count; i++) {
        var dot = document.createElement('span');
        dot.className = 'punch-card__dot';
        dot.textContent = String(i);
        dots.appendChild(dot);
      }
      dots.style.gridTemplateColumns = 'repeat(' + (count <= 6 ? count : Math.ceil(count / 2)) + ', 0.4in)';
    });
  }

  [nameInput, rewardInput, countInput].forEach(function (el) {
    if (el) el.addEventListener('input', paint);
  });
  if (printButton) printButton.addEventListener('click', function () { window.print(); });
  paint();
})();
