function wilsonLower(k, n) {
  if (!n) return 0; var z = 1.959964, p = k / n, d = 1 + z * z / n;
  return (p + z * z / (2 * n) - z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d;
}
function runsNeeded(target) { return Math.ceil(Math.log(0.05) / Math.log(target)); }
function parse(text) {
  var rows = [], bad = 0;
  String(text || '').split(/\r?\n/).forEach(function (l, i) {
    if (!l.trim()) return; var p = l.split(',').map(function (x) { return x.trim(); });
    if (i === 0 && /^case$/i.test(p[0])) return;
    if (p.length < 3 || !p[0]) { bad++; return; }
    rows.push({ c: p[0], pass: /^(pass|passed|yes|true|1|ok)$/i.test(p[2]) });
  });
  return { rows: rows, bad: bad };
}
function analyse(rows) {
  var by = {}, k = 0; rows.forEach(function (r) { var x = by[r.c] = by[r.c] || { name: r.c, n: 0, k: 0 }; x.n++; if (r.pass) { x.k++; k++; } });
  var cases = Object.keys(by).map(function (n) { var x = by[n]; x.kind = x.k === x.n ? 'stable' : x.k === 0 ? 'always failing' : 'flaky'; return x; });
  return { n: rows.length, k: k, rate: rows.length ? k / rows.length : 0, lower: wilsonLower(k, rows.length), cases: cases };
}
function run(inputs) {
  var d = parse(inputs[0]); if (!d.rows.length) return { error: 'Use: case, run, pass' };
  var t = Number(inputs[1]); if (!(t > 0 && t < 100)) t = 99.9; var target = t / 100;
  var a = analyse(d.rows), need = runsNeeded(target), ok = a.lower >= target, flaky = a.cases.filter(function (c) { return c.kind === 'flaky'; }), bad = a.cases.filter(function (c) { return c.kind === 'always failing'; });
  var pct = function (x) { return (x * 100).toFixed(2) + '%'; };
  return {
    stats: [['runs', a.n], ['pass rate', pct(a.rate)], ['95% lower bound', pct(a.lower)], ['verdict at ' + t + '%', ok ? 'supported' : 'not supported']],
    table: { head: ['Case', 'Runs', 'Passed', 'Status'], rows: a.cases.map(function (c) { return [c.name, c.n, c.k, c.kind]; }) },
    items: [{ sev: ok ? 'ok' : 'high', title: ok ? 'The evidence supports ' + t + '%' : 'The evidence does not support ' + t + '% yet', text: 'Lower bound ' + pct(a.lower) + ' from ' + a.k + ' of ' + a.n + ' passes. With zero failures you would need at least ' + need + ' runs to back ' + t + '% at 95% confidence.' }].concat(bad.length ? [{ sev: 'high', title: 'Always failing: ' + bad.map(function (c) { return c.name; }).join(', '), text: 'Fix these before measuring anything else.' }] : []).concat(flaky.length ? [{ sev: 'medium', title: 'Flaky: ' + flaky.map(function (c) { return c.name + ' (' + c.k + '/' + c.n + ')'; }).join(', '), text: 'Same input, different outcome. Look at temperature, tool errors and ordering.' }] : [])
  };
}
function sample() { var r = ['case,run,pass'], i; for (i = 1; i <= 10; i++) r.push('refund-policy,' + i + ',pass'); for (i = 1; i <= 10; i++) r.push('order-lookup,' + i + ',' + (i <= 7 ? 'pass' : 'fail')); for (i = 1; i <= 10; i++) r.push('multi-step-return,' + i + ',fail'); return r.join('\n'); }
var SAMPLE_INPUTS = [sample(), '99.9'];
