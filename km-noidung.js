// km-noidung.js - Nội dung trang Luật: quy ước, thang hạng, luật từng việc, điều kỵ, cách tốt, chỗ diễn giải.
(function (root) {
  'use strict';
  const K = root.KMLuat;
  const bang = (dau, dong) => `<ul>${dong.map(d => `<li><b>${d[0]}</b><br>${d[1]}${d[2] ? ` <em>${d[2]}</em>` : ''}</li>`).join('')}</ul>`;
  const THAY = 'Từ kinh nghiệm và kiến thức riêng của Thầy', DG = 'App diễn giải';
  root.KMNoiDung = [
    ['App chọn giờ thế nào', `<p>Kỳ Môn chủ yếu chọn giờ và hướng, còn ngày phải tốt trước. App đi theo thứ tự đó: loại ngày xấu, loại giờ xấu, lập bàn cho từng giờ còn lại, rồi xét cả tám hướng.</p>
      <p>Mỗi hướng cần có cửa hợp việc. Có thêm kỳ (Ất, Bính, Đinh) và cách tốt thì lên hạng. Phạm điều kỵ thì xuống hạng hoặc bị loại.</p>` + bang(0, [
      ['Thượng cát', 'Cửa chính của việc, có kỳ, có cách tốt, không lỗi nặng hay vừa, và can ngày, cửa, kỳ không suy (xem Trần Đại cát ở mục Hướng).'],
      ['Đại cát', 'Cửa chính, có kỳ hoặc có cách tốt; nhiều nhất một lỗi vừa. Cửa phụ thì phải có cả hai.'],
      ['Khá', 'Cửa chính mà không có kỳ, hoặc cửa phụ có kỳ; nhiều nhất hai lỗi vừa.'],
      ['Tạm dùng', 'Có một lỗi nặng, hoặc ba lỗi vừa trở lên, hoặc chỉ có cửa phụ.'],
      ['Không dùng', 'Phạm điều cấm, sai cửa, hoặc có từ hai lỗi nặng.']]) +
      '<p>Điểm 0 đến 100 chỉ để xếp thứ tự trong cùng hạng: cửa chính 45, cửa phụ 32, kỳ 15, cách tốt tối đa 20, thần và sao mỗi thứ 5; lỗi nặng trừ 20, lỗi vừa trừ 8, lỗi nhẹ trừ 3. Các con số này do app đặt, sách không cho điểm.</p>'],
    ['Bốn mục chọn', bang(0, [
      ['Hệ Thống', 'Hà Đồ hoặc Lạc Thư. Đổi hệ là đổi vị trí cung, hướng la bàn, cửa gốc, sao gốc và ngũ hành của cửa. Hướng app chỉ ra luôn lấy theo hệ đang chọn.'],
      ['Cách An: Chuyển Bàn', 'Mặc định. Sao và cửa xoay theo vòng ngoài, cung giữa gửi đi theo Ký Khôn.'],
      ['Cách An: Phi Toàn Bàn (8 cung)', 'Đúng cách phi của bot luận quẻ: sao, cửa, thần phi theo số cung và bỏ qua cung 5. Giờ nào trực sử rơi trung cung thì cửa đóng và app không chọn giờ đó.'],
      ['Cách An: Phi Toàn Bàn (9 cung)', 'Theo Pháp Khiếu. Sao và can bay đủ chín cung, Thiên Cầm bay như một sao thật, cung giữa có can và sao riêng. Tám cửa bay theo số cung, không vào cung 5; trực sử đếm tới cung 5 thì cửa đứng ở cung 4 khi dương độn, cung 6 khi âm độn. Tám thần vẫn xoay vòng ngoài từ cung trực phù, dương thuận, âm nghịch. Ký Khôn chỉ dùng khi tuần thủ hoặc trực phù ở cung 5. Phản ngâm xét riêng từng cung.', 'PK2, PK7, PK8'],
      ['Định Cục: Triết Bổ Pháp (gần với Mao Sơn)', 'Đếm ngày từ hôm giao tiết: 5 ngày đầu thượng nguyên, 5 ngày sau trung nguyên, còn lại hạ nguyên. Khác phép Mao Sơn ở chỗ đếm theo ngày chứ không theo đúng giờ giao tiết. Mục Triết Bổ Pháp của bot luận quẻ là cách này.'],
      ['Định Cục: Trí Nhuận Pháp (Có đặt nhuận)', 'Mặc định của trang này, theo Bảo Giám. Cục đổi theo phù đầu, nên có thể vào tiết sớm (siêu thần) hoặc muộn (tiếp khí); vượt nhiều thì đặt nhuận. Vì vậy có ngày ra cục khác bot luận quẻ.'],
      ['Định Cục: Trí Nhuận Pháp (Sách bổ)', 'Lấy tiết khí thật và nguyên theo phù đầu. Các sách gọi phép này là sách bổ (拆補). Mục Trí Nhuận Pháp của bot luận quẻ là cách này.'],
      ['Ký Khôn', 'Can và sao ở cung giữa gửi về Khôn 2 cho cả hai độn, hoặc dương độn gửi Cấn 8, âm độn gửi Khôn 2.'],
      ['Cặp Cách An và Ký Khôn', 'Chọn Chuyển Bàn thì Ký Khôn tự về Âm Dương Khôn, theo Bảo Giám và Trương Chí Xuân. Chọn Phi Toàn Bàn (9 cung) thì tùy hệ: Lạc Thư tự về Dương Cấn - Âm Khôn, theo bảng của Pháp Khiếu; Hà Đồ tự về Âm Dương Khôn, là quy ước riêng của hệ Hà Đồ. Vẫn chọn lệch cặp được, khi đó app hiện cảnh báo. Phi Toàn Bàn (8 cung) không có cặp riêng nên giữ nguyên ô Ký Khôn.', 'BG, TCX, PK7, PK8']])],
    ['Nhãn Đồng thuận', '<p>Giờ có nhãn “Đồng thuận” khi Trí Nhuận Pháp (Có đặt nhuận) và Trí Nhuận Pháp (Sách bổ) cùng cho hướng đó từ hạng Khá trở lên, giữ nguyên Hệ Thống, Cách An và Ký Khôn bạn đang chọn. Nhãn có hai mức.</p>' + bang(0, [
      ['Đồng thuận (cùng cục)', 'Hai cách ra cùng độn (âm hoặc dương) và cùng số cục, tức cùng một bàn. Đồng ý là đương nhiên, không phải thêm một bằng chứng tốt.'],
      ['Đồng thuận (khác cục)', 'Hai cách ra hai bàn khác nhau mà vẫn cùng cho hướng đó từ hạng Khá. Kết quả ít phụ thuộc vào việc chọn cách định cục nào.'],
      ['Nhãn xét hướng nào', 'Trên thẻ giờ là hướng ghi ở thẻ. Trong chi tiết giờ, phiếu chép và trang Xem ngày là đúng hướng đang mở. Có nhập tọa hoặc hướng thì mọi cung bắt buộc đều phải đạt.'],
      ['Nút “Chỉ giờ đồng thuận”', 'Mặc định tắt. Bật lên thì trang Chọn giờ chỉ hiện giờ có nhãn; số đếm và lịch tính lại theo các giờ còn hiện. Giờ bị ẩn không phải giờ xấu, chỉ là hai cách chưa cùng đồng ý.']]) + '<p>Nhãn không đổi hạng hay điểm. Muốn so rộng hơn, mở thẻ giờ rồi chọn “So 36 cách lập bàn”.</p><p><em>App tự đặt</em></p>'],
    ['Cửa và sao cho từng việc', bang(0, K.VIEC.map(v => [v.ten, `Cửa chính: ${v.cua.join(', ')}${v.phu.length ? '. Cửa phụ: ' + v.phu.join(', ') : ''}${v.sao.length ? '. Sao: ' + v.sao.join(', ') : ''}${v.cach.length ? '. Cách hợp việc: ' + v.cach.join(', ') : ''}. ${v.ghi}`, v.nguon]))],
    ['Ngày và giờ bị loại hoặc bị hạ', bang(0, [
      ['Loại ngày', 'Ngày phá tháng, ngày tứ phế, ngày xung tuổi; ngày xung năm với việc lớn.', 'HK33, HK34, TCX'],
      ['Ngày giao tiết', 'Tháng đổi đúng giờ phút giao tiết, nên ngày đó có thể chỉ kỵ một phần. App xét từng giờ và ghi kỵ trước hay sau mấy giờ; chỉ bỏ cả ngày khi mọi giờ đều kỵ.', DG],
      ['Giờ vắt qua giao tiết', 'Khi mốc giao tiết rơi vào giữa một giờ và một phần của giờ đó kỵ, app chỉ ghi khung còn dùng được, ví dụ 15:00 đến 16:08, và nói rõ phần kia kỵ vì điều gì. Phần kia kỵ khi cả ngày thành kỵ, hoặc khi phương, tọa phạm kỵ của tháng hay năm ở phần đó. Hạng và điểm vẫn tính theo bàn ở giữa giờ. Nếu chính phần chứa mốc giữa giờ bị kỵ thì app bỏ cả giờ.', DG],
      ['Ô “Chỉ lấy ngày có can vượng hoặc tướng”', 'Đây là ô lọc do bạn chọn. Ngày bị lọc ghi chữ “lọc” trên lịch, không phải ngày kỵ.', DG],
      ['Loại giờ', 'Ngũ bất ngộ (riêng an táng chỉ hạ), can giờ nhập mộ, giờ phá ngày, giờ xung tuổi.', 'BG, PK2, PK6, CQ4, HK34'],
      ['Lỗi nặng', 'Phục ngâm, phản ngâm khi không có kỳ và cửa che, giờ Kỷ Sửu, giờ xung tháng hoặc năm với việc lớn.', 'BG, PK6, CQ4, HK34'],
      ['Lỗi nhẹ', 'Giờ và ngày tương hình.', 'HK34'],
      ['Lỗi vừa', 'Thiên võng (giờ can Quý), phản ngâm có che, can giờ khắc cửa Khai khi mở hàng, triệt lộ và tuần không khi xuất hành, bàn đổi giữa giờ.', 'BG, PK6, HK34, TCX'],
      ['Được cộng', 'Can ngày vượng hoặc tướng theo tháng, ngày giờ hợp tuổi, Thiên phụ thời.', 'HK34, TCX, PK6']])],
    ['Hướng bị loại hoặc bị hạ', bang(0, [
      ['Phương kỵ bị loại khi động thổ, nhập trạch, an táng', 'Tam sát của năm (năm Dần Ngọ Tuất ở Bắc, Thân Tý Thìn ở Nam, Tỵ Dậu Sửu ở Đông, Hợi Mão Mùi ở Tây, mỗi năm chiếm năm sơn), Tuế phá và Nguyệt phá (sơn đối với chi năm, chi tháng). Có nhập tọa thì xét đúng sơn tọa, phạm là loại. Không nhập tọa thì loại phương nào phạm ở chính giữa; phương chỉ phạm ở sơn bên thì vẫn dùng được, trừ 3 điểm và app báo sơn cần tránh. Cách chia theo phương là app diễn giải. Chưa xét Tam sát của tháng.', 'HK34'],
      ['Đại nguyệt kiến', 'Cũng bị loại trong ba việc đó. Tháng Dần khởi ở cung 8 với năm Tý Ngọ Mão Dậu, cung 5 với năm Thìn Tuất Sửu Mùi, cung 2 với năm Dần Thân Tỵ Hợi, rồi mỗi tháng lùi một cung. Phạm ở phương, ở tọa hay ở hướng nhà đều loại. Vào cung giữa thì không phương nào phạm, app chỉ nhắc tránh động thổ ở giữa nhà. HK34 ghi hai ý trái nhau: sách Tông Kính cấm hẳn, còn người soạn nói chỉ cấm hẳn khi nó về đúng chỗ của tháng, chồng Mậu Kỷ hoặc Ngũ Hoàng, hoặc vào giữa. App theo ý cấm hẳn.', 'HK34'],
      ['Ngũ Hoàng của năm và của tháng', 'Phương có Ngũ Hoàng bị loại khi động thổ, nhập trạch, an táng; xuất hành thì chỉ cảnh báo. Có nhập tọa thì tọa nằm ở phương đó cũng loại, chỗ này là app diễn giải. Ngũ Hoàng vào cung giữa thì không phương nào phạm. PK2 mục 28 dặn tránh dù phương có kỳ môn; BG hiểu câu “du tam tị ngũ” là sinh khí, tử khí chứ không phải Ngũ Hoàng. Thầy chọn theo Pháp Khiếu ở ba việc này.', 'PK2, BG'],
      ['Thái Tuế, chỉ cảnh báo', 'Sơn của chi năm: cho đặt tọa, không cho hướng về, không phá dỡ hay đào ở đó. Không trừ điểm, mức này là Thầy chọn.', 'HK34'],
      ['Phương của Đại nguyệt kiến và Ngũ Hoàng khi chọn Hà Đồ', 'Vẫn lấy theo Lạc Thư ở cả hai hệ, vì các tháng HK34 nói Đại nguyệt kiến về đúng chỗ chỉ khớp với phương của Lạc Thư.', DG],
      ['Loại hướng', 'Thanh Long đào tẩu (Ất trên Tân), Bạch Hổ xương cuồng (Tân trên Ất), Đằng Xà yêu kiều (Quý trên Đinh), Chu Tước đầu giang (Đinh trên Quý).', 'BG, PK6, CQ4'],
      ['Lỗi nặng', 'Bạch nhập Huỳnh, Huỳnh nhập Bạch, đại cách, tiểu cách, hình cách, phục cung, phi cung, phục can, phi can, kích hình, kỳ nhập mộ, kỳ bị chế, cửa bức; hướng không vong khi xuất hành; cung tọa không vong hoặc gặp Bạch Hổ, Đằng Xà, Huyền Vũ.', 'BG, PK2, PK6, TCX'],
      ['Trần Đại cát', 'Giờ đủ điều kiện Thượng cát vẫn dừng ở Đại cát khi can ngày Tù hoặc Tử theo tháng, hoặc khi cửa vừa trái mùa vừa bị cung khắc, hoặc khi kỳ vừa trái mùa vừa ở cung không hợp hành. HK34 đòi ngày vượng tướng. Phàm lệ của BG và TT nói chọn giờ thì vượng suy là quan trọng nhất: cửa Khai thuộc Kim, gặp mùa xuân, mùa hạ mà lại đến cung Mộc, Hỏa thì không thể coi là tốt, tám cửa đều vậy, ba kỳ cũng vậy. Mức trần của ngày và cửa là Thầy chọn; app áp cùng mức cho kỳ.', 'HK34, BG, TT'],
      ['Kỳ bị chế', 'Kỳ đến cung khắc nó: Ất (Mộc) đến cung Kim, Bính và Đinh (Hỏa) đến cung Thủy. Với Lạc Thư là Ất ở Càn 6, Đoài 7, Bính Đinh ở Khảm 1, đúng như sách ghi. Với Hà Đồ, xét theo hành chính của cung thì Ất kỵ Tây Bắc, Tây, Tây Nam, còn Bính Đinh kỵ Bắc; chỗ này là app diễn giải. BG viết kỳ bị chế thì xem như kỳ nhập mộ, nên app tính là lỗi nặng và không cộng cách tốt. Kỳ đã nhập mộ thì không trừ lần nữa.', 'BG, TT'],
      ['Kỳ được mùa, trái mùa', 'Xét như cửa. Ất (Mộc) được mùa ở tháng Hợi, Tý, Dần, Mão; trái mùa ở tháng Thân, Dậu, Thìn, Tuất, Sửu, Mùi. Bính và Đinh (Hỏa) được mùa ở tháng Dần, Mão, Tỵ, Ngọ; trái mùa ở tháng Hợi, Tý, Thân, Dậu. Được mùa cộng 3, trái mùa trừ 3, còn lại không tính. Có hai kỳ thì một kỳ được mùa là đủ. Sách chỉ nói ba kỳ xét như cửa; bảng tháng do app suy từ ví dụ cửa Khai của sách, mức điểm do app đặt.', 'BG, TT'],
      ['Ất ở cung Thổ', 'Hai chỗ của sách không khớp nhau. Theo phàm lệ thì kỳ khắc cung cũng là yếu, như cửa Khai đến cung Mộc. Nhưng bảng ba kỳ đến tám cung của TT lại coi Ất đến Cấn 8 là tốt (ngọc thố lên mây xanh). App theo phàm lệ, và chỉ dùng để đặt trần khi Ất còn trái mùa, không trừ điểm riêng.', 'BG, TT'],
      ['Ất nhập mộ ở cung nào', 'App lấy Ất đến cung có Mùi là mộ. Có dị bản: bài Yên Ba Điếu Tẩu Ca chép trong BG kể thêm Ất đến cung 6 (Càn), còn mục giải thích kỳ mộ của chính BG và của TT chỉ ghi cung 2 (Khôn). App giữ cách tính theo Mùi; ở phương Càn thì chỉ tránh sơn Tuất theo PK2.', 'BG, TT, PK2'],
      ['Sao hung lúc mạnh', 'Thiên Bồng, Thiên Nhuế mạnh theo tháng là lỗi vừa, Thiên Anh, Thiên Trụ là lỗi nhẹ. Sao mạnh khi tháng cùng hành với sao hoặc được sao sinh. Sao yếu thì hết hung nên không trừ. PK6 cho dùng Bồng, Nhuế khi an táng và Nhuế khi chữa bệnh nếu có kỳ và cửa, nên hai trường hợp đó chỉ ghi chú. Mức vừa, nhẹ do app đặt; riêng BG nói Bồng lúc mạnh thì tuyệt đối không dùng.', 'BG, PK6'],
      ['Lỗi vừa', 'Không vong với việc khác, Câu Trận hoặc Bạch Hổ, Canh trên can giờ, tháng, năm.', 'BG, PK6'],
      ['Lỗi nhẹ', 'Cung chế cửa, cửa trái mùa, kỳ trái mùa, thần xấu còn lại.', 'BG, TT, PK6']])],
    ['Ba phép chọn hướng khi xuất hành', '<p>Sách dùng ba phép này lúc gấp, không kịp chọn cửa; gặp thêm kỳ môn thì càng tốt. Trang này chọn giờ từ trước, nên chỉ cộng điểm khi hướng đã có cửa dùng được, không dùng để cứu hướng có cửa xấu.</p>' + bang(0, [
      ['Thiên tam môn', 'Đặt nguyệt tướng lên chi giờ rồi đếm thuận, xem Mão, Mùi, Dậu rơi vào phương nào. Cộng 3 điểm và chỉ đúng sơn nên đi. Nguyệt tướng đổi ở trung khí: Vũ Thủy là Hợi, Xuân Phân là Tuất, lùi dần tới Đại Hàn là Tý.', 'BG, PK6'],
      ['Địa tứ hộ', 'Đặt chi tháng (Kiến) lên chi giờ rồi đếm thuận, lấy bốn phương Trừ, Định, Nguy, Khai. Cộng 3 điểm.', 'BG, PK6'],
      ['Thiên mã', 'Phương mà Mão rơi tới trong phép thiên tam môn. Cộng 2 điểm, gặp không vong thì không cộng. Khác với Dịch mã ghi trên bàn.', 'BG, PK6']]) + '<p>Mức cộng do app đặt.</p>'],
    ['Cách tốt', '<p>Cách tốt chỉ được tính khi hướng đó không phạm mộ, hình, bức (PK6), và kỳ không bị cung khắc (BG). Dạng nhiều sách cùng nhận được 6 điểm, hợp việc được 10; dị bản của một sách được 3 hoặc 5 và không đủ để lên Thượng cát.</p>' + bang(0, Object.entries(K.mota7).map(([a, b]) => [a, b + '.'])) +
      '<p>Vân độn, Hổ độn và một dạng Tam kỳ đắc sử đều dùng Ất trên Tân, cũng là Thanh Long đào tẩu. App theo Bảo Giám: loại hướng đó, chỉ ghi tên cách để biết.</p>'],
    ['Hệ Hà Đồ: phần của Thầy và phần app diễn giải', '<p>Hà Đồ là hệ riêng của Thầy, song song với Lạc Thư. Sách chỉ viết luật cho Lạc Thư, nên không có sách nào để đối chiếu phần này.</p><p><b>Quy ước của Thầy</b></p>' + bang(0, [
      ['Phương và hành của cung', 'Khảm 1 Bắc, Dương Thủy. Khôn 2 Đông Nam, Âm Hỏa đới Thổ. Chấn 3 Đông, Dương Mộc. Tốn 4 Tây Nam, Âm Kim. Càn 6 Tây Bắc, Âm Kim đới Thủy. Ly 7 Nam, Dương Hỏa. Cấn 8 Đông Bắc, Âm Mộc. Đoài 9 Tây, Dương Kim.', THAY],
      ['Hành chính và hành đới', 'Xét khắc theo hành chính, tức Khôn là Thổ, Càn là Kim; hành còn lại chỉ ghi kèm.', THAY],
      ['Hành của cửa', 'Theo cặp số Hà Đồ: Hưu, Khai Thủy; Cảnh, Đỗ Hỏa; Thương, Sinh Mộc; Kinh, Tử Kim.', THAY],
      ['Ký Khôn khi chọn Phi Toàn Bàn (9 cung)', 'Đi cùng Âm Dương Khôn. Lý do app nêu: Cấn 8 của Hà Đồ thuộc Mộc, chỉ Khôn 2 thuộc Thổ.', THAY + ', Thầy chọn theo gợi ý của app']]) + '<p><b>App tự diễn giải để dùng luật của sách</b></p>' + bang(0, [
      ['Mộ và kích hình', 'Tính theo địa chi, không theo số cung. Ất mộ ở Mùi nên rơi cung 4 (Tây Nam), Bính ở Tuất cung 6, Đinh ở Sửu cung 8. Kích hình khớp bảng sẵn có của bot.', DG],
      ['Phong, Long, Vân, Hổ độn', 'Giữ theo tên quái: Tốn 4, Khảm 1, Khôn 2, Cấn 8.', DG],
      ['Phản ngâm', 'Lấy cung đối của hệ đang chọn.', DG],
      ['Bát tiết tam kỳ', 'Khởi ở cung cùng phương với sách (Hạ Chí khởi ở Nam, là Ly 7), rồi phi theo số cung Hà Đồ.', DG],
      ['Hành của sao', 'Bảo Giám nói chín sao lấy hành theo quái của cung gốc, nên Hà Đồ lấy theo cung gốc Hà Đồ: Bồng Thủy, Nhuế Thổ, Xung Mộc, Phụ Kim, Cầm Thổ, Tâm Kim, Anh Hỏa, Nhậm Mộc, Trụ Kim. Lạc Thư dùng hành của sách (Phụ Mộc, Nhậm Thổ). Dùng để xét sao mạnh yếu theo tháng.', DG + ', cách lấy hành theo BG']])],
    ['Chỗ app diễn giải cho Phi Toàn Bàn (9 cung)', '<p>Pháp Khiếu cho sẵn bảng 60 giờ nhưng không vẽ đủ từng bàn. App dựng quy tắc từ lời sách rồi dò ngược với bảng. Những chỗ dưới đây là cách hiểu khớp bảng nhất, chưa phải lời sách nói thẳng.</p>' + bang(0, [
      ['Trực sử đếm tới cung 5', 'Cửa trực sử đứng ở cung 4 khi dương độn, cung 6 khi âm độn, bảy cửa kia bay tiếp. Sách không nói thẳng, nhưng khớp cả 29 giờ loại này mà bảng có ghi cửa phục hoặc cửa phản. Từ bản 1.7.0 về trước app để cửa đứng ở giữa và bỏ trống một cung, nay đã sửa.', 'PK7, PK8'],
      ['Tuần thủ ở cung 5', 'Mượn cửa của cung ký. Giờ nào trực sử lại về cung 5 thì tám cửa ở nguyên chỗ, tính là phục ngâm.'],
      ['Trực phù ở cung 5', 'Tám thần khởi từ cung ký. Bảng sách ký Cấn 8 ở dương độn, Khôn 2 ở âm độn, tức mục Dương Cấn - Âm Khôn.'],
      ['Phản ngâm', 'Bảng sách ghi cửa phản theo từng cung, nên app chỉ hạ cung có cửa đứng ở cung đối với cung gốc. Sao phản cũng xét như vậy, chỗ này là app suy ra.'],
      ['Hà Đồ', 'Giữ nguyên các bước trên, chỉ thay vị trí sao, cửa và vòng xoay của hệ Hà Đồ. Cung giữa gửi về Khôn 2 ở cả hai độn, vì Cấn 8 của Hà Đồ thuộc Mộc, chỉ Khôn 2 thuộc Thổ. Không có sách nào nói cách này.']])],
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
      ['Đã kiểm', 'Lạc Thư, Chuyển Bàn, Âm Dương Khôn: khớp 9 bàn có ngày giờ thật của Trương Chí Xuân và 11 ví dụ của Bảo Giám. Khi chọn Sách bổ hoặc Triết Bổ, bàn của app giống hệt bot luận quẻ ở cả 16 tổ hợp mà bot có.'],
      ['Số cục có đặt nhuận', 'Khớp 8 trên 9 bàn của Trương Chí Xuân. Bàn ngày 15/4/2004 chỉ khớp khi tính sách bổ.'],
      ['Phi Toàn Bàn (9 cung)', 'Dò với đủ 18 bảng 60 giờ của Pháp Khiếu (Lạc Thư, Dương Cấn - Âm Khôn), trừ một giờ bản gõ bỏ trống (Âm 8, Ất Dậu). Ba cách trá: 444 trên 448 chỗ đúng cửa và kỳ, 445 trên 448 chỗ khớp thần. Các cách theo can: 2005 trên 2024 chỗ sách ghi đều khớp; chỗ lệch phần nhiều là chữ hoặc số in nhầm. Ngược lại có 221 chỗ app thấy mà sách không ghi. Cửa phục, cửa phản: khớp 1032 trên 1079 giờ; các giờ lệch phần lớn là lúc trực sử đếm tới cung 5, khi đó bảng thường bỏ trống.', 'PK7, PK8'],
      ['Phi Toàn Bàn (8 cung)', 'Giống hệt bot, nhưng khác bảng của Pháp Khiếu: riêng cục Dương 1 lệch 32 trên 60 giờ khi so các cách theo can.', 'PK7'],
      ['Chưa có sách kiểm chứng', 'Hà Đồ ở mọi cách an, và Dương Cấn - Âm Khôn khi dùng Chuyển Bàn. App chỉ kiểm được rằng bàn đúng quy tắc của bot.'],
      ['Không ai chứng minh được', 'Hiệu quả thực tế của giờ được chọn. Ví dụ ứng nghiệm trong sách là lời người viết.']])],
    ['Nguồn', '<p><b>Từ sách và tài liệu</b></p>' + bang(0, [
      ['BG', 'Ngự Định Kỳ Môn Bảo Giám (御定奇門寶鑑, đời Thanh), quyển 1, gồm phàm lệ, thích nghĩa và Yên Ba Điếu Tẩu Ca. Dùng cho lập bàn xoay, đặt nhuận, cách tốt xấu, cửa bức, kỳ nhập mộ, kỳ bị chế, sao mạnh yếu, sao hung, thiên tam môn, địa tứ hộ, thiên mã. Phàm lệ dặn dùng Kỳ Môn vẫn phải kiểm thêm cát hung thần sát, và chọn giờ thì vượng suy của cửa, kỳ là quan trọng nhất.'],
      ['TT', 'Kỳ Môn Độn Giáp Thống Tông (奇門遁甲統宗), đọc phàm lệ, quyển 1 và quyển 2. Dùng để đối chiếu: vượng suy khi chọn giờ, cung mộ của Ất, bảng ba kỳ đến tám cung (mục Tam kỳ hỉ nộ, quyển 2).'],
      ['PK', 'Kỳ Môn Pháp Khiếu (奇門法竅, đời Thanh). Quyển 6: cửa, sao, thần cho từng việc, điều kiện các cách, thiên tam môn, địa tứ hộ, thiên mã. Quyển 2: kỳ nhập mộ, chọn sơn, xuất hành, Ngũ Hoàng (mục 28, 50, 51). Quyển 7, 8: đủ 18 bảng 60 giờ của bàn phi. Quyển 1: đọc tóm tắt.'],
      ['CQ', 'Kỳ Môn Chỉ Quy (奇門旨歸, Chu Hạo Văn, tựa năm 1883). Quyển 3, 4: điều kiện các cách. Quyển 35: việc hợp và kỵ của tám cửa, chín sao. Quyển 36: sao theo tháng.'],
      ['HK', 'Hiệp Kỷ Biện Phương Thư (協紀辨方書, đời Thanh). Quyển 8: Bát tiết tam kỳ. Quyển 33: tuổi. Quyển 34: ngày vượng tướng, giờ phá, giờ hình, tuần không, Tam sát, Tuế phá, Nguyệt phá, Đại nguyệt kiến, Thái Tuế.'],
      ['Phương kỵ lấy từ đâu', 'Tam sát, Tuế phá, Nguyệt phá, Đại nguyệt kiến và Thái Tuế là thần sát trong HK, sách trạch nhật chung, không phải sách Kỳ Môn. App dùng vì phàm lệ của BG dặn phải kiểm thêm thần sát. Sách Kỳ Môn chỉ nói riêng về Ngũ Hoàng (PK2 mục 28). PK2 mục 58 còn nói ba kỳ đến phương thì kỵ của năm tháng đều lui; app chưa theo ý này, nên phương phạm vẫn bị loại dù có kỳ.', 'HK34, BG, PK2'],
      ['TCX', 'Trương Chí Xuân, bài giảng “Kỳ Môn và trạch cát”, bản học viên đăng năm 2007. Dùng cho tọa, thần địa bàn và 9 bàn mẫu có ngày giờ thật.']]) + '<p>Số đi sau ký hiệu là số quyển. Các sách đều đọc qua bản gõ lại trên mạng, chưa đối chiếu bản giấy.</p><p><b>Từ kiến thức của Thầy</b></p>' + bang(0, [
      [THAY, 'Hệ Hà Đồ: phương và hành của cung, hành chính và hành đới, hành của cửa, cặp Ký Khôn với Phi Toàn Bàn (9 cung). Xem mục Hệ Hà Đồ.'],
      ['Thầy chọn', 'Đại nguyệt kiến thì loại. Ngũ Hoàng thì loại khi động thổ, nhập trạch, an táng, theo Pháp Khiếu. Thái Tuế thì chỉ cảnh báo. Can ngày Tù, Tử, hoặc cửa trái mùa lại bị cung khắc, thì cao nhất là Đại cát. Ba kỳ phải xét vượng suy; cách xét thì app lấy theo BG và TT. Kỳ bị cung khắc giữ là lỗi nặng, ngang với kỳ nhập mộ như BG xếp.']]) + '<p><b>App tự đặt hoặc tự diễn giải</b></p>' + bang(0, [
      ['Điểm và hạng', 'Thang 0 đến 100, mức trừ của lỗi nặng, vừa, nhẹ và năm hạng. Sách chỉ nói tốt xấu, không cho điểm.'],
      ['Nhãn Đồng thuận và khung giờ vắt qua giao tiết', 'So kết quả của hai cách định cục, chia hai mức cùng cục và khác cục, nút “Chỉ giờ đồng thuận”, và cắt khung giờ theo mốc giao tiết. Tất cả chỉ để đọc kết quả rõ hơn, không đổi hạng hay điểm.'],
      ['Áp luật sách sang Hà Đồ', 'Mộ, kỳ bị chế, kích hình, các độn, phản ngâm, Bát tiết tam kỳ và hành của sao. Xem mục Hệ Hà Đồ.'],
      ['Phi Toàn Bàn (9 cung)', 'Các chỗ sách không nói thẳng, ghi ở mục riêng.'],
      ['Phương kỵ và xuất hành', 'Cách chia phương kỵ theo tám phương, phương Lạc Thư cho Đại nguyệt kiến và Ngũ Hoàng, mức cộng của ba phép chọn hướng đi.'],
      ['Lọc ngày theo bot xem ngày', 'Đã soạn sẵn cho lúc chuyển sang bot Telegram, trang này chưa dùng. Khi đó bot xem ngày loại ngày xấu trước, Kỳ Môn chỉ chọn giờ trong các ngày còn lại.'],
      ['Các chỗ có chữ suy luận hoặc diễn giải', 'Ví dụ cửa cho việc chữa bệnh, cách định cung của lộc, mã, quý nhân.']])]
  ];
}(typeof globalThis !== 'undefined' ? globalThis : this));
