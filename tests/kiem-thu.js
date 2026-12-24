// Kiểm thử module Trạch nhật Kỳ Môn.
// Chạy hết: node tests/kiem-thu.js   ·   chạy riêng từng nhóm: node tests/kiem-thu.js 1 (nhóm 1 đến 13)
const nap = require('./nap.js');
const c = nap(), goc = nap('tests/goc/KyMonEngine.goc.js');
const L = c.KMLich, K = c.KMLuat, E = c.KyMonEngine, G = goc.KyMonEngine;
let dat = 0, hong = 0; const ghi = [];
const kiem = (ten, ok, them = '') => { ok ? dat++ : hong++; ghi.push((ok ? 'ĐẠT  ' : 'HỎNG ') + ten + (them ? ' · ' + them : '')); };
const nhom = process.argv.slice(2), chay = n => !nhom.length || nhom.includes(String(n));
let hat = 20261223; const rnd = () => (hat = (hat * 1103515245 + 12345) % 2147483648) / 2147483648;
const ngauNhien = () => Date.UTC(1901, 0, 1) + Math.floor(rnd() * 198 * 365.25 * 1440) * 60000;
const TO_HOP = []; for (const heThong of ['hado', 'lacthu']) for (const diCung of ['chuyen', 'phi']) for (const anCuc of ['phudau', 'trietbo']) for (const kyCung of ['khon', 'can_khon']) TO_HOP.push({ heThong, diCung, anCuc, kyCung });


// Phần dùng chung
const VONG = { lacthu: [1, 8, 3, 4, 9, 2, 7, 6], hado: [1, 8, 3, 2, 7, 4, 9, 6] };
const SAO0 = { lacthu: { 1: 'Bồng', 2: 'Nhuế', 3: 'Xung', 4: 'Phụ', 6: 'Tâm', 7: 'Trụ', 8: 'Nhậm', 9: 'Anh' }, hado: { 1: 'Bồng', 2: 'Nhuế', 3: 'Xung', 4: 'Phụ', 6: 'Tâm', 7: 'Anh', 8: 'Nhậm', 9: 'Trụ' } };
const CUA0 = { lacthu: { 1: 'Hưu', 2: 'Tử', 3: 'Thương', 4: 'Đỗ', 6: 'Khai', 7: 'Kinh', 8: 'Sinh', 9: 'Cảnh' }, hado: { 1: 'Hưu', 2: 'Đỗ', 3: 'Thương', 4: 'Tử', 6: 'Khai', 7: 'Cảnh', 8: 'Sinh', 9: 'Kinh' } };
const THAN0 = ['Trực Phù', 'Đằng Xà', 'Thái Âm', 'Lục Hợp', null, null, 'Cửu Địa', 'Cửu Thiên'];
const w9 = n => ((n - 1) % 9 + 9) % 9 + 1, m8 = n => (n % 8 + 8) % 8;
function banDocLap(he, d, cuc, gio, ky, phi) { // gio 0..59
  const e = {}; 'Mậu Kỷ Canh Tân Nhâm Quý Đinh Bính Ất'.split(' ').forEach((s, i) => e[w9(cuc + d * i)] = s);
  const viTri = s => +Object.keys(e).find(p => e[p] === s), k = gio % 10, an = ['Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'][Math.floor(gio / 10)];
  const p0 = viTri(an), q0 = viTri(k ? L.CAN[k] : an), P = p0 === 5 ? ky : p0, Q = q0 === 5 ? ky : q0, R = phi ? (d > 0 ? [1, 2, 3, 4, 6, 7, 8, 9] : [9, 8, 7, 6, 4, 3, 2, 1]) : VONG[he];
  const I = p => R.indexOf(p), s1 = I(Q) - I(P), g0 = w9(p0 + d * k), r = {};
  for (const p of R) { const t = R[m8(I(p) + s1)]; r[t] = Object.assign(r[t] || {}, { sao: SAO0[he][p], can: e[p], cam: p === ky }); }
  if (phi && g0 === 5) for (const p of R) r[p].cua = ''; else { const s2 = I(g0 === 5 ? ky : g0) - I(P); for (const p of R) r[R[m8(I(p) + s2)]].cua = CUA0[he][p]; }
  THAN0.forEach((t, i) => { r[R[m8(I(Q) + (phi ? i : d * i))]].than = t || (i === 4 ? (d > 0 ? 'Câu Trận' : 'Bạch Hổ') : (d > 0 ? 'Chu Tước' : 'Huyền Vũ')); });
  return { e, r };
}
const DOI_LT = { 1: 9, 9: 1, 2: 8, 8: 2, 3: 7, 7: 3, 4: 6, 6: 4 };
const LUC = {}; for (let k = 0; k < 5; k++) for (let h = 0; h < 12; h++) { const ms = Date.UTC(2026, 0, 1 + k, h * 2); LUC[L.canChi((L.canChiNgay(ms) % 5) * 12 + h)] = ms; }
const giaBan = (d, cuc, gio, chon = {}) => K.docBan(E.byDatetime(L.chuoi(LUC[gio]), { heThong: 'lacthu', diCung: 'chuyen', anCuc: 'phudau', kyCung: 'khon', ...chon, cucNgoai: { soCuc: cuc, isDuong: d > 0, nguyenName: '' } }), { kyCung: 'khon', ...chon });
const xetTen = (m, so) => { const v = K.viecTheo('chung'), g = K.xetGio(m, v, []), x = K.xetCung(m, m.cung[so], v, g, { kq: [] }, [], {}); return x.kq.map(a => a.ten).concat(x.cach.map(a => a.ten)); };

// 1. Bản an bàn trong module giống hệt bản của bot luận quẻ, đủ 16 tổ hợp
if (chay(1)) {
// Hà Đồ: hành cung 2, 6 và hành sao khác bản gốc của bot theo bảng người dùng chốt, nên bỏ các phần suy ra từ hành trước khi so. Lạc Thư so nguyên vẹn.
const NHAN_HANH = ['Sao Sinh Cung', 'Sao Khắc Cung', 'Môn Sinh Cung', 'Môn Bức Cung', 'Cung Chế Môn', 'Thượng Hạ Bác Chiến'];
const gon = (b, o) => { if (o.heThong !== 'hado') return b; const x = JSON.parse(JSON.stringify(b)), loc = ds => ds.filter(p => !NHAN_HANH.includes(p.ten));
  delete x.sys.NGU_HANH_SAO; for (const k in x.sys.CUNG_META) { delete x.sys.CUNG_META[k].hanh; delete x.sys.CUNG_META[k].day; }
  for (const p of x.palaces) { delete p.hanh; delete p.monBucChe; delete p.trangThai.sao; delete p.status.vuongSuySao; p.patterns = loc(p.patterns); }
  const di = v => { if (!v || typeof v !== 'object') return; for (const k in v) { if (k === 'monBucChe') { delete v[k]; continue; } if (Array.isArray(v[k]) && v[k].some(p => p && p.ten && p.loai)) v[k] = loc(v[k]); di(v[k]); } }; di(x); return x; };
{ // 40 năm ngẫu nhiên từ 1901 đến 2098, mỗi năm 160 thời điểm: gom theo năm để thư viện lịch không phải tính lại bảng tiết
  let sai = 0, n = 0; for (let k = 0; k < 40; k++) { const nam = 1901 + Math.floor(rnd() * 198); for (const o of TO_HOP) for (let i = 0; i < 10; i++) { const s = L.chuoi(Date.UTC(nam, 0, 1) + Math.floor(rnd() * 365 * 1440) * 60000); n++; if (JSON.stringify(gon(E.byDatetime(s, o), o)) !== JSON.stringify(gon(G.byDatetime(s, o), o))) sai++; } } kiem(`Bàn giống hệt bot luận quẻ trên 16 tổ hợp (Hà Đồ: trừ hành cung, hành sao đã sửa)`, !sai, `${n} bàn, lệch ${sai}`); }
}

// 2. Bộ an bàn viết độc lập (không dùng lại mã của bot), so đủ 18 cục x 60 giờ x 2 hệ x 2 kiểu x 2 cách ký
if (chay(2)) {
{ // tìm một thời điểm cho mỗi giờ hoa giáp
  const luc = {}; for (let d = 0; d < 5; d++) for (let h = 0; h < 12; h++) { const ms = Date.UTC(2026, 0, 1 + d, h * 2), dd = L.canChiNgay(ms); luc[(dd % 5) * 12 + h] = ms; }
  let n = 0, sai = 0, dau = '';
  for (const he of ['lacthu', 'hado']) for (const phi of [0, 1]) for (const kc of ['khon', 'can_khon']) for (const d of [1, -1]) for (let cuc = 1; cuc <= 9; cuc++) for (let g = 0; g < 60; g++) {
    const ky = kc === 'can_khon' && d > 0 ? 8 : 2, x = banDocLap(he, d, cuc, g, ky, phi);
    const b = E.byDatetime(L.chuoi(luc[g]), { heThong: he, diCung: phi ? 'phi' : 'chuyen', anCuc: 'phudau', kyCung: kc, cucNgoai: { soCuc: cuc, isDuong: d > 0, nguyenName: '' } });
    for (const p of b.palaces) { n++; const o = x.r[p.cung]; if (p.diaBan !== x.e[p.cung] || (p.cung !== 5 && (p.thienBan !== 'Thiên ' + o.sao || p.thienCanBan !== o.can || p.batMon !== o.cua || p.batThan !== o.than || !!p.thienBanDongCung !== o.cam))) { sai++; dau = dau || JSON.stringify([he, phi, kc, d, cuc, g, p.cung, o, p.thienBan, p.thienCanBan, p.batMon, p.batThan]); } }
  }
  kiem('Bàn khớp bộ an bàn viết độc lập (18 cục, 60 giờ, 2 hệ, 2 kiểu, 2 cách ký)', !sai, `${n} cung, lệch ${sai} ${dau}`);
}
}

// 3. Chín bàn có ngày giờ thật của Trương Chí Xuân (Lạc Thư, bàn xoay, cung 5 gửi Khôn)
if (chay(3)) {
const TCX = [['16/9/2000 17:30', [2000, 9, 16, 17, 30], 'Âm 6', 'Nhuế', 'Tử', 1, 1], ['18/3/2002 04:00', [2002, 3, 18, 4], 'Dương 7', 'Nhậm', 'Sinh', 1, 1], ['29/10/2002 12:00', [2002, 10, 29, 12], 'Âm 8', 'Trụ', 'Kinh', 1, 1], ['16/11/2003 14:00', [2003, 11, 16, 14], 'Âm 3', 'Trụ', 'Kinh', 1, 1], ['8/11/2003 10:00', [2003, 11, 8, 10], 'Âm 9', 'Nhậm', 'Sinh', 1, 1], ['6/3/2004 12:00', [2004, 3, 6, 12], 'Dương 7', 'Trụ', 'Kinh', 1, 1], ['18/6/1996 10:00', [1996, 6, 18, 10], 'Dương 3', 'Cầm', 'Tử', 1, 1], ['4/4/1996 06:00', [1996, 4, 4, 6], 'Dương 1', 'Xung', 'Thương', 1, 0], ['15/4/2004 10:00', [2004, 4, 15, 10], 'Dương 4', 'Phụ', 'Đỗ', 0, 1]];
for (const [ten, a, cuc, sao, cua, tn, sb] of TCX) {
  const ms = Date.UTC(a[0], a[1] - 1, a[2], a[3], a[4] || 0), dc = K.doiChieuCuc(ms), [dd, so] = cuc.split(' ');
  kiem(`TCX ${ten}: định cục`, (dc.trinhuan === cuc) === !!tn && (dc.phudau === cuc) === !!sb, `sách ${cuc}; trí nhuận theo sách ${dc.trinhuan}; "Trí Nhuận Pháp" của bot ${dc.phudau}`);
  const b = E.byDatetime(L.chuoi(ms), { heThong: 'lacthu', diCung: 'chuyen', anCuc: 'phudau', kyCung: 'khon', cucNgoai: { soCuc: +so, isDuong: dd === 'Dương', nguyenName: '' } });
  const m = K.docBan(b, { kyCung: 'khon' }); const goc5 = b.palaces[4].diaBan === m.anTuan;
  kiem(`TCX ${ten}: trực phù ${sao}, trực sử ${cua}`, (goc5 ? 'Cầm' : b.zhiFu.sao.replace('Thiên ', '')) === sao && b.zhiShi.mon === cua);
}
}

// 4. Ví dụ trong Bảo Giám: bộ luật phải tự nhận ra đúng cách ở đúng cung
if (chay(4)) {
for (const [d, cuc, gio, ten, so] of [[1, 1, 'Bính Dần', 'Thanh Long phản thủ', 8], [1, 3, 'Đinh Mão', 'Phi Điểu điệt huyệt', 3], [1, 4, 'Mậu Tý', 'Đằng Xà yêu kiều', 1], [-1, 3, 'Nhâm Thân', 'Chu Tước đầu giang', 7], [-1, 2, 'Kỷ Hợi', 'Thanh Long đào tẩu', 8], [-1, 2, 'Nhâm Thân', 'Bạch Hổ xương cuồng', 3], [1, 5, 'Nhâm Thân', 'Phục cung', 2], [1, 9, 'Canh Ngọ', 'Phi cung', 2], [-1, 4, 'Bính Dần', 'Đại cách', 8], [1, 3, 'Bính Dần', 'Hình cách', 4]])
  kiem(`Bảo Giám ${d > 0 ? 'Dương' : 'Âm'} ${cuc} giờ ${gio}: ${ten} ở cung ${so}`, xetTen(giaBan(d, cuc, gio), so).includes(ten));
{ const m = giaBan(1, 1, 'Quý Dậu'); kiem('Bảo Giám Dương 1 giờ Quý Dậu: Hưu và Bính cùng ở cung 1', m.cung[1].cua === 'Hưu' && m.cung[1].T.includes('Bính')); }
}

// 5. Danh sách giờ trong sách so với định nghĩa của app
if (chay(5)) {
{ const cam = 'Giáp Canh Ngọ,Ất Tân Tỵ,Bính Nhâm Thìn,Đinh Quý Mão,Mậu Giáp Dần,Kỷ Ất Sửu,Canh Bính Tý,Tân Đinh Dậu,Nhâm Mậu Thân,Quý Kỷ Mùi'.split(',');
  const ra = new Set(); let thieu = [];
  for (let k = 0; k < 10; k++) for (const g of L.gioTrongNgay(Date.UTC(2026, 0, 1 + k))) { const m = K.docBan(K.lapBan(g.giua, { ...TO_HOP[0] }), TO_HOP[0]), h = K.xetGio(m, K.viecTheo('chung'), []); if (h.kq.some(x => x.ten === 'Ngũ bất ngộ')) ra.add(m.tru.day.can + ' ' + m.tru.hour.can + ' ' + m.tru.hour.chi); }
  thieu = cam.filter(x => !ra.has(x)); const du = [...ra].filter(x => !cam.includes(x)).sort().join(', ');
  kiem('Ngũ bất ngộ: đủ 10 giờ sách liệt kê, dư đúng 2 giờ theo định nghĩa', !thieu.length && ra.size === 12, 'dư: ' + du); }
{ let sai = 0, n = 0; for (const he of ['lacthu', 'hado']) for (const d of [1, -1]) for (let cuc = 1; cuc <= 9; cuc++) for (let i = 0; i < 60; i++) { if (i % 10 === 0) continue; const gio = L.canChi(i), m = giaBan(d, cuc, gio, { heThong: he }); const den = w9(m.goc === 0 ? 0 : (() => { for (const p of m.b.palaces) if (p.diaBan === m.anTuan) return p.cung; })() + d * (i % 10)); const dia = m.b.palaces[den - 1].diaBan === 'Đinh'; n++; if (dia !== K.NGOC_NU.includes(gio)) sai++; } kiem('Ngọc nữ thủ môn: đúng 6 giờ của sách ở cả 18 cục, hai hệ', !sai, `${n} giờ`); }
}

// 6. Hà Đồ: điều kiện theo cung quy về địa chi phải khớp bảng của bot
if (chay(6)) {
{ const m = giaBan(1, 1, 'Bính Dần', { heThong: 'hado' }); const H = { 'Mậu': 'Mão', 'Kỷ': 'Mùi', 'Canh': 'Dần', 'Tân': 'Ngọ', 'Nhâm': 'Thìn', 'Quý': 'Tỵ' };
  for (const he of ['hado', 'lacthu']) { const s = giaBan(1, 1, 'Bính Dần', { heThong: he }).sys; kiem(`Lục nghi kích hình theo chi khớp bảng của bot (${he})`, s.LUC_NGHI_KICH_HINH.every(r => r.cungHD[0] === s.CHI_CUNG[H[r.can]])); }
  kiem('Mộ của kỳ ở Lạc Thư đúng cung sách ghi (Ất 2, Bính 6, Đinh 8)', (s => s.CHI_CUNG['Mùi'] === 2 && s.CHI_CUNG['Tuất'] === 6 && s.CHI_CUNG['Sửu'] === 8)(giaBan(1, 1, 'Bính Dần').sys));
  const sai = []; for (const he of ['hado', 'lacthu']) { const s = giaBan(1, 1, 'Bính Dần', { heThong: he }).sys; for (const chi of L.CHI) if (K.huongCuaSon(chi) !== s.CUNG_META[s.CHI_CUNG[chi]].huong) sai.push(he + chi); } kiem('24 sơn và cung cùng một hướng la bàn ở cả hai hệ', !sai.length, sai.join()); }
{ const s = giaBan(1, 1, 'Bính Dần').sys, buc = []; for (const cua of ['Khai', 'Kinh', 'Hưu', 'Sinh', 'Tử', 'Cảnh', 'Thương', 'Đỗ']) for (let p = 1; p <= 9; p++) if (p !== 5 && { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' }[s.NGU_HANH_MON[cua]] === s.CUNG_META[p].hanh) buc.push(cua + p);
  kiem('Cửa bức ở Lạc Thư đúng bảng của sách', buc.sort().join() === ['Khai3', 'Khai4', 'Kinh3', 'Kinh4', 'Hưu9', 'Sinh1', 'Tử1', 'Cảnh6', 'Cảnh7', 'Thương2', 'Thương8', 'Đỗ2', 'Đỗ8'].sort().join(), buc.join(' ')); }
{ const s = giaBan(1, 1, 'Bính Dần', { heThong: 'hado' }).sys, M = s.CUNG_META, TAM8 = [1, 2, 3, 4, 6, 7, 8, 9];
  kiem('Hà Đồ: hành cung đúng bảng người dùng chốt', TAM8.map(p => M[p].day).join() === 'Dương Thủy,Âm Hỏa đới Thổ,Dương Mộc,Âm Kim,Âm Kim đới Thủy,Dương Hỏa,Âm Mộc,Dương Kim' && TAM8.every(p => M[p].day.includes(M[p].hanh)) && M[2].hanh === 'Thổ' && M[6].hanh === 'Kim');
  kiem('Hà Đồ: tám cửa đều cùng hành chính hoặc hành đới với cung gốc', TAM8.every(p => M[p].day.includes(s.NGU_HANH_MON[s.MON_THEO_CUNG[p]])));
  kiem('Hà Đồ: hành sao là hành chính của cung gốc', [...TAM8, 5].every(p => s.NGU_HANH_SAO[s.SAO_THEO_CUNG[p]] === M[p].hanh));
  const l = giaBan(1, 1, 'Bính Dần').sys, SACH = { 'Thiên Bồng': 'Thủy', 'Thiên Nhuế': 'Thổ', 'Thiên Xung': 'Mộc', 'Thiên Phụ': 'Mộc', 'Thiên Cầm': 'Thổ', 'Thiên Tâm': 'Kim', 'Thiên Trụ': 'Kim', 'Thiên Nhậm': 'Thổ', 'Thiên Anh': 'Hỏa' };
  kiem('Lạc Thư: hành sao của sách cũng đúng bằng hành cung gốc', [...TAM8, 5].every(p => SACH[l.SAO_THEO_CUNG[p]] === l.CUNG_META[p].hanh)); }
}

// 7. Lịch: tiết khí, đổi ngày 23h, trí nhuận, âm lịch
if (chay(7)) {
{ let a = 0, b = 0, n = 1500; for (let i = 0; i < n; i++) { const ms = ngauNhien(), r = G.byDatetime(L.chuoi(ms), TO_HOP[0]); if (r.season.tietKhi !== L.tietTai(ms).ten) a++; if (r.fourPillars.day.can + ' ' + r.fourPillars.day.chi !== L.canChi(L.canChiNgay(ms))) b++; } kiem('Tiết khí khớp bot luận quẻ (1901 đến 2098)', !a, n + ' thời điểm'); kiem('Can chi ngày khớp bot luận quẻ, đổi ngày lúc 23h', !b, n + ' thời điểm'); }
{ let sai = 0, n = 0; for (let y = 2020; y <= 2035; y++) for (const t of L.tietCuaNam(y)) { const x = G.byDatetime(L.chuoi(t.ms + 60000), TO_HOP[0]).season.tietKhi, z = G.byDatetime(L.chuoi(t.ms - 60000), TO_HOP[0]).season.tietKhi; n++; if (x !== t.ten || z === t.ten) sai++; } kiem('Đúng tiết ngay trước và sau lúc giao tiết 1 phút', !sai, n + ' lần giao tiết, 2020 đến 2035'); }
{ const f = ms => { const r = G.byDatetime(L.chuoi(ms), TO_HOP[0]).fourPillars; return r.day.can + ' ' + r.day.chi + ' / ' + r.hour.can + ' ' + r.hour.chi; }; const a = f(Date.UTC(2026, 11, 24, 22, 59)), b = f(Date.UTC(2026, 11, 24, 23, 0)), d = f(Date.UTC(2026, 11, 25, 0, 30)); kiem('22:59 và 23:00 khác ngày, 23:00 và 0:30 cùng ngày cùng giờ Tý', a.startsWith('Nhâm Thân') && b === d && b.startsWith('Quý Dậu / Nhâm Tý'), a + ' → ' + b); }
{ const ds = L.chuoiKhoi(1890, 2100).filter(x => x.dau > 2415021), hai = ds.filter(x => !x.nhuan && ['Hạ Chí', 'Đông Chí'].includes(x.tiet)).map(x => x.vuot);
  kiem('Trí nhuận: vào Hạ Chí, Đông Chí thì phù đầu vượt trước dưới 9 ngày (1900 đến 2100)', Math.max(...hai) < L.NGUONG, `vượt ${Math.min(...hai)} đến ${Math.max(...hai)} ngày; trong năm lớn nhất ${Math.max(...ds.filter(x => !x.nhuan).map(x => x.vuot))} ngày`);
  kiem('Trí nhuận: chỉ nhuận sau Mang Chủng, Đại Tuyết', ds.filter(x => x.nhuan).every(x => ['Mang Chủng', 'Đại Tuyết'].includes(x.tiet))); }
for (const [d, k] of [[[2027, 2, 6], [1, 1, 2027]], [[2026, 2, 17], [1, 1, 2026]], [[2007, 2, 17], [1, 1, 2007]], [[1985, 1, 21], [1, 1, 1985]], [[2025, 7, 25], [1, 6, 2025]], [[2030, 2, 2], [1, 1, 2030]]]) { const a = L.amLich(L.msNgay(...d)); kiem(`Âm lịch Việt Nam ${d[2]}/${d[1]}/${d[0]}`, a.ngay === k[0] && a.thang === k[1] && a.nam === k[2]); }
}

// 8. Bát tiết tam kỳ: ví dụ của Hiệp Kỷ quyển 8 và năm 2027
if (chay(8)) {
{ const a = K.batTietTamKy(L.idx60('Canh', 'Thân'), 'Đông Chí').cung, b = K.batTietTamKy(L.idx60('Đinh', 'Mùi'), 'Lập Xuân').cung; kiem('HK8: năm Canh Thân, Đông Chí, Ất 1 Bính 2 Đinh 3', a['Ất'] === 1 && a['Bính'] === 2 && a['Đinh'] === 3); kiem('Năm Đinh Mùi 2027, Lập Xuân, Ất 9 Bính 1 Đinh 2', b['Ất'] === 9 && b['Bính'] === 1 && b['Đinh'] === 2); }
{ const lt = giaBan(1, 1, 'Bính Dần').sys.CUNG_META, hd = giaBan(1, 1, 'Bính Dần', { heThong: 'hado' }).sys.CUNG_META, sai = [], T8 = ['Đông Chí', 'Lập Xuân', 'Xuân Phân', 'Lập Hạ', 'Hạ Chí', 'Lập Thu', 'Thu Phân', 'Lập Đông'];
  for (const t of T8) { const nam = 0, a = K.batTietTamKy(nam, t).cung['Bính'], b = K.batTietTamKy(nam, t, 'hado').cung['Bính']; // năm Giáp Tý: Bính ở can Dần
    if (!lt[a] || lt[a].huong !== hd[b].huong) sai.push(t + a + '/' + b); } kiem('Bát tiết tam kỳ ở Hà Đồ khởi cùng phương với sách cả 8 tiết', !sai.length, sai.join()); }
}

// 9. Ngày mẫu trong tài liệu nền và tính nhất quán của kết quả
if (chay(9)) {
{ const g = L.gioTrongNgay(L.msNgay(2026, 12, 24))[5], r = K.xetMotGio(g, { heThong: 'lacthu', diCung: 'chuyen', anCuc: 'phudau', kyCung: 'khon' }, { viec: 'chung', tuoi: [] }), h = r.xep[0]; kiem('Ngày mẫu 24/12/2026 giờ Ất Tỵ: Tây Nam, cửa Hưu, Đinh trên Nhâm, Phụ, Cửu Địa, Trùng trá', h.huong === 'Tây Nam' && h.cung.cua === 'Hưu' && h.cung.T.includes('Đinh') && h.cung.D.includes('Nhâm') && h.cung.sao.includes('Thiên Phụ') && h.cung.than === 'Cửu Địa' && h.cach.some(x => x.ten === 'Trùng trá')); }
{ let loi = [], n = 0, dem = {}; for (const o0 of TO_HOP.concat(TO_HOP.filter(x => x.diCung === 'phi').map(x => ({ ...x, diCung: 'phi9' })))) for (const o of o0.anCuc === 'phudau' ? [o0, { ...o0, anCuc: 'trinhuan' }] : [o0]) for (let i = 0; i < 12; i++) { const ngay = Math.floor(ngauNhien() / 864e5) * 864e5, v = K.VIEC[Math.floor(rnd() * K.VIEC.length)]; for (const g of L.gioTrongNgay(ngay, i % 3 ? null : 108.2)) { n++; try { const r = K.xetMotGio(g, o, { viec: v.id, tuoi: i % 2 ? [1993, 1996] : [], toa: v.kieu === 'tai' && i % 4 === 0 ? 'Tý' : null, huong: i % 5 === 0 ? 'Nam' : null }); dem[r.hang] = (dem[r.hang] || 0) + 1;
      if (r.huong.length !== 8 || r.huong.some(x => !(x.diem >= 0 && x.diem <= 100))) loi.push('so'); if (r.bo && r.hang) loi.push('gio bi loai ma van co hang');
      for (const x of r.huong) { if (x.hang && x.kq.some(k => k.muc === 'loai')) loi.push('huong'); if (x.hang === 4 && !(x.ky.length && x.chinh && x.cach.some(k => k.chac && !k.hong))) loi.push('hang4'); if (JSON.stringify([x.kq, x.cach]).includes('undefined')) loi.push('undefined'); if (x.huong !== r.m.sys.CUNG_META[x.so].huong) loi.push('huong la ban'); } } catch (e) { loi.push(e.message); } } }
  kiem('36 tổ hợp của bốn mục chọn: chạy hết, không mâu thuẫn hạng và luật loại', !loi.length, `${n} giờ, hạng 0..4: ${[0, 1, 2, 3, 4].map(k => dem[k] || 0).join('/')} ${[...new Set(loi)].slice(0, 4).join('; ')}`); }
}

// 10. Phi Toàn Bàn (9 cung): dựng lại bằng phép tính riêng và dò với đủ 18 bảng 60 giờ của Pháp Khiếu
if (chay(10)) {
const SEQ = 'Mậu Kỷ Canh Tân Nhâm Quý Đinh Bính Ất'.split(' '), TAM = [1, 2, 3, 4, 6, 7, 8, 9], SAO5 = he => ({ ...SAO0[he], 5: 'Cầm' });
function ban9 (he, d, cuc, h, kyD) { // phép tính riêng, không dùng mã của module
  const e = {}, k = h % 10, lead = SEQ[Math.floor(h / 10)], hs = k ? L.CAN[k] : lead; SEQ.forEach((s, i) => e[w9(cuc + d * i)] = s);
  const vt = s => +Object.keys(e).find(p => e[p] === s), p0 = vt(lead), q = vt(hs), gl = w9(p0 + d * k), nha = p0 === 5 ? kyD : p0, can = {}, sao = {}, cua = {}, than = {};
  for (let p = 1; p <= 9; p++) { can[w9(p + q - p0)] = e[p]; sao[w9(p + q - p0)] = SAO5(he)[p]; }
  if (gl === 5 && p0 === 5) TAM.forEach(p => cua[p] = CUA0[he][p]);
  else { const dich = []; for (let c = gl === 5 ? (d > 0 ? 4 : 6) : gl; dich.length < 8; c = w9(c + d)) if (c !== 5) dich.push(c); dich.forEach((c, t) => cua[c] = CUA0[he][TAM[m8(TAM.indexOf(nha) + d * t)]]); }
  const R = VONG[he], i = R.indexOf(q === 5 ? kyD : q); THAN0.forEach((t, j) => than[R[m8(i + d * j)]] = t || (j === 4 ? (d > 0 ? 'Câu Trận' : 'Bạch Hổ') : (d > 0 ? 'Chu Tước' : 'Huyền Vũ')));
  return { e, can, sao, cua, than, p0, q, gl, lead, hs, nha };
}
kiem('Cặp Cách An và Ký Khôn theo từng hệ', ['hado,chuyen,khon', 'lacthu,chuyen,khon', 'hado,phi9,khon', 'lacthu,phi9,can_khon', 'hado,phi,', 'lacthu,phi,'].every(x => { const [h, c, k] = x.split(','); return (K.capKy(h, c) || '') === k; }));
const chon9 = (he, ky) => ({ heThong: he, diCung: 'phi9', kyCung: ky });
{ let sai = 0, n = 0, trong = 0; for (const he of ['lacthu', 'hado']) for (const ky of ['khon', 'can_khon']) for (const d of [1, -1]) for (let cuc = 1; cuc <= 9; cuc++) for (let h = 0; h < 60; h++) {
    const m = giaBan(d, cuc, L.canChi(h), chon9(he, ky)), x = ban9(he, d, cuc, h, ky === 'can_khon' && d > 0 ? 8 : 2); n++;
    let ok = m.trucPhu === x.q && m.trucSu === (x.gl !== 5 ? x.gl : x.p0 === 5 ? x.nha : d > 0 ? 4 : 6) && m.suQuaGiua === (x.gl === 5 && x.p0 !== 5) && m.giua.T === x.can[5] && m.giua.D === x.e[5] && m.giua.sao === 'Thiên ' + x.sao[5] && m.giua.cua === (x.cua[5] || '');
    for (const p of TAM) { const c = m.cung[p]; if (c.T.join() !== x.can[p] || c.D.join() !== x.e[p] || c.sao.join() !== 'Thiên ' + x.sao[p] || c.cua !== (x.cua[p] || '') || c.than !== x.than[p]) ok = false; if (!c.cua) trong++; }
    if (!ok) sai++; }
  kiem('Phi 9 cung: đúng quy tắc ở mọi cục, giờ, hệ và cách ký, không cung nào trống cửa', !sai && !trong, `${n} bàn`); }
{ const B = require('./bang-phap-khieu.js'), dem = { tra: [0, 0], than: [0, 0], can: [0, 0], cua: [0, 0] }, them = [], nam = [0, 0, 0]; let trongSach = 0;
  const doc = s => s.split('\n').flatMap(l => l.split('|')).map(o => o.split(' ').filter(Boolean).flatMap(w => { const t = w.replace(/\d+$/, ''), so = w.slice(t.length); return so ? [...so].map(x => [t === '飞宫' ? '飞' : t, +x]) : [[t, 0]]; }));
  const CAP = { '刑': ['Canh', 'Kỷ'], '大': ['Canh', 'Quý'], '小': ['Canh', 'Nhâm'], '投': ['Đinh', 'Quý'], '蹻': ['Quý', 'Đinh'], '逃': ['Ất', 'Tân'], '猖': ['Tân', 'Ất'], '荧': ['Bính', 'Canh'], '白': ['Canh', 'Bính'] };
  const MO = { 'Ất': 2, 'Bính': 6, 'Đinh': 8 }, KICH = { 'Mậu': 3, 'Kỷ': 2, 'Canh': 8, 'Tân': 9, 'Nhâm': 4, 'Quý': 4 }, DOI = { 1: 9, 9: 1, 2: 8, 8: 2, 3: 7, 7: 3, 4: 6, 6: 4 };
  for (const kc of Object.keys(B)) { const [d, cuc] = kc.split(',').map(Number), bang = doc(B[kc]); if (bang.length !== 60) throw new Error('bảng thiếu giờ ' + kc);
    for (let h = 0; h < 60; h++) { if (bang[h].some(x => x[0].includes('?'))) { trongSach++; continue; } const m = giaBan(d, cuc, L.canChi(h), chon9('lacthu', 'can_khon')), k = h % 10, T = p => p === 5 ? m.giua.T : m.cung[p].T[0], D = p => p === 5 ? m.giua.D : m.cung[p].D[0], may = new Set(), hs = k ? L.CAN[k] : m.anTuan;
      for (let p = 1; p <= 9; p++) { for (const t in CAP) if (T(p) === CAP[t][0] && D(p) === CAP[t][1]) may.add(t + p); if (T(p) === m.anTuan && D(p) === 'Bính' && k) may.add('首' + p); if (T(p) === 'Bính' && D(p) === m.anTuan && k) may.add('跌' + p); if (T(p) === 'Canh' && D(p) === m.anTuan) may.add('伏宫' + p); if (T(p) === m.anTuan && D(p) === 'Canh' && k) may.add('飞' + p); if (MO[T(p)] === p) may.add('墓' + p); if (T(p) === m.anTuan && KICH[m.anTuan] === p) may.add('击' + p); if (['Nhâm', 'Quý'].includes(hs) && k && p === m.trucPhu) may.add('网' + p); }
      const x = ban9('lacthu', d, cuc, h, d > 0 ? 8 : 2); if (k && x.e[x.gl] === 'Đinh') may.add('守' + x.gl);
      const sach = new Set(bang[h].map(([t, p]) => t + (p || ''))), LOAI = [...Object.keys(CAP), '首', '跌', '伏宫', '飞', '墓', '击', '网', '守'];
      for (const [t, p] of bang[h]) { if ('真重休'.includes(t) && p) { const c = m.cung[p] || { T: [] }; dem.tra[+!(['Hưu', 'Sinh', 'Khai'].includes(c.cua) && ['Ất', 'Bính', 'Đinh'].includes(c.T[0]))]++; dem.than[+(c.than !== { '真': 'Thái Âm', '重': 'Cửu Địa', '休': 'Lục Hợp' }[t])]++; } else if (LOAI.includes(t)) dem.can[+!may.has(t + p)]++; }
      for (const t of may) if (!sach.has(t)) them.push(t);
      const phuc = TAM.every(p => m.cung[p].cua === CUA0.lacthu[p]), phan = phuc ? [] : TAM.filter(p => m.cung[p].cua && m.cung[p].cua === CUA0.lacthu[DOI[p]]), sp = bang[h].filter(x => x[0] === '反').map(x => x[1]);
      const hop = (phuc ? !sp.length && sach.has('M') : !(sach.has('M') && !sp.length)) && (phuc || phan.sort().join() === [...new Set(sp)].sort().join()); dem.cua[+!hop]++;
      if (m.suQuaGiua) { nam[2]++; if (sp.length || sach.has('M')) nam[+!hop]++; } } }
  const s = Object.entries(dem).map(([a, [x, y]]) => `${a} ${x}/${x + y}`).join(', ') + `, máy có mà sách không ghi ${them.length}, giờ sách bỏ trống ${trongSach}`;
  kiem('Phi 9 cung: ba cách trá khớp bảng Pháp Khiếu về cửa, kỳ và thần', dem.tra[1] <= 4 && dem.than[1] <= 3 && dem.tra[0] >= 444, s);
  kiem('Phi 9 cung: các cách theo can khớp bảng Pháp Khiếu', dem.can[1] <= 19 && dem.can[0] >= 2005); kiem('Phi 9 cung: cửa phục, cửa phản khớp bảng ở phần lớn giờ', dem.cua[0] >= 1032);
  kiem('Phi 9 cung: trực sử đến cung 5 thì cửa đứng cung 4 (dương) hoặc 6 (âm), khớp mọi giờ bảng có ghi cửa phục, phản', !nam[1] && nam[0] > 20, `${nam[0]}/${nam[0] + nam[1]} giờ có ghi, trong ${nam[2]} giờ như vậy`); }
{ let sai = 0; for (const [d, cuc, h] of [[1, 1, 1], [1, 1, 10], [-1, 5, 7], [-1, 6, 33]]) { const m = giaBan(d, cuc, L.canChi(h), chon9('lacthu', 'can_khon')); for (const p of TAM) { const t = xetTen(m, p), nen = m.cung[p].cua === CUA0.lacthu[DOI_LT[p]] || m.cung[p].sao[0] === 'Thiên ' + SAO0.lacthu[DOI_LT[p]]; if (t.includes('Phản ngâm') !== nen) sai++; } } kiem('Phi 9 cung: phản ngâm chỉ hạ đúng cung có sao hoặc cửa ở cung đối', !sai); }
}

// ---------- Bản 1.7.0: phương kỵ (HK34), sao hung (BG), giờ hình ngày ----------
if (chay(11)) {
{ const TS = { 'Thân,Tý,Thìn': 'Tỵ,Bính,Ngọ,Đinh,Mùi', 'Tỵ,Dậu,Sửu': 'Dần,Giáp,Mão,Ất,Thìn', 'Dần,Ngọ,Tuất': 'Hợi,Nhâm,Tý,Quý,Sửu', 'Hợi,Mão,Mùi': 'Thân,Canh,Dậu,Tân,Tuất' }, DOI = { 'Tý': 'Ngọ', 'Sửu': 'Mùi', 'Dần': 'Thân', 'Mão': 'Dậu', 'Thìn': 'Tuất', 'Tỵ': 'Hợi' }; for (const k of Object.keys(DOI)) DOI[DOI[k]] = k;
  let ok = true; for (const nhom in TS) for (const y of nhom.split(',')) for (const t of L.CHI) { const s = K.sonKy(y, t), co = x => Object.keys(s).filter(k => s[k].includes(x)).sort().join(); if (co('Tam sát') !== TS[nhom].split(',').sort().join() || co('Tuế phá') !== DOI[y] || co('Nguyệt phá') !== DOI[t]) ok = false; }
  kiem('Phương kỵ: Tam sát, Tuế phá, Nguyệt phá đúng sơn ở đủ 12 năm, 12 tháng', ok); }
{ let bac = 0, toaTy = 0, toaCan = 0, khac = 0, sonLot = 0, dongBac = 0, saoSai = 0, bong = 0, mua = 0, tangGhi = 0, hinhGio = 0, hinhSai = 0, n = 0;
  for (let d = 0; d < 330; d += 5) for (const g of L.gioTrongNgay(L.msNgay(2026, 2, 10) + d * L.NGAY)) { n++;
    for (const he of ['hado', 'lacthu']) { const o = { heThong: he, diCung: 'chuyen', anCuc: 'trinhuan', kyCung: 'khon' }, t = (viec, toa) => ({ viec, tuoi: [], toa });
      const a = K.xetMotGio(g, o, t('dongtho')), b = a.huong.find(x => x.huong === 'Bắc'), db = a.huong.find(x => x.huong === 'Đông Bắc');
      if (b.hang || !b.kq.some(k => /^Phương phạm Tam sát, Tuế phá/.test(k.ten))) bac++;
      const pk6 = K.phuongKy(2026, a.m.tru.month.chi), nk = pk6.nguyetKien, nhDB = pk6.hoangThang === 'Đông Bắc'; // tháng Đại nguyệt kiến ở Đông Bắc hoặc Tây Nam thì xét ở nhóm 12
      if (db.son.includes('Sửu') || (nk !== 'Đông Bắc' && !nhDB && !db.son.includes('Cấn'))) dongBac++;
      const ky = K.sonKy(a.m.tru.year.chi, a.m.tru.month.chi); if (a.huong.some(x => x.son.some(s => ky[s]) || x.son.length + x.tranhSon.length !== 3)) sonLot++;
      const ty = K.xetMotGio(g, o, t('nhaptrach', 'Tý')); if (ty.hang || !ty.chinh.kq.some(k => /^Tọa phạm Tam sát/.test(k.ten))) toaTy++;
      const can = K.xetMotGio(g, o, t('antang', 'Cấn')).huong.find(x => x.huong === 'Đông Bắc'); if (!['Đông Bắc', 'Tây Nam'].includes(nk) && !nhDB && can.kq.some(k => /phạm|sơn kỵ/.test(k.ten))) toaCan++;
      const kt = K.xetMotGio(g, o, t('khaitruong')); if (kt.huong.some(x => x.kq.some(k => /^Phương/.test(k.ten)) || x.tranhSon.some(s => s.vi.some(v => v !== 'mộ của kỳ')))) khac++;
      const th = a.m.tru.month.chi; for (const x of kt.huong) { const s = x.cung.sao[0], hung = ['Thiên Bồng', 'Thiên Nhuế', 'Thiên Anh', 'Thiên Trụ'].includes(s), cong = x.kq.some(k => /^Sao (vượng|tướng)/.test(k.ten)), tru = x.kq.find(k => k.ten === s + ' đang mạnh');
        if (hung && cong) saoSai++; if (!hung && tru) saoSai++;
        if (s === 'Thiên Bồng') { const manh = ['Hợi', 'Tý', 'Dần', 'Mão'].includes(th); bong++; if (!!tru !== manh || (tru && tru.diem !== -8)) mua++; } }
      if (K.xetMotGio(g, o, t('antang')).huong.some(x => ['Thiên Bồng', 'Thiên Nhuế'].includes(x.cung.sao[0]) && x.ky.length && (x.chinh || x.phu) && x.kq.some(k => /đang mạnh/.test(k.ten)))) tangGhi++;
      const h = a.xetGio.kq.some(k => k.ten === 'Giờ hình ngày'), D = a.m.tru.day.chi, G = a.m.tru.hour.chi; if (h) hinhGio++; if (h !== (D !== G && (K.hinh(D, G) || K.hinh(G, D)))) hinhSai++; } }
  kiem('Động thổ năm Ngọ: phương Bắc luôn bị loại, phương Đông Bắc còn Cấn và tránh Sửu', !bac && !dongBac && !sonLot, `${n} giờ`);
  kiem('Có tọa thì xét đúng sơn: tọa Tý năm Ngọ bị loại, tọa Cấn không bị vạ lây', !toaTy && !toaCan);
  kiem('Phương kỵ chỉ xét cho động thổ, nhập trạch, an táng', !khac);
  kiem('Sao hung không bao giờ được cộng điểm; Thiên Bồng chỉ bị trừ ở tháng Hợi, Tý, Dần, Mão', !saoSai && !mua && bong > 100, `${bong} lượt Thiên Bồng`);
  kiem('An táng: Bồng, Nhuế có kỳ và cửa thì chỉ ghi chú, không trừ', !tangGhi);
  kiem('Giờ hình ngày: đúng cặp tương hình, giờ trùng chi ngày không tính', hinhGio > 0 && !hinhSai, `${hinhGio} giờ`); }
}

// ---------- Bản 1.8.0: Đại nguyệt kiến, Thái Tuế, Ngũ Hoàng, ba phép đi, lọc ngày ----------
if (chay(12)) {
{ // Hiệp Kỷ 34 kể các tháng Đại nguyệt kiến về đúng cung của tháng: Tý Ngọ Mão Dậu tháng 1, 7; Thìn Tuất Sửu Mùi tháng 8, 9; Dần Thân Tỵ Hợi tháng 11
  const DU = [[8, 1], [8, 7], [5, 8], [5, 9], [2, 11]], KHOI = { 'Tý': 8, 'Ngọ': 8, 'Mão': 8, 'Dậu': 8, 'Thìn': 5, 'Tuất': 5, 'Sửu': 5, 'Mùi': 5, 'Dần': 2, 'Thân': 2, 'Tỵ': 2, 'Hợi': 2 };
  let sai = 0, hv = 0, giua = 0; for (let nam = 1984; nam < 2044; nam++) for (let t = 1; t <= 12; t++) { const y = L.CHI[(nam - 4) % 12], c = L.CHI[(t + 1) % 12], so = K.daiNguyetKien(y, c), p = K.phuongKy(nam, c);
    if (so !== w9(KHOI[y] - t + 1)) sai++; if (p.hoanVi !== DU.some(([k, x]) => k === KHOI[y] && x === t)) hv++; if (!p.nguyetKien !== (so === 5)) giua++; }
  kiem('Đại nguyệt kiến: khởi 8, 5, 2 theo nhóm năm, lùi mỗi tháng một cung; tháng hoàn vị đúng như Hiệp Kỷ 34 kể', !sai && !hv && !giua, '720 tháng'); }
{ // Ngũ Hoàng: ví dụ của PK2 mục 50 (Canh Tuất 1850: Lục Bạch vào giữa, Ngũ Hoàng cung 4) và năm giáp tý hạ nguyên (Thất Xích vào giữa, Ngũ Hoàng cung 3)
  const h = n => K.phuongKy(n, 'Dần').hoangNam; kiem('Ngũ Hoàng của năm khớp hai ví dụ trong Pháp Khiếu quyển 2; năm 2026 ở Nam, 2027 ở Bắc', h(1850) === 'Đông Nam' && h(1984) === 'Đông' && h(2026) === 'Nam' && h(2027) === 'Bắc'); }
{ const a = K.baPhepDi('Vũ Thủy', 'Dần', 'Mão'), b = K.baPhepDi('Bạch Lộ', 'Dậu', 'Ngọ'), d = K.baPhepDi('Đông Chí', 'Tý', 'Tý'), k = o => Object.keys(o).sort().join();
  kiem('Thiên tam môn: ví dụ Pháp Khiếu 6 (tướng Hợi giờ Mão: Mùi, Hợi, Sửu) và Bảo Giám (tướng Tỵ giờ Ngọ: Thân, Thìn, Tuất)', k(a.thienMon) === ['Mùi', 'Hợi', 'Sửu'].sort().join() && a.thienMa === 'Mùi' && k(b.thienMon) === ['Thân', 'Thìn', 'Tuất'].sort().join());
  kiem('Địa tứ hộ: ví dụ Bảo Giám (tháng Dậu giờ Ngọ: Trừ Mùi, Định Tuất, Nguy Sửu, Khai Thìn) và Pháp Khiếu 6 (Kiến trên Tý: Sửu, Thìn, Mùi, Tuất)', b.diaHo['Mùi'] === 'Trừ' && b.diaHo['Tuất'] === 'Định' && b.diaHo['Sửu'] === 'Nguy' && b.diaHo['Thìn'] === 'Khai' && k(d.diaHo) === ['Sửu', 'Thìn', 'Mùi', 'Tuất'].sort().join());
  kiem('Nguyệt tướng đổi ở trung khí', ['Vũ Thủy Hợi', 'Kinh Trập Hợi', 'Xuân Phân Tuất', 'Hạ Chí Mùi', 'Đông Chí Sửu', 'Đại Hàn Tý', 'Lập Xuân Tý', 'Tiểu Hàn Sửu'].every(x => { const i = x.lastIndexOf(' '); return K.nguyetTuong(x.slice(0, i)) === x.slice(i + 1); })); }
{ let loai = 0, sot = 0, huongNha = 0, canh = 0, canhDiem = 0, giua = 0, di = 0, diSai = 0, vaLay = 0, namSai = 0, n = 0; const TEN = ['Thiên tam môn', 'Địa tứ hộ', 'Thiên mã'];
  for (let d = 0; d < 400; d += 7) for (const g of L.gioTrongNgay(L.msNgay(2026, 1, 20) + d * L.NGAY)) { n++; for (const he of ['hado', 'lacthu']) { const o = { heThong: he, diCung: 'chuyen', anCuc: 'trinhuan', kyCung: 'khon' };
    const a = K.xetMotGio(g, o, { viec: 'dongtho', tuoi: [] }), y = a.m.tru.year.chi, t = a.m.tru.month.chi, nam = [2025, 2026, 2027].find(x => L.CHI[(x - 4) % 12] === y), p = K.phuongKy(nam, t), noi = a.huong.filter(x => x.kq.some(k => k.ten === 'Phương phạm Đại nguyệt kiến')).map(x => x.huong).join();
    if (noi !== p.nguyetKien) sot++; if (a.huong.some(x => x.huong === p.nguyetKien && x.hang)) loai++; if ((p.nguyetKien === '') !== a.huong.every(x => x.canhBao.includes('Đại nguyệt kiến ở giữa'))) giua++;
    for (const x of a.huong) { if (x.canhBao.some(c => x.kq.find(k => k.ten === c).diem || x.kq.find(k => k.ten === c).muc !== 'ghi')) canhDiem++; if (x.canhBao.includes('Thái Tuế') !== (K.huongCuaSon(y) === x.huong)) canh++; const nh = [p.hoangNam, p.hoangThang].includes(x.huong); if (x.canhBao.some(c => /^Ngũ/.test(c)) || x.kq.some(k => k.ten === 'Phương phạm Ngũ Hoàng') !== nh || (nh && x.hang)) canh++; }
    if (p.nguyetKien) { const doi = K.HUONG[(K.HUONG.indexOf(p.nguyetKien) + 4) % 8], b = K.xetMotGio(g, o, { viec: 'antang', tuoi: [], toa: K.sonCuaHuong(doi)[1] }), c = K.xetMotGio(g, o, { viec: 'antang', tuoi: [], toa: K.sonCuaHuong(p.nguyetKien)[0] }); if (b.hang || !b.chinh.kq.some(k => k.ten === 'Hướng nhà phạm Đại nguyệt kiến') || c.hang || !c.chinh.kq.some(k => k.ten === 'Tọa phạm Đại nguyệt kiến')) huongNha++; }
    const e = K.xetMotGio(g, o, { viec: 'xuathanh', tuoi: [] }), b3 = K.baPhepDi(a.ban.season.tietKhi, t, a.m.tru.hour.chi); if (e.huong.some(x => x.kq.some(k => /nguyệt kiến|Thái Tuế|Tam sát/.test(k.ten)))) vaLay++;
    for (const x of e.huong) { const cb = x.kq.find(k => /^Ngũ Hoàng của/.test(k.ten)); if (!!cb !== [p.hoangNam, p.hoangThang].includes(x.huong) || (cb && (cb.muc !== 'ghi' || cb.diem))) canh++; }
    for (const v of K.VIEC_PHUONG) { const s = K.sonCuaHuong(p.hoangNam)[1], z = K.xetMotGio(g, o, { viec: v, tuoi: [], toa: s }); if (z.hang || !z.chinh.kq.some(k => k.ten === 'Tọa phạm Ngũ Hoàng')) canh++; }
    for (const x of e.huong) for (const k of x.kq) if (TEN.includes(k.ten)) { di++; if (k.diem && !(x.chinh || x.phu)) diSai++; if (k.ten === 'Thiên tam môn' && !K.sonCuaHuong(x.huong).some(s => b3.thienMon[s])) diSai++; }
    if (K.xetMotGio(g, o, { viec: 'chung', tuoi: [] }).huong.some(x => x.canhBao.length || x.kq.some(k => TEN.includes(k.ten)))) vaLay++; } }
  kiem('Đại nguyệt kiến: phương phạm luôn bị loại; tọa ở đó hoặc nhà hướng về đó cũng bị loại; vào giữa thì chỉ nhắc', !sot && !loai && !giua && !huongNha, `${n} giờ, hai hệ`);
  kiem('Ngũ Hoàng: loại đúng phương và đúng tọa ở ba việc, xuất hành chỉ cảnh báo; Thái Tuế chỉ cảnh báo, không trừ điểm', !canh && !canhDiem);
  kiem('Ba phép đi: chỉ có ở việc xuất hành, chỉ cộng khi hướng có cửa dùng được', di > 500 && !diSai && !vaLay, `${di} lượt`); }
{ // Lọc ngày: kết quả giả theo đúng khuôn CR_run của bot xem ngày
  const N = c.KMLocNgay, e = (s, f, d) => ({ day: { solarStr: s }, fails: f.map(t => ({ id: '1', t })), score: d }), A = e('02/03/2027', [], 80), B = e('03/03/2027', ['Tam Nương'], 20), C = e('04/03/2027', [], 50), kq = { months: [{ all: [A, B, C], days: [A] }] }, ms = i => L.msNgay(2027, 3, i);
  const r = N.taoBoLoc(kq), s = N.taoBoLoc(kq, 'chon'), chon = { heThong: 'hado', diCung: 'chuyen', anCuc: 'trinhuan', kyCung: 'khon' };
  kiem('Lọc ngày: đọc đúng kết quả bot xem ngày, ngày bot chưa xét thì không cho qua', r(ms(2)).duoc && !r(ms(3)).duoc && r(ms(3)).lyDo === 'Tam Nương' && r(ms(4)).duoc && !s(ms(4)).duoc && !r(ms(5)).duoc);
  const x = N.timGio({ tu: ms(1), den: ms(5), chon, tc: { viec: 'xuathanh', tuoi: [], hangMin: 1 }, loc: r }), y = N.timGio({ tu: ms(1), den: ms(5), chon, tc: { viec: 'xuathanh', tuoi: [], hangMin: 1 } });
  kiem('Lọc ngày: giờ còn lại đúng bằng giờ Kỳ Môn của các ngày được qua', x.gio.length > 0 && x.gio.every(g => ['02/03/2027', '04/03/2027'].includes(g.ngay)) && x.gio.length === y.gio.filter(g => ['02/03/2027', '04/03/2027'].includes(g.ngay)).length, `${x.gio.length} trên ${y.gio.length} giờ`);
  { // Bản 1.8.2: ngày giao tiết xét từng giờ, giờ nào cũng khớp với xetMotGio
    const mau = [['2026-04-05', 4, 'trước 01:40'], ['2027-09-08', 2, 'trước 03:28'], ['2027-03-06', 1, 'trước 02:39'], ['2030-11-07', 2, 'sau 16:08']], kq = mau.map(([d, n, k]) => { const t = Date.parse(d + 'T00:00:00Z'), z = N.timGio({ tu: t, den: t, chon, tc: { viec: 'chung', tuoi: [1993] } });
      return z.gio.length === n && z.gio.every(g => !g.r.ngay.bo) && z.bo.length === 1 && z.bo[0].motPhan && z.bo[0].lyDo.includes(k); });
    kiem('Ngày giao tiết: 4 ngày mẫu giữ đủ giờ dùng được và ghi đúng phần bị kỵ', kq.every(Boolean), JSON.stringify(kq));
    let sai = 0, n = 0; for (let t = Date.UTC(2026, 0, 1); t <= Date.UTC(2027, 11, 31); t += L.NGAY) { const gs = L.gioTrongNgay(t), tiet = K.tietDoiThang(gs), th = gs.map(g => K.lapBan(g.giua, chon, g.hieuDungGiua).fourPillars.month.chi); if (new Set(th).size > 1) { n++; if (!tiet) sai++; } }
    kiem('Ngày nào trụ tháng đổi giữa ngày thì đều nhận ra là ngày giao tiết (2026, 2027)', n > 15 && !sai, `${n} ngày, ${sai} sai`); }
  const HK = { 'Ất': 'Mộc', 'Bính': 'Hỏa', 'Đinh': 'Hỏa' }, KH = { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' }, kySuy = x => x.ky.every(k => KH[HK[k]] === x.cung.hanh || KH[x.cung.hanh] === HK[k]);
  { // Bản 1.8.3: vượng suy của ba kỳ, bảng viết tay riêng để dò
    const CHE = { lacthu: { 'Ất': [6, 7], 'Bính': [1], 'Đinh': [1] }, hado: { 'Ất': [4, 6, 9], 'Bính': [1], 'Đinh': [1] } }, MO = { 'Ất': 'Mùi', 'Bính': 'Tuất', 'Đinh': 'Sửu' };
    const TOT = { 'Ất': ['Hợi', 'Tý', 'Dần', 'Mão'], 'Bính': ['Dần', 'Mão', 'Tỵ', 'Ngọ'], 'Đinh': ['Dần', 'Mão', 'Tỵ', 'Ngọ'] }, XAU = { 'Ất': ['Thân', 'Dậu', 'Thìn', 'Tuất', 'Sửu', 'Mùi'], 'Bính': ['Hợi', 'Tý', 'Thân', 'Dậu'], 'Đinh': ['Hợi', 'Tý', 'Thân', 'Dậu'] };
    let sai = [0, 0, 0], dem = [0, 0, 0, 0]; for (const he of ['lacthu', 'hado']) for (const dc of ['chuyen', 'phi9']) for (let t = Date.UTC(2027, 0, 3); t < Date.UTC(2027, 11, 31); t += 4 * L.NGAY) for (const g of L.gioTrongNgay(t)) { const r = K.xetMotGio(g, { heThong: he, diCung: dc, anCuc: 'trinhuan', kyCung: 'khon' }, { viec: 'chung', tuoi: [] }), th = r.m.tru.month.chi;
      for (const x of r.huong) { const co = q => x.kq.some(k => k.ten === q), mo = k => x.cung.chi.includes(MO[k]), che = x.ky.some(k => CHE[he][k].includes(x.so) && !mo(k)); if (che !== co('Kỳ bị chế')) sai[0]++; if (che) { dem[0]++; if (x.hang > 1 || x.cach.some(k => k.diem > 0)) sai[1]++; }
        const dung = x.ky.length && (x.chinh || x.phu), tot = dung && x.ky.some(k => TOT[k].includes(th)), xau = dung && !tot && x.ky.every(k => XAU[k].includes(th)); if (tot) dem[1]++; if (xau) dem[2]++; if (!!tot !== co('Kỳ được mùa') || !!xau !== co('Kỳ trái mùa')) sai[2]++; } }
    kiem('Kỳ bị chế: đúng cung sách ghi (Ất ở 6, 7; Bính Đinh ở 1), Hà Đồ theo hành cung', !sai[0] && dem[0] > 100, `${dem[0]} hướng, ${sai[0]} sai`);
    kiem('Kỳ bị chế: nặng như nhập mộ, không quá Tạm dùng, không cộng cách tốt', !sai[1], `${sai[1]} sai`);
    kiem('Kỳ được mùa, trái mùa đúng bảng tháng', !sai[2] && dem[1] > 100 && dem[2] > 100, `${dem[1]} được mùa, ${dem[2]} trái mùa, ${sai[2]} sai`); }
  { // Trần Đại cát
    let sai = 0, tran = 0, con = 0; for (const viec of ['xuathanh', 'dongtho', 'antang']) for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2027, 11, 31); t += 5 * L.NGAY) for (const g of L.gioTrongNgay(t)) { const r = K.xetMotGio(g, chon, { viec, tuoi: [] });
      for (const x of r.huong) { const co = q => x.kq.some(k => k.ten === q), suy = ['Tù', 'Tử'].includes(r.ngay.vuongSuy) || (co('Cửa trái mùa') && co('Cung chế cửa')) || (co('Kỳ trái mùa') && kySuy(x)); if (x.hang === 4) { con++; if (suy) sai++; } if (x.tran) { tran++; if (!suy || x.hang !== 3 || !x.chinh || !x.ky.length || !co('Trần Đại cát')) sai++; } } }
    kiem('Trần Đại cát: ngày hoặc cửa suy thì không lên Thượng cát, giờ khác không bị hạ oan', !sai && tran > 20 && con > 20, `${tran} hướng bị trần, ${con} còn Thượng cát, ${sai} sai`); }
  kiem('Lọc ngày: đủ 14 việc đều có mã việc của bot xem ngày', K.VIEC.every(v => N.VIEC_BOT[v.id])); }
}

// ---------- Bản 1.8.4: ô lọc khác với kỵ, giờ vắt qua giao tiết, nhãn đồng thuận ----------
if (chay(13)) {
  const chon = { heThong: 'hado', diCung: 'chuyen', anCuc: 'trinhuan', kyCung: 'khon' };
  { // Dấu vân tay tính từ bản 1.8.3: hạng và điểm của mọi hướng không được đổi
    let h = 2166136261, n = 0; const nap = s => { for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } };
    for (const [heThong, diCung, anCuc, kyCung] of [['hado', 'chuyen', 'trinhuan', 'khon'], ['lacthu', 'phi9', 'phudau', 'can_khon']]) for (const viec of ['xuathanh', 'dongtho']) for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += L.NGAY) { const gs = L.gioTrongNgay(t); if (L.tach(t).d % 4 && !L.tietTrongKhoang(gs[0].tu, gs[11].den).length) continue;
      for (const g of gs) { const r = K.xetMotGio(g, { heThong, diCung, anCuc, kyCung }, { viec, tuoi: [1993] }); n++; nap([r.hang, r.diem, r.chinh.huong, ...r.huong.map(x => x.hang + ':' + x.diem)].join()); } }
    kiem('Hạng và điểm y như bản 1.8.3', n === 4896 && h === 3897510216, `${n} giờ x 8 hướng`); }
  { // Giờ vắt qua giao tiết: dò lại từng 5 phút, không dựa vào cat
    let sai = 0, n = 0, le = 0, ngan = 9e9; const dem = {}; const phamO = (g, ms, tc, h) => { const r = K.xetMotGio({ ...g, giua: ms, hieuDungGiua: ms + g.lech }, chon, tc, true); return r.ngay.bo || (r.batBuoc.length ? r.batBuoc : r.huong.filter(x => x.huong === h)).some(x => x.kq.some(k => k.muc === 'loai' && / phạm /.test(k.ten))); };
    for (const [viec, tuoi, toa, kd] of [['xuathanh', [], null, null], ['xuathanh', [1993, 1996], null, null], ['chung', [], null, 108.2], ['dongtho', [], null, 102], ['antang', [1960], 'Tý', null]]) { const khoa = viec + tuoi.length + (kd || '');
      for (let y = 2025; y <= 2040; y++) for (const t of L.tietTrongKhoang(Date.UTC(y, 0, 3), Date.UTC(y, 11, 30))) for (const d of [0, 1]) { const gs = L.gioTrongNgay((Math.floor(t.ms / L.NGAY) + d) * L.NGAY, kd), g = gs.find(g => t.ms > g.tu && t.ms < g.den); if (!g) continue; const tc = { viec, tuoi, toa }, r = K.xetMotGio(g, chon, tc), x = r.chinh; if (!r.hang) continue; n++;
        const k = x.cat; if (k) { dem[khoa] = (dem[khoa] || 0) + 1; ngan = Math.min(ngan, k.den - k.tu); if (!(k.tu <= g.giua && g.giua <= k.den) || (k.tu !== t.ms && k.den !== t.ms)) sai++; }
        for (let p = g.tu + L.PHUT; p < g.den; p += 5 * L.PHUT) { if (Math.abs(p - t.ms) < 1000) continue; le++; if (phamO(g, p, tc, x.huong) !== !!(k && p > k.kyTu && p < k.kyDen)) sai++; } } }
    kiem('Giờ vắt qua giao tiết: khung còn lại không phạm kỵ, phần bị cắt thì kỵ, dò từng 5 phút 2025 đến 2040', !sai && dem.xuathanh0 === 9 && dem.dongtho0102 > 10 && ngan >= 60 * L.PHUT, `${n} giờ, ${le} mốc, bị cắt ${JSON.stringify(dem)}, ${sai} sai`);
    const mau = (y, m, d, i) => K.xetMotGio(L.gioTrongNgay(L.msNgay(y, m, d))[i], chon, { viec: 'xuathanh', tuoi: [] }).chinh.cat, a = mau(2030, 11, 7, 8), b = mau(2033, 6, 5, 8);
    kiem('Hai ca mẫu: 07/11/2030 giờ Thân còn đến 16:08, 05/06/2033 giờ Thân chỉ từ 15:13', K.cauCat(a) === 'Từ 16:08 đến 17:00 kỵ: ngày tứ phế, vì đã vào tiết Lập Đông.' && K.gioPhut(a.tu) === '15:00' && K.cauCat(b) === 'Từ 15:00 đến 15:13 kỵ: ngày phá tháng, vì chưa vào tiết Mang Chủng.' && K.gioPhut(b.den) === '17:00', K.cauCat(a) + ' / ' + K.cauCat(b)); }
  { // gomNgay: kỵ và bị lọc không lẫn nhau
    const gs = L.gioTrongNgay(L.msNgay(2030, 11, 7)), t = K.tietDoiThang(gs), day = (a, b) => gs.map((g, i) => i < 9 ? a : b), o = day('', ''), A = K.gomNgay(o, gs, t, day('', 'can ngày tù')), B = K.gomNgay(day('Ngày phá tháng', ''), gs, t, day('', 'can ngày tù')), C = K.gomNgay(o, gs, t, day('can ngày tù', 'can ngày tử')), D = K.gomNgay(day('', 'X'), gs, t, o), F = K.gomNgay(day('X', 'X'), gs, t, o), Z = K.gomNgay(o, gs, t, o), M = K.gomNgay(['Ngày phá tháng'], gs, null, ['']), N = K.gomNgay([''], gs, null, ['can ngày tù']);
    kiem('Gom ngày: lọc một phần, kỵ kèm lọc, lọc cả ngày, kỵ một phần, kỵ cả ngày đều ra đúng loại', !A.bo && !A.phan && !A.loc && A.phanLoc === 'sau 16:08 (can ngày tù)' && !B.bo && /^kỵ trước 16:08/.test(B.phan) && B.loc === 'can ngày tù' && !B.phanLoc && C.loc === 'can ngày tù; can ngày tử' && !C.bo && !C.phan && /^kỵ sau 16:08/.test(D.phan) && !D.loc && F.bo === 'X' && !Object.values(Z).some(Boolean) && M.bo === 'Ngày phá tháng' && !M.loc && N.loc === 'can ngày tù' && !N.bo, JSON.stringify([A, B, C])); }
  { // Bản 1.8.5: hai mức của nhãn, số đếm cả năm 2027 (xuất hành, không tuổi, từ Đại cát)
    const tc = { viec: 'xuathanh', tuoi: [] }, D = { '': 0, cung: 0, khac: 0 }; for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += L.NGAY) for (const g of L.gioTrongNgay(t)) { const r = K.xetMotGio(g, chon, tc); if (r.hang >= 3) D[K.dongThuanCuc(g, chon, tc, r.chinh.huong, r.hang)]++; }
    kiem('Đồng thuận hai mức, xuất hành 2027: 326 cùng cục, 107 khác cục trên 705 giờ', D.cung === 326 && D.khac === 107 && D[''] === 272, JSON.stringify(D)); }
  { // Đồng thuận: so với lưới 36 tổ hợp, giữ ba mục kia
    let sai = 0, co = 0, n = 0; for (const o of [chon, { heThong: 'lacthu', diCung: 'phi9', anCuc: 'trietbo', kyCung: 'can_khon' }]) for (let t = Date.UTC(2027, 1, 1); t < Date.UTC(2027, 11, 1); t += 9 * L.NGAY) for (const g of L.gioTrongNgay(t)) { const tc = { viec: 'chung', tuoi: [] }, r = K.xetMotGio(g, o, tc); if (!r.hang) continue; n++; const h = r.chinh.huong, a = K.dongThuanCuc(g, o, tc, h);
      const b = K.dongThuan(g, o, tc, h).filter(k => k.heThong === o.heThong && k.diCung === o.diCung && k.kyCung === o.kyCung && k.anCuc !== 'trietbo'); if (b.length !== 2 || !!a !== b.every(k => k.hang >= 2) || a !== K.dongThuanCuc(g, o, tc, h, r.hang)) sai++; if (a) { co++; const d = K.doiChieuCuc(g.giua, g.hieuDungGiua); if ((a === 'cung') !== (d.trinhuan === d.phudau)) sai++; if (a === 'cung' && b[0].diem !== b[1].diem) sai++; } }
    const g = L.gioTrongNgay(L.msNgay(2027, 3, 10)); let hai = 0; for (const x of g) { const tc = { viec: 'dongtho', tuoi: [], toa: 'Mão', huong: 'Nam' }, k = K.dongThuanCuc(x, chon, tc, 'Nam'); if (k && !['trinhuan', 'phudau'].every(a => K.xetMotGio(x, { ...chon, anCuc: a }, tc).hang >= 2)) hai++; }
    kiem('Đồng thuận: khớp lưới 36 tổ hợp, có tọa thì mọi cung bắt buộc phải đạt', !sai && !hai && co > 50 && co < n, `${co} trên ${n} giờ, ${sai} sai`); }
}

console.log(ghi.join('\n')); console.log(`\n${dat} đạt, ${hong} hỏng`); process.exitCode = hong ? 1 : 0;
