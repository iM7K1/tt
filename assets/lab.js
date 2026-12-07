/* Shared helpers for the practice lab. */
(function (g) {
  'use strict';
  var KEY = 'lab';

  /* Flags are XOR+base64 encoded so that a casual View Source is not a shortcut. */
  g.labDecode = function (b64) {
    var s = atob(b64), out = '';
    for (var i = 0; i < s.length; i++) {
      out += String.fromCharCode(s.charCodeAt(i) ^ KEY.charCodeAt(i % KEY.length));
    }
    return out;
  };

  /* Non-cryptographic digest, used only to verify submitted flags without storing them. */
  g.labHash = function (s) {
    var a = 0x811c9dc5, b = 5381;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      a = Math.imul(a ^ c, 0x01000193) >>> 0;
      b = (((b << 5) + b) + c) >>> 0;
    }
    return ('00000000' + a.toString(16)).slice(-8) + ('00000000' + b.toString(16)).slice(-8);
  };

  g.labParam = function (name, fallback) {
    var v = new URLSearchParams(location.search).get(name);
    return v === null ? (fallback === undefined ? null : fallback) : v;
  };

  g.labEscape = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  g.labJSON = function (obj) { return JSON.stringify(obj, null, 2); };

  /* Small localStorage wrapper: storage can be unavailable or full. */
  g.labStore = {
    get: function (k, dflt) {
      try { var r = localStorage.getItem(k); return r === null ? dflt : JSON.parse(r); }
      catch (e) { return dflt; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
    }
  };

  /* Renders the fake address bar at the top of every challenge page. */
  g.labUrlBar = function (path) {
    document.write('<div class="urlbar">&#128274;&nbsp; http://lab.local<b>' +
      g.labEscape(path) + '</b></div>');
  };
})(window);
