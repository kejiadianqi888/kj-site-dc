/* 直流电压组合检索：输入电压 → 输出电压，直接跳到对应组合页 */
(function () {
  var VIN = window.__VIN__ || [];
  var MAP = window.__MAP__ || {};
  var srcSel = document.getElementById('srcSel');
  var dstSel = document.getElementById('dstSel');
  var out = document.getElementById('selOut');
  if (!srcSel || !dstSel || !out) return;

  function fill(sel, list, def) {
    sel.innerHTML = '';
    list.forEach(function (v) {
      var o = document.createElement('option');
      o.value = v; o.textContent = '直流 ' + v + 'V';
      sel.appendChild(o);
    });
    if (def && list.indexOf(def) >= 0) sel.value = def;
  }

  function render() {
    var a = srcSel.value, b = dstSel.value;
    document.getElementById('srcHint').textContent = 'DC ' + a + 'V';
    document.getElementById('dstHint').textContent = 'DC ' + b + 'V';
    var key = a + '-' + b;
    if (a === b) {
      out.innerHTML = '<div class="res"><h3>输入与输出相同</h3><p>直流电压相同，不需要变换；如需稳压、隔离或大电流供电，请选择同电压的隔离型直流电源。</p>' +
        '<p><a class="btn" href="products.html">查看全部机型</a></p></div>';
      return;
    }
    var hit = MAP[key];
    var typ = (+b > +a) ? '升压（Boost）' : '降压（Buck）';
    var ratio = (b / a).toFixed(2);
    var html = '<div class="res"><h3>直流 ' + a + 'V → 直流 ' + b + 'V<span class="tag">' + typ + ' · 变比 ' + ratio + '</span></h3>';
    html += '<p>该组合属于' + typ + '，需要 DC-DC 直流变换器：输入侧经全桥/推挽变换后高频整流，闭环稳压输出 ' + b + 'V，输入输出电气隔离，纹波 ≤0.5%，效率 ≥94%。</p>';
    if (hit) {
      html += '<p><b>可直接查看：</b></p><div class="plist"><a class="pill" href="' + hit.u + '">直流' + a + 'V转直流' + b + 'V 直流变换器（机型与参数）</a></div>';
    } else {
      html += '<p><b>该电压组合需按单台非标设计</b>，请把负载电流与安装方式发给我们，工程师给出方案后按图生产。</p>';
    }
    html += '<p style="margin-top:14px"><a class="btn" href="' + (hit ? hit.u : 'contact.html') + '">' + (hit ? '查看该组合机型' : '提交非标需求') + '</a> ' +
      '<a class="btn ghost" href="contact.html">让工程师核算电流与容量</a></p></div>';
    out.innerHTML = html;
  }

  fill(srcSel, VIN, 12);
  fill(dstSel, VIN, 24);
  srcSel.addEventListener('change', render);
  dstSel.addEventListener('change', render);
  render();

  document.querySelectorAll('.quick button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var a = btn.getAttribute('data-src'), b = btn.getAttribute('data-dst');
      if (VIN.indexOf(+a) >= 0) srcSel.value = a;
      if (VIN.indexOf(+b) >= 0) dstSel.value = b;
      render();
      document.getElementById('selector').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
