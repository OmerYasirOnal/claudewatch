(function () {
  'use strict';

  var qrInput      = document.getElementById('qr-input');
  var qrOutput     = document.getElementById('qr-output');
  var qrPlaceholder = document.getElementById('qr-placeholder');
  var downloadBtn  = document.getElementById('download-btn');
  var warning      = document.getElementById('warning');
  var charCountEl  = document.getElementById('char-count');

  var qrInstance   = null;
  var debounceTimer = null;
  var currentText  = '';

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

    // Hide warning as user types
    if (text.trim().length > 0) {
      warning.classList.add('hidden');
    }

    // Debounce QR generation slightly for performance on fast typing
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () {
      generateQR(text);
    }, 80);
  });

  downloadBtn.addEventListener('click', function () {
    var text = qrInput.value.trim();
    if (!text) {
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
      // Clear QR
      clearQR();
      downloadBtn.disabled = true;
      return;
    }

    // If same text, skip regeneration
    if (trimmed === currentText && qrInstance) {
      return;
    }

    currentText = trimmed;

    // Clear previous
    qrOutput.innerHTML = '';

    try {
      qrInstance = new QRCode(qrOutput, {
        text: trimmed,
        width: 300,
        height: 300,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });

      // Show QR output, hide placeholder
      qrPlaceholder.style.display = 'none';
      qrOutput.classList.remove('hidden');
      qrOutput.classList.add('visible');
      downloadBtn.disabled = false;
      warning.classList.add('hidden');
    } catch (e) {
      // QR generation failed (text too long, etc.)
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
    qrOutput.classList.remove('visible');
    qrPlaceholder.style.display = '';
  }

  function downloadQR() {
    // Try to get canvas from QRCode output
    var canvas = qrOutput.querySelector('canvas');
    if (!canvas) {
      // qrcodejs may have rendered an <img> instead — convert it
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
    var c = document.createElement('canvas');
    c.width = 300;
    c.height = 300;
    var ctx = c.getContext('2d');
    // Wait for image to be loaded
    if (img.complete) {
      ctx.drawImage(img, 0, 0, 300, 300);
      cb(c);
    } else {
      img.onload = function () {
        ctx.drawImage(img, 0, 0, 300, 300);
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
