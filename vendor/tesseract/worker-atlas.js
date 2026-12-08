/* Atlas — enveloppe du worker tesseract.js.
   Certains hébergeurs (dont les artefacts Claude) ne servent pas les fichiers .gz : les données de langue
   sont alors lues dans une copie en base64 (fra.traineddata.gz.b64.txt), décodée ici. */
(function () {
  var realFetch = self.fetch.bind(self);
  var isGz = function (b) { return b.length > 2 && b[0] === 31 && b[1] === 139; };
  self.fetch = function (input, init) {
    var url = String((input && input.url) || input);
    if (!/\.traineddata\.gz$/.test(url)) return realFetch(input, init);
    return realFetch(url, init).then(function (r) {
      return r.ok ? r.arrayBuffer().then(function (buf) { return isGz(new Uint8Array(buf)) ? buf : null; }) : null;
    }).catch(function () { return null; }).then(function (buf) {
      if (buf) return new Response(buf, { status: 200 });
      return realFetch(url + '.b64.txt', init).then(function (t) {
        if (!t.ok) return t;
        return t.text().then(function (s) {
          var bin = atob(s.replace(/\s+/g, '')), a = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
          return new Response(a, { status: 200 });
        });
      });
    });
  };
  importScripts('worker.min.js');
})();
