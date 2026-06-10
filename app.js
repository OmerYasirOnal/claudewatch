(function () {
  'use strict';

  var qrInput       = document.getElementById('qr-input');
  var qrOutput      = document.getElementById('qr-output');
  var qrFrame       = document.getElementById('qr-frame');
  var qrPlaceholder = document.getElementById('qr-placeholder');
  var downloadBtn   = document.getElementById('download-btn');
  var warning       = document.getElementById('warning');
  var charCountEl   = document.getElementById('char-count');

  var qrInstance    = null;
  var debounceTimer = null;
  var currentText   = '';

  // Restore last input from localStorage
  var saved = localStorage.getItem('qr_last_input');
  if (saved) {
    qrInput.value = saved;
    updateCharCount(saved.length);
    generateQR(saved);
  }

  qrInput.addEventListener('input', function () {
    var text = qrInput.value;
    updateCharCount(text.length);
    localStorage.setItem('qr_last_input', text);

    if (text.trim().length > 0) {
      warning.classList.add('hidden');
    }

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () {
      generateQR(text);
    }, 80);
  });

  downloadBtn.addEventListener('click', function () {
    var text = qrInput.value.trim();
    if (!text) {
      warning.textContent = '⚠️ Lütfen bir metin veya URL girin.';
      warning.classList.remove('hidden');
      qrInput.focus();
      return;
    }
    downloadQR();
  });

  function updateCharCount(len) {
    charCountEl.textContent = len;
    var parent = charCountEl.parentElement;
    parent.classList.remove('near-limit', 'at-limit');
    if (len >= 2000) {
      parent.classList.add('at-limit');
    } else if (len >= 1600) {
      parent.classList.add('near-limit');
    }
  }

  function generateQR(text) {
    var trimmed = text.trim();

    if (!trimmed) {
      clearQR();
      downloadBtn.disabled = true;
      return;
    }

    if (trimmed === currentText && qrInstance) {
      return;
    }

    currentText = trimmed;
    qrOutput.innerHTML = '';

    // Determine size based on viewport
    var size = window.innerWidth <= 480 ? 260 : 300;

    try {
      qrInstance = new QRCode(qrOutput, {
        text: trimmed,
        width: size,
        height: size,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });

      qrPlaceholder.style.display = 'none';
      qrFrame.classList.add('visible');
      qrOutput.classList.remove('hidden');
      qrOutput.classList.remove('appear');
      // Trigger reflow for re-animation
      void qrOutput.offsetWidth;
      qrOutput.classList.add('appear');

      downloadBtn.disabled = false;
      warning.classList.add('hidden');
    } catch (e) {
      clearQR();
      downloadBtn.disabled = true;
      warning.textContent = '⚠️ QR kod oluşturulamadı. Metin çok uzun olabilir.';
      warning.classList.remove('hidden');
    }
  }

  function clearQR() {
    qrOutput.innerHTML = '';
    qrInstance = null;
    currentText = '';
    qrOutput.classList.add('hidden');
    qrOutput.classList.remove('appear');
    qrFrame.classList.remove('visible');
    qrPlaceholder.style.display = '';
  }

  function downloadQR() {
    var canvas = qrOutput.querySelector('canvas');
    if (!canvas) {
      var img = qrOutput.querySelector('img');
      if (!img) {
        warning.textContent = '⚠️ İndirilecek QR kodu bulunamadı.';
        warning.classList.remove('hidden');
        return;
      }
      convertImgToCanvas(img, function (c) {
        triggerDownload(c);
      });
      return;
    }
    triggerDownload(canvas);
  }

  function convertImgToCanvas(img, cb) {
    var size = window.innerWidth <= 480 ? 260 : 300;
    var c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    var ctx = c.getContext('2d');
    if (img.complete) {
      ctx.drawImage(img, 0, 0, size, size);
      cb(c);
    } else {
      img.onload = function () {
        ctx.drawImage(img, 0, 0, size, size);
        cb(c);
      };
    }
  }

  function triggerDownload(canvas) {
    try {
      var dataURL = canvas.toDataURL('image/png');
      var link = document.createElement('a');
      link.href = dataURL;
      link.download = 'qrcode.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      warning.textContent = '⚠️ İndirme sırasında bir hata oluştu.';
      warning.classList.remove('hidden');
    }
  }

})();
