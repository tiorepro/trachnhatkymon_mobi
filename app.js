// app.js - Giao diện của Trạch Nhật Kỳ Môn. Mọi phép tính nằm ở km-lich.js và km-luat.js.
{
  'use strict';
  const L = KMLich, K = KMLuat, $ = id => document.getElementById(id);
  const THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
  const NOI = [['Hà Nội', 105.8], ['Hải Phòng', 106.7], ['Quảng Ninh', 107.1], ['Lào Cai', 104], ['Thanh Hóa', 105.8], ['Nghệ An', 105.7], ['Huế', 107.6], ['Đà Nẵng', 108.2], ['Quảng Ngãi', 108.8], ['Quy Nhơn', 109.2], ['Nha Trang', 109.2], ['Đà Lạt', 108.4], ['Buôn Ma Thuột', 108], ['TP. Hồ Chí Minh', 106.7], ['Vũng Tàu', 107.1], ['Cần Thơ', 105.8], ['Cà Mau', 105.2]];
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const dmy = ms => { const t = L.tach(ms); return `${L.p2(t.d)}/${L.p2(t.m)}/${t.y}`; };
  const iso = ms => { const t = L.tach(ms); return `${t.y}-${L.p2(t.m)}-${L.p2(t.d)}`; };
  const tuIso = s => { const a = String(s).split(/[-T:]/).map(Number); return a.length < 3 || a.some(isNaN) ? NaN : Date.UTC(a[0], a[1] - 1, a[2], a[3] || 0, a[4] || 0); };
  const homNay = () => { const d = new Date(Date.now() + 7 * L.GIO); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };
  const hm = K.gioPhut, khoang = g => hm(g.tu) + ' đến ' + hm(g.den);
  const ngayThu = ms => `${THU[L.tach(ms).thu]} ${dmy(ms)}`;
  // Giờ Tý bắt đầu từ đêm hôm trước nên phải ghi rõ hai ngày, tránh hiểu nhầm sang đêm hôm sau
  const khiNao = g => Math.floor(g.tu / L.NGAY) === Math.floor(g.den / L.NGAY) ? `${ngayThu(g.tu)}, ${khoang(g)}` : `Từ ${hm(g.tu)} ${ngayThu(g.tu)} đến ${hm(g.den)} ${ngayThu(g.den)}`;
  const khung = (g, cat) => khiNao(cat || g); // giờ vắt qua giao tiết mà một phần kỵ thì chỉ ghi phần dùng được
  const am = ms => { const a = L.amLich(ms); return `${a.ngay}/${a.thang}${a.nhuan ? ' nhuận' : ''} âm lịch`; };

  // ---------- Điền các ô chọn, nhớ lựa chọn ----------
  $('viec').innerHTML = K.VIEC.map(v => `<option value="${v.id}">${v.ten}</option>`).join('');
  $('huong').innerHTML = '<option value="">Hướng nào cũng được</option>' + K.HUONG.map(h => `<option>${h}</option>`).join('');
  $('toa').innerHTML = '<option value="">Không xét tọa</option>' + K.SON.map(s => { const d = K.doCuaSon(s); return `<option value="${s}">${s} (${K.huongCuaSon(s)}, ${d}° đến ${(d + 15) % 360}°)</option>`; }).join('');
  $('noi').innerHTML = '<option value="">Giờ đồng hồ Việt Nam</option>' + NOI.map(n => `<option value="${n[1]}|${n[0]}">Giờ mặt trời, ${n[0]}</option>`).join('') + '<option value="khac">Giờ mặt trời, tự nhập kinh độ</option>';
  $('tu').value = iso(homNay()); $('den').value = iso(homNay() + 6 * L.NGAY);
  $('ngayxem').value = iso(homNay()); $('luc').value = L.chuoi(Date.now() + 7 * L.GIO).slice(0, 16).replace(' ', 'T');
  const LUU = ['optHeThong', 'optDiCung', 'optAnCuc', 'optKyCung', 'viec', 'tuoi1', 'tuoi2', 'huong', 'toa', 'khung', 'hangmin', 'noi', 'kinhdo', 'chivuong'];
  // Bản cũ lưu hai cách tính trí nhuận ở mục riêng (tnkm1 mặc định sách bổ, tnkm2 mặc định có đặt nhuận); nay cả ba cách nằm trong ô Định Cục
  const KHOA = 'tnkm4', docLuu = k => JSON.parse(localStorage.getItem(k) || 'null');
  try { let d = docLuu(KHOA) || docLuu('tnkm3'); if (d && !docLuu(KHOA) && d.optHeThong === 'hado' && d.optDiCung === 'phi9') d.optKyCung = 'khon'; /* cặp tự chọn của bản trước 1.6.0 */ if (!d) { const b2 = docLuu('tnkm2'); d = b2 || docLuu('tnkm1') || {}; if (d.optAnCuc === 'phudau' && !(b2 && b2.trinhuan === 'bot')) d.optAnCuc = 'trinhuan'; } for (const i of LUU) if (i in d) { const e = $(i); if (e.type === 'checkbox') e.checked = !!d[i]; else { const cu = e.value; e.value = d[i]; if (e.tagName === 'SELECT' && e.selectedIndex < 0) e.value = cu; } } } catch (e) { /* không có bộ nhớ thì dùng mặc định */ }
  const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(Object.fromEntries(LUU.map(i => [i, $(i).type === 'checkbox' ? $(i).checked : $(i).value])))); } catch (e) { /* bỏ qua */ } };

  const layChon = () => ({ heThong: $('optHeThong').value, diCung: $('optDiCung').value, anCuc: $('optAnCuc').value, kyCung: $('optKyCung').value });
  const layTc = () => { const v = K.viecTheo($('viec').value); return { viec: v.id, tuoi: ['tuoi1', 'tuoi2'].map(i => +$(i).value).filter(y => y >= 1900 && y <= 2100), huong: $('huong').value || null, toa: v.kieu === 'tai' && $('toa').value || null }; };
  const layKinhDo = () => { const v = $('noi').value; return !v ? null : v === 'khac' ? Math.max(60, Math.min(180, +$('kinhdo').value || 105)) : +v.split('|')[0]; };

  function capNhatNhan() {
    const c = layChon(), v = K.viecTheo($('viec').value);
    $('viec-ghi').textContent = v.ghi;
    $('o-toa').hidden = v.kieu !== 'tai'; $('nhan-huong').textContent = v.kieu === 'tai' ? 'Phương cần tác động' : 'Hướng cần dùng';
    $('o-kinhdo').hidden = $('noi').value !== 'khac';
    const y = [];
    y.push(c.anCuc === 'trinhuan' ? 'Có đặt nhuận: tính siêu thần, tiếp khí như sách trạch nhật, nên có ngày ra cục khác bot luận quẻ.' : c.anCuc === 'phudau' ? 'Sách bổ: lấy đúng tiết khí thật, không đặt nhuận, như bot luận quẻ.' : 'Triết Bổ: đếm từ hôm giao tiết, mỗi nguyên 5 ngày, như bot luận quẻ.');
    if (c.diCung === 'phi') y.push('Phi 8 cung: bỏ qua cung giữa, đúng như bot luận quẻ.');
    if (c.diCung === 'phi9') y.push('Phi 9 cung: theo Pháp Khiếu' + (c.heThong === 'hado' ? ', áp sang Hà Đồ là diễn giải của app.' : '.'));
    // Phi 9 cung: ghi rõ cặp này theo hệ nào ngay trong ô Ký Khôn
    const rieng = c.diCung === 'phi9' && c.heThong === 'hado';
    [...$('optKyCung').options].find(o => o.value === 'khon').textContent = 'Âm Dương Khôn' + (rieng ? ' (Hệ Hà Đồ)' : '');
    if (rieng && c.kyCung === 'khon') y.push('Ký Khôn: Âm Dương Khôn (Hệ Hà Đồ: Cấn 8 thuộc Mộc, chỉ Khôn 2 thuộc Thổ nên cung giữa luôn gửi về Khôn). Hệ Lạc Thư thì đi cùng Dương Cấn - Âm Khôn.');
    $('ghi-chon').textContent = y.join(' ');
    const nen = K.capKy(c.heThong, c.diCung), lech = !!nen && nen !== c.kyCung, chu = (i, v) => [...$(i).options].find(o => o.value === v).textContent;
    $('canh-cap').hidden = !lech;
    $('canh-cap').textContent = lech ? `${chu('optDiCung', c.diCung)} nên đi cùng ${chu('optKyCung', nen)}. Bạn đang chọn ${chu('optKyCung', c.kyCung)}.` : '';
  }

  // ---------- La bàn tám hướng ----------
  const GOC = { 'Bắc': 180, 'Đông Bắc': 225, 'Đông': 270, 'Đông Nam': 315, 'Nam': 0, 'Tây Nam': 45, 'Tây': 90, 'Tây Bắc': 135 }; // Nam ở trên như bàn Kỳ Môn
  function laBan(r, dang) {
    const d = (g, k) => { const a = (g - 90) * Math.PI / 180; return [200 + k * Math.cos(a), 200 + k * Math.sin(a)].map(x => x.toFixed(1)).join(' '); };
    return `<svg viewBox="0 0 400 400" role="group" aria-label="La bàn tám hướng, Nam ở trên">` + r.huong.map(h => {
      const g = GOC[h.huong], a = d(g, 128).split(' '), on = h.huong === dang;
      return `<g data-h="${h.huong}" tabindex="0" role="button" aria-label="${h.huong}: ${K.HANG[h.hang]}${h.hang ? ', ' + h.diem + ' điểm' : ''}"><path d="M${d(g - 21.5, 72)}L${d(g - 21.5, on ? 196 : 186)}A${on ? 196 : 186} ${on ? 196 : 186} 0 0 1 ${d(g + 21.5, on ? 196 : 186)}L${d(g + 21.5, 72)}A72 72 0 0 0 ${d(g - 21.5, 72)}Z" fill="${h.hang ? `var(--h${h.hang})` : 'var(--mat)'}" stroke="${on ? 'var(--vang)' : 'none'}" stroke-width="5"/><text x="${+a[0] + (h.huong === 'Đông Nam' ? -7 : h.huong === 'Tây Nam' ? 7 : 0)}" y="${a[1] - 14}" text-anchor="middle" font-size="16" font-weight="600" fill="var(--h${h.hang}c)">${h.huong}</text><text x="${a[0]}" y="${+a[1] + 8}" text-anchor="middle" font-size="19" font-weight="800" fill="var(--h${h.hang}c)">${h.cung.cua || 'đóng'}</text><text x="${a[0]}" y="${+a[1] + 28}" text-anchor="middle" font-size="17" fill="var(--h${h.hang}c)">${h.hang ? h.diem : 'không'}</text></g>`;
    }).join('') + `<text x="200" y="190" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">${r.m.isDuong ? 'Dương' : 'Âm'} ${r.ban.ju.soCuc}</text><text x="200" y="213" text-anchor="middle" font-size="16" fill="currentColor">giờ ${r.m.tru.hour.can} ${r.m.tru.hour.chi}</text></svg>`;
  }

  // ---------- Diễn giải ----------
  const DA = { loai: 'loại', nang: 'nặng', vua: 'vừa', nhe: 'nhẹ' };
  const mota = x => `${x.huong}: ${x.cung.cua ? 'cửa ' + x.cung.cua : 'cửa đóng'}, ${x.cung.T.join(' và ')} trên ${x.cung.D.join(' và ')}, ${x.cung.sao.map(s => s.replace('Thiên ', '')).join(' và ')}, ${x.cung.than}`;
  function cauTomTat(r, x) {
    const v = r.viec, noi = r.batBuoc.length && v.kieu === 'tai' ? `Cung ${x.huong}` : v.kieu === 'tai' ? `Phương ${x.huong}` : `Hướng ${x.huong}`, ds = [];
    if (!x.hang) {
      const li = x.kq.concat(r.xetGio.kq, r.ngay.kq).filter(k => k.muc === 'loai'), nang = x.kq.concat(r.xetGio.kq).filter(k => k.muc === 'nang');
      return `${noi} không dùng được vì ${li.length ? li.map(k => /^Cửa /.test(k.ten) && x.cung.cua ? `cửa ${x.cung.cua} không hợp việc` : k.ten.toLowerCase()).join(', ') : 'phạm ' + nang.length + ' lỗi nặng: ' + nang.map(k => k.ten.toLowerCase()).join(', ')}.`;
    }
    ds.push(`${noi} có cửa ${x.cung.cua}, ${x.chinh ? (v.id === 'chung' ? 'một trong ba cửa tốt' : 'đúng cửa của việc này') : 'cửa phụ của việc này'}`);
    ds.push(x.ky.length ? `có kỳ ${x.ky.join(', ')}` : 'không có kỳ nên hạng thấp hơn');
    const c = x.cach.filter(k => k.diem > 0); if (c.length) ds.push(`thành cách ${c.map(k => k.ten).join(', ')}`);
    const xau = x.kq.concat(r.xetGio.kq, r.ngay.kq).filter(k => k.muc === 'nang' || k.muc === 'vua');
    return ds.join(', ') + '.' + (xau.length ? ` Cần cân nhắc: ${[...new Set(xau.map(k => k.ten.toLowerCase()))].join(', ')}.` : ' Không phạm lỗi nặng hay vừa.') + (x.tran ? ` Dừng ở Đại cát vì ${x.tran}.` : '');
  }
  const dong = k => `<li><span class="so">${k.muc === 'loai' ? 'loại' : k.diem > 0 ? '+' + k.diem : k.diem || ''}</span><b>${esc(k.ten)}</b><br>${esc(k.mota)} <em>${DA[k.muc] && k.muc !== 'loai' ? 'Lỗi ' + DA[k.muc] + '. ' : ''}Nguồn: ${esc(k.nguon)}</em></li>`;

  function ban9(r, dang) {
    const thu = r.ban.heThong === 'lacthu' ? [4, 9, 2, 3, 5, 7, 8, 1, 6] : [2, 7, 4, 3, 5, 9, 8, 1, 6];
    return `<div class="ban9">` + thu.map(c => {
      const p = r.ban.palaces[c - 1];
      if (c === 5 && r.m.giua) {
        const q = r.m.giua, nh = [r.m.trucPhu === 5 && 'Trực phù', r.m.suQuaGiua && `Trực sử đến đây, cửa đứng cung ${r.m.trucSu}`].filter(Boolean);
        return `<div><span>${q.sao.replace('Thiên ', '')}</span>${q.cua ? `<strong>${q.cua}</strong>` : ''}<span class="can">T: ${q.T}</span><span class="can">Đ: ${q.D}</span><small>Trung cung 5${nh.length ? '<br>' + nh.join(', ') : ''}</small></div>`;
      }
      if (c === 5) return `<div><span class="can">Đ: ${p.diaBan}</span><span>gửi về cung ${r.m.ky}</span><small>Trung cung 5</small></div>`;
      const x = r.huong.find(h => h.so === c), q = x.cung, nh = [c === r.m.trucPhu && 'Trực phù', c === r.m.trucSu && 'Trực sử', q.vong && 'Không vong', p.isDichMa && 'Dịch mã'].filter(Boolean);
      return `<div class="h${x.hang}${x.huong === dang ? ' dang' : ''}" style="${x.hang ? '' : 'color:inherit'}"><span>${q.than}</span><span>${q.sao.map(s => s.replace('Thiên ', '')).join(', ')}</span><strong>${q.cua || 'Đóng'}</strong><span class="can">T: ${q.T.join(', ')}</span><span class="can">Đ: ${q.D.join(', ')}</span><small>${p.huong}, ${p.ten} ${c}${r.ban.heThong === 'hado' ? '<br>' + q.day : ''}${nh.length ? '<br>' + nh.join(', ') : ''}</small></div>`;
    }).join('') + `</div>`;
  }

  // ---------- Khối chi tiết của một giờ ----------
  const NHAN_DT = { cung: 'Đồng thuận (cùng cục)', khac: 'Đồng thuận (khác cục)' }, nhanDt = k => k ? `<p><span class="nhan-dt ${k}">${NHAN_DT[k]}</span></p>` : '';
  const TEN_CUC = { trinhuan: 'Có đặt nhuận', phudau: 'Sách bổ', trietbo: 'Triết Bổ' };
  function veChiTiet(o, r, chon, tc, dang) {
    const x = r.huong.find(h => h.huong === dang) || r.chinh, t = r.m.tru, cc = p => p.can + ' ' + p.chi, g = r.gio;
    const tot = x.kq.filter(k => k.muc === 'tot').concat(r.xetGio.kq.filter(k => k.muc === 'tot'), r.ngay.kq.filter(k => k.muc === 'tot'));
    const xau = x.kq.concat(r.xetGio.kq, r.ngay.kq).filter(k => k.muc !== 'tot' && !(k.muc === 'ghi' && !k.diem)), ghi = x.kq.concat(r.xetGio.kq, r.ngay.kq).filter(k => k.muc === 'ghi' && !k.diem);
    const thuTu = { loai: 0, nang: 1, vua: 2, nhe: 3, ghi: 4 }; xau.sort((a, b) => thuTu[a.muc] - thuTu[b.muc]);
    const dc = K.doiChieuCuc(g.giua, g.hieuDungGiua), cuc = (r.m.isDuong ? 'Dương ' : 'Âm ') + r.ban.ju.soCuc, theoSach = chon.anCuc === 'trinhuan', kia = ['trinhuan', 'phudau', 'trietbo'].filter(k => k !== chon.anCuc).map(k => `${TEN_CUC[k]} ra ${dc[k]}${k === 'trinhuan' && dc.nhuan ? ' (kỳ nhuận)' : ''}`).join(', '), tn = L.triNhuan(g.hieuDungGiua);
    const dt = x.hang ? K.dongThuanCuc(g, chon, tc, x.huong) : '', cauDt = dt ? `Có đặt nhuận (${dc.trinhuan}) và Sách bổ (${dc.phudau}) cùng cho ${r.batBuoc.length > 1 && r.batBuoc.includes(x) ? 'tọa và hướng đã chọn' : r.viec.kieu === 'tai' ? 'phương này' : 'hướng này'} từ hạng Khá trở lên` : '';
    const son = x.son.map(s => `${s} (${K.doCuaSon(s)}° đến ${(K.doCuaSon(s) + 15) % 360}°)`).join(', ');
    const nhan = r.ban.palaces[x.so - 1].patterns;
    o.innerHTML = `<div class="haicot"><div>${laBan(r, x.huong)}<p class="nho" style="text-align:center;margin-top:6px">Nam ở trên. Chạm vào một hướng để xem lý do.</p></div>
      <div><h3 style="margin-top:0">${x.huong}: ${K.HANG[x.hang]}${x.hang ? ', ' + x.diem + ' điểm' : ''}</h3>${nhanDt(dt)}<p style="margin:0">${esc(cauTomTat(r, x))}</p>
      <div class="hop"><p><b>Sơn nên dùng:</b> ${son || 'không có'}.${x.tranhSon.length ? ` Tránh ${x.tranhSon.map(t => `${t.son} (${t.vi.join(', ')})`).join('; ')}.` : ''}</p>${x.canhBao.length ? `<p class="canhbao"><b>Cảnh báo phương:</b> ${x.kq.filter(k => x.canhBao.includes(k.ten)).map(k => esc(k.mota)).join(' ')}</p>` : ''}<p><b>Định cục:</b> đang dùng ${cuc}, theo ${$('optAnCuc').selectedOptions[0].textContent}. ${kia}.</p>${dt ? `<p><b>${NHAN_DT[dt]}:</b> ${cauDt}.${dt === 'cung' ? ' Hai cách ra cùng một bàn nên đồng ý là đương nhiên.' : ' Hai bàn khác nhau mà vẫn cùng tốt.'}</p>` : ''}${x.cat ? `<p class="canhbao"><b>Chỉ dùng ${khoang(x.cat)}.</b> ${K.cauCat(x.cat)}</p>` : x.hang && r.chinh.cat && !r.batBuoc.length ? '<p>Hướng này dùng được cả giờ.</p>' : ''}${r.doiBan ? `<p><b>Bàn đổi lúc ${hm(r.doiBan.luc)}</b>${r.doiBan.tiet ? ' vì vào tiết ' + r.doiBan.tiet : ''}.</p>` : ''}</div></div></div>
      ${x.cach.length ? `<h3>Cách tốt ở hướng này</h3><ul>${x.cach.map(k => `<li><span class="so">${k.diem ? '+' + k.diem : ''}</span><b>${k.ten}</b><br>${k.dk.join('; ')}.${k.hong ? ` Bị phá vì ${k.hong}, không tính.` : k.hop ? ' Hợp việc này.' : ''}${!k.chac ? ' Dị bản của một sách.' : ''} <em>Nguồn: ${k.nguon}</em></li>`).join('')}</ul>` : ''}
      <div class="haicot"><div><h3>Điểm tốt</h3>${tot.length ? `<ul>${tot.map(dong).join('')}</ul>` : '<p>Không có.</p>'}</div><div class="xau"><h3>Điểm kỵ</h3>${xau.length ? `<ul>${xau.map(dong).join('')}</ul>` : '<p>Không có.</p>'}</div></div>
      ${ghi.length ? `<h3>Ghi chú</h3><ul>${ghi.map(dong).join('')}</ul>` : ''}
      <h3>Bàn chín cung</h3>${ban9(r, x.huong)}
      <div class="haicot" style="margin-top:14px"><dl><dt>Bốn trụ</dt><dd>${[t.year, t.month, t.day, t.hour].map(cc).join(', ')}</dd><dt>Tiết khí</dt><dd>${r.ban.season.tietKhi}${theoSach ? `</dd><dt>Cục theo</dt><dd>${tn.tiet}, ${tn.nguyenName.toLowerCase()}${tn.nhuan ? ', kỳ nhuận' : tn.vuot > 0 ? `, vào sớm ${tn.vuot} ngày (siêu thần)` : tn.vuot < 0 ? `, vào muộn ${-tn.vuot} ngày (tiếp khí)` : ', vào đúng ngày tiết'}` : `, ${r.ban.ju.nguyenName.toLowerCase()}`}</dd><dt>Trực ngày</dt><dd>${r.ngay.truc}</dd><dt>Tuần thủ</dt><dd>${r.ban.tuanThu.ten}, ẩn ${r.m.anTuan}</dd></dl>
      <dl><dt>Không vong</dt><dd>${r.ban.tuanThu.khongVong.join(', ')}</dd><dt>Trực phù</dt><dd>cung ${r.m.trucPhu}, ${r.ban.zhiFu.sao}</dd><dt>Trực sử</dt><dd>${r.m.cuaDong ? 'cửa đóng' : `cửa ${r.m.cuaTrucSu}, cung ${r.m.trucSu}${r.m.suQuaGiua ? ' (đếm tới cung 5)' : ''}`}</dd>${g.lech ? `<dt>Giờ mặt trời</dt><dd>lệch ${g.lech > 0 ? '+' : ''}${Math.round(g.lech / L.PHUT)} phút</dd>` : ''}</dl></div>
      <div class="nut"><button type="button" data-lam="dongthuan">So 36 cách lập bàn</button><button type="button" data-lam="chep">Chép phiếu kết quả</button></div><div class="dt"></div>
      <details><summary>Nhãn cách cục của bot luận quẻ ở cung này</summary><p class="nho">Chỉ để đối chiếu, không tính điểm. ${nhan.length ? nhan.map(p => esc(p.ten) + (p.loai === 'cat' ? ' (tốt)' : p.loai === 'hung' ? ' (xấu)' : '')).join(', ') + '.' : 'Không có nhãn.'}</p></details>`;
    const chuyen = h => { veChiTiet(o, r, chon, tc, h); const n = o.querySelector(`svg [data-h="${h}"]`); if (n) n.focus({ preventScroll: true }); };
    o.querySelectorAll('svg [data-h]').forEach(n => { n.onclick = () => chuyen(n.dataset.h); n.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chuyen(n.dataset.h); } }; });
    o.querySelector('[data-lam=dongthuan]').onclick = () => {
      const ds = K.dongThuan(g, chon, tc, x.huong), n = ds.filter(k => k.hang >= 2).length;
      const ten = k => [k.heThong === 'hado' ? 'Hà Đồ' : 'Lạc Thư', { chuyen: 'Chuyển', phi: 'Phi 8 cung', phi9: 'Phi 9 cung' }[k.diCung], TEN_CUC[k.anCuc], k.kyCung === 'khon' ? 'Âm Dương Khôn' : 'Dương Cấn'].join(', ');
      o.querySelector('.dt').innerHTML = `<div class="hop"><p><b>${n} trên ${ds.length}</b> tổ hợp của bốn mục chọn cũng cho ${x.huong} từ hạng Khá trở lên trong giờ này.</p><div class="nhat" aria-hidden="true">${ds.map(k => `<i class="h${k.hang}"></i>`).join('')}</div><details><summary>Xem từng tổ hợp</summary><ul>${ds.map(k => `<li><span class="so">${k.hang ? k.diem : ''}</span>${ten(k)}: <b>${K.HANG[k.hang]}</b></li>`).join('')}</ul></details></div>`;
    };
    o.querySelector('[data-lam=chep]').onclick = async e => {
      const n = e.currentTarget, txt = phieu(r, x, dt && `${NHAN_DT[dt]}: ${cauDt}`);
      try { await navigator.clipboard.writeText(txt); n.textContent = 'Đã chép'; } catch (er) { o.querySelector('.dt').innerHTML = `<textarea readonly rows="12" style="width:100%;font:inherit;font-size:16px;padding:10px;color:inherit;background:var(--mat);border:1px solid var(--vien);border-radius:10px">${esc(txt)}</textarea>`; const a = o.querySelector('textarea'); a.focus(); a.select(); }
    };
  }
  function phieu(r, x, dongThuan) {
    const g = r.gio, t = r.m.tru, ngayTru = Math.floor((g.hieuDungTu + L.GIO) / L.NGAY) * L.NGAY, c = i => $(i).selectedOptions[0].textContent;
    return ['TRẠCH NHẬT KỲ MÔN - TIEN.TQN', `Việc: ${r.viec.ten}`, `Thời gian: ${khung(g, x.cat)}`, ...(x.cat ? [`Lưu ý: ${K.cauCat(x.cat)}`] : []), `Âm lịch: ${am(ngayTru)}, ngày ${t.day.can} ${t.day.chi}, giờ ${t.hour.can} ${t.hour.chi}`, `${r.viec.kieu === 'tai' ? 'Phương' : 'Hướng'}: ${x.huong}, sơn ${x.son.join(', ') || 'không có'}`, `Hạng: ${K.HANG[x.hang]}${x.hang ? ` (${x.diem} điểm)` : ''}`, ...(dongThuan ? [dongThuan] : []), `Lý do: ${cauTomTat(r, x)}`, ...(x.canhBao.length ? [`Cảnh báo phương: ${x.kq.filter(k => x.canhBao.includes(k.ten)).map(k => k.mota).join(' ')}`] : []), `Bàn: ${mota(x)}`, `Cách lập: ${c('optHeThong')}, ${c('optDiCung')}, ${c('optAnCuc')}, ${c('optKyCung')}; ${r.m.isDuong ? 'Dương' : 'Âm'} độn cục ${r.ban.ju.soCuc}`].join('\n');
  }

  // ---------- Trang Chọn giờ ----------
  let luot = 0, kqTim = null, sapXep = 'hang', hien = 20, ngayLoc = null, chiDt = false; // chiDt: chỉ hiện giờ đồng thuận, luôn tắt khi mở trang
  // Nhãn đồng thuận chỉ tính khi cần: thẻ nào hiện thì tính thẻ đó, bật nút lọc mới tính cho mọi giờ
  const tinhDt = (x, chon, tc) => x.dt == null ? (x.dt = K.dongThuanCuc(x.g, chon, tc, x.huong, x.hang)) : x.dt;
  async function tinhHetDt({ gio, chon, tc }) {
    const id = luot, td = $('tiendo'); let nghi = performance.now();
    for (let i = 0; i < gio.length; i++) { tinhDt(gio[i], chon, tc); if (performance.now() - nghi > 40) { td.innerHTML = `<i style="width:${Math.round((i + 1) / gio.length * 100)}%"></i>`; await new Promise(r => setTimeout(r)); if (id !== luot) return false; nghi = performance.now(); } }
    td.textContent = ''; return true;
  }
  async function tim(cuon) {
    const id = ++luot, a = tuIso($('tu').value), z = tuIso($('den').value), kq = $('ketqua'), td = $('tiendo');
    const loi = isNaN(a) || isNaN(z) ? 'Bạn chọn đủ ngày bắt đầu và ngày kết thúc nhé.' : z < a ? 'Ngày kết thúc đang trước ngày bắt đầu.' : z - a > 366 * L.NGAY ? 'Mỗi lần tìm nhiều nhất một năm.' : L.tach(a).y < 1905 || L.tach(z).y > 2095 ? 'App tính được từ năm 1905 đến 2095.' : '';
    if (loi) { td.textContent = ''; kq.innerHTML = `<p>${loi}</p>`; return; }
    const chon = layChon(), tc = layTc(), kd = layKinhDo(), [k0, k1] = $('khung').value.split('-').map(Number), min = +$('hangmin').value, vuong = $('chivuong').checked;
    const ngay = [], gio = [], n = (z - a) / L.NGAY + 1; const nay = homNay(), bayGio = Date.now() + 7 * L.GIO; let nghi = performance.now();
    for (let i = 0; i < n; i++) {
      const ms = a + i * L.NGAY, nd = { ms, hang: 0, diem: 0, so: 0 }, gs = L.gioTrongNgay(ms, kd), tiet = K.tietDoiThang(gs), lyDo = [], boLoc = [];
      for (const g of gs) {
        if (g.i < k0 || g.i > k1 || (ms === nay && g.den <= bayGio)) continue; // bỏ giờ đã qua của hôm nay
        const r = K.xetMotGio(g, chon, tc);
        const ky = r.ngay.bo ? r.ngay.kq.filter(x => x.muc === 'loai').map(x => x.ten).join(', ') : '', loc = !ky && vuong && !['Vượng', 'Tướng'].includes(r.ngay.vuongSuy) ? `can ngày ${r.ngay.vuongSuy.toLowerCase()}` : '', ly = ky || loc;
        lyDo.push(ky); boLoc.push(loc); // kỵ và bị ô lọc bỏ qua là hai chuyện khác nhau
        if (ly && !tiet) break; // ngày thường thì mọi giờ cùng kết luận; ngày giao tiết phải xét từng giờ
        if (ly) continue;
        if (!r.hang) continue;
        const cat = r.chinh.cat || null; if (ms === nay && cat && cat.den <= bayGio) continue; // phần dùng được đã qua
        if (r.hang > nd.hang || (r.hang === nd.hang && r.diem > nd.diem)) { nd.hang = r.hang; nd.diem = r.diem; }
        if (r.hang >= min) {
          nd.so++; const x = r.chinh;
          gio.push({ g, ms, cat, hang: r.hang, diem: r.diem, huong: x.huong, tru: `ngày ${r.m.tru.day.can} ${r.m.tru.day.chi}, giờ ${r.m.tru.hour.can} ${r.m.tru.hour.chi}`, tom: `Cửa ${x.cung.cua}${x.ky.length ? ', kỳ ' + x.ky.join(', ') : ', không có kỳ'}, ${x.cung.than}${x.cach.some(k => k.diem) ? '. ' + x.cach.filter(k => k.diem).map(k => k.ten).join(', ') : ''}`, them: r.xep.filter(h => h !== x && h.hang >= min).map(h => h.huong + (h.cat && !cat ? ` (chỉ ${khoang(h.cat)})` : cat && !h.cat ? ' (cả giờ)' : '')) });
        }
      }
      Object.assign(nd, K.gomNgay(lyDo, gs, tiet, boLoc)); ngay.push(nd);
      if (performance.now() - nghi > 40) { td.innerHTML = `<i style="width:${Math.round((i + 1) / n * 100)}%"></i>`; await new Promise(r => setTimeout(r)); if (id !== luot) return; nghi = performance.now(); }
    }
    const kt = { ngay, gio, chon, tc, min }; if (chiDt && !await tinhHetDt(kt)) return;
    td.textContent = ''; kqTim = kt; hien = 20; ngayLoc = null; veKetQua();
    if (cuon) kq.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  }
  function veKetQua() {
    const { chon, tc, min } = kqTim, dat = kqTim.gio, gio = chiDt ? dat.filter(x => tinhDt(x, chon, tc)) : dat, an = dat.length - gio.length;
    // Đang lọc giờ đồng thuận thì số giờ và màu của từng ngày cũng tính lại theo các giờ còn hiện
    const theoNgay = {}; if (chiDt) for (const x of dat) { const t = theoNgay[x.ms] = theoNgay[x.ms] || { so: 0, hang: 0, an: 0 }; if (x.dt) { t.so++; t.hang = Math.max(t.hang, x.hang); } else t.an++; }
    const ngay = chiDt ? kqTim.ngay.map(x => ({ ...x, so: 0, hang: 0, an: 0, ...theoNgay[x.ms] })) : kqTim.ngay;
    const v = K.viecTheo(tc.viec), kq = $('ketqua');
    const ds = gio.filter(x => ngayLoc == null || x.ms === ngayLoc).sort((a, b) => sapXep === 'hang' ? b.hang - a.hang || b.diem - a.diem || a.g.tu - b.g.tu : a.g.tu - b.g.tu);
    const boNgay = ngay.filter(x => x.bo).length, locNgay = ngay.filter(x => x.loc).length, dem = h => gio.filter(x => x.hang === h).length;
    const tieude = gio.length ? `${gio.length} giờ ${chiDt ? 'đồng thuận' : 'dùng được'} trong ${ngay.length} ngày` : an ? 'Không có giờ nào đồng thuận trong khoảng này' : 'Không có giờ nào đạt trong khoảng này';
    const chiTietDem = [4, 3, 2, 1].filter(h => h >= min && dem(h)).map(h => `${dem(h)} ${K.HANG[h].toLowerCase()}`).join(', ');
    const lech = (L.tach(ngay[0].ms).thu + 6) % 7, nhieu = ngay.length > 62;
    const thang = []; for (const x of ngay) { const t = L.tach(x.ms), k = t.y + '-' + t.m; if (!thang.length || thang[thang.length - 1].k !== k) thang.push({ k, ten: `Tháng ${t.m}/${t.y}`, ds: [] }); thang[thang.length - 1].ds.push(x); }
    // Ngày kỵ thì ghi kỵ; ngày không kỵ mà bị ô "Chỉ lấy ngày có can vượng hoặc tướng" bỏ qua thì ghi lọc
    const ghiNgay = x => x.bo ? 'kỵ, ' + x.bo : x.loc ? (x.phan ? `${x.phan}; phần còn lại ô lọc bỏ qua, ${x.loc}` : `ô lọc bỏ qua, ${x.loc}, không phải ngày kỵ`) : [x.an && `${x.an} giờ đang ẩn vì chưa đồng thuận`, x.phan, x.phanLoc && `ô lọc bỏ qua ${x.phanLoc}`].filter(Boolean).join(', ');
    const oNgay = x => `<button type="button" class="h${x.hang}" data-ms="${x.ms}" ${ngayLoc === x.ms ? 'aria-pressed="true"' : ''} title="${dmy(x.ms)}${ghiNgay(x) ? ': ' + ghiNgay(x) : ''}" aria-label="${dmy(x.ms)}: ${[x.bo || x.loc ? '' : chiDt ? (x.so ? `${x.so} giờ đồng thuận, cao nhất ${K.HANG[x.hang]}` : 'không có giờ đồng thuận') : K.HANG[x.hang], ghiNgay(x)].filter(Boolean).join(', ')}">${L.tach(x.ms).d}<small>${x.bo ? 'kỵ' : x.loc ? 'lọc' : x.so || '–'}</small></button>`;
    const dauTuan = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => `<b>${t}</b>`).join('');
    const lichHtml = (nhieu ? thang : [{ ten: '', ds: ngay }]).map(t => (t.ten ? `<h3>${t.ten}</h3>` : '') + `<div class="lich">${dauTuan}${'<span></span>'.repeat((L.tach(t.ds[0].ms).thu + 6) % 7)}${t.ds.map(oNgay).join('')}</div>`).join('');
    kq.innerHTML = `<h2>${tieude}</h2><p style="margin:0">${v.ten}${chiTietDem ? ': ' + chiTietDem : ''}.${boNgay ? ` Đã bỏ ${boNgay} ngày kỵ.` : ''}${locNgay ? ` Ô “Chỉ lấy ngày có can vượng hoặc tướng” bỏ qua ${boNgay ? 'thêm ' : ''}${locNgay} ngày.` : ''}${dat.length ? '' : ' Bạn thử nới khoảng ngày, hạ hạng thấp nhất hoặc bỏ bớt hướng, tọa' + (locNgay ? ', hoặc bỏ ô lọc can vượng, tướng.' : '.')}</p>
      ${chiDt && dat.length ? `<div class="hop"><p>${gio.length ? `<b>Đang chỉ hiện giờ đồng thuận:</b> ${gio.filter(x => x.dt === 'cung').length} giờ cùng cục, ${gio.filter(x => x.dt === 'khac').length} giờ khác cục. ` : ''}${an ? `Đang ẩn ${an} giờ chưa đồng thuận. Đó không phải giờ xấu: theo ${TEN_CUC[chon.anCuc]} chúng vẫn đạt hạng bạn chọn. Tắt nút “Chỉ giờ đồng thuận” để xem lại.` : 'Không có giờ nào bị ẩn.'}</p></div>` : ''}
      ${ngay.some(x => x.phan && !x.loc) ? `<p class="nho"><b>Ngày giao tiết, chỉ kỵ một phần:</b> ${ngay.filter(x => x.phan && !x.loc).map(x => `${dmy(x.ms)} ${x.phan}`).join('. ')}. Các giờ còn lại vẫn xét bình thường.</p>` : ''}
      ${ngay.some(x => x.phanLoc || (x.phan && x.loc)) ? `<p class="nho"><b>Ngày giao tiết, ô lọc can vượng, tướng bỏ qua một phần:</b> ${ngay.filter(x => x.phanLoc || (x.phan && x.loc)).map(x => `${dmy(x.ms)} ${x.loc ? `phần không kỵ (${x.loc}), phần kia ${x.phan}` : x.phanLoc}`).join('. ')}. Phần bị lọc không phải là kỵ.</p>` : ''}
      ${nhieu ? `<details><summary>Xem lịch từng tháng</summary>${lichHtml}</details>` : lichHtml}
      <p class="nho">${chiDt ? 'Màu và số nhỏ chỉ tính các giờ đồng thuận.' : 'Màu là hạng cao nhất của ngày, số nhỏ là số giờ đạt.'}${locNgay ? ' Chữ “lọc” là ngày bị ô lọc bỏ qua, không phải ngày kỵ.' : ''} Chạm vào ngày để xem riêng ngày đó.${ngayLoc != null ? ' <button type="button" id="boloc" style="min-height:0;padding:2px 10px">Bỏ lọc ngày ' + dmy(ngayLoc) + '</button>' : ''}</p>
      ${dat.length ? `<div class="sap" role="group" aria-label="Sắp xếp"><button type="button" data-sap="hang" aria-pressed="${sapXep === 'hang'}">Tốt nhất trước</button><button type="button" data-sap="ngay" aria-pressed="${sapXep === 'ngay'}">Theo ngày</button><button type="button" id="chidt" aria-pressed="${chiDt}">Chỉ giờ đồng thuận</button></div><p class="nho">“Đồng thuận”: Có đặt nhuận và Sách bổ cùng cho hướng đó từ hạng Khá trở lên. “Cùng cục” là hai cách ra cùng một bàn nên đồng ý là đương nhiên; “khác cục” là hai bàn khác nhau mà vẫn cùng tốt. Nhãn không đổi hạng hay điểm.</p>` : ''}
      ${ngayLoc != null && !ds.length ? `<p>${(x => x.bo ? 'Ngày này kỵ: ' + x.bo + '.' : x.loc ? (x.phan ? `Ngày này ${x.phan}. Phần còn lại không kỵ, chỉ bị ô “Chỉ lấy ngày có can vượng hoặc tướng” bỏ qua, vì ${x.loc}.` : `Ngày này không kỵ. Ô “Chỉ lấy ngày có can vượng hoặc tướng” đang bật nên bỏ qua, vì ${x.loc}.`) : x.an ? `Ngày này có ${x.an} giờ đạt hạng đã chọn nhưng đang ẩn vì chưa đồng thuận. Đó không phải giờ xấu.` : 'Ngày này không có giờ đạt hạng đã chọn.')(ngay.find(x => x.ms === ngayLoc))}</p>` : ''}
      <div id="ds"></div>`;
    const o = $('ds');
    ds.slice(0, hien).forEach((x, i) => {
      tinhDt(x, chon, tc);
      const d = document.createElement('div'); d.className = 'the';
      d.innerHTML = `<button type="button" class="dau" aria-expanded="false"><span class="diem h${x.hang}">${x.diem}<small>${K.HANG[x.hang]}</small></span><span><b>${khung(x.g, x.cat)}</b>${x.cat ? `<p class="catgio">${K.cauCat(x.cat)}</p>` : ''}${nhanDt(x.dt)}<p>${v.kieu === 'tai' ? 'Phương' : 'Hướng'} <strong>${x.huong}</strong>. ${x.tom}.</p><p class="nho">${am(x.ms)}, ${x.tru}${x.them.length ? `. Cũng dùng được: ${x.them.join(', ')}` : ''}</p></span></button><div class="chitiet" hidden></div>`;
      const b = d.firstChild, c = d.lastChild;
      b.onclick = () => { const mo = c.hidden; c.hidden = !mo; b.setAttribute('aria-expanded', mo); if (mo && !c.innerHTML) veChiTiet(c, K.xetMotGio(x.g, kqTim.chon, tc), kqTim.chon, tc, x.huong); };
      o.append(d); if (i === 0 && ngayLoc == null) b.click();
    });
    if (ds.length > hien) { const b = document.createElement('button'); b.type = 'button'; b.className = 'rong'; b.style.width = '100%'; b.textContent = `Xem thêm ${Math.min(20, ds.length - hien)} trong ${ds.length - hien} giờ còn lại`; b.onclick = () => { hien += 20; veKetQua(); }; o.append(b); }
    kq.querySelectorAll('[data-ms]').forEach(b => b.onclick = () => { const m = +b.dataset.ms; ngayLoc = ngayLoc === m ? null : m; hien = 20; veKetQua(); $('ds').scrollIntoView({ block: 'nearest' }); });
    kq.querySelectorAll('[data-sap]').forEach(b => b.onclick = () => { sapXep = b.dataset.sap; veKetQua(); });
    if ($('chidt')) $('chidt').onclick = async () => { chiDt = !chiDt; hien = 20; $('chidt').setAttribute('aria-pressed', chiDt); const kt = kqTim; if (kt && chiDt) await tinhHetDt(kt); if (!kt || kqTim !== kt) return; /* đang tìm lại thì tìm xong sẽ tự lọc */ veKetQua(); $('chidt').focus({ preventScroll: true }); };
    if ($('boloc')) $('boloc').onclick = () => { ngayLoc = null; veKetQua(); };
  }

  // ---------- Trang Xem ngày ----------
  function xemNgay() {
    const ms = tuIso($('ngayxem').value), o = $('bangngay'), ct = $('chitietngay'); ct.innerHTML = '';
    if (isNaN(ms) || L.tach(ms).y < 1905 || L.tach(ms).y > 2095) { o.innerHTML = '<p>Bạn chọn một ngày từ năm 1905 đến 2095 nhé.</p>'; return; }
    const chon = layChon(), tc = layTc(), gs = L.gioTrongNgay(ms, layKinhDo()), rs = gs.map(g => K.xetMotGio(g, chon, tc)), tiet = K.tietDoiThang(gs), gom = K.gomNgay(rs.map(r => r.ngay.kq.filter(x => x.muc === 'loai').map(x => x.ten).join(', ')), gs, tiet);
    const r0 = rs[6].ngay.bo && gom.phan ? rs.find(r => !r.ngay.bo) : rs[6], n = r0.ngay, v = r0.viec, t = r0.m.tru, a = rs[0].m.tru.month, z = rs[11].m.tru.month;
    const VT = { 'Bắc': 'B', 'Đông Bắc': 'ĐB', 'Đông': 'Đ', 'Đông Nam': 'ĐN', 'Nam': 'N', 'Tây Nam': 'TN', 'Tây': 'T', 'Tây Bắc': 'TB' };
    const tot = rs.reduce((a, r, i) => r.hang > rs[a].hang || (r.hang === rs[a].hang && r.diem > rs[a].diem) ? i : a, 0);
    o.innerHTML = `<h2>${THU[L.tach(ms).thu]}, ngày ${t.day.can} ${t.day.chi}</h2><p style="margin:0">${am(ms)}, tháng ${t.month.can} ${t.month.chi}, năm ${t.year.can} ${t.year.chi}. Tiết ${r0.ban.season.tietKhi}, trực ${n.truc}. Xét cho việc: ${v.ten.toLowerCase()}.</p>
      ${tiet && a.chi !== z.chi ? `<div class="hop"><p><b>Ngày giao tiết ${tiet.ten}, lúc ${hm(tiet.ms)}${L.tach(tiet.ms).h === 23 ? ' đêm trước' : ''}:</b> trước đó tính theo tháng ${a.can} ${a.chi}, từ đó theo tháng ${z.can} ${z.chi}.${gom.phan ? ` Ngày này ${gom.phan}; phần còn lại dùng được.` : ''}</p></div>` : ''}
      ${n.bo ? `<div class="hop"><p><b>Ngày này nên bỏ:</b> ${n.kq.filter(x => x.muc === 'loai').map(x => esc(x.ten.toLowerCase() + ', ' + x.mota)).join(' ')} Kỳ Môn không cứu được ngày phạm điều cấm.</p></div>` : `<ul>${n.kq.map(dong).join('')}</ul>`}
      <h3>Mười hai giờ, tám hướng</h3><table class="nhiet"><thead><tr><th scope="col">Giờ</th>${K.HUONG.map(h => `<th scope="col"><abbr title="${h}" style="text-decoration:none">${VT[h]}</abbr></th>`).join('')}</tr></thead><tbody>${rs.map((r, i) => `<tr><td><b>${r.gio.chi}</b><br>${r.cat ? `${hm(r.cat.tu)}–${hm(r.cat.den)}` : hm(r.gio.tu)}${i || (r.cat && r.cat.kyTruoc) ? '' : '<br>đêm trước'}</td>${K.HUONG.map(h => { const x = r.huong.find(k => k.huong === h); return `<td><button type="button" class="h${x.hang}" data-i="${i}" data-h="${h}" aria-label="Giờ ${r.gio.chi}, ${h}: ${K.HANG[x.hang]}${x.hang ? ' ' + x.diem : ''}${x.cat ? `, chỉ ${khoang(x.cat)}` : ''}">${x.hang ? x.diem + (x.cat && !r.cat ? '*' : '') : '·'}</button></td>`; }).join('')}</tr>`).join('')}</tbody></table>
      <p class="nho">Số là điểm, màu đậm là hạng cao, dấu chấm là không dùng.${rs.some(r => !r.cat && r.huong.some(x => x.cat)) ? ' Dấu * là hướng chỉ dùng được một phần của giờ, vì phần kia phạm phương kỵ.' : ''} Chạm vào một ô để xem lý do và bàn.</p>`;
    const mo = (i, h, cuon) => { const r = rs[i]; ct.innerHTML = `<h2>Giờ ${r.m.tru.hour.can} ${r.gio.chi}, ${khung(r.gio, r.cat)}</h2><div></div>`; veChiTiet(ct.lastChild, r, chon, tc, h); if (cuon) ct.scrollIntoView(); };
    o.querySelectorAll('[data-i]').forEach(b => b.onclick = () => mo(+b.dataset.i, b.dataset.h, true));
    mo(tot, rs[tot].chinh.huong);
  }

  // ---------- Trang Lập bàn ----------
  function lapMotBan() {
    const ms = tuIso($('luc').value), o = $('chitietban'); if (isNaN(ms) || L.tach(ms).y < 1905 || L.tach(ms).y > 2095) { o.innerHTML = '<p>Bạn chọn một thời điểm từ năm 1905 đến 2095 nhé.</p>'; return; }
    const kd = layKinhDo(), lech = kd == null ? 0 : Math.round(L.lechMatTroi(ms, kd)) * L.PHUT, hd = ms + lech, ngay = Math.floor((hd + L.GIO) / L.NGAY) * L.NGAY;
    const g = L.gioTrongNgay(ngay)[Math.floor((hd + L.GIO - ngay) / (2 * L.GIO))];
    const gio = { ...g, lech, tu: g.hieuDungTu - lech, den: g.hieuDungTu + 2 * L.GIO - lech, giua: ms, hieuDungGiua: hd };
    const chon = layChon(), tc = layTc(), r = K.xetMotGio(gio, chon, tc), t = r.m.tru;
    o.innerHTML = `<h2>${r.m.isDuong ? 'Dương' : 'Âm'} độn cục ${r.ban.ju.soCuc}, giờ ${t.hour.can} ${t.hour.chi}</h2><p style="margin:0 0 12px">${khung(gio, r.cat)}. Tính theo ngày ${am(ngay)}. Xét cho việc: ${r.viec.ten.toLowerCase()}.</p><div></div>`;
    veChiTiet(o.lastChild, r, chon, tc, r.chinh.huong);
  }

  // ---------- Chuyển trang ----------
  $('luat-noidung').innerHTML = '<h2>Luật và quy ước</h2>' + KMNoiDung.map(([a, b], i) => `<details${i ? '' : ' open'}><summary>${a}</summary>${b}</details>`).join('');
  const TRANG = ['chon-gio', 'xem-ngay', 'lap-ban', 'luat']; let dangO = '';
  function moTrang() {
    const h = TRANG.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'chon-gio';
    for (const t of TRANG) $('trang-' + t).hidden = t !== h;
    document.querySelectorAll('#nav a').forEach(a => { if (a.hash === '#' + h) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('khung-chon').hidden = h === 'luat';
    if (dangO !== h) scrollTo(0, 0); dangO = h; tinhLai();
  }
  function tinhLai() { if (dangO === 'xem-ngay') xemNgay(); else if (dangO === 'lap-ban') lapMotBan(); else if (dangO === 'chon-gio' && !kqTim) tim(); }
  addEventListener('hashchange', moTrang);
  document.querySelectorAll('#nav a').forEach(a => a.onclick = e => { if (location.hash === a.hash) { e.preventDefault(); scrollTo(0, 0); } });

  const doi = () => { luu(); capNhatNhan(); kqTim = null; if (dangO === 'chon-gio') tim(); else tinhLai(); };
  // Đổi Cách An thì Ký Khôn tự về cách nên đi cùng; đổi Hệ Thống cũng vậy khi cặp của hai hệ khác nhau (Phi 9 cung).
  // Phải đặt trước bộ lắng nghe chung bên dưới.
  const veCap = () => { const k = K.capKy($('optHeThong').value, $('optDiCung').value); if (k) $('optKyCung').value = k; };
  $('optDiCung').addEventListener('change', veCap);
  $('optHeThong').addEventListener('change', () => { const d = $('optDiCung').value; if (K.capKy('hado', d) !== K.capKy('lacthu', d)) veCap(); });
  for (const i of ['optHeThong', 'optDiCung', 'optAnCuc', 'optKyCung', 'viec', 'huong', 'toa', 'khung', 'hangmin', 'noi', 'kinhdo', 'chivuong', 'tuoi1', 'tuoi2']) $(i).addEventListener('change', doi);
  for (const i of ['tu', 'den']) $(i).addEventListener('change', () => { nhanh(0); kqTim = null; tim(); });
  const nhanh = n => document.querySelectorAll('[data-ngay]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.ngay === n));
  document.querySelectorAll('[data-ngay]').forEach(b => b.onclick = () => { const a = tuIso($('tu').value) || homNay(); $('tu').value = iso(a); $('den').value = iso(a + (+b.dataset.ngay - 1) * L.NGAY); nhanh(+b.dataset.ngay); tim(); });
  $('form').onsubmit = e => { e.preventDefault(); luu(); tim(true); };
  $('ngayxem').onchange = xemNgay; $('luc').onchange = lapMotBan;
  const buoc = n => { const m = tuIso($('ngayxem').value) || homNay(); $('ngayxem').value = iso(m + n * L.NGAY); xemNgay(); };
  $('ngay-truoc').onclick = () => buoc(-1); $('ngay-sau').onclick = () => buoc(1);
  $('baygio').onclick = () => { $('luc').value = L.chuoi(Date.now() + 7 * L.GIO).slice(0, 16).replace(' ', 'T'); lapMotBan(); };
  { const m = document.querySelector('meta[name=version]'); if (m) $('ban').textContent = 'Bản ' + m.content; } // số phiên bản chỉ ghi ở thẻ meta trong index.html
  nhanh(7); capNhatNhan(); moTrang();
}
