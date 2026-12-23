// km-noidung.js - Nội dung trang Luật: quy ước, thang hạng, luật từng việc, điều kỵ, cách tốt, chỗ diễn giải.
(function (root) {
  'use strict';
  const K = root.KMLuat;
  const bang = (dau, dong) => `<ul>${dong.map(d => `<li><b>${d[0]}</b><br>${d[1]}${d[2] ? ` <em>${d[2]}</em>` : ''}</li>`).join('')}</ul>`;
  root.KMNoiDung = [
    ['App chọn giờ thế nào', `<p>Kỳ Môn chủ yếu chọn giờ và hướng, còn ngày phải tốt trước. App đi theo thứ tự đó: loại ngày xấu, loại giờ xấu, lập bàn cho từng giờ còn lại, rồi xét cả tám hướng.</p>
      <p>Mỗi hướng cần có cửa hợp việc. Có thêm kỳ (Ất, Bính, Đinh) và cách tốt thì lên hạng. Phạm điều kỵ thì xuống hạng hoặc bị loại.</p>` + bang(0, [
      ['Thượng cát', 'Cửa chính của việc, có kỳ, có cách tốt, không lỗi nặng hay vừa.'],
      ['Đại cát', 'Cửa chính, có kỳ hoặc có cách tốt; nhiều nhất một lỗi vừa. Cửa phụ thì phải có cả hai.'],
      ['Khá', 'Cửa chính mà không có kỳ, hoặc cửa phụ có kỳ; nhiều nhất hai lỗi vừa.'],
      ['Tạm dùng', 'Có một lỗi nặng, hoặc ba lỗi vừa trở lên, hoặc chỉ có cửa phụ.'],
      ['Không dùng', 'Phạm điều cấm, sai cửa, hoặc có từ hai lỗi nặng.']]) +
      '<p>Điểm 0 đến 100 chỉ để xếp thứ tự trong cùng hạng: cửa chính 45, cửa phụ 32, kỳ 15, cách tốt tối đa 20, thần và sao mỗi thứ 5; lỗi nặng trừ 20, lỗi vừa trừ 8, lỗi nhẹ trừ 3. Các con số này do app đặt, sách không cho điểm.</p>'],
    ['Bốn mục chọn', bang(0, [
      ['Hệ Thống', 'Hà Đồ hoặc Lạc Thư. Đổi hệ là đổi vị trí cung, hướng la bàn, cửa gốc, sao gốc và ngũ hành của cửa. Hướng app chỉ ra luôn lấy theo hệ đang chọn.'],
      ['Cách An', 'Chuyển Bàn xoay sao và cửa theo vòng ngoài. Phi Toàn Bàn phi theo số cung, bỏ qua cung 5; giờ nào trực sử rơi trung cung thì cửa đóng và app không chọn giờ đó.'],
      ['Định Cục: Trí Nhuận Pháp (Có đặt nhuận)', 'Mặc định của trang này, theo Bảo Giám. Cục đổi theo phù đầu, nên có thể vào tiết sớm (siêu thần) hoặc muộn (tiếp khí); vượt nhiều thì đặt nhuận. Vì vậy có ngày ra cục khác bot luận quẻ.'],
      ['Định Cục: Trí Nhuận Pháp (Sách bổ)', 'Lấy tiết khí thật và nguyên theo phù đầu, đúng như bot luận quẻ. Các sách gọi phép này là sách bổ (拆補). Đổi sang cách này ở dòng ghi chú dưới bốn mục chọn hoặc ở mục Nâng cao.'],
      ['Định Cục: Triết Bổ Pháp', 'Đếm ngày từ hôm giao tiết: 5 ngày đầu thượng nguyên, 5 ngày sau trung nguyên, còn lại hạ nguyên. Cách này gần phép Mao Sơn, chỉ khác là đếm theo ngày chứ không theo đúng giờ giao tiết. Chữ triết bổ trong sách cũng là 拆補, tức phép sách bổ ở trên.'],
      ['Ký Khôn', 'Can và sao ở cung giữa gửi về Khôn 2 cho cả hai độn, hoặc dương độn gửi Cấn 8, âm độn gửi Khôn 2.']])],
    ['Cửa và sao cho từng việc', bang(0, K.VIEC.map(v => [v.ten, `Cửa chính: ${v.cua.join(', ')}${v.phu.length ? '. Cửa phụ: ' + v.phu.join(', ') : ''}${v.sao.length ? '. Sao: ' + v.sao.join(', ') : ''}${v.cach.length ? '. Cách hợp việc: ' + v.cach.join(', ') : ''}. ${v.ghi}`, v.nguon]))],
    ['Ngày và giờ bị loại hoặc bị hạ', bang(0, [
      ['Loại ngày', 'Ngày phá tháng, ngày tứ phế, ngày xung tuổi; ngày xung năm với việc lớn.', 'HK33, HK34, TCX'],
      ['Loại giờ', 'Ngũ bất ngộ (riêng an táng chỉ hạ), can giờ nhập mộ, giờ phá ngày, giờ xung tuổi.', 'BG, PK2, PK6, CQ4, HK34'],
      ['Lỗi nặng', 'Phục ngâm, phản ngâm khi không có kỳ và cửa che, giờ Kỷ Sửu, giờ xung tháng hoặc năm với việc lớn.', 'BG, PK6, CQ4, HK34'],
      ['Lỗi vừa', 'Thiên võng (giờ can Quý), phản ngâm có che, can giờ khắc cửa Khai khi mở hàng, triệt lộ và tuần không khi xuất hành, bàn đổi giữa giờ.', 'BG, PK6, HK34, TCX'],
      ['Được cộng', 'Can ngày vượng hoặc tướng theo tháng, ngày giờ hợp tuổi, Thiên phụ thời.', 'HK34, TCX, PK6']])],
    ['Hướng bị loại hoặc bị hạ', bang(0, [
      ['Loại hướng', 'Thanh Long đào tẩu (Ất trên Tân), Bạch Hổ xương cuồng (Tân trên Ất), Đằng Xà yêu kiều (Quý trên Đinh), Chu Tước đầu giang (Đinh trên Quý).', 'BG, PK6, CQ4'],
      ['Lỗi nặng', 'Bạch nhập Huỳnh, Huỳnh nhập Bạch, đại cách, tiểu cách, hình cách, phục cung, phi cung, phục can, phi can, kích hình, kỳ nhập mộ, cửa bức; hướng không vong khi xuất hành; cung tọa không vong hoặc gặp Bạch Hổ, Đằng Xà, Huyền Vũ.', 'BG, PK2, PK6, TCX'],
      ['Lỗi vừa', 'Không vong với việc khác, Câu Trận hoặc Bạch Hổ, Canh trên can giờ, tháng, năm.', 'BG, PK6'],
      ['Lỗi nhẹ', 'Cung chế cửa, cửa trái mùa, thần xấu còn lại.', 'BG, PK6']])],
    ['Cách tốt', '<p>Cách tốt chỉ được tính khi hướng đó không phạm mộ, hình, bức (PK6). Dạng nhiều sách cùng nhận được 6 điểm, hợp việc được 10; dị bản của một sách được 3 hoặc 5 và không đủ để lên Thượng cát.</p>' + bang(0, Object.entries(K.mota7).map(([a, b]) => [a, b + '.'])) +
      '<p>Vân độn, Hổ độn và một dạng Tam kỳ đắc sử đều dùng Ất trên Tân, cũng là Thanh Long đào tẩu. App theo Bảo Giám: loại hướng đó, chỉ ghi tên cách để biết.</p>'],
    ['Chỗ app diễn giải cho Hà Đồ', '<p>Sách viết luật cho Lạc Thư. Khi chọn Hà Đồ, app chuyển luật như sau. Đây là diễn giải của app, không có sách nào đã đọc xác nhận.</p>' + bang(0, [
      ['Mộ và kích hình', 'Tính theo địa chi, không theo số cung. Ất mộ ở Mùi nên rơi cung 4 (Tây Nam), Bính ở Tuất cung 6, Đinh ở Sửu cung 8. Kích hình khớp bảng sẵn có của bot.'],
      ['Cửa bức', 'Dùng ngũ hành cửa và cung của hệ Hà Đồ trong bot: Khai Thủy, Sinh Mộc, Đỗ Hỏa, Tử Kim; cung 2 Thổ, cung 4 Kim, cung 8 Mộc. Vì vậy hướng bị bức khác Lạc Thư.'],
      ['Phong, Long, Vân, Hổ độn', 'Giữ theo tên quái: Tốn 4, Khảm 1, Khôn 2, Cấn 8.'],
      ['Phản ngâm', 'Lấy cung đối của hệ đang chọn.'],
      ['Bát tiết tam kỳ', 'Phi theo số cung như sách rồi đọc hướng theo hệ đang chọn.'],
      ['Hành của sao', 'Lạc Thư dùng hành của sách (Phụ Mộc, Nhậm Thổ). Hà Đồ giữ hành của bot (Phụ Thổ, Nhậm Thủy). Chỉ ảnh hưởng 2 điểm.']])],
    ['Khác với cách cục của bot luận quẻ', '<p>Phần chọn ngày dùng định nghĩa của sách. Nhãn của bot vẫn hiện trong bàn chi tiết để đối chiếu, không tính điểm. File gốc của bot giữ nguyên.</p>' + bang(0, [
      ['Thiên, Địa, Nhân độn', 'Bot xét cửa với thần và sao. Sách xét cửa với kỳ và can địa bàn.'],
      ['Hưu trá', 'Bot chỉ cần kỳ và cửa tốt. Sách cần thêm Lục Hợp.'],
      ['Phong độn, Vân độn', 'Bot xét Lục Hợp với cửa Khai, Sinh. Sách xét Ất với cửa tốt.'],
      ['Long, Hổ, Quỷ, Thần độn', 'Điều kiện khác hẳn; bot xếp Hổ độn, Quỷ độn là xấu, sách xếp tốt.'],
      ['Tam kỳ đắc sử', 'Bot chỉ cần kỳ gặp cửa tốt. Sách cần đúng can địa bàn, hoặc cửa là trực sử.'],
      ['Lục nghi kích hình', 'Bot xét can địa bàn. Sách xét trực phù trên thiên bàn.'],
      ['Ngũ bất ngộ', 'Bot tính mọi can giờ khắc can ngày. Sách chỉ tính khi cùng âm dương.'],
      ['Phục ngâm, phản ngâm', 'Bot xét từng cung khi cả sao lẫn cửa cùng phục hoặc phản. Sách xét cả giờ, chỉ cần sao hoặc cửa.']])],
    ['Quy ước đã dùng', bang(0, [
      ['Đổi ngày', 'Lúc 23 giờ, như bot xem ngày và app Đại Quái.'],
      ['Giờ', 'Giờ đồng hồ Việt Nam. Giờ mặt trời thật là lựa chọn ở mục Nâng cao.'],
      ['Có cửa mà không có kỳ', 'Vẫn nhận, xếp hạng dưới.'],
      ['Tuổi', 'Chỉ lấy năm sinh âm lịch. Tọa chỉ xét với việc tại chỗ.'],
      ['Bàn ngày', 'Chưa dùng vì hai nguồn trái nhau về nhịp đổi cửa.'],
      ['Trí nhuận có đặt nhuận', 'Đặt nhuận sau Mang Chủng hoặc Đại Tuyết khi phù đầu vượt trước tiết từ 9 ngày. Với ngưỡng này, trong năm có lúc phù đầu vượt tới 13 ngày, trong khi Bảo Giám nói không quá 10.']])],
    ['Đã kiểm và chưa kiểm được', bang(0, [
      ['Đã kiểm', 'Lạc Thư, Chuyển Bàn, Âm Dương Khôn: khớp 9 bàn có ngày giờ thật của Trương Chí Xuân và 11 ví dụ của Bảo Giám. Khi chọn sách bổ hoặc Triết Bổ Pháp, bàn của app giống hệt bot luận quẻ ở cả 16 tổ hợp.'],
      ['Số cục có đặt nhuận', 'Khớp 8 trên 9 bàn của Trương Chí Xuân. Bàn ngày 15/4/2004 chỉ khớp khi tính sách bổ.'],
      ['Khác sách', 'Phi Toàn Bàn bỏ qua cung 5, còn Pháp Khiếu cho phi đủ chín cung. So các cách theo can với bảng 60 giờ của cục Dương 1 (Lạc Thư, Âm Dương Khôn): 32 giờ ra khác bảng.', 'PK7'],
      ['Chưa có sách kiểm chứng', 'Hà Đồ và Dương Cấn - Âm Khôn. App chỉ kiểm được rằng bàn đúng quy tắc của bot.'],
      ['Không ai chứng minh được', 'Hiệu quả thực tế của giờ được chọn. Ví dụ ứng nghiệm trong sách là lời người viết.']])],
    ['Nguồn', bang(0, [
      ['BG', 'Ngự Định Kỳ Môn Bảo Giám, quyển 1.'], ['PK', 'Kỳ Môn Pháp Khiếu, quyển 2, 6, 7.'], ['CQ', 'Kỳ Môn Chỉ Quy, quyển 3, 4, 36; quyển 35 đọc tóm tắt.'], ['HK', 'Hiệp Kỷ Biện Phương Thư, quyển 8, 33, 34.'], ['TCX', 'Trương Chí Xuân, bài giảng về Kỳ Môn và trạch cát.']]) + '<p>Số đi sau ký hiệu là số quyển. Các sách đều đọc qua bản gõ lại trên mạng, chưa đối chiếu bản giấy.</p>']
  ];
}(typeof globalThis !== 'undefined' ? globalThis : this));
