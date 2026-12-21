(function () {
  'use strict';
  var all = document.querySelector('.cv-all');
  if (all) {
    var parts = document.querySelectorAll('.cv-text details');
    all.hidden = false;
    all.addEventListener('click', function () {
      var open = all.textContent === all.dataset.open;
      parts.forEach(function (part) { part.open = open; });
      all.textContent = open ? all.dataset.fold : all.dataset.open;
    });
  }
  var EMOJI = ['1f3ac', '1f4c4', '1f4ce', '1f4d5', '1f4d6', '1f4d7', '1f4d8', '1f4d9', '1f5e3'];
  function drawsNewestEmoji() {
    try {
      var canvas = document.createElement('canvas');
      var ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.textBaseline = 'top';
      ctx.font = '600 32px Arial';
      ctx.fillText('🫈', 0, 0);
      var pixel = ctx.getImageData(16, 16, 1, 1).data;
      return pixel[0] + pixel[1] + pixel[2] + pixel[3] !== 0;
    } catch (e) {
      return true;
    }
  }
  function swapEmoji(root) {
    var chars = EMOJI.map(function (code) { return String.fromCodePoint(parseInt(code, 16)); });
    var pattern = new RegExp('(' + chars.join('|') + ')️?', 'u');
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) {
      if (pattern.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode);
    }
    nodes.forEach(function (node) {
      var rest = node.nodeValue;
      var out = document.createDocumentFragment();
      var match;
      while ((match = pattern.exec(rest))) {
        if (match.index) out.appendChild(document.createTextNode(rest.slice(0, match.index)));
        var img = document.createElement('img');
        img.draggable = false;
        img.setAttribute('role', 'img');
        img.className = 'emoji';
        img.alt = match[0];
        img.src = '/assets/emoji/' + match[1].codePointAt(0).toString(16) + '.svg';
        out.appendChild(img);
        rest = rest.slice(match.index + match[0].length);
      }
      if (rest) out.appendChild(document.createTextNode(rest));
      node.parentNode.replaceChild(out, node);
    });
  }
  var content = document.querySelector('.entry-content');
  if (content && !drawsNewestEmoji()) swapEmoji(content);
})();
