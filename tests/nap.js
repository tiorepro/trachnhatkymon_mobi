// Nạp các file của module vào Node theo đúng thứ tự trang web.
const fs = require('fs'), vm = require('vm'), path = require('path');
module.exports = function nap(engine = 'vendor/KyMonEngine.js') {
  const c = { console, Date, Math }; c.window = c; c.globalThis = c; vm.createContext(c);
  const g = path.join(__dirname, '..');
  for (const f of ['vendor/3meta.js', 'vendor/KyMonCachCuc.js', engine, 'km-lich.js', 'km-luat.js', 'km-locngay.js'])
    if (fs.existsSync(path.join(g, f))) vm.runInContext(fs.readFileSync(path.join(g, f), 'utf8'), c, { filename: f });
  return c;
};
