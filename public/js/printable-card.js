(function () {
  var nameInput = document.getElementById('card-venue');
  var rewardInput = document.getElementById('card-reward');
  var countInput = document.getElementById('card-count');
  var printButton = document.getElementById('print-cards');
  var picker = document.getElementById('mark-picker');
  var logoInput = document.getElementById('card-logo');
  var logoStatus = document.getElementById('logo-status');
  var clearLogoButton = document.getElementById('clear-logo');
  var allColor = document.getElementById('card-color-all');
  var colorInputs = document.querySelectorAll('#card-colors .card-color');
  var cards = document.querySelectorAll('.punch-card');
  var symbolId = 'none';
  var logoUrl = '';
  var logoToken = 0;
  var maxLogoBytes = 4 * 1024 * 1024;
  var logoTypes = { 'image/png': 1, 'image/jpeg': 1, 'image/webp': 1, 'image/gif': 1 };

  function clampCount(value) {
    var n = parseInt(value, 10);
    if (isNaN(n)) return 8;
    return Math.min(12, Math.max(4, n));
  }

  function tone(hex) {
    var match = /^#([0-9a-f]{6})$/i.exec(hex || '');
    var raw = match ? match[1] : 'ffffff';
    var r = parseInt(raw.slice(0, 2), 16);
    var g = parseInt(raw.slice(2, 4), 16);
    var b = parseInt(raw.slice(4, 6), 16);
    var y = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    var light = y > 0.62;
    return {
      bg: '#' + raw.toLowerCase(),
      ink: light ? '#0f172a' : '#f8fafc',
      muted: light ? '#475569' : '#e2e8f0',
      faint: light ? '#64748b' : '#cbd5e1',
      line: light ? '#94a3b8' : '#e2e8f0'
    };
  }

  function setLogoStatus(message) {
    if (!logoStatus) return;
    logoStatus.textContent = message || '';
    logoStatus.hidden = !message;
  }

  function syncSymbolButtons() {
    if (!picker) return;
    var buttons = picker.querySelectorAll('.mark-btn');
    for (var i = 0; i < buttons.length; i++) {
      var on = !logoUrl && buttons[i].getAttribute('data-symbol') === symbolId;
      buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function markEl(card) {
    var head = card.querySelector('.punch-card__head');
    var nameEl = card.querySelector('.punch-card__name');
    if (!nameEl) return null;
    if (!head) {
      head = document.createElement('div');
      head.className = 'punch-card__head';
      nameEl.parentNode.insertBefore(head, nameEl);
      head.appendChild(nameEl);
    }
    var mark = head.querySelector('.punch-card__mark');
    if (!mark) {
      mark = document.createElement('span');
      mark.className = 'punch-card__mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.hidden = true;
      head.insertBefore(mark, nameEl);
    }
    return mark;
  }

  function fillMark(mark) {
    while (mark.firstChild) mark.removeChild(mark.firstChild);
    if (logoUrl) {
      var img = document.createElement('img');
      img.alt = '';
      img.src = logoUrl;
      mark.appendChild(img);
      mark.hidden = false;
      return;
    }
    if (symbolId !== 'none' && picker) {
      var btn = picker.querySelector('.mark-btn[data-symbol="' + symbolId + '"]');
      var svg = btn ? btn.querySelector('svg') : null;
      if (svg) {
        mark.appendChild(svg.cloneNode(true));
        mark.hidden = false;
        return;
      }
    }
    mark.hidden = true;
  }

  function paint() {
    var name = nameInput ? nameInput.value.trim() : '';
    var reward = rewardInput ? rewardInput.value.trim() : '';
    var count = clampCount(countInput ? countInput.value : 8);
    for (var c = 0; c < cards.length; c++) {
      var card = cards[c];
      var nameEl = card.querySelector('.punch-card__name');
      var rewardEl = card.querySelector('.punch-card__reward');
      var dots = card.querySelector('.punch-card__dots');
      var mark = markEl(card);
      var colorInput = colorInputs[c];
      var colors = tone(colorInput ? colorInput.value : '#ffffff');
      card.style.backgroundColor = colors.bg;
      card.style.setProperty('--card-ink', colors.ink);
      card.style.setProperty('--card-muted', colors.muted);
      card.style.setProperty('--card-faint', colors.faint);
      card.style.setProperty('--card-line', colors.line);
      card.style.setProperty('-webkit-print-color-adjust', 'exact');
      card.style.setProperty('print-color-adjust', 'exact');
      if (nameEl) {
        nameEl.textContent = name || 'Your venue';
        nameEl.classList.toggle('is-empty', !name);
      }
      if (rewardEl) {
        rewardEl.textContent = reward || 'Your reward';
        rewardEl.classList.toggle('is-empty', !reward);
      }
      if (mark) fillMark(mark);
      if (!dots) continue;
      dots.innerHTML = '';
      for (var i = 1; i <= count; i++) {
        var dot = document.createElement('span');
        dot.className = 'punch-card__dot';
        dot.textContent = String(i);
        dots.appendChild(dot);
      }
      dots.style.gridTemplateColumns = 'repeat(' + (count <= 6 ? count : Math.ceil(count / 2)) + ', 0.4in)';
    }
  }

  function logoType(file) {
    if (logoTypes[file.type]) return file.type;
    var name = (file.name || '').toLowerCase();
    if (/\.png$/.test(name)) return 'image/png';
    if (/\.jpe?g$/.test(name)) return 'image/jpeg';
    if (/\.webp$/.test(name)) return 'image/webp';
    if (/\.gif$/.test(name)) return 'image/gif';
    return '';
  }

  function readLogo(file, done) {
    if (!logoType(file)) {
      done(null, 'Use a PNG, JPG, WebP, or GIF.');
      return;
    }
    if (file.size > maxLogoBytes) {
      done(null, 'Use an image under 4 MB.');
      return;
    }
    var reader = new FileReader();
    reader.onerror = function () {
      done(null, 'That image could not be read. Try a PNG or JPG.');
    };
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var maxEdge = 256;
        var longest = Math.max(img.width, img.height);
        var scale = longest > maxEdge ? maxEdge / longest : 1;
        var canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        var ctx = canvas.getContext('2d');
        if (!ctx) {
          done(null, 'That image could not be read. Try a PNG or JPG.');
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        done(canvas.toDataURL('image/png'));
      };
      img.onerror = function () {
        done(null, 'That image could not be read. Try a PNG or JPG.');
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  function clearLogo() {
    logoToken += 1;
    logoUrl = '';
    if (logoInput) logoInput.value = '';
    if (clearLogoButton) clearLogoButton.hidden = true;
    setLogoStatus('');
    syncSymbolButtons();
    paint();
  }

  function chooseSymbol(id) {
    var known = { none: 1, coffee: 1, beer: 1, wine: 1, pizza: 1 };
    symbolId = known[id] ? id : 'none';
    logoToken += 1;
    logoUrl = '';
    if (logoInput) logoInput.value = '';
    if (clearLogoButton) clearLogoButton.hidden = true;
    setLogoStatus('');
    syncSymbolButtons();
    paint();
  }

  [nameInput, rewardInput, countInput].forEach(function (el) {
    if (el) el.addEventListener('input', paint);
  });

  if (picker) {
    picker.addEventListener('click', function (event) {
      var node = event.target;
      while (node && node !== picker) {
        if (node.classList && node.classList.contains('mark-btn')) {
          chooseSymbol(node.getAttribute('data-symbol') || 'none');
          return;
        }
        node = node.parentNode;
      }
    });
  }

  if (logoInput) {
    logoInput.addEventListener('change', function () {
      var file = logoInput.files && logoInput.files[0];
      if (!file) return;
      var token = ++logoToken;
      readLogo(file, function (url, message) {
        if (token !== logoToken) return;
        if (!url) {
          logoInput.value = '';
          setLogoStatus(message);
          return;
        }
        logoUrl = url;
        if (clearLogoButton) clearLogoButton.hidden = false;
        setLogoStatus('Logo added. It prints on each card.');
        syncSymbolButtons();
        paint();
      });
    });
  }

  if (clearLogoButton) clearLogoButton.addEventListener('click', clearLogo);

  if (allColor) {
    allColor.addEventListener('input', function () {
      for (var i = 0; i < colorInputs.length; i++) colorInputs[i].value = allColor.value;
      paint();
    });
  }

  for (var i = 0; i < colorInputs.length; i++) {
    colorInputs[i].addEventListener('input', paint);
  }

  if (printButton) {
    printButton.addEventListener('click', function () {
      paint();
      window.print();
    });
  }

  syncSymbolButtons();
  paint();
})();
