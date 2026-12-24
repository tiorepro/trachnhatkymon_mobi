// km-luat.js - Bộ luật Trạch nhật Kỳ Môn: xét ngày, giờ, hướng trên bàn do KyMonEngine.js lập.
// Luật lấy từ tài liệu "Kỳ Môn chọn ngày giờ: tài liệu nền cho module". Không đụng tới giao diện.
// Ký hiệu nguồn: BG Bảo Giám, PK Pháp Khiếu, CQ Chỉ Quy, HK Hiệp Kỷ, TCX Trương Chí Xuân (số = quyển).
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory(require('./km-lich.js'));
  else root.KMLuat = factory(root.KMLich);
}(typeof globalThis !== 'undefined' ? globalThis : this, function (L) {
  'use strict';
  const { CAN, CHI, mod } = L;

  // ==================== HẰNG SỐ ====================
  const HANG = ['Không dùng', 'Tạm dùng', 'Khá', 'Đại cát', 'Thượng cát'];
  const HUONG = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];
  const SON = ['Nhâm', 'Tý', 'Quý', 'Sửu', 'Cấn', 'Dần', 'Giáp', 'Mão', 'Ất', 'Thìn', 'Tốn', 'Tỵ', 'Bính', 'Ngọ', 'Đinh', 'Mùi', 'Khôn', 'Thân', 'Canh', 'Dậu', 'Tân', 'Tuất', 'Càn', 'Hợi'];
  const sonCuaHuong = h => SON.slice(HUONG.indexOf(h) * 3, HUONG.indexOf(h) * 3 + 3);
  const huongCuaSon = s => HUONG[Math.floor(SON.indexOf(s) / 3)];
  const doCuaSon = s => mod(SON.indexOf(s) * 15 + 337.5, 360); // độ bắt đầu của sơn
  const KY = ['Ất', 'Bính', 'Đinh'], CAT_MON = ['Khai', 'Hưu', 'Sinh'];
  const NGHI = { 'Tý': 'Mậu', 'Tuất': 'Kỷ', 'Thân': 'Canh', 'Ngọ': 'Tân', 'Thìn': 'Nhâm', 'Dần': 'Quý' };
  const HANH_CAN = { 'Giáp': 'Mộc', 'Ất': 'Mộc', 'Bính': 'Hỏa', 'Đinh': 'Hỏa', 'Mậu': 'Thổ', 'Kỷ': 'Thổ', 'Canh': 'Kim', 'Tân': 'Kim', 'Nhâm': 'Thủy', 'Quý': 'Thủy' };
  const HANH_CHI = { 'Tý': 'Thủy', 'Sửu': 'Thổ', 'Dần': 'Mộc', 'Mão': 'Mộc', 'Thìn': 'Thổ', 'Tỵ': 'Hỏa', 'Ngọ': 'Hỏa', 'Mùi': 'Thổ', 'Thân': 'Kim', 'Dậu': 'Kim', 'Tuất': 'Thổ', 'Hợi': 'Thủy' };
  const SINH = { 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc' };
  const KHAC = { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' };
  // Hành của sao theo sách, dùng khi chọn Lạc Thư. Hà Đồ dùng bảng riêng trong bộ an bàn: theo hành của cung gốc Hà Đồ.
  const HANH_SAO_SACH = { 'Thiên Bồng': 'Thủy', 'Thiên Nhuế': 'Thổ', 'Thiên Xung': 'Mộc', 'Thiên Phụ': 'Mộc', 'Thiên Cầm': 'Thổ', 'Thiên Tâm': 'Kim', 'Thiên Trụ': 'Kim', 'Thiên Nhậm': 'Thổ', 'Thiên Anh': 'Hỏa' };
  const LOC = { 'Giáp': 'Dần', 'Ất': 'Mão', 'Bính': 'Tỵ', 'Đinh': 'Ngọ', 'Mậu': 'Tỵ', 'Kỷ': 'Ngọ', 'Canh': 'Thân', 'Tân': 'Dậu', 'Nhâm': 'Hợi', 'Quý': 'Tý' };
  const QUY = { 'Giáp': ['Sửu', 'Mùi'], 'Mậu': ['Sửu', 'Mùi'], 'Ất': ['Tý', 'Thân'], 'Kỷ': ['Tý', 'Thân'], 'Bính': ['Hợi', 'Dậu'], 'Đinh': ['Hợi', 'Dậu'], 'Canh': ['Dần', 'Ngọ'], 'Tân': ['Ngọ', 'Dần'], 'Nhâm': ['Tỵ', 'Mão'], 'Quý': ['Mão', 'Tỵ'] }; // bảng của bot luận quẻ
  const MA = chi => ['Dần', 'Hợi', 'Thân', 'Tỵ'][CHI.indexOf(chi) % 4];  // Thân Tý Thìn: Dần; Tỵ Dậu Sửu: Hợi; Dần Ngọ Tuất: Thân; Hợi Mão Mùi: Tỵ
  const HINH = { 'Tý': ['Mão'], 'Mão': ['Tý'], 'Dần': ['Tỵ', 'Thân'], 'Tỵ': ['Dần', 'Thân'], 'Thân': ['Dần', 'Tỵ'], 'Sửu': ['Tuất', 'Mùi'], 'Tuất': ['Sửu', 'Mùi'], 'Mùi': ['Sửu', 'Tuất'], 'Thìn': ['Thìn'], 'Ngọ': ['Ngọ'], 'Dậu': ['Dậu'], 'Hợi': ['Hợi'] };
  const xung = (a, b) => mod(CHI.indexOf(a) - CHI.indexOf(b), 12) === 6;
  const hinh = (a, b) => (HINH[a] || []).includes(b);
  const lucHop = (a, b) => mod(CHI.indexOf(a) + CHI.indexOf(b), 12) === 1;
  const tamHop = (a, b) => a !== b && mod(CHI.indexOf(a) - CHI.indexOf(b), 4) === 0;
  const HANH_THANG = chi => HANH_CHI[chi];
  // Trạng thái của một hành trong tháng: đồng hành vượng, tháng sinh ra thì tướng (phép ngũ hành thường)
  const vuongSuy = (h, thang) => h === thang ? 'Vượng' : SINH[thang] === h ? 'Tướng' : SINH[h] === thang ? 'Hưu' : KHAC[h] === thang ? 'Tù' : 'Tử';

  // ==================== 14 NHÓM VIỆC (mục 5 của tài liệu) ====================
  // kieu: 'di' = đi về hướng đó; 'tai' = việc tại chỗ, xét cung tọa hoặc phương tác động. lon = việc lớn.
  const VIEC = [
    { id: 'chung', ten: 'Xem chung', kieu: 'di', cua: ['Khai', 'Hưu', 'Sinh'], phu: [], sao: ['Phụ', 'Cầm', 'Tâm', 'Nhậm'], cach: [], nguon: 'BG, PK6, CQ3', ghi: 'Ba cửa tốt dùng chung cho mọi việc. Chọn đúng việc để app xét cửa và điều kỵ riêng.' },
    { id: 'khaitruong', ten: 'Khai trương, buôn bán, cầu tài', kieu: 'tai', lon: true, cua: ['Khai', 'Sinh', 'Hưu'], phu: [], sao: ['Phụ', 'Cầm', 'Tâm', 'Nhậm'], cach: ['Địa độn', 'Thiên độn', 'Chân trá', 'Trùng trá', 'Hưu trá'], nguon: 'PK6, TCX', ghi: 'Kỵ Đinh trên Quý; kỵ giờ có can khắc cửa Khai.' },
    { id: 'kyket', ten: 'Ký kết, giao dịch', kieu: 'di', cua: ['Hưu', 'Sinh'], phu: ['Khai'], sao: [], cach: ['Nhân độn', 'Hưu trá'], nguon: 'PK6, CQ3', ghi: 'Đinh trên Quý hại việc văn thư.' },
    { id: 'xuathanh', ten: 'Xuất hành, đi xa', kieu: 'di', cua: ['Khai', 'Sinh', 'Hưu'], phu: [], sao: ['Phụ', 'Cầm', 'Tâm'], cach: ['Thiên độn', 'Địa độn', 'Chân trá', 'Trùng trá', 'Hưu trá', 'Tam kỳ đắc sử'], nguon: 'PK2, PK6, HK34', ghi: 'Kỵ hướng không vong, giờ triệt lộ (can Nhâm, Quý), giờ rơi tuần không của ngày; giờ can Kỷ đến Quý kém hơn.' },
    { id: 'cuoihoi', ten: 'Cưới hỏi', kieu: 'di', lon: true, cua: ['Hưu', 'Khai', 'Sinh'], phu: [], sao: ['Phụ', 'Cầm', 'Tâm', 'Nhậm'], cach: ['Chân trá', 'Trùng trá', 'Hưu trá', 'Ngọc nữ thủ môn', 'Tam kỳ đắc sử', 'Thiên độn', 'Nhân độn'], nguon: 'PK6, CQ4', ghi: 'Kỵ Tân trên Ất và Đinh trên Quý. Nên nhập cả hai tuổi.' },
    { id: 'nhaptrach', ten: 'Nhập trạch, chuyển nhà', kieu: 'tai', lon: true, cua: ['Sinh'], phu: ['Khai', 'Hưu'], sao: ['Phụ', 'Cầm', 'Tâm', 'Nhậm'], cach: ['Thiên độn', 'Ngọc nữ thủ môn'], nguon: 'PK6', ghi: 'Sách lấy cửa Sinh làm chính. Kỵ Đinh trên Quý.' },
    { id: 'dongtho', ten: 'Động thổ, sửa nhà, xây dựng', kieu: 'tai', lon: true, cua: ['Sinh', 'Hưu'], phu: ['Khai'], sao: ['Phụ', 'Cầm', 'Tâm', 'Nhậm'], cach: ['Địa độn', 'Trùng trá', 'Tam kỳ đắc sử'], nguon: 'PK6, CQ3, TCX', ghi: 'Kỵ Tân trên Ất; cung tọa không được không vong.' },
    { id: 'antang', ten: 'An táng', kieu: 'tai', lon: true, cua: ['Hưu'], phu: ['Sinh', 'Khai', 'Tử'], sao: ['Phụ', 'Tâm', 'Nhậm'], cach: ['Hưu trá'], nguon: 'PK6, CQ3, BG', ghi: 'Cửa Tử chỉ dùng để đưa tang. Sách trái nhau về cửa Sinh: PK6 cho dùng, CQ35 thì không, nên app xếp cửa phụ.' },
    { id: 'nhamchuc', ten: 'Nhậm chức, gặp quý nhân', kieu: 'di', cua: ['Khai', 'Hưu'], phu: ['Sinh'], sao: ['Tâm', 'Phụ'], cach: ['Nhân độn', 'Chân trá', 'Trùng trá', 'Hưu trá', 'Tam kỳ đắc sử'], nguon: 'PK6', ghi: 'Đinh trên Quý kỵ nhậm chức.' },
    { id: 'thicu', ten: 'Thi cử, nộp hồ sơ, văn thư', kieu: 'di', cua: ['Khai', 'Hưu', 'Cảnh'], phu: ['Sinh'], sao: ['Tâm', 'Phụ'], cach: ['Nhân độn'], nguon: 'PK6', ghi: 'Cửa Cảnh dùng cho việc dâng văn thư.' },
    { id: 'doino', ten: 'Đòi nợ, thu hồi', kieu: 'di', cua: ['Thương'], phu: [], sao: [], cach: [], nguon: 'BG, PK6', ghi: 'Việc này dùng cửa Thương. Giờ phục ngâm hợp việc thu tiền nên không bị hạ.' },
    { id: 'lantranh', ten: 'Lánh việc, chặn lấp', kieu: 'di', cua: ['Đỗ'], phu: [], sao: [], cach: ['Quỷ độn'], nguon: 'BG, PK6', ghi: 'Việc này dùng cửa Đỗ.' },
    { id: 'chuabenh', ten: 'Chữa bệnh, gặp thầy thuốc', kieu: 'di', cua: ['Hưu', 'Sinh'], phu: ['Khai'], sao: ['Tâm'], cach: ['Hưu trá'], nguon: 'PK6', ghi: 'Cửa Hưu, Sinh cho việc này là suy luận; sách chỉ nói sao Tâm và Hưu trá. Bệnh gấp thì đi khám ngay, không chờ giờ.' },
    { id: 'cungte', ten: 'Cúng tế, cầu phúc', kieu: 'tai', cua: ['Sinh'], phu: ['Khai', 'Hưu'], sao: ['Cầm'], cach: ['Thần độn', 'Thiên độn'], nguon: 'PK6', ghi: 'Sách lấy cửa Sinh và Thần độn.' }
  ];
  const viecTheo = id => VIEC.find(v => v.id === id) || VIEC[0];

  // ==================== LẬP BÀN THEO 4 MỤC CHỌN ====================
  // chon = { heThong, diCung, anCuc, kyCung }; diCung: 'chuyen' | 'phi' (8 cung, như bot) | 'phi9' (9 cung, theo Pháp Khiếu)
  // anCuc: 'trinhuan' (có đặt nhuận) | 'phudau' (sách bổ, như bot) | 'trietbo'
  // Cách ký nên đi cùng từng cách an; Phi Toàn Bàn (8 cung) không có cặp riêng.
  // Phi 9 cung tách theo hệ (người dùng chốt 24/12/2026): Hà Đồ có Cấn 8 thuộc Mộc, chỉ Khôn 2 thuộc Thổ nên gửi về Khôn cả hai độn.
  const capKy = (heThong, diCung) => diCung === 'chuyen' ? 'khon' : diCung === 'phi9' ? (heThong === 'hado' ? 'khon' : 'can_khon') : null;
  const tuyChonBan = (chon, ms) => {
    const o = { heThong: chon.heThong, diCung: chon.diCung, anCuc: chon.anCuc, kyCung: chon.kyCung };
    if (chon.anCuc === 'trinhuan') { o.anCuc = 'phudau'; o.cucNgoai = L.triNhuan(ms); }
    return o;
  };
  // ms: giờ đồng hồ; hieuDung: giờ dùng cho trụ ngày, trụ giờ (khác ms khi bật giờ mặt trời)
  function lapBan(ms, chon, hieuDung) {
    const hd = hieuDung == null ? ms : hieuDung, o = tuyChonBan(chon, hd);
    if (hd !== ms) o.effectiveDateStr = L.chuoi(hd);
    return KyMonEngine.byDatetime(L.chuoi(ms), o);
  }
  // Ba phép định cục đặt cạnh nhau để đối chiếu
  function doiChieuCuc(ms, hieuDung) {
    const hd = hieuDung == null ? ms : hieuDung;
    const ten = j => (j.isDuong ? 'Dương ' : 'Âm ') + j.soCuc;
    const coSo = { heThong: 'lacthu', diCung: 'chuyen', kyCung: 'khon' };
    return {
      phudau: ten(lapBan(ms, { ...coSo, anCuc: 'phudau' }, hd).ju),
      trietbo: ten(lapBan(ms, { ...coSo, anCuc: 'trietbo' }, hd).ju),
      trinhuan: ten(L.triNhuan(hd)), nhuan: L.triNhuan(hd).nhuan
    };
  }

  // Rút bàn về dạng gọn cho phần luật
  function docBan(b, chon) {
    const sys = b.sys, isDuong = b.ju.isDuong, ky = chon.kyCung === 'can_khon' && isDuong ? 8 : 2;
    const chiTuan = b.tuanThu.ten.split(' ')[1], anTuan = NGHI[chiTuan];
    const giua = b.palaces[4], trung = giua.diaBan, phi9 = chon.diCung === 'phi9'; // phi 9 cung: cung giữa có can, sao riêng, không gửi đi đâu
    let goc = 0; for (const p of b.palaces) if (p.diaBan === anTuan) goc = p.cung;
    const gocThuc = goc === 5 ? ky : goc;
    const cung = {};
    for (const p of b.palaces) {
      if (p.cung === 5) continue;
      const T = [p.thienCanBan].concat(p.thienBanDongCung ? [trung] : []).filter(Boolean);
      const D = [p.diaBan].concat(p.cung === ky && !phi9 ? [trung] : []).filter(Boolean);
      cung[p.cung] = {
        so: p.cung, ten: p.ten, huong: p.huong, hanh: p.hanh, day: sys.CUNG_META[p.cung].day || p.hanh, hanhGhi: /đới/.test(sys.CUNG_META[p.cung].day) ? `${sys.CUNG_META[p.cung].day}, hành chính ${p.hanh}` : sys.CUNG_META[p.cung].day || p.hanh, T, D, sao: [p.thienBan].concat(p.thienBanDongCung ? ['Thiên Cầm'] : []).filter(Boolean),
        cua: p.batMon, than: p.batThan, vong: p.khongVong.active, chi: CHI.filter(c => sys.CHI_CUNG[c] === p.cung), kyGui: p.cung === ky && !phi9
      };
    }
    // Thần địa bàn: xếp từ cung gốc của trực phù (TCX dùng cho tọa khi âm độn)
    const thanDia = {}, thu = sys.VONG_QUAY, ten = Object.values(cung);
    const TH = isDuong ? ['Trực Phù', 'Đằng Xà', 'Thái Âm', 'Lục Hợp', 'Câu Trận', 'Chu Tước', 'Cửu Địa', 'Cửu Thiên'] : ['Trực Phù', 'Đằng Xà', 'Thái Âm', 'Lục Hợp', 'Bạch Hổ', 'Huyền Vũ', 'Cửu Địa', 'Cửu Thiên'];
    TH.forEach((t, i) => { thanDia[thu[mod(thu.indexOf(gocThuc) + (isDuong ? i : -i), 8)]] = t; });
    const tru = b.fourPillars, an = p => p.can === 'Giáp' ? NGHI[p.chi] : p.can;
    return {
      b, sys, isDuong, ky, cung, ds: ten, anTuan, goc: gocThuc, gocThu: goc, trucPhu: b.zhiFu.cung, trucSu: b.zhiShi.isCuaDong ? 0 : b.zhiShi.cung, suQuaGiua: !!b.zhiShi.quaGiua, cuaDong: b.zhiShi.isCuaDong,
      cuaTrucSu: b.zhiShi.mon, tru, an: { nam: an(tru.year), thang: an(tru.month), ngay: an(tru.day), gio: an(tru.hour) }, thanDia, phi: chon.diCung === 'phi', phi9,
      giua: phi9 ? { T: giua.thienCanBan, D: trung, sao: giua.thienBan, cua: giua.batMon } : null
    };
  }

  // ==================== NGÀY ====================
  const TU_PHE = { 'Xuân': ['Canh Thân', 'Tân Dậu'], 'Hạ': ['Nhâm Tý', 'Quý Hợi'], 'Thu': ['Giáp Dần', 'Ất Mão'], 'Đông': ['Bính Ngọ', 'Đinh Tỵ'] };
  const MUA = chi => ['Đông', 'Đông', 'Xuân', 'Xuân', 'Xuân', 'Hạ', 'Hạ', 'Hạ', 'Thu', 'Thu', 'Thu', 'Đông'][CHI.indexOf(chi)];
  const TRUC = ['Kiến', 'Trừ', 'Mãn', 'Bình', 'Định', 'Chấp', 'Phá', 'Nguy', 'Thành', 'Thu', 'Khai', 'Bế'];
  // tru: bốn trụ của bộ an bàn; tuoi: mảng năm sinh âm lịch
  function xetNgay(tru, viec, tuoi) {
    const kq = [], them = (ten, muc, diem, mota, nguon) => kq.push({ ten, muc, diem, mota, nguon });
    const { year: n, month: t, day: d } = tru, cc = d.can + ' ' + d.chi;
    if (xung(d.chi, t.chi)) them('Ngày phá tháng', 'loai', 0, `Ngày ${d.chi} xung tháng ${t.chi}.`, 'HK34');
    if (TU_PHE[MUA(t.chi)].includes(cc)) them('Ngày tứ phế', 'loai', 0, `${cc} là ngày tứ phế của mùa ${MUA(t.chi)}.`, 'HK34');
    if (xung(d.chi, n.chi)) them('Ngày xung năm', viec.lon ? 'loai' : 'vua', -8, `Ngày ${d.chi} xung thái tuế ${n.chi}${viec.lon ? ', kỵ việc lớn' : ''}.`, 'TCX');
    const vs = vuongSuy(HANH_CAN[d.can], HANH_THANG(t.chi));
    const dv = { 'Vượng': 5, 'Tướng': 3, 'Hưu': 0, 'Tù': -2, 'Tử': -4 }[vs];
    them(`Can ngày ${vs.toLowerCase()}`, dv > 0 ? 'tot' : 'ghi', dv, `${d.can} (${HANH_CAN[d.can]}) trong tháng ${t.chi} (${HANH_THANG(t.chi)}). Sách đòi ngày vượng tướng theo tháng.`, 'HK34');
    tuoi.forEach(y => {
      const cc2 = L.canChi(L.canChiNam(y)), chi = cc2.split(' ')[1], ai = `tuổi ${cc2} (${y})`;
      if (xung(d.chi, chi)) them('Ngày xung tuổi', 'loai', 0, `Ngày ${d.chi} xung ${ai}.`, 'HK33');
      else if (hinh(d.chi, chi)) them('Ngày hình tuổi', 'nhe', -3, `Ngày ${d.chi} hình ${ai}.`, 'TCX');
      else if (lucHop(d.chi, chi) || tamHop(d.chi, chi)) them('Ngày hợp tuổi', 'tot', 3, `Ngày ${d.chi} ${lucHop(d.chi, chi) ? 'lục hợp' : 'tam hợp'} ${ai}.`, 'TCX');
      if (xung(t.chi, chi)) them('Tháng xung tuổi', 'nhe', -3, `Tháng ${t.chi} xung ${ai}.`, 'TCX');
      if (xung(n.chi, chi)) them('Năm xung tuổi', 'nhe', -3, `Năm ${n.chi} xung ${ai}.`, 'TCX');
    });
    return { kq, truc: TRUC[mod(CHI.indexOf(d.chi) - CHI.indexOf(t.chi), 12)], vuongSuy: vs, bo: kq.some(x => x.muc === 'loai') };
  }

  // ==================== GIỜ ====================
  const GIO_MO = ['Bính Tuất', 'Đinh Sửu', 'Mậu Tuất', 'Nhâm Thìn', 'Quý Mùi'];
  const NGOC_NU = ['Canh Ngọ', 'Kỷ Mão', 'Mậu Tý', 'Đinh Dậu', 'Bính Ngọ', 'Ất Mão'];
  const THIEN_PHU = [['Kỷ Tỵ'], ['Giáp Thân'], ['Giáp Ngọ'], ['Giáp Thìn'], ['Giáp Dần']]; // Giáp Kỷ, Ất Canh, Bính Tân, Đinh Nhâm, Mậu Quý
  function xetGio(m, viec, tuoi) {
    const kq = [], them = (ten, muc, diem, mota, nguon) => kq.push({ ten, muc, diem, mota, nguon });
    const { year: n, month: t, day: d, hour: g } = m.tru, cc = g.can + ' ' + g.chi, tang = viec.id === 'antang';
    const thienPhu = THIEN_PHU[CAN.indexOf(d.can) % 5].includes(cc);
    if (mod(CAN.indexOf(g.can) - CAN.indexOf(d.can), 10) === 6) {
      const suy = (d.can === 'Kỷ' && cc === 'Ất Hợi') || (d.can === 'Canh' && cc === 'Bính Tuất');
      them('Ngũ bất ngộ', tang ? 'nang' : 'loai', -20, `Can giờ ${g.can} khắc can ngày ${d.can}, cùng âm dương.${tang ? ' Riêng an táng, HK34 có tiền lệ dùng nên chỉ hạ.' : ''}${suy ? ' Giờ này đúng định nghĩa nhưng sách không liệt kê (suy luận).' : ''}`, tang ? 'HK34' : 'BG, PK2, PK6, CQ4');
    }
    if (GIO_MO.includes(cc)) them('Can giờ nhập mộ', 'loai', 0, `Giờ ${cc} là giờ can rơi mộ.`, 'BG, PK6, CQ4');
    if (cc === 'Kỷ Sửu') them('Can giờ nhập mộ', 'nang', -20, 'Giờ Kỷ Sửu, chỉ PK6 kể thêm nên app hạ chứ không loại.', 'PK6');
    if (xung(g.chi, d.chi)) them('Giờ phá ngày', 'loai', 0, `Giờ ${g.chi} xung ngày ${d.chi}.`, 'HK34');
    if (g.chi !== d.chi && (hinh(g.chi, d.chi) || hinh(d.chi, g.chi))) them('Giờ hình ngày', 'nhe', -3, `Giờ ${g.chi} và ngày ${d.chi} tương hình.`, 'HK34');
    if (xung(g.chi, t.chi)) them('Giờ xung tháng', viec.lon ? 'nang' : 'nhe', viec.lon ? -20 : -3, `Giờ ${g.chi} xung tháng ${t.chi}, kỵ việc lớn.`, 'HK34');
    if (xung(g.chi, n.chi)) them('Giờ xung năm', viec.lon ? 'nang' : 'nhe', viec.lon ? -20 : -3, `Giờ ${g.chi} xung năm ${n.chi}, kỵ việc lớn.`, 'HK34');
    tuoi.forEach(y => {
      const cc2 = L.canChi(L.canChiNam(y)), chi = cc2.split(' ')[1], ai = `tuổi ${cc2} (${y})`;
      if (xung(g.chi, chi)) them('Giờ xung tuổi', 'loai', 0, `Giờ ${g.chi} xung ${ai}.`, 'HK33');
      else if (lucHop(g.chi, chi) || tamHop(g.chi, chi)) them('Giờ hợp tuổi', 'tot', 3, `Giờ ${g.chi} ${lucHop(g.chi, chi) ? 'lục hợp' : 'tam hợp'} ${ai}.`, 'TCX');
    });
    // Phục ngâm, phản ngâm
    const ss = m.trucSu, gocCua = Number(Object.keys(m.sys.MON_THEO_CUNG).find(c => m.sys.MON_THEO_CUNG[c] === m.cuaTrucSu)) || 0;
    const phuc = [m.trucPhu === (m.phi9 ? m.gocThu : m.goc) && 'sao', ss && ss === gocCua && 'cửa'].filter(Boolean);
    // Phi 9 cung: sao, cửa không cùng sang cung đối một lượt nên phản ngâm xét riêng từng cung (xetCung)
    const phan = m.phi9 ? [] : [m.sys.CUNG_XUNG[m.goc] === m.trucPhu && 'sao', ss && m.sys.CUNG_XUNG[gocCua] === ss && 'cửa'].filter(Boolean);
    if (phuc.length) {
      if (viec.id === 'doino') them('Phục ngâm', 'ghi', 0, `Phục ngâm ${phuc.join(' và ')}: sách nói hợp việc thu tiền.`, 'PK6, CQ4');
      else them('Phục ngâm', thienPhu ? 'vua' : 'nang', thienPhu ? -8 : -20, `Phục ngâm ${phuc.join(' và ')}: việc trì trệ, có cửa tốt cũng không cố dùng.${thienPhu ? ' Gặp Thiên phụ thời nên hạ nhẹ hơn (suy luận).' : ''}`, 'PK6, CQ4');
    }
    if (thienPhu) them('Thiên phụ thời', 'tot', 5, `Ngày ${d.can} giờ ${cc}.`, 'PK6, BG');
    if (g.can === 'Quý') them('Thiên võng', 'vua', -8, 'Giờ can Quý.', 'BG, PK6');
    // Canh trên can năm, tháng, ngày, giờ (phần rơi đúng cung đang xét sẽ tính nặng ở mục hướng)
    if (viec.id === 'xuathanh') {
      if (g.can === 'Nhâm' || g.can === 'Quý') them('Triệt lộ không vong', 'vua', -8, `Giờ can ${g.can}, kỵ xuất hành.`, 'HK34');
      else if (['Kỷ', 'Canh', 'Tân'].includes(g.can)) them('Giờ can âm', 'nhe', -3, `Giờ can ${g.can}: năm can Kỷ đến Quý kém cho xuất hành.`, 'PK2');
      const di = L.idx60(d.can, d.chi), dau = di - di % 10, v = [CHI[mod(dau + 10, 12)], CHI[mod(dau + 11, 12)]];
      if (v.includes(g.chi)) them('Giờ rơi tuần không của ngày', 'vua', -8, `Ngày ${d.can} ${d.chi} trống ${v.join(', ')}.`, 'HK34');
    }
    if (viec.id === 'khaitruong' && KHAC[HANH_CAN[g.can]] === m.sys.NGU_HANH_MON['Khai']) them('Can giờ khắc cửa Khai', 'vua', -8, `${g.can} (${HANH_CAN[g.can]}) khắc cửa Khai (${m.sys.NGU_HANH_MON['Khai']} theo hệ đang chọn).`, 'TCX');
    return { kq, phan, phuc, thienPhu, bo: kq.some(x => x.muc === 'loai') };
  }

  // ==================== CÁCH TỐT (mục 7) ====================
  // chac = điều kiện nhiều sách cùng nhận hoặc là dạng gốc; còn lại là dị bản một sách.
  const mota7 = {
    'Thiên độn': 'Bính trên Đinh, cửa Sinh', 'Địa độn': 'Ất trên Kỷ, cửa Khai', 'Nhân độn': 'Đinh, cửa Hưu, Thái Âm', 'Thần độn': 'Bính, cửa Sinh, Cửu Thiên', 'Quỷ độn': 'Ất, cửa Đỗ, Cửu Địa',
    'Phong độn': 'Ất, cửa tốt, cung Tốn', 'Vân độn': 'Ất trên Tân, cửa tốt', 'Long độn': 'Ất, cửa tốt, cung Khảm', 'Hổ độn': 'Ất trên Tân, cửa Hưu, cung Cấn',
    'Chân trá': 'Kỳ, cửa tốt, Thái Âm', 'Trùng trá': 'Kỳ, cửa tốt, Cửu Địa', 'Hưu trá': 'Kỳ, cửa tốt, Lục Hợp',
    'Thanh Long phản thủ': 'Can ẩn trực phù trên Bính', 'Phi Điểu điệt huyệt': 'Bính trên can ẩn trực phù',
    'Tam kỳ đắc sử': 'Kỳ gặp đúng can địa bàn, hoặc cửa tốt làm trực sử gặp kỳ', 'Ngọc nữ thủ môn': 'Trực sử đến cung địa bàn Đinh'
  };
  function timCachTot(m, c, gioCC) {
    const kq = [], co = (t, d) => c.T.includes(t) && (d == null || [].concat(d).some(x => c.D.includes(x)));
    const catMon = CAT_MON.includes(c.cua), ky = KY.filter(k => c.T.includes(k)), th = c.than;
    const them = (ten, chac, nguon, dk) => { const cu = kq.find(x => x.ten === ten); if (cu) { cu.nguon += ', ' + nguon; cu.chac = cu.chac || chac; if (!cu.dk.includes(dk)) cu.dk.push(dk); } else kq.push({ ten, chac, nguon, dk: [dk] }); };
    if (co('Bính', 'Đinh') && c.cua === 'Sinh') them('Thiên độn', true, 'BG, PK6, CQ3', 'Bính trên Đinh, cửa Sinh');
    if (co('Bính', 'Đinh') && c.cua === 'Khai') them('Thiên độn', false, 'PK6', 'Bính trên Đinh, cửa Khai (chỉ PK6 nhận)');
    if (co('Bính', 'Mậu') && c.cua === 'Sinh') them('Thiên độn', false, 'dị bản trong BG', 'Bính trên Mậu, cửa Sinh');
    if (co('Ất', 'Kỷ') && c.cua === 'Khai') them('Địa độn', true, 'BG, PK6', 'Ất trên Kỷ, cửa Khai' + (['Cửu Địa', 'Thái Âm', 'Lục Hợp'].includes(th) ? `, có ${th} nên đủ cả điều kiện của CQ3` : ''));
    if (co('Đinh') && c.cua === 'Hưu' && th === 'Thái Âm') them('Nhân độn', true, 'BG, PK6', 'Đinh, cửa Hưu, Thái Âm');
    if (co('Đinh', 'Ất') && ['Hưu', 'Sinh'].includes(c.cua)) them('Nhân độn', false, 'CQ3', `Đinh trên Ất, cửa ${c.cua}`);
    if (co('Bính') && c.cua === 'Sinh' && th === 'Cửu Thiên') them('Thần độn', true, 'PK6, CQ3', 'Bính, cửa Sinh, Cửu Thiên');
    if (co('Ất') && c.cua === 'Đỗ' && th === 'Cửu Địa') them('Quỷ độn', true, 'PK6', 'Ất, cửa Đỗ, Cửu Địa');
    if (co('Đinh') && c.cua === 'Hưu' && th === 'Cửu Địa') them('Quỷ độn', false, 'CQ3', 'Đinh, cửa Hưu, Cửu Địa');
    if (co('Ất') && catMon && c.so === 4) them('Phong độn', true, 'PK6, CQ3', 'Ất, cửa tốt, cung Tốn');
    if (co('Ất', 'Tân') && catMon) them('Vân độn', c.so === 2, c.so === 2 ? 'PK6, CQ3' : 'PK6', 'Ất trên Tân, cửa tốt');
    if (co('Ất') && catMon && c.so === 1) them('Long độn', true, 'PK6', 'Ất, cửa tốt, cung Khảm' + (c.D.includes('Nhâm') ? ', có Nhâm nên đủ cả điều kiện của CQ3' : ''));
    if (co('Ất', 'Tân') && ['Hưu', 'Sinh'].includes(c.cua) && c.so === 8) them('Hổ độn', c.cua === 'Hưu', c.cua === 'Hưu' ? 'PK6, CQ3' : 'CQ3', `Ất trên Tân, cửa ${c.cua}, cung Cấn`);
    if (catMon) {
      const tra = { 'Thái Âm': 'Chân trá', 'Cửu Địa': 'Trùng trá', 'Lục Hợp': 'Hưu trá' }[th];
      if (tra) them(tra, ky.length > 0, ky.length ? 'BG, PK6, CQ3' : 'CQ3', (ky.length ? ky.join(', ') + ', ' : 'không có kỳ, ') + `cửa ${c.cua}, ${th}`);
    }
    if (m.anTuan !== 'Bính' && co(m.anTuan, 'Bính')) them('Thanh Long phản thủ', true, 'BG, PK6', `${m.anTuan} (can ẩn trực phù) trên Bính`);
    if (co('Bính', m.anTuan)) them('Phi Điểu điệt huyệt', true, 'BG, PK6', `Bính trên ${m.anTuan} (can ẩn trực phù)`);
    if (catMon) {
      for (const [k, ds] of [['Ất', ['Kỷ', 'Tân']], ['Bính', ['Mậu', 'Canh']], ['Đinh', ['Nhâm', 'Quý']]]) for (const d of ds) if (co(k, d)) them('Tam kỳ đắc sử', true, 'PK6', `${k} trên ${d}`);
      if (ky.length && m.trucSu === c.so) them('Tam kỳ đắc sử', true, 'BG', `cửa ${c.cua} làm trực sử gặp ${ky.join(', ')}`);
    }
    if (NGOC_NU.includes(gioCC) && m.trucSu === c.so && c.D.includes('Đinh')) them('Ngọc nữ thủ môn', true, 'BG, PK6', `Giờ ${gioCC}, trực sử đến cung có Đinh`);
    return kq;
  }

  // ==================== PHƯƠNG KỴ KHI TU TẠO, AN TÁNG (HK34) ====================
  // Tam sát, Tuế phá: "坐三煞、向太歲，此不能制者也，不可犯也"; Nguyệt phá: "山方皆凶，坐山尤凶，造葬皆不可犯".
  const VIEC_PHUONG = ['dongtho', 'nhaptrach', 'antang'];
  const PHUONG_CHINH = { 'Tý': 'Bắc', 'Mão': 'Đông', 'Ngọ': 'Nam', 'Dậu': 'Tây' };
  // Thân Tý Thìn sát ở Nam, Tỵ Dậu Sửu ở Đông, Dần Ngọ Tuất ở Bắc, Hợi Mão Mùi ở Tây; năm sơn liền nhau, gồm Phục binh và Đại họa ở giữa
  const PHUONG_SAT = ['Nam', 'Đông', 'Bắc', 'Tây'];
  // Trả về { sơn: [tên điều kỵ, ...] }
  function sonKy(chiNam, chiThang) {
    const kq = {}, them = (s, t) => (kq[s] = kq[s] || []).push(t);
    const giua = { 'Nam': 'Ngọ', 'Đông': 'Mão', 'Bắc': 'Tý', 'Tây': 'Dậu' }[PHUONG_SAT[CHI.indexOf(chiNam) % 4]], g = SON.indexOf(giua);
    for (let i = -2; i <= 2; i++) them(SON[mod(g + i, 24)], 'Tam sát');
    const doi = c => CHI[mod(CHI.indexOf(c) + 6, 12)];
    them(doi(chiNam), 'Tuế phá'); them(doi(chiThang), 'Nguyệt phá');
    return kq;
  }

  const huongLT = so => ['', 'Bắc', 'Tây Nam', 'Đông', 'Đông Nam', '', 'Tây Bắc', 'Tây', 'Đông Bắc', 'Nam'][so]; // phương của số cung theo Lạc Thư
  const doiHuong = h => HUONG[mod(HUONG.indexOf(h) + 4, 8)];
  // Đại nguyệt kiến: "子年正月起艮，逆飛九宮，三年一周" (HK34). Khởi tháng Dần ở cung 8, 5, 2 theo nhóm năm, mỗi tháng lùi một cung.
  // Khớp các tháng "hoàn vị" HK34 kể và phép nguyệt bạch của PK2 mục 51. Trả về số cung; 5 = vào giữa.
  function daiNguyetKien(chiNam, chiThang) {
    const khoi = [8, 5, 2][CHI.indexOf(chiNam) % 3]; // Tý Ngọ Mão Dậu 8; Sửu Thìn Mùi Tuất 5; Dần Tỵ Thân Hợi 2
    return mod(khoi - 1 - mod(CHI.indexOf(chiThang) - 2, 12), 9) + 1;
  }
  // Ngũ Hoàng bay thuận từ sao vào giữa. Năm: thượng nguyên Giáp Tý (1864) khởi 1, mỗi năm lùi một (PK2 mục 50).
  const nguHoang = giua => mod(10 - giua - 1, 9) + 1;
  const saoNam = nam => mod(1864 - nam, 9) + 1;
  // nam: năm của trụ năm (đổi ở Lập Xuân). Phương lấy theo Lạc Thư ở cả hai hệ: các tháng hoàn vị trong HK34 chỉ đúng với phương Lạc Thư.
  function phuongKy(nam, chiThang) {
    const chiNam = CHI[mod(nam - 4, 12)], dnk = daiNguyetKien(chiNam, chiThang), hn = nguHoang(saoNam(nam)), ht = nguHoang(dnk);
    return { chiNam, chiThang, son: sonKy(chiNam, chiThang), nguyetKien: huongLT(dnk), hoanVi: huongLT(dnk) === huongCuaSon(chiThang), thaiTue: chiNam, hoangNam: huongLT(hn), hoangThang: huongLT(ht) }; // '' = ở giữa
  }

  // ==================== BA PHÉP CHỌN HƯỚNG ĐI (BG, PK6) ====================
  // Thiên tam môn: đặt nguyệt tướng lên giờ, xem Mão, Mùi, Dậu rơi phương nào; Mão cũng là Thiên mã.
  // Địa tứ hộ: đặt chi tháng (Kiến) lên giờ, lấy Trừ, Định, Nguy, Khai.
  const nguyetTuong = tiet => { const i = L.TIET.indexOf(tiet), k = mod((i % 2 ? i : i - 1), 24); return CHI[mod(-(k - 1) / 2, 12)]; }; // đổi ở trung khí: Vũ Thủy Hợi, Xuân Phân Tuất...
  function baPhepDi(tiet, chiThang, chiGio) {
    const g = CHI.indexOf(chiGio), lech = g - CHI.indexOf(nguyetTuong(tiet)), o = c => CHI[mod(CHI.indexOf(c) + lech, 12)];
    return { tuong: nguyetTuong(tiet), thienMon: { [o('Mão')]: 'Thái Xung (Mão)', [o('Mùi')]: 'Tiểu Cát (Mùi)', [o('Dậu')]: 'Tòng Khôi (Dậu)' }, thienMa: o('Mão'), diaHo: { [CHI[mod(g + 1, 12)]]: 'Trừ', [CHI[mod(g + 4, 12)]]: 'Định', [CHI[mod(g + 7, 12)]]: 'Nguy', [CHI[mod(g + 10, 12)]]: 'Khai' } };
  }

  // ==================== HƯỚNG ====================
  const THAN_TOT = ['Trực Phù', 'Thái Âm', 'Lục Hợp', 'Cửu Địa', 'Cửu Thiên'];
  // tc: { toa: true khi cung này là cung tọa, sonToa: tên sơn tọa, batTiet: {Ất:huong,...}, pk: phuongKy(), di: baPhepDi() }
  function xetCung(m, c, viec, gio, ngay, tuoi, tc) {
    const kq = [], them = (ten, muc, diem, mota, nguon) => kq.push({ ten, muc, diem, mota, nguon });
    const g = m.tru.hour, gioCC = g.can + ' ' + g.chi, tang = viec.id === 'antang';
    const chinh = viec.cua.includes(c.cua), phu = viec.phu.includes(c.cua), ky = KY.filter(k => c.T.includes(k));
    const cap = (t, d) => c.T.includes(t) && c.D.includes(d);
    let diem = 0;
    if (!c.cua) them('Cửa đóng', 'loai', 0, 'Trực sử rơi trung cung nên bàn phi không có cửa ở giờ này.', 'bộ an bàn');
    else if (chinh) { diem += 45; them(`Cửa ${c.cua}`, 'tot', 45, viec.id === 'chung' ? 'Một trong ba cửa tốt.' : 'Cửa chính của việc này.', viec.nguon); }
    else if (phu) { diem += 32; them(`Cửa ${c.cua}`, 'tot', 32, c.cua === 'Tử' ? 'Cửa phụ, chỉ dùng để đưa tang.' : 'Cửa phụ: tốt chung nhưng không phải cửa sách lấy cho việc này.', viec.nguon); }
    else them(`Cửa ${c.cua}`, 'loai', 0, CAT_MON.includes(c.cua) ? 'Cửa tốt nhưng không hợp việc này.' : 'Không phải cửa dùng cho việc này.', viec.nguon);

    // Bốn cách xấu nhất
    if (cap('Ất', 'Tân')) them('Thanh Long đào tẩu', 'loai', 0, 'Ất trên Tân, có kỳ môn cũng không dùng.', 'BG');
    if (cap('Tân', 'Ất')) them('Bạch Hổ xương cuồng', 'loai', 0, 'Tân trên Ất.', 'BG, PK6, CQ4');
    if (cap('Quý', 'Đinh')) them('Đằng Xà yêu kiều', 'loai', 0, 'Quý trên Đinh.', 'BG, PK6');
    if (cap('Đinh', 'Quý')) them('Chu Tước đầu giang', 'loai', 0, 'Đinh trên Quý.', 'BG, PK6');
    // Các cách của Canh
    if (cap('Canh', 'Bính')) them('Bạch nhập Huỳnh', 'nang', -20, 'Canh trên Bính.', 'BG, PK6');
    if (cap('Bính', 'Canh')) them('Huỳnh nhập Bạch', 'nang', -20, 'Bính trên Canh.', 'BG, PK6');
    if (cap('Canh', 'Quý')) them('Đại cách', 'nang', -20, 'Canh trên Quý.', 'BG, PK6');
    if (cap('Canh', 'Nhâm')) them('Tiểu cách', 'nang', -20, 'Canh trên Nhâm (BG gọi là thượng cách).', 'BG, PK6');
    if (cap('Canh', 'Kỷ')) them('Hình cách', 'nang', -20, 'Canh trên Kỷ.', 'BG, PK6');
    if (m.anTuan !== 'Canh') {
      if (cap('Canh', m.anTuan)) them('Phục cung', 'nang', -20, `Canh trên ${m.anTuan}, can ẩn trực phù.`, 'BG, PK6');
      if (cap(m.anTuan, 'Canh')) them('Phi cung', 'nang', -20, `${m.anTuan}, can ẩn trực phù, trên Canh.`, 'BG, PK6');
    }
    if (m.an.ngay !== 'Canh') {
      if (cap('Canh', m.an.ngay)) them('Phục can', 'nang', -20, `Canh trên can ngày ${m.an.ngay} (nhật cách).`, 'BG, PK6');
      if (cap(m.an.ngay, 'Canh')) them('Phi can', 'nang', -20, `Can ngày ${m.an.ngay} trên Canh.`, 'BG, PK6');
    }
    for (const [k, ten] of [['gio', 'Thời cách'], ['thang', 'Nguyệt cách'], ['nam', 'Tuế cách']])
      if (m.an[k] !== 'Canh' && m.an[k] !== m.an.ngay && cap('Canh', m.an[k])) them(ten, 'vua', -8, `Canh trên can ${{ gio: 'giờ', thang: 'tháng', nam: 'năm' }[k]} ${m.an[k]}.`, 'BG, PK6');
    // Kích hình, nhập mộ (điều kiện theo chi, nên đúng cho cả Hà Đồ lẫn Lạc Thư)
    const hinhTai = { 'Mậu': 'Mão', 'Kỷ': 'Mùi', 'Canh': 'Dần', 'Tân': 'Ngọ', 'Nhâm': 'Thìn', 'Quý': 'Tỵ' }[m.anTuan];
    let hong = null; const kyMo = [];
    if (c.so === m.trucPhu && c.chi.includes(hinhTai)) { them('Lục nghi kích hình', 'nang', -20, `Trực phù mang ${m.anTuan} đến cung có ${hinhTai}.`, 'BG, PK6, CQ4'); hong = 'kích hình'; }
    for (const [k, mo] of [['Ất', 'Mùi'], ['Bính', 'Tuất'], ['Đinh', 'Sửu']]) if (c.T.includes(k) && c.chi.includes(mo)) { them('Kỳ nhập mộ', 'nang', -20, `${k} đến cung có ${mo} là mộ.${k === 'Đinh' ? ' Lời chú trong BG lấy Càn, app theo PK6 và PK7.' : ''}`, 'BG, PK2, PK6'); hong = 'nhập mộ'; kyMo.push(k); }
    // Kỳ bị chế: cung khắc kỳ. BG quyển 1: "三奇受制，占與墓同", nên nặng như nhập mộ. Đã tính mộ thì không trừ thêm.
    const kyChe = ky.filter(k => KHAC[c.hanh] === HANH_CAN[k] && !kyMo.includes(k));
    if (kyChe.length) { them('Kỳ bị chế', 'nang', -20, `Cung ${c.ten} (${c.hanhGhi}) khắc ${kyChe.map(k => `${k} (${HANH_CAN[k]})`).join(', ')}. Sách xếp ngang với kỳ nhập mộ.`, 'BG, TT'); hong = hong || 'kỳ bị chế'; }
    // Phương kỵ khi tu tạo, an táng: có tọa thì xét đúng sơn tọa, không thì xét cả phương
    const sonTranh = {}, canhBao = [], pk = tc.pk, bao = (ten, mota, nguon) => { them(ten, 'ghi', 0, mota, nguon); canhBao.push(ten); };
    if (pk && VIEC_PHUONG.includes(viec.id)) {
      const canCu = `Năm ${pk.chiNam}, tháng ${pk.chiThang}`, gom = a => [...new Set(a)].join(', '), ba = sonCuaHuong(c.huong);
      for (const s of ba) if (pk.son[s]) sonTranh[s] = pk.son[s].slice();
      const ds = Object.keys(sonTranh), giua = Object.keys(PHUONG_CHINH).find(x => PHUONG_CHINH[x] === c.huong);
      if (tc.toa) { if (sonTranh[tc.sonToa]) them(`Tọa phạm ${gom(sonTranh[tc.sonToa])}`, 'loai', 0, `${canCu}: sơn ${tc.sonToa} là ${gom(sonTranh[tc.sonToa])}, sách cấm dùng làm tọa.`, 'HK34'); }
      else if (giua && sonTranh[giua]) them(`Phương phạm ${gom(sonTranh[giua])}`, 'loai', 0, `${canCu}: ${gom(sonTranh[giua])} ở ${giua}, chính giữa phương ${c.huong}.`, 'HK34');
      else if (ds.length) them('Phương có sơn kỵ', 'nhe', -3, `${canCu}: ${ds.map(s => `sơn ${s} là ${gom(sonTranh[s])}`).join('; ')}. Dùng các sơn còn lại của phương.`, 'HK34');
      // Đại nguyệt kiến chiếm cả phương: kỵ ở phương, ở tọa và ở hướng nhà
      const nk = pk.nguyetKien, hv = pk.hoanVi ? ' Tháng này nó về đúng chỗ của tháng (hoàn vị), lúc nặng nhất.' : '';
      if (nk && (nk === c.huong || (tc.toa && nk === doiHuong(c.huong)))) {
        them(`${tc.toa ? (nk === c.huong ? 'Tọa' : 'Hướng nhà') : 'Phương'} phạm Đại nguyệt kiến`, 'loai', 0, `${canCu}: Đại nguyệt kiến ở ${nk}.${hv}`, 'HK34');
        if (nk === c.huong) for (const s of ba) (sonTranh[s] = sonTranh[s] || []).push('Đại nguyệt kiến');
      }
      if (!nk && viec.id !== 'antang') bao('Đại nguyệt kiến ở giữa', `${canCu}: Đại nguyệt kiến vào trung cung, nên tránh động thổ ở giữa nhà. Các phương khác không phạm.`, 'HK34');
      // Thái Tuế chỉ cảnh báo: "太歲可坐不可向"
      if (tc.toa ? tc.sonToa === pk.thaiTue : ba.includes(pk.thaiTue)) bao('Thái Tuế', `Thái Tuế ở sơn ${pk.thaiTue}. Sách cho đặt tọa nhưng không cho xoay hướng về đó, và không phá dỡ, đào hầm, đào ao ở đó.${['Tý', 'Ngọ', 'Mão', 'Dậu'].includes(pk.chiNam) ? ` Riêng năm ${pk.chiNam}, sách nói đặt tọa ở đó cũng không tốt.` : ''}`, 'HK34');
    }
    if (pk && (VIEC_PHUONG.includes(viec.id) || viec.id === 'xuathanh')) {
      const hg = [pk.hoangNam === c.huong && 'năm', pk.hoangThang === c.huong && 'tháng'].filter(Boolean).join(' và ');
      const mt = `Ngũ Hoàng của ${hg} ở ${c.huong}. PK2 dặn nên tránh dù phương có kỳ môn`;
      if (hg && viec.id === 'xuathanh') bao(`Ngũ Hoàng của ${hg}`, mt + '; việc xuất hành thì app chỉ cảnh báo.', 'PK2');
      else if (hg) { them(`${tc.toa ? 'Tọa' : 'Phương'} phạm Ngũ Hoàng`, 'loai', 0, mt + '.', 'PK2'); for (const s of sonCuaHuong(c.huong)) (sonTranh[s] = sonTranh[s] || []).push('Ngũ Hoàng'); }
    }
    // Ba phép chọn hướng đi: chỉ cộng khi hướng đã có cửa dùng được
    if (tc.di) {
      const tot = chinh || phu, cong = (ten, d, mota) => { if (tot) { diem += d; them(ten, 'tot', d, mota, 'BG, PK6'); } else them(ten, 'ghi', 0, mota + ' Hướng này không có cửa tốt nên không cộng; sách chỉ dùng cách này khi gấp, không kịp chọn cửa.', 'BG, PK6'); };
      for (const s of c.chi) if (tc.di.thienMon[s]) cong('Thiên tam môn', 3, `${tc.di.thienMon[s]} đến phương ${s}, nguyệt tướng ${tc.di.tuong}. Đi đúng sơn ${s}.`);
      for (const s of c.chi) if (tc.di.diaHo[s]) cong('Địa tứ hộ', 3, `${tc.di.diaHo[s]} đến phương ${s}. Đi đúng sơn ${s}.`);
      if (c.chi.includes(tc.di.thienMa)) { if (c.vong) them('Thiên mã', 'ghi', 0, `Thiên mã đến phương ${tc.di.thienMa} nhưng gặp không vong nên không cộng.`, 'PK6'); else cong('Thiên mã', 2, `Thiên mã đến phương ${tc.di.thienMa}.`); }
    }
    // Cửa bức, cửa bị chế
    const hm = m.sys.NGU_HANH_MON[c.cua];
    if (hm && KHAC[hm] === c.hanh) { them('Cửa bức', 'nang', -20, `Cửa ${c.cua} (${hm}) khắc cung ${c.ten} (${c.hanhGhi}).`, 'BG, PK6'); hong = 'cửa bức'; }
    else if (hm && KHAC[c.hanh] === hm) them('Cung chế cửa', 'nhe', -3, `Cung ${c.ten} (${c.hanhGhi}) khắc cửa ${c.cua} (${hm}).`, 'BG');
    // Không vong
    if (c.vong) {
      if (tang) them('Không vong', 'ghi', 0, 'Cung trống theo tuần của giờ; sách không kỵ khi táng.', 'HK34');
      else if (viec.id === 'xuathanh' || tc.toa) them('Không vong', 'nang', -20, tc.toa ? 'Cung tọa trống theo tuần của giờ.' : 'Hướng đi trống theo tuần của giờ.', tc.toa ? 'TCX' : 'PK2, HK34');
      else them('Không vong', 'vua', -8, 'Cung trống theo tuần của giờ.', 'PK2');
    }
    // Phản ngâm: có cả kỳ lẫn cửa thì nhẹ đi một nửa
    const phan = m.phi9 ? [m.sys.SAO_THEO_CUNG[m.sys.CUNG_XUNG[c.so]] === c.sao[0] && 'sao', m.sys.MON_THEO_CUNG[m.sys.CUNG_XUNG[c.so]] === c.cua && 'cửa'].filter(Boolean) : gio.phan;
    if (phan.length) { const che = ky.length && (chinh || phu); them('Phản ngâm', che ? 'vua' : 'nang', che ? -8 : -20, `${m.phi9 ? `Phản ngâm ${phan.join(' và ')} tại cung này: đứng ở cung đối với cung gốc` : `Phản ngâm ${phan.join(' và ')}`}${che ? '; có kỳ và cửa che nên giảm nửa' : ''}.`, 'BG'); }
    // Thần
    let than = c.than;
    if (tc.toa && !m.isDuong && !m.phi && ['dongtho', 'nhaptrach'].includes(viec.id)) { than = m.thanDia[c.so]; them('Xét thần địa bàn', 'ghi', 0, `Làm nhà ở âm độn lấy thần địa bàn: ${than}. Thần thiên bàn là ${c.than}. Chỉ một nguồn.`, 'TCX'); }
    if (tc.toa && ['Bạch Hổ', 'Câu Trận', 'Đằng Xà', 'Huyền Vũ', 'Chu Tước'].includes(than)) them(`${than} ở cung tọa`, 'nang', -20, 'Cung tọa kỵ Bạch Hổ, Đằng Xà, Huyền Vũ.', 'TCX');
    else if (than === 'Câu Trận' || than === 'Bạch Hổ') them(than, 'vua', -8, 'Có kỳ môn cũng không tốt. Chỉ một nguồn nói vậy.', 'PK6');
    else if (THAN_TOT.includes(than)) { diem += 5; them(than, 'tot', 5, 'Thần tốt.', 'PK6'); }
    else if (than) them(than, 'nhe', -3, 'Thần xấu.', 'PK6');
    // Kỳ
    if (ky.length) { diem += 15; them(`Có kỳ: ${ky.join(', ')}`, 'tot', 15, ky.includes(c.T[0]) ? 'Ất, Bính, Đinh trên thiên bàn.' : `${ky.join(', ')} là can cung giữa, đi theo Thiên Cầm đến cung này.`, 'BG, PK6, CQ3'); }
    // Cách tốt
    const cach = timCachTot(m, c, gioCC); let dCach = 0, chac = false;
    for (const x of cach) {
      x.hop = viec.cach.includes(x.ten); x.hong = hong;
      x.diem = hong ? 0 : (x.chac ? (x.hop ? 10 : 6) : (x.hop ? 5 : 3));
      if (!hong && x.chac) chac = true;
      dCach += x.diem;
    }
    diem += Math.min(20, dCach);
    // Sao và mùa
    const thang = HANH_THANG(m.tru.month.chi), saoHop = c.sao.filter(s => viec.sao.includes(s.replace('Thiên ', '')));
    if (saoHop.length) { diem += 5; them(saoHop.join(', '), 'tot', 5, 'Sao hợp việc này.', viec.nguon); }
    if (c.sao.includes('Thiên Anh') && ['cuoihoi', 'xuathanh'].includes(viec.id)) them('Thiên Anh', 'ghi', 0, 'Sách trái nhau: PK6 cho dùng khi có kỳ môn, CQ35 thì không.', 'PK6, CQ35');
    const hs = m.b.heThong === 'lacthu' ? HANH_SAO_SACH[c.sao[0]] : m.sys.NGU_HANH_SAO[c.sao[0]];
    const saoHung = { 'Thiên Bồng': 2, 'Thiên Nhuế': 2, 'Thiên Anh': 1, 'Thiên Trụ': 1 }[c.sao[0]] || 0, saoManh = hs && (SINH[hs] === thang || hs === thang);
    if (saoHung && saoManh) {
      const ma = `${c.sao[0]} (${hs}) ${SINH[hs] === thang ? 'vượng' : 'tướng'} trong tháng ${m.tru.month.chi} (${thang})`;
      // PK6 cho Bồng, Nhuế dùng an táng và Nhuế dùng chữa bệnh khi có kỳ môn
      if (saoHung === 2 && ky.length && (chinh || phu) && (tang || (viec.id === 'chuabenh' && c.sao[0] === 'Thiên Nhuế'))) them(c.sao[0], 'ghi', 0, `${ma}. BG kỵ, nhưng PK6 cho dùng việc này khi có kỳ và cửa.`, 'BG, PK6');
      else if (saoHung === 2) them(`${c.sao[0]} đang mạnh`, 'vua', -8, `${ma}. Sao hung nặng, lúc mạnh thì sách bảo không dùng.`, 'BG');
      else them(`${c.sao[0]} đang mạnh`, 'nhe', -3, `${ma}. Sao hung nhẹ; có kỳ và cửa thì vẫn dùng được.`, 'BG');
    } else if (saoManh) { diem += 2; them(`Sao ${SINH[hs] === thang ? 'vượng' : 'tướng'} theo tháng`, 'tot', 2, `${c.sao[0]} (${hs}) trong tháng ${m.tru.month.chi} (${thang}).`, 'BG, CQ36'); }
    if (hm && (chinh || phu)) {
      if (hm === thang || SINH[thang] === hm) { diem += 3; them('Cửa được mùa', 'tot', 3, `Cửa ${c.cua} (${hm}) trong tháng ${thang}.`, 'BG'); }
      else if (KHAC[hm] === thang || KHAC[thang] === hm) them('Cửa trái mùa', 'nhe', -3, `Cửa ${c.cua} (${hm}) trong tháng ${thang}.`, 'BG');
    }
    // Kỳ được mùa, trái mùa: xét như cửa (phàm lệ BG, TT: "凡八門皆然，三奇亦然")
    let kySuy = false;
    if (ky.length && (chinh || phu)) {
      const mua = k => HANH_CAN[k] === thang || SINH[thang] === HANH_CAN[k], trai = k => KHAC[HANH_CAN[k]] === thang || KHAC[thang] === HANH_CAN[k], ke = ds => ds.map(k => `${k} (${HANH_CAN[k]})`).join(', ');
      if (ky.some(mua)) { diem += 3; them('Kỳ được mùa', 'tot', 3, `${ke(ky.filter(mua))} trong tháng ${thang}.`, 'BG, TT'); }
      else if (ky.every(trai)) { them('Kỳ trái mùa', 'nhe', -3, `${ke(ky)} trong tháng ${thang}.`, 'BG, TT'); kySuy = ky.every(k => KHAC[HANH_CAN[k]] === c.hanh || KHAC[c.hanh] === HANH_CAN[k]); }
    }
    // Lộc, mã, quý nhân cùng cung với kỳ
    if (ky.length) {
      const ds = [], nguoi = [[m.tru.day.can, m.tru.day.chi, 'ngày']].concat(tuoi.map(y => L.canChi(L.canChiNam(y)).split(' ').concat('tuổi ' + y)));
      for (const [cn, ch, ai] of nguoi) { if (c.chi.includes(LOC[cn])) ds.push('Lộc của ' + ai); if (c.chi.includes(MA(ch))) ds.push('Mã của ' + ai); if (QUY[cn].some(q => c.chi.includes(q))) ds.push('Quý nhân của ' + ai); }
      if (ds.length) { diem += 3; them('Kỳ gặp lộc, mã, quý nhân', 'tot', 3, ds.join('; ') + ' cùng cung với kỳ. Cách định cung là diễn giải của app.', 'HK34'); }
    }
    if (tc.batTiet && tc.batTiet[c.huong]) { diem += 3; them('Bát tiết tam kỳ', 'tot', 3, `${tc.batTiet[c.huong].join(', ')} của phép bát tiết đến hướng này.`, 'HK8'); }

    // Gộp với ngày và giờ
    const tat = kq.concat(gio.kq, ngay.kq), dem = k => tat.filter(x => x.muc === k).length;
    for (const x of gio.kq.concat(ngay.kq)) if (x.diem > 0) diem += x.diem;
    diem += tat.reduce((s, x) => s + (x.diem < 0 ? x.diem : 0), 0);
    let hang = 0;
    if (!dem('loai') && dem('nang') < 2) {
      hang = chinh ? (ky.length && chac ? 4 : ky.length || chac ? 3 : 2) : (ky.length && chac ? 3 : ky.length ? 2 : 1);
      if (dem('nang') === 1 || dem('vua') >= 3) hang = Math.min(hang, 1);
      else if (dem('vua') === 2) hang = Math.min(hang, 2);
      else if (dem('vua') === 1) hang = Math.min(hang, 3);
    }
    // Trần Đại cát khi suy: can ngày Tù, Tử (HK34) hoặc cửa vừa trái mùa vừa bị cung khắc (phàm lệ BG, TT), Thầy chọn 24/12/2026.
    // Từ 1.8.3 kỳ cũng vậy: vừa trái mùa vừa đứng ở cung khắc nhau với nó.
    let tran = '';
    if (hang === 4) {
      const co = t => kq.some(x => x.ten === t), ly = [['Tù', 'Tử'].includes(ngay.vuongSuy) && `can ngày ${m.tru.day.can} đang ${ngay.vuongSuy.toLowerCase()} theo tháng`, co('Cửa trái mùa') && co('Cung chế cửa') && `cửa ${c.cua} vừa trái mùa vừa bị cung khắc`, kySuy && `kỳ ${ky.join(', ')} vừa trái mùa vừa ở cung không hợp hành`].filter(Boolean);
      if (ly.length) { hang = 3; tran = ly.join('; '); them('Trần Đại cát', 'ghi', 0, `Đủ điều kiện Thượng cát nhưng ${tran}, nên app dừng ở Đại cát.`, [/can ngày/.test(tran) && 'HK34', /cửa|kỳ/.test(tran) && 'BG, TT'].filter(Boolean).join(', ')); }
    }
    diem = Math.max(0, Math.min(100, diem));
    // Sơn nên dùng trong cung: tránh Tuất khi Ất hoặc Bính ở phương Càn
    let son = sonCuaHuong(c.huong), moSon = [];
    if (c.huong === 'Tây Bắc' && (c.T.includes('Ất') || c.T.includes('Bính'))) moSon = ['Tuất'];
    const tranhSon = son.filter(s => moSon.includes(s) || sonTranh[s]).map(s => ({ son: s, vi: (sonTranh[s] || []).concat(moSon.includes(s) ? ['mộ của kỳ'] : []) }));
    son = son.filter(s => !tranhSon.some(x => x.son === s));
    return { so: c.so, huong: c.huong, cung: c, hang, diem: hang ? diem : 0, kq, cach, ky, chinh, phu, hong, son, tranhSon, moSon, canhBao, tran };
  }

  // ==================== BÁT TIẾT TAM KỲ (HK8) ====================
  const KHOI = { 'Đông Chí': [1, 1], 'Lập Xuân': [8, 1], 'Xuân Phân': [3, 1], 'Lập Hạ': [4, 1], 'Hạ Chí': [9, -1], 'Lập Thu': [2, -1], 'Thu Phân': [7, -1], 'Lập Đông': [6, -1] };
  const KHOI_HADO = { ...KHOI, 'Lập Hạ': [2, 1], 'Hạ Chí': [7, -1], 'Lập Thu': [4, -1], 'Thu Phân': [9, -1] }; // cùng phương với sách, đổi sang số cung Hà Đồ
  function batTietTamKy(namCC, tiet, heThong) { // trả về { Ất: số cung, Bính, Đinh }
    let i = L.TIET.indexOf(tiet); while (!KHOI[L.TIET[i]]) i = mod(i - 1, 24);
    const [k, d] = (heThong === 'hado' ? KHOI_HADO : KHOI)[L.TIET[i]], cn = mod(k - 1 + d * namCC, 9), canDan = mod((namCC % 10 % 5) * 2 + 2, 10), kq = {}; // ngũ hổ độn: Giáp Kỷ khởi Bính Dần
    for (const x of KY) kq[x] = mod(cn + d * mod(CAN.indexOf(x) - canDan, 10), 9) + 1;
    return { cung: kq, tiet: L.TIET[i] };
  }

  // ==================== XÉT MỘT GIỜ ====================
  // gio: phần tử của KMLich.gioTrongNgay; tc: { viec, tuoi:[], toa: tên sơn hoặc null, huong: tên hướng hoặc null }
  // Giờ vắt qua giao tiết: phần không chứa mốc đang tính (giua) có thể kỵ. Khi đó cat ghi khung còn dùng được, không đổi hạng hay điểm.
  function xetMotGio(gio, chon, tc, motPhan) {
    const viec = viecTheo(tc.viec), tuoi = tc.tuoi || [];
    const b = lapBan(gio.giua, chon, gio.hieuDungGiua), m = docBan(b, chon);
    const ngay = xetNgay(m.tru, viec, tuoi), g = xetGio(m, viec, tuoi);
    // Tiết đổi trong giờ này, hoặc phép đếm ngày đổi lúc 0h: hai phần của giờ có thể khác bàn
    let doiBan = null;
    const t = L.tietTrongKhoang(gio.tu, gio.den)[0], dem0 = chon.anCuc === 'trietbo' && gio.i === 0;
    if (t || dem0) {
      const ten = x => { const y = lapBan(x, chon, x + gio.lech); return y.ju.type + y.ju.soCuc + y.fourPillars.month.chi; };
      const moc = t ? t.ms : gio.hieuDungGiua - gio.lech, a = ten(gio.tu + 1000), z = ten(gio.den - 60000);
      if (a !== z) { doiBan = { luc: moc, tiet: t ? t.ten : null }; g.kq.push({ ten: 'Bàn đổi giữa giờ', muc: 'vua', diem: -8, mota: `${t ? 'Tiết ' + t.ten + ' vào' : 'Ngày dương lịch đổi'} lúc ${gioPhut(moc)} nên hai phần của giờ khác bàn. App tính theo bàn lúc ${gioPhut(gio.giua)}.`, nguon: 'tính lịch' }); }
    }
    const huongToa = tc.toa ? huongCuaSon(tc.toa) : null;
    let batTiet = null;
    if (['dongtho', 'nhaptrach', 'antang'].includes(viec.id)) {
      const k = batTietTamKy(L.idx60(m.tru.year.can, m.tru.year.chi), b.season.tietKhi, m.b.heThong).cung; batTiet = {};
      for (const x of KY) { const h = k[x] === 5 ? null : m.sys.CUNG_META[k[x]].huong; if (h) (batTiet[h] = batTiet[h] || []).push(x); }
    }
    const nam0 = L.tach(gio.giua).y, namTru = L.canChiNam(nam0) === L.idx60(m.tru.year.can, m.tru.year.chi) ? nam0 : nam0 - 1;
    const pk = phuongKy(namTru, m.tru.month.chi), di = viec.id === 'xuathanh' ? baPhepDi(b.season.tietKhi, m.tru.month.chi, m.tru.hour.chi) : null;
    const huong = m.ds.map(c => xetCung(m, c, viec, g, ngay, tuoi, { toa: c.huong === huongToa, sonToa: tc.toa, batTiet, pk, di }));
    const xep = huong.slice().sort((a, z) => z.hang - a.hang || z.diem - a.diem);
    // Cung quyết định hạng của giờ: tọa và hướng nếu có nhập, không thì hướng tốt nhất
    const batBuoc = [huongToa, tc.huong].filter(Boolean).map(h => huong.find(x => x.huong === h));
    let chinh = xep[0];
    if (batBuoc.length) chinh = batBuoc.slice().sort((a, z) => a.hang - z.hang || a.diem - z.diem)[0];
    if (tc.toa && chinh.hang && chinh.moSon.includes(tc.toa)) { chinh.kq.push({ ten: `Tọa ${tc.toa} là mộ của kỳ`, muc: 'nang', diem: -20, mota: 'Ất hoặc Bính ở phương Càn thì dùng Càn, Hợi và tránh Tuất.', nguon: 'PK2' }); chinh.hang = Math.min(chinh.hang, 1); chinh.diem = Math.max(0, chinh.diem - 20); }
    let cat = null; // cat của giờ: do ngày kỵ, mọi hướng như nhau. cat của từng hướng: thêm trường hợp phương hoặc tọa chỉ phạm kỵ ở phần kia
    if (!motPhan && !ngay.bo && t && t.ms > gio.tu && t.ms < gio.den) {
      const kiaTruoc = t.ms <= gio.giua, kiaTu = kiaTruoc ? gio.tu : t.ms, kiaDen = kiaTruoc ? t.ms : gio.den, giua = (kiaTu + kiaDen) / 2;
      const kia = xetMotGio({ ...gio, giua, hieuDungGiua: giua + gio.lech }, chon, tc, true), loai = kq => kq.filter(k => k.muc === 'loai').map(k => k.ten);
      const tao = ly => ly.length ? { tu: kiaTruoc ? t.ms : gio.tu, den: kiaTruoc ? gio.den : t.ms, kyTu: kiaTu, kyDen: kiaDen, kyTruoc: kiaTruoc, tiet: t.ten, lyDo: ly.join(', ') } : null;
      cat = tao(loai(kia.ngay.kq));
      for (const x of huong) x.cat = !x.hang ? null : cat || tao(loai(kia.huong.find(h => h.huong === x.huong).kq).filter(ten => / phạm /.test(ten)));
      if (chinh.hang && !chinh.cat) chinh.cat = (batBuoc.find(x => x.cat) || {}).cat || null; // có cả tọa lẫn hướng thì chỉ cần một bên phạm
    }
    return { gio, ban: b, m, ngay, xetGio: g, huong, xep, chinh, batBuoc, hang: chinh.hang, diem: chinh.diem, doiBan, viec, cat, bo: ngay.bo || g.bo };
  }
  const cauCat = c => `Từ ${gioPhut(c.kyTu)} đến ${gioPhut(c.kyDen)} kỵ: ${c.lyDo[0].toLowerCase() + c.lyDo.slice(1)}, vì ${c.kyTruoc ? 'chưa vào' : 'đã vào'} tiết ${c.tiet}.`;
  // Ngày giao tiết: trụ tháng (và năm, ở Lập Xuân) đổi giữa ngày, nên ngày có thể kỵ ở phần này mà dùng được ở phần kia.
  // gio: KMLich.gioTrongNgay(ms). Trả về tiết làm đổi tháng nằm trong ngày, hoặc null.
  const tietDoiThang = gio => L.tietTrongKhoang(gio[0].tu, gio[gio.length - 1].den).find(t => L.TIET.indexOf(t.ten) % 2 === 0) || null;
  // Gom lý do bỏ của từng giờ thành kết luận cho ngày. lyDo[i]: lý do kỵ, '' là không kỵ. boLoc[i]: lý do bị ô lọc của người dùng bỏ qua, không phải kỵ.
  // Trả về { bo: cả ngày kỵ, phan: chỉ kỵ một phần, loc: hết giờ vì ô lọc, phanLoc: ô lọc bỏ một phần }. Có thể có cả phan lẫn loc.
  function gomNgay(lyDo, gio, tiet, boLoc = []) {
    const kq = { bo: '', phan: '', loc: '', phanLoc: '' }, n = lyDo.length, gop = a => [...new Set(a.filter(Boolean))].join('; '), ky = lyDo.filter(Boolean).length, lc = boLoc.filter(Boolean).length;
    if (!ky && !lc) return kq;
    if (ky === n) { kq.bo = gop(lyDo); return kq; }
    const luc = () => gioPhut(tiet.ms) + (L.tach(tiet.ms).h === 23 ? ' đêm trước' : '');
    if (ky) kq.phan = `kỵ ${lyDo[0] ? 'trước' : 'sau'} ${luc()} (${gop(lyDo)}), vì tiết ${tiet.ten} vào lúc đó`;
    if (lc && ky + lc === n) kq.loc = gop(boLoc);
    else if (lc) kq.phanLoc = `${boLoc[0] ? 'trước' : 'sau'} ${luc()} (${gop(boLoc)})`;
    return kq;
  }
  const gioPhut = ms => { const t = L.tach(ms); return L.p2(t.h) + ':' + L.p2(t.p); };

  // Nhãn đồng thuận: hai phép trí nhuận (có đặt nhuận, sách bổ) có cùng cho hướng này từ hạng Khá trở lên không, giữ nguyên ba mục kia.
  // Trả về '' là không, 'cung' là đồng thuận mà hai phép ra cùng một cục (cùng độn, cùng số), 'khac' là khác cục mà vẫn cùng tốt.
  // Hướng nằm trong tọa, hướng bắt buộc thì mọi cung bắt buộc đều phải đạt. hangNay: hạng đã biết theo chon, có thì đỡ phải lập lại bàn.
  // Chỉ để gắn nhãn và lọc hiển thị, không dùng khi xếp hạng.
  function dongThuanCuc(gio, chon, tc, huong, hangNay) {
    const hai = ['trinhuan', 'phudau'], biet = hangNay != null && hai.includes(chon.anCuc); if (biet && hangNay < 2) return '';
    const dat = anCuc => { const r = xetMotGio(gio, { ...chon, anCuc }, tc, true), bb = r.batBuoc.some(x => x.huong === huong); return (bb ? r.batBuoc : r.huong.filter(h => h.huong === huong)).every(x => x.hang >= 2); };
    const a = L.triNhuan(gio.hieuDungGiua), b = lapBan(gio.giua, { ...chon, anCuc: 'phudau' }, gio.hieuDungGiua).ju, cung = a.isDuong === b.isDuong && a.soCuc === b.soCuc;
    const can = cung ? (biet ? [] : ['trinhuan']) : biet ? hai.filter(k => k !== chon.anCuc) : hai; // cùng cục là cùng bàn, xét một lần là đủ
    return can.every(dat) ? (cung ? 'cung' : 'khac') : '';
  }

  // 36 tổ hợp của 4 mục chọn: bao nhiêu tổ hợp cũng cho hướng này từ hạng Khá trở lên
  function dongThuan(gio, chon, tc, huong) {
    const kq = [];
    for (const heThong of ['hado', 'lacthu']) for (const diCung of ['chuyen', 'phi', 'phi9']) for (const anCuc of ['trinhuan', 'phudau', 'trietbo']) for (const kyCung of ['khon', 'can_khon']) {
      const x = xetMotGio(gio, { heThong, diCung, anCuc, kyCung }, tc).huong.find(h => h.huong === huong);
      kq.push({ heThong, diCung, anCuc, kyCung, hang: x.hang, diem: x.diem });
    }
    return kq;
  }

  return { tietDoiThang, gomNgay, cauCat, dongThuanCuc, sonKy, daiNguyetKien, phuongKy, nguyetTuong, baPhepDi, VIEC_PHUONG, capKy, HANG, HUONG, SON, sonCuaHuong, huongCuaSon, doCuaSon, VIEC, viecTheo, mota7, lapBan, docBan, doiChieuCuc, xetNgay, xetGio, timCachTot, xetCung, xetMotGio, dongThuan, batTietTamKy, gioPhut, vuongSuy, xung, hinh, lucHop, tamHop, NGOC_NU, GIO_MO, CAT_MON, KY };
}));
