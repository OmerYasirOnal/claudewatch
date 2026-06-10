'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

// Pure helper logic extracted for testing
// (mirrors the logic inside app.js)

function getCharCountClass(len) {
  if (len >= 2000) return 'at-limit';
  if (len >= 1600) return 'near-limit';
  return '';
}

function shouldShowWarning(text) {
  return text.trim().length === 0;
}

function getDownloadFilename() {
  return 'qrcode.png';
}

describe('QR Kod Üretici — helper logic', function () {

  describe('getCharCountClass', function () {
    it('returns empty string for short text', function () {
      assert.equal(getCharCountClass(0), '');
      assert.equal(getCharCountClass(100), '');
      assert.equal(getCharCountClass(1599), '');
    });

    it('returns near-limit between 1600 and 1999', function () {
      assert.equal(getCharCountClass(1600), 'near-limit');
      assert.equal(getCharCountClass(1800), 'near-limit');
      assert.equal(getCharCountClass(1999), 'near-limit');
    });

    it('returns at-limit at 2000', function () {
      assert.equal(getCharCountClass(2000), 'at-limit');
    });
  });

  describe('shouldShowWarning', function () {
    it('returns true for empty string', function () {
      assert.equal(shouldShowWarning(''), true);
    });

    it('returns true for whitespace-only string', function () {
      assert.equal(shouldShowWarning('   '), true);
      assert.equal(shouldShowWarning('\n\t'), true);
    });

    it('returns false for non-empty text', function () {
      assert.equal(shouldShowWarning('hello'), false);
      assert.equal(shouldShowWarning('https://example.com'), false);
    });
  });

  describe('getDownloadFilename', function () {
    it('returns qrcode.png', function () {
      assert.equal(getDownloadFilename(), 'qrcode.png');
    });
  });

});
