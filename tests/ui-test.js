// Kiểm giao diện bằng jsdom: npm i jsdom rồi chạy node tests/ui-test.js
const fs = require('fs'), path = require('path'); let JSDOM;
try { ({ JSDOM } = require('jsdom')); } catch (e) { ({ JSDOM } = require(process.env.JSDOM || 'jsdom')); }
const g = path.join(__dirname, '..'), loi = []; let dat = 0;
const kiem = (t, ok, x = '') => { ok ? dat++ : loi.push(t); console.log((ok ? 'ĐẠT  ' : 'HỎNG ') + t + (x ? ' · ' + x : '')); };
const cho = async (f, n = 400) => { for (let i = 0; i < n; i++) { if (f()) return true; await new Promise(r => setTimeout(r, 25)); } return false; };
(async () => {
  const html = fs.readFileSync(g + '/index.html', 'utf8').replace(/<link[^>]+>/g, '').replace(/<script src="([^"]+)"><\/script>/g, '');
  const d = new JSDOM(html, { runScripts: 'outside-only', url: 'https://x.test/', pretendToBeVisual: true }), w = d.window, $ = i => w.document.getElementById(i);
  w.addEventListener('error', e => loi.push('lỗi trang: ' + e.message)); w.scrollTo = () => {}; w.matchMedia = () => ({ matches: true }); w.Element.prototype.scrollIntoView = () => {};
  w.localStorage.setItem('tnkm1', JSON.stringify({ optAnCuc: 'phudau', trinhuan: 'bot', huong: 'Nam' }));
  for (const f of ['vendor/3meta.js', 'vendor/KyMonCachCuc.js', 'vendor/KyMonEngine.js', 'km-lich.js', 'km-luat.js', 'km-noidung.js', 'app.js']) w.eval(fs.readFileSync(path.join(g, f), 'utf8'));
  const doi = (i, v) => { $(i).value = v; $(i).dispatchEvent(new w.Event('change', { bubbles: true })); };
  const xong = () => cho(() => !$('tiendo').innerHTML && $('ketqua').querySelector('h2')), sach = () => !/undefined|NaN|null|\[object/.test($('ketqua').textContent + $('chitietngay').textContent + $('chitietban').textContent + $('bangngay').textContent);
  await xong(); kiem('Mở trang là có kết quả ngay', !!w.document.querySelector('.the'), $('ketqua').querySelector('h2').textContent);
  kiem('Giờ tốt nhất mở sẵn la bàn và bàn 9 cung', w.document.querySelectorAll('.the svg [data-h]').length === 8 && w.document.querySelectorAll('.the .ban9>div').length === 9);
  kiem('Mặc định có đặt nhuận, ba mục kia như ảnh của người dùng', ['optHeThong', 'optDiCung', 'optAnCuc', 'optKyCung'].map(i => $(i).selectedOptions[0].textContent).join('|') === 'Hà Đồ Cửu Cung|Chuyển Bàn|Trí Nhuận Pháp (Có đặt nhuận)|Âm Dương Khôn');
  kiem('Ô Định Cục có đủ ba cách, đúng tên và thứ tự đã chốt', [...$('optAnCuc').options].map(o => o.textContent).join('|') === 'Triết Bổ Pháp (gần với Mao Sơn)|Trí Nhuận Pháp (Có đặt nhuận)|Trí Nhuận Pháp (Sách bổ)' && !$('trinhuan'));
  kiem('Lựa chọn lưu ở bản cũ được giữ, riêng cách tính trí nhuận theo mặc định mới', $('huong').value === 'Nam' && $('optAnCuc').value === 'trinhuan'); doi('huong', ''); await xong();
  { const cu = () => /Cục theo/.test($('ketqua').textContent), gc = () => $('ghi-chon').textContent, dc = () => $('ketqua').querySelector('.hop').textContent; const ds = []; for (const a of ['trietbo', 'phudau', 'trinhuan']) { doi('optAnCuc', a); await xong(); ds.push([cu(), gc().slice(0, 7), dc().includes('theo ' + $('optAnCuc').selectedOptions[0].textContent)]); }
    kiem('Chọn thẳng từng cách trong ô Định Cục: ghi chú và chi tiết bàn đổi theo', ds.every(x => x[2]) && ds.map(x => x[0]).join() === 'false,false,true' && ds.map(x => x[1]).join('|') === 'Triết B|Sách bổ|Có đặt ', JSON.stringify(ds)); }
  kiem('Ô Cách An có đủ ba cách, đúng thứ tự đã chốt', [...$('optDiCung').options].map(o => o.textContent).join('|') === 'Chuyển Bàn|Phi Toàn Bàn (8 cung)|Phi Toàn Bàn (9 cung)');
  { const giua = () => $('ketqua').querySelectorAll('.ban9>div')[4].textContent, gc = () => $('ghi-chon').textContent; doi('optDiCung', 'phi9'); await xong(); const a = giua(), b = gc(); doi('optDiCung', 'phi'); await xong(); const c = giua(), e = gc(); doi('optDiCung', 'chuyen'); await xong();
    kiem('Phi 9 cung: cung giữa hiện sao, thiên bàn, địa bàn riêng; ghi chú đổi theo', /T: .+Đ: /.test(a) && !/gửi/.test(a) && /gửi về cung/.test(c) && /Pháp Khiếu/.test(b) && /như bot/.test(e), a); }
  { const ky = () => $('optKyCung').value, canh = () => $('canh-cap').hidden ? '' : $('canh-cap').textContent, luuLai = () => JSON.parse(w.localStorage.getItem('tnkm4')).optKyCung, ten = () => $('optKyCung').selectedOptions[0].textContent, gc = () => $('ghi-chon').textContent;
    doi('optHeThong', 'lacthu'); doi('optDiCung', 'phi9'); const a = [ky(), canh(), luuLai()]; doi('optDiCung', 'chuyen'); const b = [ky(), canh(), luuLai()];
    kiem('Đổi Cách An thì Ký Khôn tự đi theo cặp và được lưu', a.join('|') === 'can_khon||can_khon' && b.join('|') === 'khon||khon', JSON.stringify([a, b]));
    doi('optKyCung', 'can_khon'); const c = [ky(), canh()]; doi('optDiCung', 'phi'); const d2 = [ky(), canh()]; doi('optKyCung', 'khon'); const e = canh(); doi('optDiCung', 'phi9'); doi('optKyCung', 'khon'); const f = [ky(), canh()]; doi('optDiCung', 'chuyen'); await xong();
    kiem('Chọn lệch cặp vẫn được, có cảnh báo nên đi cùng', c[0] === 'can_khon' && /^Chuyển Bàn nên đi cùng Âm Dương Khôn\./.test(c[1]) && f[0] === 'khon' && /^Phi Toàn Bàn \(9 cung\) nên đi cùng Dương Cấn - Âm Khôn\./.test(f[1]), c[1] + ' / ' + f[1]);
    { doi('optDiCung', 'phi9'); const l = [ky(), ten(), canh(), /Hệ Hà Đồ/.test(gc())]; doi('optHeThong', 'hado'); const h = [ky(), ten(), canh(), /Hệ Hà Đồ: Cấn 8 thuộc Mộc/.test(gc()), luuLai()]; doi('optKyCung', 'can_khon'); const lech = canh(); doi('optHeThong', 'lacthu'); const l2 = [ky(), ten(), canh()]; doi('optHeThong', 'hado'); doi('optDiCung', 'chuyen'); const cb = [ky(), ten(), canh(), /Hệ Hà Đồ/.test(gc())]; doi('optDiCung', 'phi9'); const h2 = [ky(), ten()];
      kiem('Phi 9 cung: Hà Đồ tự về Âm Dương Khôn có ghi chú, Lạc Thư về Dương Cấn - Âm Khôn', l.join('|') === 'can_khon|Dương Cấn - Âm Khôn||false' && h.join('|') === 'khon|Âm Dương Khôn (Hệ Hà Đồ)||true|khon' && l2.join('|') === 'can_khon|Dương Cấn - Âm Khôn|' && h2.join('|') === 'khon|Âm Dương Khôn (Hệ Hà Đồ)', JSON.stringify([l, h, l2, h2]));
      kiem('Hà Đồ, Phi 9 cung mà chọn Dương Cấn - Âm Khôn thì cảnh báo; về Chuyển Bàn thì hết ghi chú', /^Phi Toàn Bàn \(9 cung\) nên đi cùng Âm Dương Khôn \(Hệ Hà Đồ\)\. Bạn đang chọn Dương Cấn - Âm Khôn\.$/.test(lech) && cb.join('|') === 'khon|Âm Dương Khôn||false', lech);
      doi('optDiCung', 'chuyen'); doi('optKyCung', 'can_khon'); doi('optHeThong', 'lacthu'); kiem('Chuyển Bàn: đổi Hệ Thống không đụng tới Ký Khôn đang chọn', ky() === 'can_khon' && canh() !== ''); doi('optHeThong', 'hado'); doi('optKyCung', 'khon'); await xong(); }
    kiem('Phi 8 cung giữ nguyên Ký Khôn, không cảnh báo', d2.join('|') === 'can_khon|' && e === ''); }
  $('tu').value = '2027-02-06'; $('den').value = '2027-02-20'; const ra = {};
  for (const h of ['hado', 'lacthu']) for (const c of ['chuyen', 'phi', 'phi9']) for (const a of ['trinhuan', 'phudau', 'trietbo']) for (const k of ['khon', 'can_khon']) { $('optHeThong').value = h; $('optDiCung').value = c; $('optAnCuc').value = a; doi('optKyCung', k); await xong(); const t = $('ketqua').textContent; ra[t] = (ra[t] || 0) + 1; if (!sach()) loi.push('chữ hỏng ' + [h, c, a, k]); }
  kiem('36 tổ hợp cho kết quả khác nhau theo lựa chọn', Object.keys(ra).length >= 35, Object.keys(ra).length + ' kết quả khác nhau');
  doi('optHeThong', 'hado'); doi('optDiCung', 'chuyen'); doi('optAnCuc', 'trinhuan'); doi('optKyCung', 'khon'); await xong();
  for (const v of [...$('viec').options].map(o => o.value)) { doi('viec', v); await xong(); if (!sach()) loi.push('chữ hỏng việc ' + v); } kiem('Chạy đủ mọi việc', sach());
  doi('viec', 'dongtho'); kiem('Việc tại chỗ hiện ô tọa', !$('o-toa').hidden); doi('toa', 'Tý'); await xong(); kiem('Có tọa thì mọi giờ xét theo cung tọa', [...w.document.querySelectorAll('.the strong')].filter(x => x.closest('.dau')).every(x => x.textContent === 'Bắc')); doi('toa', '');
  doi('viec', 'cuoihoi'); kiem('Việc di chuyển ẩn ô tọa', $('o-toa').hidden); $('tuoi1').value = '1993'; doi('tuoi2', '1996'); await xong(); kiem('Nhập hai tuổi vẫn chạy', sach(), $('ketqua').querySelector('h2').textContent);
  doi('noi', '108.2|Đà Nẵng'); await xong(); kiem('Giờ mặt trời Đà Nẵng làm lệch khung giờ', /\d\d:[1-9]\d|\d\d:0[1-9]/.test(w.document.querySelector('.dau b').textContent), w.document.querySelector('.dau b').textContent); doi('noi', '');
  $('den').value = '2028-02-05'; doi('viec', 'chung'); await cho(() => !$('tiendo').innerHTML && /366|365/.test($('ketqua').textContent), 2000); kiem('Quét một năm', /365 ngày/.test($('ketqua').querySelector('h2').textContent), $('ketqua').querySelector('h2').textContent);
  $('den').value = '2027-02-01'; doi('viec', 'chung'); kiem('Ngày sai thì báo rõ', /trước ngày bắt đầu/.test($('ketqua').textContent));
  w.location.hash = '#xem-ngay'; await cho(() => !$('trang-xem-ngay').hidden); $('ngayxem').value = '2026-12-24'; $('ngayxem').onchange(); kiem('Xem ngày: 12 giờ x 8 hướng', w.document.querySelectorAll('.nhiet td button').length === 96 && sach());
  const o = $('chitietngay').querySelector('[data-lam=dongthuan]'); o.click(); kiem('So 36 cách lập bàn', w.document.querySelectorAll('.nhat i').length === 36, $('chitietngay').querySelector('.dt p').textContent);
  $('chitietngay').querySelector('svg [data-h="Nam"]').onclick(); kiem('Chạm hướng Nam đổi phần lý do', /^Nam:/.test($('chitietngay').querySelector('h3').textContent));
  w.location.hash = '#lap-ban'; await cho(() => !$('trang-lap-ban').hidden); let ok = true; for (const [t, x] of [['2026-12-24T22:59', 'Tân Hợi'], ['2026-12-24T23:00', 'Nhâm Tý'], ['2026-12-25T00:30', 'Nhâm Tý'], ['2026-12-25T01:00', 'Quý Sửu']]) { $('luc').value = t; $('luc').onchange(); if (!$('chitietban').querySelector('h2').textContent.endsWith(x) || !/Tháng|25\/12\/2026|24\/12\/2026/.test($('chitietban').textContent)) ok = false; } kiem('Lập bàn: mốc 23 giờ đúng trụ', ok && sach());
  w.location.hash = '#chon-gio'; await cho(() => !$('trang-chon-gio').hidden); $('tu').value = $('den').value = '2026-12-28'; $('tuoi1').value = $('tuoi2').value = ''; doi('hangmin', '1'); await xong(); const ty = [...w.document.querySelectorAll('.dau b')].map(x => x.textContent).find(x => x.includes('23:00 Chủ nhật'));
  kiem('Giờ Tý ghi rõ bắt đầu từ đêm hôm trước', ty === 'Từ 23:00 Chủ nhật 27/12/2026 đến 01:00 Thứ hai 28/12/2026', ty);
  w.location.hash = '#luat'; await cho(() => !$('trang-luat').hidden); kiem('Trang Luật', $('luat-noidung').querySelectorAll('details').length === 12 && $('khung-chon').hidden);
  // Mở lại trang với lựa chọn đã lưu
  const moLai = (khoa, luu) => { const v = new JSDOM(html, { runScripts: 'outside-only', url: 'https://y.test/', pretendToBeVisual: true }).window; v.scrollTo = () => {}; v.matchMedia = () => ({ matches: true }); v.Element.prototype.scrollIntoView = () => {};
    v.localStorage.setItem(khoa, JSON.stringify(luu)); for (const f of ['vendor/3meta.js', 'vendor/KyMonCachCuc.js', 'vendor/KyMonEngine.js', 'km-lich.js', 'km-luat.js', 'km-noidung.js', 'app.js']) v.eval(fs.readFileSync(path.join(g, f), 'utf8'));
    const q = i => v.document.getElementById(i); return [q('optHeThong').value, q('optDiCung').value, q('optKyCung').value, q('canh-cap').hidden ? '' : q('canh-cap').textContent]; };
  { const a = moLai('tnkm4', { optHeThong: 'lacthu', optDiCung: 'phi9', optKyCung: 'khon' }), b = moLai('tnkm4', { optHeThong: 'hado', optDiCung: 'phi9', optKyCung: 'can_khon' });
    kiem('Lựa chọn lệch cặp đã lưu: mở lại không tự đổi, có cảnh báo', a[2] === 'khon' && a[3] !== '' && b[2] === 'can_khon' && b[3] !== '', a[3] + ' / ' + b[3]);
    const c = moLai('tnkm3', { optHeThong: 'hado', optDiCung: 'phi9', optKyCung: 'can_khon' }), e = moLai('tnkm3', { optHeThong: 'lacthu', optDiCung: 'phi9', optKyCung: 'can_khon' });
    kiem('Lựa chọn lưu từ bản trước: Hà Đồ, Phi 9 cung chuyển sang cặp mới, Lạc Thư giữ nguyên', c.join('|') === 'hado|phi9|khon|' && e.join('|') === 'lacthu|phi9|can_khon|', JSON.stringify([c, e])); }
  console.log(`\n${dat} đạt, ${loi.length} hỏng`, loi.join(' | ')); process.exit(loi.length ? 1 : 0);
})();
