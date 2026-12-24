// km-locngay.js - Lọc ngày bằng bot xem ngày trước, rồi mới chọn giờ Kỳ Môn.
// Soạn sẵn cho lúc chuyển sang bot Telegram. Trang thử chưa dùng file này và chưa bot nào nối vào đây.
// Lý do: Bảo Giám dặn dùng Kỳ Môn vẫn phải "檢點", tức kiểm thêm cát hung thần sát của ngày.
// File chỉ đọc kết quả mà CR_run của bot xem ngày (đối chiếu với bản 1.22.4) trả về, không chép luật nào của bot đó.
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory(require('./km-lich.js'), require('./km-luat.js'));
  else root.KMLocNgay = factory(root.KMLich, root.KMLuat);
}(typeof globalThis !== 'undefined' ? globalThis : this, function (L, K) {
  'use strict';
  // Việc của Kỳ Môn sang mã việc của bot xem ngày. Lánh việc không có mã riêng nên dùng việc chung.
  const VIEC_BOT = { chung: 'chung', khaitruong: 'khai_truong', kyket: 'ky_ket', xuathanh: 'xuat_hanh', cuoihoi: 'cuoi_hoi', nhaptrach: 'nhap_trach', dongtho: 'dong_tho', antang: 'an_tang', nhamchuc: 'nham_chuc', thicu: 'thi_cu', doino: 'cau_tai', lantranh: 'chung', chuabenh: 'chua_benh', cungte: 'cung_te' };
  const khoa = ms => { const t = L.tach(ms); return `${L.p2(t.d)}/${L.p2(t.m)}/${t.y}`; };

  // ketQua: một hoặc nhiều kết quả CR_run (mỗi năm một lần chạy).
  // muc 'batbuoc': giữ mọi ngày qua hết tiêu chí loại của bot. muc 'chon': chỉ giữ ngày bot chọn ra để báo khách.
  // Trả về hàm (ms của ngày) => { duoc, diem, lyDo }. Ngày bot chưa chạy tới thì không cho qua và nói rõ.
  function taoBoLoc(ketQua, muc = 'batbuoc') {
    const bang = {};
    for (const kq of [].concat(ketQua)) for (const th of kq.months) {
      const chon = new Set(th.days.map(e => e.day.solarStr));
      for (const e of th.all) {
        const loi = e.fails.map(f => f.t), ngay = e.day.solarStr, duoc = !loi.length && (muc !== 'chon' || chon.has(ngay));
        bang[ngay] = { duoc, diem: e.score, lyDo: loi.length ? loi.join(', ') : duoc ? '' : 'Bot xem ngày không chọn ngày này' };
      }
    }
    return ms => bang[khoa(ms)] || { duoc: false, diem: 0, lyDo: 'Bot xem ngày chưa xét ngày này' };
  }

  // Quét từ ngày tu đến ngày den. loc: hàm của taoBoLoc, bỏ trống thì chỉ xét theo Kỳ Môn.
  // tc: như xetMotGio, thêm khung: [giờ đầu, giờ cuối] theo thứ tự 0 (Tý) đến 11 (Hợi) và hangMin.
  function timGio({ tu, den, chon, tc, loc, kinhDo = null }) {
    const [k0, k1] = tc.khung || [0, 11], min = tc.hangMin || 3, gio = [], bo = [];
    for (let ms = tu; ms <= den; ms += L.NGAY) {
      const n = loc ? loc(ms) : { duoc: true, lyDo: '' };
      if (!n.duoc) { bo.push({ ms, ngay: khoa(ms), boi: 'bot xem ngày', lyDo: n.lyDo }); continue; }
      const gs = L.gioTrongNgay(ms, kinhDo), tiet = K.tietDoiThang(gs), lyDo = [];
      for (const g of gs.slice(k0, k1 + 1)) {
        const r = K.xetMotGio(g, chon, tc);
        lyDo.push(r.ngay.bo ? r.ngay.kq.filter(x => x.muc === 'loai').map(x => x.ten).join(', ') : '');
        if (r.ngay.bo && !tiet) break;
        if (r.ngay.bo) continue; // ngày giao tiết: xét từng giờ
        if (r.hang >= min) gio.push({ ms, ngay: khoa(ms), gio: g, hang: r.hang, diem: r.diem, huong: r.chinh.huong, cat: r.chinh.cat || null, diemNgay: n.diem, r }); // cat: khung còn dùng được khi giờ vắt qua giao tiết
      }
      const k = K.gomNgay(lyDo, gs, tiet); // phan: chỉ một phần của ngày bị kỵ, giờ còn lại vẫn nằm trong gio
      if (k.bo || k.phan) bo.push({ ms, ngay: khoa(ms), boi: 'Kỳ Môn', lyDo: k.bo || k.phan, motPhan: !k.bo });
    }
    gio.sort((a, b) => b.hang - a.hang || b.diem - a.diem || a.gio.tu - b.gio.tu);
    return { gio, bo };
  }
  return { VIEC_BOT, taoBoLoc, timGio };
}));
