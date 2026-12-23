// km-lich.js - Lịch cho Trạch nhật Kỳ Môn: tiết khí giờ Việt Nam, can chi, âm lịch Việt Nam,
// trí nhuận theo sách (siêu thần, tiếp khí, đặt nhuận), giờ mặt trời thật.
// Không đụng tới giao diện, nên sau này bot Telegram dùng lại được nguyên file.
// Quy ước: mọi mốc giờ là "giờ đồng hồ Việt Nam" ghi dưới dạng mili giây Date.UTC(năm, tháng, ngày, giờ, phút).
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.KMLich = factory();
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const PHUT = 60000, GIO = 3600000, NGAY = 86400000;
  const mod = (a, n) => ((a % n) + n) % n;
  const canChi = i => CAN[mod(i, 10)] + ' ' + CHI[mod(i, 12)];
  const idx60 = (can, chi) => { const c = CAN.indexOf(can), h = CHI.indexOf(chi); return mod(6 * c - 5 * h, 60); };

  // ---------- Ngày ----------
  const msNgay = (y, m, d) => Date.UTC(y, m - 1, d);
  const tach = ms => { const t = new Date(ms); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), p: t.getUTCMinutes(), thu: t.getUTCDay() }; };
  const p2 = n => String(n).padStart(2, '0');
  const chuoi = ms => { const t = tach(ms); return `${t.y}-${p2(t.m)}-${p2(t.d)} ${p2(t.h)}:${p2(t.p)}:00`; }; // dạng bộ an bàn nhận
  const jdn = ms => Math.floor(ms / NGAY) + 2440588;               // số ngày Julius của ngày dương lịch
  const jdnTru = ms => jdn(ms + GIO);                              // ngày của trụ ngày: đổi lúc 23h
  const canChiNgay = ms => mod(jdnTru(ms) + 49, 60);               // 0 = Giáp Tý
  const canChiNam = y => mod(y - 4, 60);

  // ---------- Tiết khí ----------
  const TIET = ['Tiểu Hàn', 'Đại Hàn', 'Lập Xuân', 'Vũ Thủy', 'Kinh Trập', 'Xuân Phân', 'Thanh Minh', 'Cốc Vũ', 'Lập Hạ', 'Tiểu Mãn', 'Mang Chủng', 'Hạ Chí',
    'Tiểu Thử', 'Đại Thử', 'Lập Thu', 'Xử Thử', 'Bạch Lộ', 'Thu Phân', 'Hàn Lộ', 'Sương Giáng', 'Lập Đông', 'Tiểu Tuyết', 'Đại Tuyết', 'Đông Chí'];
  const HAN = ['小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪', 'DONG_ZHI'];
  const SOC = { 'Đông Chí': [1, 1], 'Tiểu Hàn': [1, 2], 'Đại Hàn': [1, 3], 'Lập Xuân': [1, 8], 'Vũ Thủy': [1, 9], 'Kinh Trập': [1, 1], 'Xuân Phân': [1, 3], 'Thanh Minh': [1, 4], 'Cốc Vũ': [1, 5], 'Lập Hạ': [1, 4], 'Tiểu Mãn': [1, 5], 'Mang Chủng': [1, 6],
    'Hạ Chí': [-1, 9], 'Tiểu Thử': [-1, 8], 'Đại Thử': [-1, 7], 'Lập Thu': [-1, 2], 'Xử Thử': [-1, 1], 'Bạch Lộ': [-1, 9], 'Thu Phân': [-1, 7], 'Hàn Lộ': [-1, 6], 'Sương Giáng': [-1, 5], 'Lập Đông': [-1, 6], 'Tiểu Tuyết': [-1, 5], 'Đại Tuyết': [-1, 4] };
  const NGUYEN = ['Thượng nguyên', 'Trung nguyên', 'Hạ nguyên'];
  const cucCua = (tiet, nguyen) => { const [d, n] = SOC[tiet]; return { isDuong: d > 0, soCuc: mod(n - 1 + 6 * d * nguyen, 9) + 1, nguyenName: NGUYEN[nguyen], tiet }; };

  const bangTiet = {};
  function tietCuaNam(y) { // 24 tiết từ Tiểu Hàn tới Đông Chí của năm dương lịch y, giờ Việt Nam
    if (bangTiet[y]) return bangTiet[y];
    const t = ThreeMeta.Solar.fromYmd(y, 6, 1).getLunar().getJieQiTable();
    return bangTiet[y] = TIET.map((ten, i) => {
      const s = t[HAN[i]];
      return { ten, i, ms: Date.UTC(s.getYear(), s.getMonth() - 1, s.getDay(), s.getHour(), s.getMinute(), s.getSecond()) - GIO }; // giờ Bắc Kinh lùi 1 giờ
    });
  }
  function dayTiet(y0, y1) { let r = []; for (let y = y0; y <= y1; y++) r = r.concat(tietCuaNam(y)); return r; }
  function tietTai(ms) {
    const y = tach(ms).y; let kq = null;
    for (const t of dayTiet(y - 1, y)) { if (t.ms <= ms) kq = t; else break; }
    return kq;
  }
  function tietTrongKhoang(a, b) { const y = tach(a).y; return dayTiet(y, tach(b).y).filter(t => t.ms > a && t.ms < b); }

  // ---------- Trí nhuận theo sách: siêu thần, tiếp khí, chỉ đặt nhuận sau Mang Chủng và Đại Tuyết ----------
  // Mỗi khối 15 ngày bắt đầu ở phù đầu thượng nguyên (Giáp Tý, Kỷ Mão, Giáp Ngọ, Kỷ Dậu).
  // Hết Mang Chủng hoặc Đại Tuyết mà phù đầu vượt trước tiết sau từ NGUONG ngày thì lặp lại tiết đó một khối.
  const NGUONG = 9;
  const khoiNam = {};
  function chuoiKhoi(tuNam, denNam) {
    const T = dayTiet(tuNam, denNam).map(t => ({ ten: t.ten, jd: jdnTru(t.ms) }));
    let d = T[0].jd; while (mod(d + 49, 15)) d++;
    let k = 0; T.forEach((t, i) => { if (Math.abs(t.jd - d) < Math.abs(T[k].jd - d)) k = i; });
    const kq = [];
    while (k < T.length - 1) {
      kq.push({ dau: d, tiet: T[k].ten, nhuan: false, vuot: T[k].jd - d }); d += 15;
      const vuot = T[k + 1].jd - d;
      if ((T[k].ten === 'Mang Chủng' || T[k].ten === 'Đại Tuyết') && vuot >= NGUONG) { kq.push({ dau: d, tiet: T[k].ten, nhuan: true, vuot }); d += 15; }
      k++;
    }
    return kq;
  }
  function triNhuan(ms) {
    const j = jdnTru(ms), y = tach(ms + GIO).y;
    const ds = khoiNam[y] || (khoiNam[y] = chuoiKhoi(y - 8, y + 1));
    let lo = 0, hi = ds.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (ds[m].dau <= j) lo = m; else hi = m - 1; }
    const b = ds[lo];
    return Object.assign(cucCua(b.tiet, Math.floor((j - b.dau) / 5)), { nhuan: b.nhuan, vuot: b.vuot });
  }

  // ---------- Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức, múi giờ 7) ----------
  const INT = Math.floor, PI = Math.PI;
  function socNgay(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
    let J = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3, Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3, F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    const C = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M) - 0.4068 * Math.sin(Mp * dr) + 0.0161 * Math.sin(dr * 2 * Mp) - 0.0004 * Math.sin(dr * 3 * Mp) + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mp)) - 0.0074 * Math.sin(dr * (M - Mp)) + 0.0004 * Math.sin(dr * (2 * F + M)) - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mp)) + 0.0010 * Math.sin(dr * (2 * F - Mp)) + 0.0005 * Math.sin(dr * (2 * Mp + M));
    const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return INT(J + C - dt + 0.5 + 7 / 24);
  }
  function cungMatTroi(j) {
    const T = (j - 2451545.5 - 7 / 24) / 36525, T2 = T * T, dr = PI / 180, M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2, L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    const L = (L0 + (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M) + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M)) * dr;
    return INT((L - PI * 2 * INT(L / (PI * 2))) / PI * 6);
  }
  const thang11 = y => { const off = jdn(msNgay(y, 12, 31)) - 2415021, k = INT(off / 29.530588853); const nm = socNgay(k); return cungMatTroi(nm) >= 9 ? socNgay(k - 1) : nm; };
  const lechNhuan = a11 => { const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5); let last, i = 1, arc = cungMatTroi(socNgay(k + i)); do { last = arc; i++; arc = cungMatTroi(socNgay(k + i)); } while (arc !== last && i < 14); return i - 1; };
  function amLich(ms) {
    const { y } = tach(ms), j = jdn(ms), k = INT((j - 2415021.076998695) / 29.530588853);
    let dau = socNgay(k + 1); if (dau > j) dau = socNgay(k);
    let a11 = thang11(y), b11 = a11, nam;
    if (a11 >= dau) { nam = y; a11 = thang11(y - 1); } else { nam = y + 1; b11 = thang11(y + 1); }
    const diff = INT((dau - a11) / 29); let nhuan = false, th = diff + 11;
    if (b11 - a11 > 365) { const l = lechNhuan(a11); if (diff >= l) { th = diff + 10; if (diff === l) nhuan = true; } }
    if (th > 12) th -= 12; if (th >= 11 && diff < 4) nam -= 1;
    return { ngay: j - dau + 1, thang: th, nam, nhuan };
  }

  // ---------- Giờ mặt trời thật ----------
  function lechMatTroi(ms, kinhDo) { // số phút phải cộng vào giờ đồng hồ để ra giờ mặt trời
    const n = jdn(ms) - jdn(msNgay(tach(ms).y, 1, 1)) + 1, B = 2 * PI * (n - 81) / 364;
    return (kinhDo - 105) * 4 + 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  }

  // 12 giờ của một ngày (ngày trụ): giờ Tý bắt đầu 23h đêm trước.
  function gioTrongNgay(ngayMs, kinhDo) {
    const lech = kinhDo == null ? 0 : Math.round(lechMatTroi(ngayMs + 12 * GIO, kinhDo)) * PHUT;
    return CHI.map((chi, i) => {
      const a = ngayMs + (2 * i - 1) * GIO;              // theo giờ dùng để an bàn
      return { i, chi, hieuDungTu: a, hieuDungGiua: a + GIO, tu: a - lech, giua: a + GIO - lech, den: a + 2 * GIO - lech, lech };
    });
  }

  return { CAN, CHI, PHUT, GIO, NGAY, NGUONG, mod, canChi, idx60, msNgay, tach, p2, chuoi, jdn, jdnTru, canChiNgay, canChiNam, TIET, SOC, cucCua, tietCuaNam, tietTai, tietTrongKhoang, triNhuan, chuoiKhoi, amLich, lechMatTroi, gioTrongNgay };
}));
