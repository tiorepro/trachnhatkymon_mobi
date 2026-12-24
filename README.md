# TRẠCH NHẬT KỲ MÔN - TIEN.TQN

Chọn ngày, giờ và hướng theo Kỳ Môn Độn Giáp. Trang tĩnh, không cần máy chủ, không cần cài đặt: mở `index.html` hoặc đặt cả thư mục lên GitHub Pages là chạy.

## Các trang

- **Chọn giờ**: chọn việc, khoảng ngày (tối đa 1 năm), tuổi, hướng hoặc tọa; app quét mọi giờ, xếp hạng và chỉ hướng. Mở từng giờ để xem la bàn, bàn chín cung, lý do và nguồn.
- **Xem ngày**: 12 giờ x 8 hướng của một ngày.
- **Lập bàn**: bàn của một thời điểm bất kỳ.
- **Luật**: toàn bộ quy ước, điều kiện, chỗ diễn giải và chỗ chưa kiểm được.

## Các file

| File | Việc |
|---|---|
| `vendor/KyMonEngine.js` | Bộ an bàn của bot luận quẻ. Có ghi chú `[TRẠCH NHẬT]` ở mỗi chỗ khác bản gốc: nhận cục từ ngoài, cách an `phi9`, hành cung và hành sao của Hà Đồ. Vị trí sao, cửa, thần, can vẫn giống hệt bản gốc |
| `vendor/KyMonCachCuc.js` | Cách cục của bot luận quẻ, giữ nguyên, chỉ để đối chiếu |
| `vendor/3meta.js` | Thư viện lịch (MIT) |
| `km-lich.js` | Tiết khí giờ Việt Nam, trí nhuận theo sách, âm lịch Việt Nam, giờ mặt trời |
| `km-luat.js` | Luật chọn ngày, giờ, hướng |
| `km-noidung.js` | Chữ của trang Luật |
| `km-locngay.js` | Lọc ngày bằng kết quả của bot xem ngày rồi mới chọn giờ. Soạn sẵn cho bot Telegram, trang chưa nạp file này |
| `app.js`, `style.css`, `index.html` | Giao diện |
| `tests/` | Kiểm thử, không cần khi chạy trang |

`km-lich.js` và `km-luat.js` không đụng tới giao diện, nên khi chuyển sang bot Telegram dùng lại nguyên hai file này.

```js
const gio = KMLich.gioTrongNgay(KMLich.msNgay(2026, 12, 24))[5];            // giờ Tỵ
const chon = { heThong: 'hado', diCung: 'chuyen', anCuc: 'trinhuan', kyCung: 'khon' };
const kq = KMLuat.xetMotGio(gio, chon, { viec: 'xuathanh', tuoi: [1993], huong: null, toa: null });
```

## Bốn mục chọn

| Mục | Giá trị |
|---|---|
| Hệ Thống | `hado` Hà Đồ Cửu Cung, `lacthu` Lạc Thư Cửu Cung |
| Cách An | `chuyen` Chuyển Bàn (mặc định), `phi` Phi Toàn Bàn (8 cung), như bot, `phi9` Phi Toàn Bàn (9 cung), theo Pháp Khiếu |
| Định Cục | `trietbo` Triết Bổ Pháp (gần với Mao Sơn), `trinhuan` Trí Nhuận Pháp (Có đặt nhuận), `phudau` Trí Nhuận Pháp (Sách bổ) |
| Ký Khôn | `khon` Âm Dương Khôn, `can_khon` Dương Cấn - Âm Khôn |

Trên trang, chọn `chuyen` thì Ký Khôn tự về `khon`, chọn `phi9` thì tự về `can_khon` với Lạc Thư, `khon` với Hà Đồ (`KMLuat.capKy(heThong, diCung)`); đang ở `phi9` mà đổi Hệ Thống thì cũng tự đổi; chọn lệch cặp vẫn được nhưng có cảnh báo. `phi` không có cặp riêng. Phép tính không tự đổi lựa chọn nào.

Trang mặc định chọn `trinhuan`, có siêu thần và đặt nhuận như sách. Bot luận quẻ có hai cách còn lại: `phudau` là mục Trí Nhuận Pháp của bot, `trietbo` là mục Triết Bổ Pháp. Năm 2027, có đặt nhuận và sách bổ ra cục khác nhau ở 196 trên 365 ngày (lấy lúc 12 giờ).

## Phương kỵ và sao hung (từ 1.7.0)

- `KMLuat.sonKy(chiNăm, chiTháng)` trả về các sơn phạm Tam sát của năm, Tuế phá, Nguyệt phá (Hiệp Kỷ Biện Phương Thư quyển 34). Chỉ xét cho `dongtho`, `nhaptrach`, `antang`. Có tọa thì xét đúng sơn tọa; không có tọa thì loại phương phạm ở chính giữa, còn phương chỉ phạm sơn bên thì trừ điểm và báo sơn cần tránh.
- Thiên Bồng, Thiên Nhuế, Thiên Anh, Thiên Trụ bị trừ khi mạnh theo tháng (Ngự Định Kỳ Môn Bảo Giám quyển 1), không được cộng điểm.
- Giờ và ngày tương hình là lỗi nhẹ (Hiệp Kỷ quyển 34).

Mức trừ điểm và cách chia theo phương do app đặt, xem mục Nguồn trong trang Luật.

## Thêm ở 1.8.5

Hạng và điểm giữ nguyên như 1.8.4.

- `KMLuat.dongThuanCuc(gio, chon, tc, huong, hangNay)` trả về `''`, `'cung'` (đồng thuận, cùng cục) hoặc `'khac'` (đồng thuận, khác cục). `hangNay` là hạng đã biết theo `chon`, không bắt buộc, chỉ để tính nhanh hơn.
- Nhãn có trên thẻ giờ, chi tiết giờ, phiếu chép và trang Xem ngày.
- Nút "Chỉ giờ đồng thuận" ở trang Chọn giờ, mặc định tắt và không lưu lại khi đóng trang.

## Thêm ở 1.8.4

Hạng và điểm giữ nguyên như 1.8.3.

- Số phiên bản hiện ở đầu trang, lấy từ thẻ `<meta name="version">` trong `index.html`. Khi ra bản mới thì đổi số ở thẻ này và ở các đuôi `?v=`; kiểm thử giao diện báo hỏng nếu hai nơi lệch nhau.
- Ngày bị ô "Chỉ lấy ngày có can vượng hoặc tướng" bỏ qua không còn ghi là kỵ. `KMLuat.gomNgay(lyDo, gio, tiet, boLoc)` tách hai loại: `bo`, `phan` là kỵ; `loc`, `phanLoc` là do ô lọc.
- Giờ vắt qua giao tiết mà một phần kỵ: `cat` của từng hướng (và của `xetMotGio` khi cả ngày kỵ ở phần kia) ghi khung còn dùng được `{ tu, den, kyTu, kyDen, lyDo, tiet }`, `KMLuat.cauCat(cat)` là câu giải thích. `KMLocNgay.timGio` cũng trả `cat`.
- Nhãn "Đồng thuận" trên thẻ giờ (từ 1.8.5 có hai mức).

## Thêm ở 1.8.3

- Vượng suy của ba kỳ, theo Bảo Giám quyển 1 và Thống Tông (phàm lệ, quyển 2). `Kỳ bị chế` (cung khắc kỳ) là lỗi nặng như kỳ nhập mộ và làm hỏng cách tốt; kỳ đã nhập mộ thì không trừ lần nữa. `Kỳ được mùa` cộng 3, `Kỳ trái mùa` trừ 3, chỉ xét khi cửa dùng được.
- Trần Đại cát thêm một điều kiện: mọi kỳ ở hướng đó vừa trái mùa vừa ở cung khắc nhau với nó.

## Thêm ở 1.8.2

- Ngày giao tiết xét từng giờ: `KMLuat.tietDoiThang(gio)` tìm tiết đổi tháng trong ngày, `KMLuat.gomNgay(lyDo, gio, tiet)` gom thành `{ bo, phan }`. `bo` là kỵ cả ngày, `phan` là chỉ kỵ trước hoặc sau giờ giao tiết. `KMLocNgay.timGio` trả ngày loại này trong `bo` với `motPhan: true`, các giờ dùng được vẫn nằm trong `gio`.
- Trần Đại cát: can ngày Tù, Tử, hoặc cửa vừa trái mùa vừa bị cung khắc. Lý do nằm ở `tran` của từng hướng. Nguồn: Hiệp Kỷ quyển 34, phàm lệ Bảo Giám và Thống Tông.

## Thêm ở 1.8.0

- `KMLuat.phuongKy(năm, chiTháng)`: Đại nguyệt kiến (loại), Ngũ Hoàng của năm và tháng (từ 1.8.1: loại ở `dongtho`, `nhaptrach`, `antang`; `xuathanh` chỉ cảnh báo), Thái Tuế (chỉ cảnh báo). Cảnh báo nằm trong `canhBao` của từng hướng. Phương lấy theo Lạc Thư ở cả hai hệ. Nguồn: Hiệp Kỷ quyển 34, Pháp Khiếu quyển 2.
- `KMLuat.baPhepDi(tiết, chiTháng, chiGiờ)`: thiên tam môn, địa tứ hộ, thiên mã cho `xuathanh` (Bảo Giám quyển 1, Pháp Khiếu quyển 6). Chỉ cộng khi hướng đã có cửa dùng được.
- `phi9`: trực sử đếm tới cung 5 thì cửa đứng ở cung 4 (dương) hoặc 6 (âm), không còn cung trống cửa.
- `KMLocNgay`: đọc kết quả `CR_run` của bot xem ngày (đã thử với bản 1.22.4). Bot xem ngày tính theo năm âm lịch, khoảng ngày vắt qua Tết thì chạy hai năm và đưa cả hai kết quả vào.

```js
const loc = KMLocNgay.taoBoLoc(CR_run({ viec: KMLocNgay.VIEC_BOT.dongtho, viewYear: 2027, months: null, births: [1993] }, duLieu)); // thêm 'chon' để chỉ lấy ngày bot chọn ra
const { gio, bo } = KMLocNgay.timGio({ tu, den, chon, tc: { viec: 'dongtho', tuoi: [1993], hangMin: 3 }, loc });
```

## Kiểm thử

```
sh tests/chay-het.sh        # 96 kiểm thử lịch, bàn, luật
npm i jsdom && node tests/ui-test.js   # 61 kiểm thử giao diện
```

Lạc Thư, Chuyển Bàn, Âm Dương Khôn khớp 9 bàn có ngày giờ thật và 11 ví dụ trong sách. Hà Đồ chưa có sách kiểm chứng.

`phi` bỏ qua cung 5 như bot nên khác bảng của Pháp Khiếu. `phi9` dựng theo Pháp Khiếu: sao và can bay đủ chín cung, tám cửa bay bỏ cung 5, thần xoay vòng ngoài. Đã dò với đủ 18 bảng 60 giờ, chép tay ở `tests/bang-phap-khieu.js`; muốn khớp bảng thì chọn `lacthu` và `can_khon`. Trang Luật ghi rõ chỗ nào là diễn giải.
