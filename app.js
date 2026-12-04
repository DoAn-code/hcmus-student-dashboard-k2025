// Tiện ích chọn phần tử DOM, chống XSS và định dạng ngày giờ tiếng Việt
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DAY = 864e5, now = () => new Date();
const relDate = (days, h = 23, m = 59) => { const x = new Date(Date.now() + days * DAY); x.setHours(h, m, 0, 0); return x };
const isSameDay = (a, b) => a.getFullYear() == b.getFullYear() && a.getMonth() == b.getMonth() && a.getDate() == b.getDate();
const fd = x => x.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }), ft = x => x.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
const P = { home: 'M3 10.5 12 3l9 7.5V21H3zM9 21v-6h6v6', bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4', cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4', edit: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4', cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5', chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2', gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5', check: 'M5 12l5 5 9-10', x: 'M6 6l12 12M18 6 6 18', star: 'M12 3l3 6 6 1-4.5 4.5L18 21l-6-3-6 3 1.5-6.5L3 10l6-1z', up: 'M12 16V4M7 9l5-5 5 5M4 20h16', down: 'M12 4v12M7 11l5 5 5-5M4 20h16', go: 'M9 6l6 6-6 6', back: 'M15 6l-6 6 6 6', file: 'M6 3h9l4 4v14H6zM14 3v5h5', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-5 15-5 16 0', moon: 'M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z', menu: 'M4 6h16M4 12h16M4 18h16', book: 'M4 4h7a3 3 0 0 1 1 .5A3 3 0 0 1 13 4h7v15h-7a2 2 0 0 0-2 1 2 2 0 0 0-2-1H4zM12 5v15', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', pin: 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', warn: 'M12 3 2 20h20zM12 10v5M12 18v.1', send: 'M22 2 11 13M22 2l-7 20-4-9-9-4z', lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4', globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.1', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', list: 'M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1', trash: 'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6', plus: 'M12 5v14M5 12h14', refresh: 'M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5', eye: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', eyeOff: 'M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.3 10.3 0 0 1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-4.3 5.2M6.2 6.2A18 18 0 0 0 2 12s3.5 7 10 7a10 10 0 0 0 4-.8', cam: 'M4 8h3l2-2h6l2 2h3v11H4zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' };
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
/* Danh mục Chương trình đào tạo ngành Trí tuệ nhân tạo K2025 (138 TC)
   Gồm 4 khối tích lũy (dc: 56 TC, csn: 38 TC, nganh: 34 TC, tn: 10 TC)
   và 7 học phần điều kiện (block: 'cond' gồm Anh văn 1-4, GDTC 1-2, GDQP-AN). */
const CS = {
    BAA00101:{name:'Triết học Mác – Lênin',tc:3,block:'dc',sub:'LLCT – Pháp luật',type:'Bắt buộc'},
    BAA00102:{name:'Kinh tế chính trị Mác – Lênin',tc:2,block:'dc',sub:'LLCT – Pháp luật',type:'Bắt buộc'},
    BAA00103:{name:'Chủ nghĩa xã hội khoa học',tc:2,block:'dc',sub:'LLCT – Pháp luật',type:'Bắt buộc'},
    BAA00104:{name:'Lịch sử Đảng Cộng sản Việt Nam',tc:2,block:'dc',sub:'LLCT – Pháp luật',type:'Bắt buộc'},
    BAA00003:{name:'Tư tưởng Hồ Chí Minh',tc:2,block:'dc',sub:'LLCT – Pháp luật',type:'Bắt buộc'},
    BAA00004:{name:'Pháp luật đại cương',tc:3,block:'dc',sub:'LLCT – Pháp luật',type:'Bắt buộc'},
    BAA00005:{name:'Kinh tế đại cương',tc:2,block:'dc',sub:'KHXH – KT – Kỹ năng',type:'Tự chọn'},
    BAA00006:{name:'Tâm lý đại cương',tc:2,block:'dc',sub:'KHXH – KT – Kỹ năng',type:'Tự chọn'},
    BAA00007:{name:'Phương pháp luận sáng tạo',tc:2,block:'dc',sub:'KHXH – KT – Kỹ năng',type:'Tự chọn'},
    MTH00021:{name:'Vi tích phân 1',tc:4,block:'dc',sub:'Toán – KHTN – CN – MT',type:'Bắt buộc'},
    MTH00022:{name:'Vi tích phân 2',tc:4,block:'dc',sub:'Toán – KHTN – CN – MT',type:'Bắt buộc'},
    MTH00035:{name:'Đại số tuyến tính',tc:4,block:'dc',sub:'Toán – KHTN – CN – MT',type:'Bắt buộc'},
    MTH00044:{name:'Xác suất thống kê',tc:4,block:'dc',sub:'Toán – KHTN – CN – MT',type:'Bắt buộc'},
    MTH00045:{name:'Toán rời rạc',tc:4,block:'dc',sub:'Toán – KHTN – CN – MT',type:'Bắt buộc'},
    MTH00050:{name:'Toán học tổ hợp',tc:4,block:'dc',sub:'Toán – KHTN – CN – MT',type:'Bắt buộc'},
    MTH00051:{name:'Toán ứng dụng và thống kê',tc:4,block:'dc',sub:'Toán tự chọn – chọn 4 TC',type:'Tự chọn'},
    MTH00052:{name:'Phương pháp tính',tc:4,block:'dc',sub:'Toán tự chọn – chọn 4 TC',type:'Tự chọn'},
    MTH00053:{name:'Lý thuyết số',tc:4,block:'dc',sub:'Toán tự chọn – chọn 4 TC',type:'Tự chọn'},
    MTH00056:{name:'Phương pháp toán cho trí tuệ nhân tạo',tc:4,block:'dc',sub:'Toán tự chọn – chọn 4 TC',type:'Tự chọn'},
    CHE00001:{name:'Hóa đại cương 1',tc:3,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    CHE00002:{name:'Hóa đại cương 2',tc:3,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    CHE00081:{name:'Thực hành Hóa đại cương 1',tc:2,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    CHE00082:{name:'Thực hành Hóa đại cương 2',tc:2,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    BIO00001:{name:'Sinh đại cương 1',tc:3,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    BIO00002:{name:'Sinh đại cương 2',tc:3,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    BIO00081:{name:'Thực tập Sinh đại cương 1',tc:1,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    BIO00082:{name:'Thực tập Sinh đại cương 2',tc:1,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    PHY00001:{name:'Vật lý đại cương 1 (Cơ - Nhiệt)',tc:3,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    PHY00002:{name:'Vật lý đại cương 2 (Điện từ - Quang)',tc:3,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    PHY00081:{name:'Thực hành Vật lý đại cương',tc:2,block:'dc',sub:'KHTN tự chọn – chọn 6 TC',type:'Tự chọn'},
    GEO00002:{name:'Khoa học Trái đất',tc:2,block:'dc',sub:'Môi trường – chọn 2 TC',type:'Tự chọn'},
    ENV00001:{name:'Môi trường đại cương',tc:2,block:'dc',sub:'Môi trường – chọn 2 TC',type:'Tự chọn'},
    ENV00003:{name:'Con người và môi trường',tc:2,block:'dc',sub:'Môi trường – chọn 2 TC',type:'Tự chọn'},
    CSC00009:{name:'Giới thiệu ngành Trí tuệ nhân tạo',tc:4,block:'dc',sub:'Tin học',type:'Bắt buộc'},
    CSC10003:{name:'Phương pháp lập trình hướng đối tượng',tc:4,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC10004:{name:'Cấu trúc dữ liệu và giải thuật',tc:4,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC10006:{name:'Cơ sở dữ liệu',tc:4,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC10007:{name:'Hệ điều hành',tc:4,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC10008:{name:'Mạng máy tính',tc:4,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC10009:{name:'Hệ thống máy tính',tc:2,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC10013:{name:'Cơ sở lập trình cho trí tuệ nhân tạo',tc:4,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC10015:{name:'Tư duy tính toán cho trí tuệ nhân tạo',tc:4,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC10011:{name:'Công nghệ phần mềm cho hệ thống trí tuệ nhân tạo',tc:4,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC14003:{name:'Cơ sở trí tuệ nhân tạo',tc:4,block:'csn',sub:'Cơ sở ngành',type:'Bắt buộc'},
    CSC14004:{name:'Khai thác dữ liệu và ứng dụng',tc:4,block:'nganh',sub:'Bắt buộc ngành',type:'Bắt buộc'},
    CSC14005:{name:'Nhập môn học máy',tc:4,block:'nganh',sub:'Bắt buộc ngành',type:'Bắt buộc'},
    CSC15006:{name:'Nhập môn xử lý ngôn ngữ tự nhiên',tc:4,block:'nganh',sub:'Bắt buộc ngành',type:'Bắt buộc'},
    CSC15009:{name:'Xử lý tín hiệu số',tc:4,block:'nganh',sub:'Bắt buộc ngành',type:'Bắt buộc'},
    CSC16004:{name:'Thị giác máy tính',tc:4,block:'nganh',sub:'Bắt buộc ngành',type:'Bắt buộc'},
    CSC18001:{name:'Nhập môn học sâu',tc:4,block:'nganh',sub:'Bắt buộc ngành',type:'Bắt buộc'},
    CSC18002:{name:'Nhập môn Trí tuệ nhân tạo tạo sinh',tc:4,block:'nganh',sub:'Bắt buộc ngành',type:'Bắt buộc'},
    CSC10102:{name:'Kiến tập nghề nghiệp',tc:2,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC10103:{name:'Khởi nghiệp',tc:3,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC10104:{name:'Quy hoạch tuyến tính',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC12106:{name:'Tương tác người – máy',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC14112:{name:'Sinh trắc học',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC14120:{name:'Lập trình song song',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC15010:{name:'Blockchain và ứng dụng',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC16109:{name:'Ứng dụng xử lý ảnh số và video số',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC17001:{name:'Phân tích dữ liệu thông minh',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC18101:{name:'Trí tuệ nhân tạo cho an ninh thông tin',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC18102:{name:'Phương pháp toán cho tối ưu',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC18103:{name:'Trí tuệ bầy đàn',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC18104:{name:'Nhập môn hệ thống đa tác nhân',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC18106:{name:'Mô hình ngôn ngữ lớn',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC18107:{name:'Các chủ đề chọn lọc trong Trí tuệ nhân tạo',tc:4,block:'nganh',sub:'Tự chọn ngành',type:'Tự chọn'},
    CSC10121:{name:'Kỹ năng mềm',tc:3,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11003:{name:'Lập trình mạng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11004:{name:'Mạng máy tính nâng cao',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC12002:{name:'Cơ sở dữ liệu nâng cao',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC12003:{name:'Hệ quản trị cơ sở dữ liệu',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC12004:{name:'Phân tích thiết kế hệ thống thông tin',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13006:{name:'Quản lý dự án phần mềm',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13009:{name:'Phát triển phần mềm cho thiết bị di động',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13112:{name:'Thiết kế giao diện',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC18105:{name:'Trí tuệ nhân tạo ứng dụng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do',g:1},
    CSC12005:{name:'Phát triển ứng dụng hệ thống thông tin hiện đại',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC10105:{name:'Nhập môn tư duy thuật toán',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC10106:{name:'Thuật toán tổ hợp và ứng dụng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC10107:{name:'Thực tập thực tế',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC12001:{name:'An toàn và bảo mật dữ liệu trong hệ thống thông tin',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC12105:{name:'Thương mại điện tử',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC17101:{name:'Hệ thống tư vấn',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13003:{name:'Kiểm thử phần mềm',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13005:{name:'Phân tích và quản lý yêu cầu phần mềm',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13007:{name:'Phát triển game',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13008:{name:'Phát triển ứng dụng web',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13010:{name:'Thiết kế phần mềm',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13106:{name:'Kiến trúc phần mềm',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13001:{name:'Lập trình Windows',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13101:{name:'Các chủ đề nâng cao trong Công nghệ phần mềm',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13102:{name:'Lập trình ứng dụng Java',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13103:{name:'Nhập môn hệ thống phân tán',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13107:{name:'Mẫu thiết kế hướng đối tượng và ứng dụng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC13117:{name:'Phát triển game nâng cao',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14001:{name:'Automata và ngôn ngữ hình thức',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14002:{name:'Các hệ cơ sở tri thức',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14006:{name:'Nhận dạng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14101:{name:'Ẩn dữ liệu và chia sẻ thông tin',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14111:{name:'Nhập môn thiết kế và phân tích giải thuật',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14118:{name:'Nhập môn dữ liệu lớn',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14008:{name:'Phương pháp nghiên cứu khoa học',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14105:{name:'Khoa học về web',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14113:{name:'Trình biên dịch',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14117:{name:'Nhập môn lập trình kết nối vạn vật',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14007:{name:'Nhập môn phân tích độ phức tạp thuật toán',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15001:{name:'An ninh máy tính',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15002:{name:'Bảo mật cơ sở dữ liệu',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15003:{name:'Mã hóa ứng dụng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15004:{name:'Học thống kê',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15005:{name:'Nhập môn mã hóa – mật mã',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15007:{name:'Thống kê máy tính và ứng dụng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15011:{name:'Nhập môn ngôn ngữ học thống kê và ứng dụng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15012:{name:'Ứng dụng xử lý ngôn ngữ tự nhiên trong doanh nghiệp',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do',g:1},
    CSC15109:{name:'Nhập môn tính toán lượng tử',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15102:{name:'Phân tích mạng xã hội',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15107:{name:'Phân tích dữ liệu bảo toàn tính riêng tư',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC15108:{name:'Pháp chứng cho dữ liệu số',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16001:{name:'Đồ họa máy tính',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16002:{name:'Phương pháp toán trong phân tích dữ liệu thị giác',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16003:{name:'Phân tích thống kê dữ liệu nhiều biến',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16005:{name:'Xử lý ảnh số và video số',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16101:{name:'Đồ họa ứng dụng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16102:{name:'Kỹ thuật lập trình xử lý ảnh số và video số',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16105:{name:'Truy vấn thông tin thị giác',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16106:{name:'Nhập môn lập trình điều khiển thiết bị thông minh',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16107:{name:'Ứng dụng thị giác máy tính',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do',g:1},
    CSC16113:{name:'Thị giác máy tính ba chiều',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16114:{name:'Học sâu trong Thị giác máy tính',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC16115:{name:'Thiết kế và vận hành hệ thống thị giác máy tính trong thực tế',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC10108:{name:'Trực quan hóa dữ liệu',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC14119:{name:'Nhập môn khoa học dữ liệu',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC17104:{name:'Lập trình cho khoa học dữ liệu',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC17103:{name:'Khai thác dữ liệu đồ thị',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC17106:{name:'Xử lý phân tích dữ liệu trực tuyến',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11002:{name:'Hệ thống viễn thông',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11006:{name:'Nhập môn điện toán đám mây',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11007:{name:'Nhập môn DevOps',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11106:{name:'Truyền thông không dây',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11115:{name:'An ninh mạng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11116:{name:'DevOps nâng cao',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11117:{name:'Hệ điều hành Linux và ứng dụng',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11118:{name:'Triển khai và vận hành điện toán đám mây',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC11120:{name:'Bảo mật web và thiết bị di động',tc:4,block:'nganh',sub:'Tự chọn tự do',type:'Tự chọn tự do'},
    CSC10251:{name:'Khóa luận tốt nghiệp',tc:10,block:'tn',sub:'Tốt nghiệp',type:'Tự chọn',g:1},
    CSC10252:{name:'Thực tập tốt nghiệp',tc:10,block:'tn',sub:'Tốt nghiệp',type:'Tự chọn',g:1},
    CSC10204:{name:'Thực tập dự án tốt nghiệp',tc:6,block:'tn',sub:'Tốt nghiệp',type:'Tự chọn',g:1},
    ADD00031:{name:'Anh văn 1',tc:3,block:'cond',sub:'Ngoại ngữ',type:'Bắt buộc',cg:'av'},
    ADD00032:{name:'Anh văn 2',tc:3,block:'cond',sub:'Ngoại ngữ',type:'Bắt buộc',cg:'av'},
    ADD00033:{name:'Anh văn 3',tc:3,block:'cond',sub:'Ngoại ngữ',type:'Bắt buộc',cg:'av'},
    ADD00034:{name:'Anh văn 4',tc:3,block:'cond',sub:'Ngoại ngữ',type:'Bắt buộc',cg:'av'},
    BAA00021:{name:'Thể dục 1',tc:2,block:'cond',sub:'GDTC',type:'Bắt buộc',cg:'gdtc'},
    BAA00022:{name:'Thể dục 2',tc:2,block:'cond',sub:'GDTC',type:'Bắt buộc',cg:'gdtc'},
    BAA00030:{name:'Giáo dục quốc phòng – An ninh',tc:4,block:'cond',sub:'GDQP – AN',type:'Bắt buộc',cg:'gdqp'}
};
const hue = m => (Object.keys(CS).indexOf(m) * 47) % 360, nm = m => CS[m] ? CS[m].name : m, tcOf = m => CS[m] ? CS[m].tc : 0, isCond = m => !!(CS[m] && CS[m].block == 'cond');
const ALL_HK = ['2025-1', '2025-2', '2026-1', '2026-2', '2027-1', '2027-2', '2028-1', '2028-2'];
const LANG_CERTS = [
    ['IELTS', 'Tối thiểu 4.5'],
    ['TOEFL iBT', 'Tối thiểu 45'],
    ['TOEFL ITP', 'Tối thiểu 450'],
    ['TOEFL CBT', 'Tối thiểu 133'],
    ['TOEIC 4 kỹ năng', 'Nghe-Đọc ≥ 450; Nói-Viết ≥ 181'],
    ['PET (Cambridge)', 'B1 Preliminary hoặc ≥ 140'],
    ['BEC Preliminary', 'Đạt chứng chỉ'],
    ['BULATS', 'Tối thiểu 40'],
    ['VSTEP (Khung 6 bậc VN)', 'Bậc 3/6 trở lên'],
    ['Văn bằng ĐH Ngôn ngữ Anh', 'Miễn theo QĐ 170/QĐ-ĐHQG']
];
const TT_SEMS = ['HK1 - 2025', 'HK2 - 2025', 'HK1 - 2026', 'HK2 - 2026', 'HK1 - 2027', 'HK2 - 2027', 'HK1 - 2028', 'HK2 - 2028'];
const CUR_SEM = 'HK1 - 2026';
const SL = ['07:00 – 09:00', '09:00 – 11:00', '11:00 – 13:00', '13:00 – 15:00', '15:00 – 17:00', '17:00 – 19:00'], DN = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
const CAL_START = 7, CAL_END = 21, HOUR_H = 64;
const CAMPUS_INFO = {
    cs2: { name: 'Cơ sở 2 – Linh Trung', short: 'CS2 – Linh Trung', tag: 'CS2' },
    cs1: { name: 'Cơ sở 1 – Nguyễn Văn Cừ', short: 'CS1 – NVC', tag: 'CS1' }
};
// Bảng quy đổi giờ học chuẩn ĐH KHTN – HCMUS theo 2 cơ sở
const CAMPUS_PERIODS = {
    // Cơ sở 2 (Linh Trung / Thủ Đức): Lý thuyết Tiết 1–10 (nghỉ 10' sau Tiết 3 & Tiết 8)
    cs2: [
        ['07:30', '08:20'], ['08:20', '09:10'], ['09:10', '10:00'], ['10:10', '11:00'], ['11:00', '11:50'],
        ['12:40', '13:30'], ['13:30', '14:20'], ['14:20', '15:10'], ['15:20', '16:10'], ['16:10', '17:00']
    ],
    // Cơ sở 1 (Nguyễn Văn Cừ): Sáng (Tiết 1–6), Chiều (Tiết 7–12), Tối (Tiết 13–15)
    cs1: [
        ['07:00', '07:50'], ['07:50', '08:40'], ['08:40', '09:30'], ['09:40', '10:30'], ['10:30', '11:20'], ['11:20', '12:10'],
        ['12:50', '13:40'], ['13:40', '14:30'], ['14:30', '15:20'], ['15:30', '16:20'], ['16:20', '17:10'], ['17:10', '18:00'],
        ['18:00', '18:50'], ['18:50', '19:40'], ['19:40', '20:30']
    ]
};
// Ca thực hành / bài tập chuẩn Cơ sở 2 (2 ca/buổi, 2.5 tiết/ca)
const CS2_LABS = [
    { id: 's1', name: 'Sáng Ca 1 (Tiết 1 → giữa tiết 3)', short: 'TH Ca 1 sáng', t1: '07:30', t2: '09:35' },
    { id: 's2', name: 'Sáng Ca 2 (Giữa tiết 3 → tiết 5)', short: 'TH Ca 2 sáng', t1: '09:45', t2: '11:50' },
    { id: 'c1', name: 'Chiều Ca 1 (Tiết 6 → giữa tiết 8)', short: 'TH Ca 1 chiều', t1: '12:40', t2: '14:45' },
    { id: 'c2', name: 'Chiều Ca 2 (Giữa tiết 8 → tiết 10)', short: 'TH Ca 2 chiều', t1: '14:55', t2: '17:00' }
];
const periodsOf = cs => CAMPUS_PERIODS[cs == 'cs1' ? 'cs1' : 'cs2'];
const campusShort = cs => cs && CAMPUS_INFO[cs] ? CAMPUS_INFO[cs].short : '';
const campusTag = cs => cs && CAMPUS_INFO[cs] ? CAMPUS_INFO[cs].tag : '';
const toMin = hhmm => { const m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})$/); return m ? (+m[1]) * 60 + (+m[2]) : 450 };
function timeToSlot(hhmm) {
    const mins = toMin(hhmm);
    if (mins < 9 * 60) return 0;
    if (mins < 11 * 60) return 1;
    if (mins < 13 * 60) return 2;
    if (mins < 15 * 60) return 3;
    if (mins < 17 * 60) return 4;
    return 5;
}
function mkPeriod(d, ma, room, cs, p1, p2) {
    const pts = periodsOf(cs), t1 = pts[p1 - 1][0], t2 = pts[p2 - 1][1];
    const lbl = p1 == p2 ? `Tiết ${p1} (${t1} – ${t2})` : `Tiết ${p1}–${p2} (${t1} – ${t2})`;
    return [d, timeToSlot(t1), ma, room, lbl, cs];
}
function mkLab(d, ma, room, labId) {
    const lb = CS2_LABS.find(x => x.id == labId) || CS2_LABS[0];
    return [d, timeToSlot(lb.t1), ma, room, `${lb.short} (${lb.t1} – ${lb.t2})`, 'cs2'];
}
const isHk1Sem = sm => /^HK1\s*-\s*\d{4}$/i.test(String(sm || '').trim());
const GDQP_ONLY_HK1_MSG = 'Học phần GDQP-AN chỉ mở lớp tập trung vào đầu Học kỳ 1 hằng năm (học ghép với khóa sau), không mở trong Học kỳ 2 / Học kỳ hè.';
function gdqpWindow(sem) {
    const m = String(sem || '').match(/^HK1\s*-\s*(\d{4})$/i);
    if (!m) return null;
    const y = +m[1], sep1 = new Date(y, 8, 1);
    const mon1 = new Date(y, 8, 1 - ((sep1.getDay() + 6) % 7));
    mon1.setHours(0, 0, 0, 0);
    const start = new Date(mon1.getTime() + 7 * DAY);
    const end = new Date(start.getTime() + 21 * DAY - 1);
    const endSun = new Date(start.getTime() + 20 * DAY);
    const yrIdx = y - 2025 + 1;
    const semLbl = yrIdx >= 1 && yrIdx <= 4 ? `đầu HK1 Năm ${yrIdx}` : `đầu HK1 năm học ${y}–${y + 1}`;
    return {
        year: y, start, end, endSun, semLbl,
        shortRange: `${fd(start).slice(0, 5)} – ${fd(endSun).slice(0, 5)}/${y}`,
        label: `Học tập trung 3 tuần (Tuần 2–4 tháng 9, ${semLbl})`,
        dailyNote: 'Thứ 2 – Thứ 6 (07:30 – 11:00, 13:30 – 17:00) · Thứ 7 (07:30 – 11:00)'
    };
}
function gdqpWeekIndex(dt, sem) {
    const w = gdqpWindow(sem);
    if (!w || !dt) return 0;
    const t = dt.getTime();
    if (t < w.start.getTime() || t > w.end.getTime()) return 0;
    return Math.floor((t - w.start.getTime()) / (7 * DAY)) + 1;
}
const isGdqpWeek = (ws, sem) => gdqpWeekIndex(ws, sem) > 0;
const isGdqpIntensive = t => !!(t && (t[6] == 'gdqp3w' || (t[2] == 'BAA00030' && /tập trung/i.test(String(t[4] || '')))));
function mkGdqpSlot(sem = CUR_SEM) {
    const w = gdqpWindow(sem) || gdqpWindow(CUR_SEM);
    return [0, 0, 'BAA00030', 'Trung tâm GDQP-AN ĐHQG-HCM', w.label, 'cs2', 'gdqp3w'];
}
function expandGdqpWeekSlots(slot) {
    const room = (slot && slot[3]) || 'Trung tâm GDQP-AN ĐHQG-HCM';
    const cs = (slot && slot[5]) || 'cs2';
    const out = [];
    for (let d = 0; d < 5; d++) {
        out.push([d, 0, 'BAA00030', room, 'Tập trung GDQP · Sáng (07:30 – 11:00)', cs, 'gdqp3w']);
        out.push([d, 3, 'BAA00030', room, 'Tập trung GDQP · Chiều (13:30 – 17:00)', cs, 'gdqp3w']);
    }
    out.push([5, 0, 'BAA00030', room, 'Tập trung GDQP · Sáng (07:30 – 11:00)', cs, 'gdqp3w']);
    return out;
}
function weekSlotsFor(sem, ws) {
    const raw = getTT(sem), gdqpSlot = raw.find(isGdqpIntensive);
    if (!gdqpSlot) return raw;
    if (isGdqpWeek(ws, sem)) return expandGdqpWeekSlots(gdqpSlot);
    const w = gdqpWindow(sem);
    if (w && ws && ws.getFullYear() == w.year && ws.getMonth() >= 7 && ws.getTime() < w.start.getTime()) return [];
    return raw.filter(t => !isGdqpIntensive(t));
}
function gdqpSemError(ma, sem) {
    if (!isGdqp(ma)) return '';
    if (!isHk1Sem(sem)) return GDQP_ONLY_HK1_MSG;
    const st_ = stats();
    if (st_.gdqpFailed && st_.best['BAA00030']) {
        const failYr = parseInt(String(st_.best['BAA00030'].g.hk).split('-')[0], 10) || 0;
        const tgtYr = parseInt((String(sem).match(/(\d{4})/) || [])[1] || '0', 10) || 0;
        if (failYr && tgtYr && tgtYr <= failYr) {
            return `Học phần GDQP-AN chưa đạt ở HK1 - ${failYr} chỉ được đăng ký học lại vào Học kỳ 1 của các năm học tiếp theo (từ HK1 - ${failYr + 1} trở đi, học ghép với khóa sau).`;
        }
    }
    return '';
}
function slotRange(t) {
    const raw = String((t && t[4]) || SL[(t && t[1]) || 0] || '07:30 – 10:00').trim();
    const tm = raw.match(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/);
    const t1 = tm ? tm[1].padStart(5, '0') : '07:30';
    const t2 = tm ? tm[2].padStart(5, '0') : '10:00';
    const startMin = toMin(t1), endMin = Math.max(startMin + 30, toMin(t2));
    const periodLbl = raw.replace(/\s*\(\d{1,2}:\d{2}\s*[–-]\s*\d{1,2}:\d{2}\)\s*$/, '').trim();
    const hasTag = periodLbl && periodLbl != raw && !/^\d{1,2}:\d{2}/.test(periodLbl);
    const campus = (t && t[5] && CAMPUS_INFO[t[5]]) ? t[5] : 'cs2';
    return { t1, t2, startMin, endMin, periodLbl: hasTag ? periodLbl : '', timeStr: `${t1} – ${t2}`, campus };
}
const slotsOverlap = (a, b) => {
    if (a[0] != b[0]) return false;
    const ra = slotRange(a), rb = slotRange(b);
    return ra.startMin < rb.endMin && rb.startMin < ra.endMin;
};
function layoutDayEvents(daySlots) {
    const items = daySlots.map(t => ({ t, r: slotRange(t) })).sort((a, b) => (a.r.startMin - b.r.startMin) || (b.r.endMin - a.r.endMin));
    const placed = [];
    let cluster = [], clusterEnd = -1;
    const flush = () => {
        if (!cluster.length) return;
        const colEnds = [];
        cluster.forEach(it => {
            let col = colEnds.findIndex(end => end <= it.r.startMin);
            if (col < 0) { col = colEnds.length; colEnds.push(it.r.endMin); }
            else colEnds[col] = it.r.endMin;
            it.col = col;
        });
        const cols = colEnds.length;
        cluster.forEach(it => { it.cols = cols; placed.push(it); });
        cluster = []; clusterEnd = -1;
    };
    items.forEach(it => {
        if (cluster.length && it.r.startMin >= clusterEnd) flush();
        cluster.push(it);
        if (it.r.endMin > clusterEnd) clusterEnd = it.r.endMin;
    });
    flush();
    return placed;
}
const TT_DATA = {
    'HK1 - 2025': [
        mkPeriod(0, 'MTH00021', 'E.204', 'cs2', 1, 3),
        mkPeriod(0, 'CSC00009', 'F.102', 'cs2', 6, 8),
        mkPeriod(1, 'CSC10013', 'I.23', 'cs2', 1, 3),
        mkPeriod(2, 'MTH00045', 'E.204', 'cs2', 1, 3),
        mkLab(3, 'CSC10013', 'PM.04', 's2'),
        mkPeriod(4, 'BAA00101', 'C.301', 'cs2', 6, 8),
        mkPeriod(5, 'ADD00031', 'B.105', 'cs2', 1, 3)
    ],
    'HK2 - 2025': [
        mkPeriod(0, 'MTH00022', 'E.205', 'cs2', 1, 3),
        mkPeriod(0, 'CSC10004', 'F.201', 'cs2', 6, 8),
        mkPeriod(1, 'MTH00035', 'E.205', 'cs2', 1, 3),
        mkPeriod(2, 'PHY00001', 'C.104', 'cs2', 6, 8),
        mkLab(3, 'CSC10004', 'PM.02', 'c1'),
        mkPeriod(4, 'BAA00004', 'C.302', 'cs2', 1, 3),
        mkPeriod(5, 'BAA00021', 'Sân TD', 'cs2', 1, 2)
    ],
    'HK1 - 2026': [
        mkPeriod(0, 'CSC10003', 'B.203', 'cs2', 1, 3),
        mkPeriod(0, 'MTH00044', 'E.302', 'cs2', 6, 8),
        mkPeriod(1, 'CSC10008', 'C.205', 'cs1', 4, 6),
        mkPeriod(2, 'MTH00050', 'E.302', 'cs2', 6, 8),
        mkLab(3, 'CSC10003', 'PM.I42', 's1'),
        mkPeriod(3, 'PHY00002', 'F.104', 'cs2', 6, 8),
        mkPeriod(4, 'CSC10008', 'I.42', 'cs1', 7, 9),
        mkPeriod(5, 'BAA00022', 'Sân TD', 'cs2', 1, 2),
        mkGdqpSlot('HK1 - 2026')
    ]
};
const CLASS_META = {
    MTH00021: { cls: '25CTT1', gv: 'TS. Nguyễn Minh Tuấn', email: 'nmtuan@hcmus.edu.vn', size: 65 },
    MTH00045: { cls: '25TNT1', gv: 'PGS.TS. Lê Văn Hưng', email: 'lvhung@hcmus.edu.vn', size: 64 },
    BAA00101: { cls: '25SHH2', gv: 'ThS. Phạm Thị Lan', email: 'ptlan@hcmus.edu.vn', size: 120 },
    CSC00009: { cls: '25TNT1', gv: 'ThS. Đặng Hoài Thương', email: 'dghthuong@hcmus.edu.vn', size: 62 },
    CSC10013: { cls: '25TNT1', gv: 'TS. Trần Quốc Bảo', email: 'tqbao@hcmus.edu.vn', size: 62 },
    ADD00031: { cls: '25S2_1', gv: 'ThS. Nguyễn Ngọc Mai', email: 'nnmai@hcmus.edu.vn', size: 35 },
    MTH00022: { cls: '25CTT2', gv: 'TS. Nguyễn Minh Tuấn', email: 'nmtuan@hcmus.edu.vn', size: 63 },
    MTH00035: { cls: '25CGD1', gv: 'TS. Võ Thanh Hải', email: 'vthai@hcmus.edu.vn', size: 64 },
    CSC10004: { cls: '25CTT7', gv: 'TS. Đinh Bá Tiến', email: 'dbtien@hcmus.edu.vn', size: 60 },
    PHY00001: { cls: '25CVL1', gv: 'TS. Huỳnh Văn Dũng', email: 'hvdung@hcmus.edu.vn', size: 70 },
    BAA00004: { cls: '25CSH2', gv: 'ThS. Bùi Quang Vinh', email: 'bqvinh@hcmus.edu.vn', size: 110 },
    BAA00021: { cls: '25BC_T2Ti1', gv: 'ThS. Lý Hoàng Nam', email: 'lhnam@hcmus.edu.vn', size: 40 },
    CSC10003: { cls: '25TNT1', gv: 'ThS. Nguyễn Văn Khiết', email: 'nvkhiet@fit.hcmus.edu.vn', size: 58 },
    MTH00044: { cls: '25CTT1', gv: 'TS. Hoàng Thị Thu', email: 'htthu@hcmus.edu.vn', size: 62 },
    CSC10008: { cls: '25TNT2', gv: 'ThS. Trần Minh Đức', email: 'tmduc@fit.hcmus.edu.vn', size: 56 },
    MTH00050: { cls: '25TNT1', gv: 'TS. Lê Minh Quân', email: 'lmquan@hcmus.edu.vn', size: 60 },
    PHY00002: { cls: '25CTT3', gv: 'TS. Huỳnh Văn Dũng', email: 'hvdung@hcmus.edu.vn', size: 66 },
    BAA00022: { cls: '25CL_T6Ti1', gv: 'ThS. Lý Hoàng Nam', email: 'lhnam@hcmus.edu.vn', size: 40 },
    BAA00030: { cls: '25GDQP_D2', gv: 'Trung tâm GDQP-AN ĐHQG-HCM', email: 'ttgdqpan@vnuhcm.edu.vn', size: 120 },
    CSC10006: { cls: '25TNT1', gv: 'TS. Hồ Bảo Quốc', email: 'hbquoc@fit.hcmus.edu.vn', size: 58 },
    CSC10015: { cls: '25TNT2', gv: 'TS. Lê Ngọc Thành', email: 'lnthanh@fit.hcmus.edu.vn', size: 55 },
    MTH00056: { cls: '25CTT4', gv: 'TS. Võ Thanh Hải', email: 'vthai@hcmus.edu.vn', size: 56 },
    CSC10009: { cls: '25CTT2', gv: 'ThS. Đỗ Văn Long', email: 'dvlong@fit.hcmus.edu.vn', size: 58 },
    BAA00006: { cls: '25_1', gv: 'ThS. Trần Thị Hồng', email: 'tthong@hcmus.edu.vn', size: 95 },
    CSC14003: { cls: '25TNT1', gv: 'PGS.TS. Lê Hoài Bắc', email: 'lhbac@fit.hcmus.edu.vn', size: 54 },
    CSC14004: { cls: '25TNT2', gv: 'TS. Nguyễn Tiến Huy', email: 'nthuy@fit.hcmus.edu.vn', size: 52 },
    CSC10007: { cls: '25CTT5', gv: 'TS. Lê Ngọc Thành', email: 'lnthanh@fit.hcmus.edu.vn', size: 60 },
    BAA00102: { cls: '25TTH1', gv: 'ThS. Phạm Thị Lan', email: 'ptlan@hcmus.edu.vn', size: 115 },
    ENV00001: { cls: '25_2', gv: 'TS. Nguyễn Thị Mai', email: 'ntmai@hcmus.edu.vn', size: 88 },
    CSC14005: { cls: '25TNT1', gv: 'TS. Nguyễn Tiến Huy', email: 'nthuy@fit.hcmus.edu.vn', size: 52 },
    CSC16004: { cls: '25TNT2', gv: 'TS. Trần Minh Triết', email: 'tmtriet@fit.hcmus.edu.vn', size: 50 },
    CSC10011: { cls: '25CTT6', gv: 'ThS. Đỗ Văn Long', email: 'dvlong@fit.hcmus.edu.vn', size: 58 },
    BAA00103: { cls: '25KMT1', gv: 'ThS. Bùi Quang Vinh', email: 'bqvinh@hcmus.edu.vn', size: 110 },
    CSC18001: { cls: '25TNT1', gv: 'TS. Trần Minh Triết', email: 'tmtriet@fit.hcmus.edu.vn', size: 48 },
    CSC18002: { cls: '25TNT2', gv: 'PGS.TS. Lê Hoài Bắc', email: 'lhbac@fit.hcmus.edu.vn', size: 46 },
    CSC14120: { cls: '25TNT1', gv: 'TS. Hồ Bảo Quốc', email: 'hbquoc@fit.hcmus.edu.vn', size: 45 },
    BAA00104: { cls: '25CMT1', gv: 'ThS. Phạm Thị Lan', email: 'ptlan@hcmus.edu.vn', size: 105 },
    CSC18106: { cls: '25TNT1', gv: 'TS. Nguyễn Tiến Huy', email: 'nthuy@fit.hcmus.edu.vn', size: 42 },
    BAA00003: { cls: '25CMT2', gv: 'ThS. Bùi Quang Vinh', email: 'bqvinh@hcmus.edu.vn', size: 100 },
    CSC10251: { cls: '25TNT1', gv: 'Hội đồng Bộ môn AI', email: 'ai@fit.hcmus.edu.vn', size: 30 }
};
const metaOf = m => ({ ...(CLASS_META[m] || { cls: '25TNT1', gv: 'GV. Bộ môn Trí tuệ nhân tạo', email: 'ai@fit.hcmus.edu.vn', size: 50 }), ...((S && S.metaOv && S.metaOv[m]) || {}) });
const cloneTT = (src, allowDef = true) => Object.fromEntries(TT_SEMS.map(k => [k, ((src && Array.isArray(src[k]) ? src[k] : (allowDef ? TT_DATA[k] : null)) || []).map(x => [...x])]));
const getTT = sem => (S && S.tt && Array.isArray(S.tt[sem])) ? S.tt[sem] : [];
const semToHk = sm => { const m = String(sm || '').match(/^HK(\d)\s*-\s*(\d{4})$/); return m ? `${m[2]}-${m[1]}` : '' };
function parseSlotDefaults(t) {
    const campus = (t && t[5] == 'cs1') ? 'cs1' : 'cs2', pts = periodsOf(campus);
    const ct = String((t && t[4]) || '').trim();
    const labHit = CS2_LABS.find(l => ct.includes(l.short) || (campus == 'cs2' && ct.includes(l.t1) && ct.includes(l.t2)));
    if (labHit) return { campus: 'cs2', mode: 'lab', labId: labHit.id, p1: 1, p2: 3, t1: labHit.t1, t2: labHit.t2, flex: false };
    const pm = ct.match(/Tiết\s*(\d+)(?:\s*[–-]\s*(\d+))?/i);
    if (pm) {
        const p1 = Math.min(pts.length, Math.max(1, +pm[1]));
        const p2 = Math.min(pts.length, Math.max(p1, +(pm[2] || pm[1])));
        return { campus, mode: 'period', labId: 's1', p1, p2, t1: pts[p1 - 1][0], t2: pts[p2 - 1][1], flex: false };
    }
    const fm = ct.match(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/);
    if (fm) return { campus, mode: 'period', labId: 's1', p1: 1, p2: 3, t1: fm[1].padStart(5, '0'), t2: fm[2].padStart(5, '0'), flex: true };
    const slotIdx = (t && t[1] != null) ? t[1] : 0;
    const defP = [[1, 3], [4, 5], [4, 5], [6, 8], [9, 10], [9, 10]][slotIdx] || [1, 3];
    const p1 = Math.min(pts.length, defP[0]), p2 = Math.min(pts.length, defP[1]);
    return { campus, mode: 'period', labId: 's1', p1, p2, t1: pts[p1 - 1][0], t2: pts[p2 - 1][1], flex: false };
}
function ttTimeFields(pfx, def) {
    const cs = def.campus == 'cs1' ? 'cs1' : 'cs2', pts = periodsOf(cs);
    const mode = cs == 'cs2' && def.mode == 'lab' ? 'lab' : 'period';
    const p1 = Math.min(pts.length, Math.max(1, def.p1 || 1)), p2 = Math.min(pts.length, Math.max(p1, def.p2 || p1));
    const lab = CS2_LABS.find(x => x.id == def.labId) || CS2_LABS[0];
    const autoT1 = mode == 'lab' ? lab.t1 : pts[p1 - 1][0];
    const autoT2 = mode == 'lab' ? lab.t2 : pts[p2 - 1][1];
    const t1 = def.flex ? (def.t1 || autoT1) : autoT1;
    const t2 = def.flex ? (def.t2 || autoT2) : autoT2;
    const pOpts = sel => pts.map((pt, i) => `<option value="${i + 1}" ${sel == i + 1 ? 'selected' : ''}>Tiết ${i + 1} (${pt[0]}–${pt[1]})</option>`).join('');
    const labOpts = CS2_LABS.map(l => `<option value="${l.id}" ${lab.id == l.id ? 'selected' : ''}>${esc(l.name)} · ${l.t1}–${l.t2}</option>`).join('');
    const prevTxt = def.flex ? `Giờ linh hoạt: ${t1} – ${t2}` : mode == 'lab' ? `${lab.short} (${t1} – ${t2})` : (p1 == p2 ? `Tiết ${p1} (${t1} – ${t2})` : `Tiết ${p1}–${p2} (${t1} – ${t2})`);
    return `<div class="g2" style="grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 8px">
<label class="f" style="margin:0">Cơ sở học<select class="in" name="cs_${pfx}" data-ttcampus="${pfx}"><option value="cs2" ${cs == 'cs2' ? 'selected' : ''}>Cơ sở 2 – Linh Trung</option><option value="cs1" ${cs == 'cs1' ? 'selected' : ''}>Cơ sở 1 – Nguyễn Văn Cừ</option></select></label>
<label class="f" style="margin:0">Khung tiết chuẩn HCMUS<select class="in" name="tm_${pfx}" data-ttmode="${pfx}"><option value="period" ${mode == 'period' ? 'selected' : ''}>Theo tiết (Lý thuyết)</option><option value="lab" ${mode == 'lab' ? 'selected' : ''} ${cs == 'cs1' ? 'disabled' : ''}>Ca thực hành CS2 (2.5 tiết)</option></select></label></div>
<div class="g2" data-ttp="${pfx}" style="grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;${mode == 'period' && !def.flex ? '' : 'display:none'}"><label class="f" style="margin:0">Tiết bắt đầu<select class="in" name="p1_${pfx}" data-ttp1="${pfx}">${pOpts(p1)}</select></label><label class="f" style="margin:0">Tiết kết thúc<select class="in" name="p2_${pfx}" data-ttp2="${pfx}">${pOpts(p2)}</select></label></div>
<div data-ttl="${pfx}" style="margin-bottom:8px;${mode == 'lab' && !def.flex ? '' : 'display:none'}"><label class="f" style="margin:0">Chọn ca thực hành (CS2 – Linh Trung)<select class="in" name="lab_${pfx}" data-ttlab="${pfx}">${labOpts}</select></label></div>
<label class="row" style="gap:6px;font-size:12px;margin:2px 0 8px;cursor:pointer"><input type="checkbox" name="flex_${pfx}" value="1" data-ttflex="${pfx}" ${def.flex ? 'checked' : ''}> Tự điều chỉnh giờ bắt đầu / kết thúc thủ công (linh hoạt)</label>
<div class="g2" style="grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><label class="f" style="margin:0">Giờ bắt đầu<input class="in" type="time" name="t1_${pfx}" data-ttt1="${pfx}" value="${esc(t1)}" ${def.flex ? '' : 'readonly'}></label><label class="f" style="margin:0">Giờ kết thúc<input class="in" type="time" name="t2_${pfx}" data-ttt2="${pfx}" value="${esc(t2)}" ${def.flex ? '' : 'readonly'}></label></div>
<div class="tt-prev-bar">${ic('clock')}<span data-ttprev="${pfx}">${esc(CAMPUS_INFO[cs].short)} · <b>${esc(prevTxt)}</b></span></div>`;
}
function syncTTFieldsUI(form, pfx) {
    if (!form) return;
    const csEl = form.querySelector(`[data-ttcampus="${pfx}"]`), tmEl = form.querySelector(`[data-ttmode="${pfx}"]`);
    const p1El = form.querySelector(`[data-ttp1="${pfx}"]`), p2El = form.querySelector(`[data-ttp2="${pfx}"]`);
    const labEl = form.querySelector(`[data-ttlab="${pfx}"]`), flexEl = form.querySelector(`[data-ttflex="${pfx}"]`);
    const t1El = form.querySelector(`[data-ttt1="${pfx}"]`), t2El = form.querySelector(`[data-ttt2="${pfx}"]`);
    const pBox = form.querySelector(`[data-ttp="${pfx}"]`), lBox = form.querySelector(`[data-ttl="${pfx}"]`), prevEl = form.querySelector(`[data-ttprev="${pfx}"]`);
    if (!csEl || !tmEl) return;
    const cs = csEl.value == 'cs1' ? 'cs1' : 'cs2', pts = periodsOf(cs), isFlex = !!(flexEl && flexEl.checked);
    const labOpt = tmEl.querySelector('option[value="lab"]');
    if (labOpt) labOpt.disabled = cs == 'cs1';
    if (cs == 'cs1' && tmEl.value == 'lab') tmEl.value = 'period';
    const mode = tmEl.value == 'lab' ? 'lab' : 'period';
    if (pBox) pBox.style.display = !isFlex && mode == 'period' ? '' : 'none';
    if (lBox) lBox.style.display = !isFlex && mode == 'lab' ? '' : 'none';
    if (t1El) t1El.readOnly = !isFlex;
    if (t2El) t2El.readOnly = !isFlex;
    let t1 = t1El ? t1El.value : '07:30', t2 = t2El ? t2El.value : '10:00', prevTxt = '';
    if (!isFlex) {
        if (mode == 'lab') {
            const lb = CS2_LABS.find(x => x.id == (labEl && labEl.value)) || CS2_LABS[0];
            t1 = lb.t1; t2 = lb.t2; prevTxt = `${lb.short} (${t1} – ${t2})`;
        } else {
            let p1 = Math.min(pts.length, Math.max(1, +(p1El && p1El.value) || 1));
            let p2 = Math.min(pts.length, Math.max(1, +(p2El && p2El.value) || p1));
            if (p2 < p1) { p2 = p1; if (p2El) p2El.value = String(p2); }
            t1 = pts[p1 - 1][0]; t2 = pts[p2 - 1][1];
            prevTxt = p1 == p2 ? `Tiết ${p1} (${t1} – ${t2})` : `Tiết ${p1}–${p2} (${t1} – ${t2})`;
        }
        if (t1El) t1El.value = t1;
        if (t2El) t2El.value = t2;
    } else {
        prevTxt = `Giờ linh hoạt: ${t1 || '--:--'} – ${t2 || '--:--'}`;
    }
    if (prevEl) prevEl.innerHTML = `${esc(CAMPUS_INFO[cs].short)} · <b>${esc(prevTxt)}</b>`;
}
function resolveTTTime(x, pfx) {
    const campus = x.get('cs_' + pfx) == 'cs1' ? 'cs1' : 'cs2', isFlex = x.get('flex_' + pfx) == '1';
    const mode = campus == 'cs2' && x.get('tm_' + pfx) == 'lab' ? 'lab' : 'period', pts = periodsOf(campus);
    if (isFlex) {
        const t1 = String(x.get('t1_' + pfx) || '').trim(), t2 = String(x.get('t2_' + pfx) || '').trim();
        if (!t1 || !t2 || t1 >= t2) return { err: 'Giờ kết thúc phải sau giờ bắt đầu (VD: 13:30 – 16:15).' };
        if (toMin(t1) < CAL_START * 60 || toMin(t2) > CAL_END * 60) return { err: 'Khung giờ học phải nằm trong khoảng 07:00 – 21:00.' };
        return { s: timeToSlot(t1), ct: `${t1} – ${t2}`, campus };
    }
    if (mode == 'lab') {
        const lb = CS2_LABS.find(l => l.id == x.get('lab_' + pfx)) || CS2_LABS[0];
        return { s: timeToSlot(lb.t1), ct: `${lb.short} (${lb.t1} – ${lb.t2})`, campus: 'cs2' };
    }
    const p1 = Math.min(pts.length, Math.max(1, +x.get('p1_' + pfx) || 1));
    const p2 = Math.min(pts.length, Math.max(1, +x.get('p2_' + pfx) || p1));
    if (p1 > p2) return { err: 'Tiết kết thúc phải lớn hơn hoặc bằng tiết bắt đầu.' };
    const t1 = pts[p1 - 1][0], t2 = pts[p2 - 1][1];
    const ct = p1 == p2 ? `Tiết ${p1} (${t1} – ${t2})` : `Tiết ${p1}–${p2} (${t1} – ${t2})`;
    return { s: timeToSlot(t1), ct, campus };
}
function exportICS(sem) {
    const curTT = getTT(sem);
    if (!curTT.length) return toast('Chưa có lịch học nào trong ' + sem + ' để xuất.');
    const gdqpW = curTT.some(isGdqpIntensive) ? gdqpWindow(sem) : null;
    const regMon = gdqpW ? new Date(gdqpW.start.getTime() + 21 * DAY) : wkStart(0), pad = n => String(n).padStart(2, '0');
    const fmtDT = (d, hhmm) => { const [hh, mm] = hhmm.split(':'); return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(hh)}${pad(mm)}00`; };
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//HCMUS Student Dashboard//Offline//VI', 'CALSCALE:GREGORIAN'];
    curTT.forEach((t, idx) => {
        if (isGdqpIntensive(t)) {
            if (!gdqpW) return;
            expandGdqpWeekSlots(t).forEach((gs, gi) => {
                const tm = String(gs[4] || '').match(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/);
                const st = tm ? tm[1] : '07:30', en = tm ? tm[2] : '11:00';
                const d = new Date(gdqpW.start.getTime() + gs[0] * DAY);
                lines.push('BEGIN:VEVENT', `UID:hcmus-${sem.replace(/\s+/g, '')}-${gs[2]}-${idx}-${gi}@local`, `DTSTART:${fmtDT(d, st)}`, `DTEND:${fmtDT(d, en)}`, 'RRULE:FREQ=WEEKLY;COUNT=3', `SUMMARY:${gs[2]} - ${nm(gs[2])} (Tập trung 3 tuần)`, `LOCATION:${gs[3]}`, 'END:VEVENT');
            });
            return;
        }
        const tm = String(t[4] || SL[t[1]]).match(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/);
        const st = tm ? tm[1] : '07:30', en = tm ? tm[2] : '09:30';
        const d = new Date(regMon.getTime() + t[0] * DAY);
        const loc = `Phòng ${t[3]}${t[5] && CAMPUS_INFO[t[5]] ? ' - ' + CAMPUS_INFO[t[5]].name : ''}`;
        lines.push('BEGIN:VEVENT', `UID:hcmus-${sem.replace(/\s+/g, '')}-${t[2]}-${idx}@local`, `DTSTART:${fmtDT(d, st)}`, `DTEND:${fmtDT(d, en)}`, 'RRULE:FREQ=WEEKLY;COUNT=15', `SUMMARY:${t[2]} - ${nm(t[2])}`, `LOCATION:${loc}`, 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    try {
        const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob), a = document.createElement('a'), fn = `TKB_${curSid()}_${sem.replace(/\s+/g, '')}.ics`;
        a.href = url; a.download = fn; a.style.display = 'none';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast('Đã xuất file lịch: ' + fn);
    } catch (e) { toast('Không thể tạo file lịch (.ics).'); }
}
const PLAN0 = {
    'HK1 - 2025': ['MTH00021', 'MTH00045', 'BAA00101', 'CSC00009', 'CSC10013', 'ADD00031'],
    'HK2 - 2025': ['BAA00004', 'MTH00022', 'MTH00035', 'PHY00001', 'CSC10004', 'BAA00021'],
    'HK1 - 2026': ['MTH00044', 'MTH00050', 'CSC10003', 'CSC10008', 'PHY00002', 'BAA00022', 'BAA00030'],
    'HK2 - 2026': ['CSC10015', 'CSC10006', 'CSC10009', 'MTH00056', 'BAA00006', 'CSC10121'],
    'HK1 - 2027': ['BAA00102', 'ENV00001', 'CSC10007', 'CSC14003', 'CSC14004'],
    'HK2 - 2027': ['BAA00103', 'CSC10011', 'CSC14005', 'CSC16004', 'CSC12106'],
    'HK1 - 2028': ['BAA00104', 'CSC18001', 'CSC18002', 'CSC14120'],
    'HK2 - 2028': ['BAA00003', 'CSC18106', 'CSC10251']
};
const clonePlan = p => Object.fromEntries(TT_SEMS.map(k => [k, [...((p && p[k]) || PLAN0[k] || [])]]));
const hkToSem = hk => { const p = String(hk || '').split('-'); return p.length == 2 ? `HK${p[1]} - ${p[0]}` : CUR_SEM };
const regTcOf = m => m == 'BAA00030' ? 0 : tcOf(m);
const ST0 = { CSC10003: 'Đang học', MTH00044: 'Đang học', CSC10008: 'Đang học', MTH00050: 'Đang học', PHY00002: 'Đang học', BAA00022: 'Đang học', BAA00030: 'Đang học' };
const STC = { 'Đang học': 'ok', 'Chưa học': 'ne', 'Chưa đăng ký': 'ne', 'Đã đăng ký': 'wa', 'Đã hoàn thành': 'in2', 'Chưa đạt': 'er', 'Đã hủy': 'er' };
const NT = [
    { id: 1, cat: 'Học vụ', t: 'Thông báo kế hoạch đăng ký học phần Học kỳ 2 năm học 2026–2027', from: 'Phòng Đào tạo', at: relDate(0, 8, 30), body: 'Phòng Đào tạo thông báo kế hoạch dự kiến đăng ký học phần Học kỳ 2 năm học 2026–2027 dành cho sinh viên đại học hệ chính quy K2025:', rows: [['Thời gian dự kiến', 'Tháng 12/2026 (08:00 – 23:59 theo đợt)'], ['Đối tượng', 'Sinh viên đại học hệ chính quy K2025']], notes: ['Chủ động rà soát kế hoạch 8 học kỳ trước đợt đăng ký.', 'Kiểm tra giới hạn từ 14 đến tối đa 25 TC mỗi học kỳ và tránh trùng lịch học.', 'Liên hệ cố vấn học tập khi cần tư vấn học vượt hoặc học cải thiện.'], file: 'Ke-hoach-DKHP-HK2-2026-2027.pdf (1.2 MB)' },
    { id: 2, cat: 'Khác', t: 'Lịch bảo trì hệ thống cổng thông tin định kỳ', from: 'Trung tâm CNTT', at: relDate(0, 7, 15), body: 'Hệ thống cổng thông tin sinh viên sẽ tiến hành bảo trì nâng cấp định kỳ vào cuối tuần này.', rows: [['Thời gian', '22:00 – 02:00 (Chủ nhật tuần này)'], ['Đối tượng', 'Toàn bộ sinh viên HCMUS']], notes: ['Lưu lại các biểu mẫu và bài làm trước thời điểm bảo trì.'] },
    { id: 3, cat: 'Đào tạo', t: 'Nhắc nộp bài tập Chương 3 – Mạng máy tính (CSC10008)', from: 'GV. Trần Minh Đức', at: relDate(-1, 16, 45), body: 'Nhắc nhở sinh viên hoàn thành và nộp bài tập lập trình Socket TCP/UDP chương 3 đúng hạn trong tuần này.', rows: [['Lớp học phần', 'CSC10008 · 25TNT2']], notes: ['Nộp file PDF hoặc ZIP, dung lượng tối đa 50 MB.'] },
    { id: 4, cat: 'Sự kiện', t: 'Mời tham gia Seminar: Ứng dụng AI trong nghiên cứu khoa học', from: 'Khoa CNTT', at: relDate(-1, 14, 20), body: 'Khoa Công nghệ thông tin trân trọng mời sinh viên ngành Trí tuệ nhân tạo tham dự buổi seminar chuyên đề tháng 11/2026.', rows: [['Địa điểm', 'Hội trường I, cơ sở Nguyễn Văn Cừ']], notes: ['Đăng ký tham dự trước 24 giờ qua email khoa.'] },
    { id: 5, cat: 'Học vụ', t: 'Thông báo lịch nghỉ tuần thi giữa kỳ HK1 năm học 2026–2027', from: 'Phòng Đào tạo', at: relDate(-2, 9, 15), body: 'Sinh viên toàn trường nghỉ học lý thuyết và thực hành tuần thi giữa kỳ Học kỳ 1 năm học 2026–2027 theo khung kế hoạch năm học.', rows: [['Thời gian thi giữa kỳ', '16/11/2026 – 22/11/2026'], ['Đối tượng', 'Sinh viên K2025, K2026']], notes: ['Theo dõi lịch thi giữa kỳ từng môn do giảng viên phụ trách thông báo.'] },
    { id: 6, cat: 'Đào tạo', t: 'Thông báo lịch thi cuối kỳ Học kỳ 1 năm học 2026–2027', from: 'Phòng Khảo thí', at: relDate(-3, 8, 30), body: 'Lịch thi cuối kỳ dự kiến Học kỳ 1 năm học 2026–2027 đã được công bố. Sinh viên kiểm tra kỹ ngày thi và phòng thi.', rows: [['Thời gian thi dự kiến', '04/01/2027 – 18/01/2027'], ['Đối tượng', 'Sinh viên đại học hệ chính quy']], notes: ['Mang theo thẻ sinh viên khi vào phòng thi.', 'Phản hồi trùng lịch thi về Phòng Khảo thí trước 10/12/2026.'], file: 'Lich-thi-cuoi-ky-HK1-2026-2027.pdf (0.9 MB)' },
    { id: 7, cat: 'Sự kiện', t: 'Ngày hội việc làm CNTT & AI Career Fair 2026', from: 'Khoa CNTT', at: relDate(-5, 10, 0), body: 'Cơ hội gặp gỡ doanh nghiệp công nghệ, tìm hiểu thực tập sớm và tham quan các phòng lab AI.', rows: [['Địa điểm', 'Cơ sở Linh Trung, TP. Thủ Đức']], notes: [] },
    { id: 8, cat: 'Học vụ', t: 'Hướng dẫn rà soát tiến độ tích lũy 138 TC ngành TTNT', from: 'Phòng Đào tạo', at: relDate(-6, 9, 0), body: 'Sinh viên K2025 chủ động kiểm tra 4 khối kiến thức và chuẩn ngoại ngữ đầu ra Bậc 3/6 ngay từ năm 2.', rows: [['Đối tượng', 'Sinh viên K2025']], notes: ['Xem chi tiết tại mục Quản lí học tập › Chương trình đào tạo.'] }];
const AS = [
    { id: 1, sem: CUR_SEM, ma: 'CSC10003', title: 'Lab 04 – Đa hình & Kế thừa trong C++', desc: 'Cài đặt hệ thống quản lý hình học sử dụng lớp trừu tượng, hàm ảo và quản lý bộ nhớ an toàn.\n- Thiết kế sơ đồ lớp UML.\n- Viết unit test cho các phương thức tính diện tích/chu vi.\n- Nộp mã nguồn kèm báo cáo ngắn.', due: relDate(3, 23, 59), sub: null, attach: 'De-bai_CSC10003_Lab04.pdf' },
    { id: 2, sem: CUR_SEM, ma: 'CSC10008', title: 'Bài tập Chương 3 – Lập trình Socket TCP/UDP', desc: 'Xây dựng ứng dụng chat client–server cơ bản bằng Python/C++ sử dụng TCP Socket và phân tích gói tin bằng Wireshark.', due: relDate(5, 23, 59), sub: null, attach: 'De-bai_CSC10008_Ch3.pdf' },
    { id: 3, sem: CUR_SEM, ma: 'MTH00044', title: 'Bài tập Xác suất thống kê – Kiểm định giả thuyết', desc: 'Giải 5 bài toán ước lượng khoảng tin cậy và kiểm định giả thuyết bằng R hoặc Python (SciPy).', due: relDate(8, 23, 59), sub: null, attach: 'De-bai_MTH00044_BT3.pdf' },
    { id: 4, sem: CUR_SEM, ma: 'MTH00050', title: 'Bài tập Toán học tổ hợp – Hàm sinh & Đồ thị', desc: 'Trình bày lời giải chi tiết các bài toán đếm nâng cao dùng nguyên lý bù trừ và hàm sinh.', due: relDate(10, 23, 59), sub: null, attach: 'De-bai_MTH00050_BT2.pdf' },
    { id: 5, sem: CUR_SEM, ma: 'CSC10003', title: 'Lab 03 – Nạp chồng toán tử (Operator Overloading)', desc: 'Cài đặt lớp PhanSo và MaTran hỗ trợ đầy đủ các toán tử số học và nhập xuất luồng.', due: relDate(-4, 23, 59), sub: fd(relDate(-5)) + ', 21:10', subFile: 'Lab03_CSC10003_25120001.zip', attach: 'De-bai_CSC10003_Lab03.pdf' },
    { id: 6, sem: CUR_SEM, ma: 'CSC10008', title: 'Lab 02 – Phân tích giao thức HTTP & DNS', desc: 'Bắt gói tin thực tế với Wireshark và trả lời 10 câu hỏi phân tích header HTTP/DNS.', due: relDate(-6, 23, 59), sub: fd(relDate(-7)) + ', 19:24', subFile: 'Lab02_CSC10008_Wireshark.pdf', attach: 'De-bai_CSC10008_Lab02.pdf' },
    { id: 7, sem: CUR_SEM, ma: 'PHY00002', title: 'Báo cáo bài tập Điện từ học – Chương 2', desc: 'Giải bộ câu hỏi tự luận về định luật Gauss và điện thế.', due: relDate(-2, 23, 59), sub: null, attach: 'De-bai_PHY00002_Ch2.pdf' },
    { id: 101, sem: 'HK1 - 2025', ma: 'MTH00021', title: 'Bài tập Chương 3 – Ứng dụng tích phân & Chuỗi số', desc: 'Trình bày lời giải chi tiết 8 bài tập về tích phân suy rộng và tiêu chuẩn hội tụ chuỗi số.', due: new Date(2025, 10, 20, 23, 59), sub: '19/11/2025, 20:45', subFile: 'Bai-nop_MTH00021_Ch3.pdf', gradeNote: '9.0/10 · Lời giải chặt chẽ', attach: 'De-bai_MTH00021_Ch3.pdf' },
    { id: 102, sem: 'HK1 - 2025', ma: 'MTH00045', title: 'Bài tập Toán rời rạc – Logic vị từ & Quan hệ', desc: 'Chứng minh các tương đương logic, quy nạp toán học và biểu diễn quan hệ tương đương.', due: new Date(2025, 10, 28, 23, 59), sub: '27/11/2025, 22:15', subFile: 'Bai-nop_MTH00045_BT2.pdf', gradeNote: '8.5/10 · Đạt yêu cầu', attach: 'De-bai_MTH00045_BT2.pdf' },
    { id: 103, sem: 'HK1 - 2025', ma: 'CSC00009', title: 'Đồ án nhóm – Ứng dụng HCMUS Student Dashboard', desc: 'Phân tích yêu cầu, thiết kế giao diện và xây dựng ứng dụng quản lý học tập cá nhân cho sinh viên AI K2025.', due: new Date(2025, 11, 22, 23, 59), sub: '21/12/2025, 18:30', subFile: 'Do-an_CSC00009_NhomBinhYen.zip', gradeNote: '9.5/10 · Xuất sắc', attach: 'Yeu-cau-do-an_CSC00009.pdf' },
    { id: 104, sem: 'HK1 - 2025', ma: 'CSC10013', title: 'Lab 05 – Mảng động, Con trỏ & Xử lý tệp C++', desc: 'Xây dựng chương trình quản lý danh sách sinh viên dùng con trỏ, struct và đọc/ghi tệp nhị phân.', due: new Date(2025, 11, 15, 23, 59), sub: '14/12/2025, 21:05', subFile: 'Lab05_CSC10013_25120001.zip', gradeNote: '9.0/10 · Code sạch, vượt qua 10/10 test case', attach: 'De-bai_CSC10013_Lab05.pdf' },
    { id: 105, sem: 'HK1 - 2025', ma: 'BAA00101', title: 'Tiểu luận giữa kỳ – Phép biện chứng trong kỷ nguyên AI', desc: 'Viết bài tiểu luận 10 trang vận dụng nguyên lý mối liên hệ phổ biến vào phát triển trí tuệ nhân tạo.', due: new Date(2025, 11, 5, 23, 59), sub: '04/12/2025, 16:40', subFile: 'Tieu-luan_BAA00101_25120001.docx', gradeNote: '8.0/10 · Lập luận tốt', attach: 'Huong-dan-tieu-luan_BAA00101.pdf' },
    { id: 106, sem: 'HK2 - 2025', ma: 'MTH00022', title: 'Bài tập Vi tích phân 2 – Tích phân bội & Đường', desc: 'Giải hệ thống bài tập tích phân kép, tích phân bội ba trong tọa độ cầu và định lý Green.', due: new Date(2026, 3, 25, 23, 59), sub: '25/04/2026, 22:50', subFile: 'Bai-nop_MTH00022_BT4.pdf', gradeNote: '6.5/10 · Cần ôn kỹ phần đổi biến', attach: 'De-bai_MTH00022_BT4.pdf' },
    { id: 107, sem: 'HK2 - 2025', ma: 'MTH00035', title: 'Lab Python – Trị riêng, Vector riêng & Phân tích SVD', desc: 'Cài đặt thuật toán nén ảnh bằng phân tích giá trị kỳ dị (SVD) với NumPy và báo cáo sai số.', due: new Date(2026, 4, 10, 23, 59), sub: '09/05/2026, 19:20', subFile: 'Lab_MTH00035_SVD_25120001.zip', gradeNote: '8.5/10 · Trực quan hóa tốt', attach: 'De-bai_MTH00035_SVD.pdf' },
    { id: 108, sem: 'HK2 - 2025', ma: 'CSC10004', title: 'Đồ án CTDL&GT – Cây AVL & Đường đi ngắn nhất', desc: 'Cài đặt cây cân bằng AVL, bảng băm xử lý đụng độ và thuật toán Dijkstra trên đồ thị lớn.', due: new Date(2026, 4, 28, 23, 59), sub: '27/05/2026, 23:12', subFile: 'Do-an_CSC10004_DSA.zip', gradeNote: '8.0/10 · Đạt đầy đủ tiêu chí hiệu năng', attach: 'De-bai_CSC10004_DoAn.pdf' },
    { id: 109, sem: 'HK2 - 2025', ma: 'PHY00001', title: 'Báo cáo thí nghiệm Vật lý đại cương (Cơ – Nhiệt)', desc: 'Tổng hợp số liệu đo đạc, tính sai số và vẽ đồ thị cho 4 bài thí nghiệm Cơ học & Nhiệt học.', due: new Date(2026, 4, 18, 23, 59), sub: '17/05/2026, 15:30', subFile: 'Bao-cao_PHY00001_CoNhiet.pdf', gradeNote: '8.5/10 · Tính sai số chính xác', attach: 'Mau-bao-cao_PHY00001.docx' },
    { id: 110, sem: 'HK2 - 2025', ma: 'BAA00004', title: 'Bài tập tình huống – Quyền sở hữu trí tuệ phần mềm', desc: 'Phân tích 2 tình huống thực tế về bản quyền mã nguồn mở và bảo vệ dữ liệu cá nhân theo luật Việt Nam.', due: new Date(2026, 4, 12, 23, 59), sub: '11/05/2026, 20:05', subFile: 'Tinh-huong_BAA00004.docx', gradeNote: '8.5/10 · Dẫn chiếu điều luật đầy đủ', attach: 'Tinh-huong_BAA00004.pdf' }
];
const defComps = (qt = 8, gk = 8, ck = 9, w = [20, 30, 50]) => [
    { name: 'Quá trình', score: qt, w: w[0] },
    { name: 'Giữa kỳ', score: gk, w: w[1] },
    { name: 'Cuối kỳ', score: ck, w: w[2] }
];
const getComps = g => Array.isArray(g && g.comps) && g.comps.length ? g.comps : defComps(g ? g.qt : 8, g ? g.gk : 8, g ? g.ck : 9, g && g.w ? g.w : [20, 30, 50]);
const fmtComps = g => getComps(g).map(c => `${c.name}: ${(+c.score).toFixed(1)} (${c.w}%)`).join(' · ');
const G0 = [
    ['MTH00021', '2025-1', 7.5, 7.0, 8.0],
    ['MTH00045', '2025-1', 7.5, 8.0, 8.0],
    ['BAA00101', '2025-1', 7.5, 7.0, 7.5],
    ['CSC00009', '2025-1', 8.5, 8.0, 8.5],
    ['CSC10013', '2025-1', 8.0, 8.5, 9.0],
    ['BAA00004', '2025-2', 8.0, 8.0, 8.5],
    ['MTH00022', '2025-2', 5.0, 5.5, 4.0],
    ['MTH00035', '2025-2', 8.0, 8.5, 8.0],
    ['PHY00001', '2025-2', 7.0, 7.5, 7.5],
    ['CSC10004', '2025-2', 7.0, 7.0, 7.5],
    ['BAA00021', '2025-2', 8.0, 8.0, 8.5]
].map(r => ({ ma: r[0], hk: r[1], comps: defComps(r[2], r[3], r[4]) }));
/* Lưu trữ đa tài khoản trên localStorage (hcmus_accounts, hcmus_u_<email>)
   và quản lý phiên đăng nhập trên sessionStorage (hcmus_session, tự đăng xuất khi đóng tab). */
const SID = '25120001', DEF_EMAIL_USER = '25120001', EMAIL_DOMAIN = '@student.hcmus.edu.vn';
const DEMO_EMAIL = (DEF_EMAIL_USER + EMAIL_DOMAIN).toLowerCase();
const VN_PROVINCES = ['TP. Hồ Chí Minh', 'Hà Nội', 'Hải Phòng', 'Huế', 'Đà Nẵng', 'Cần Thơ', 'An Giang', 'Bắc Ninh', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Tĩnh', 'Hưng Yên', 'Khánh Hòa', 'Lai Châu', 'Lâm Đồng', 'Lạng Sơn', 'Lào Cai', 'Nghệ An', 'Ninh Bình', 'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sơn La', 'Tây Ninh', 'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long'];
const matchProvince = raw => { const t = String(raw || '').trim().toLowerCase(); return t ? (VN_PROVINCES.find(p => p.toLowerCase() === t) || '') : ''; };
const normEmailUser = raw => String(raw || '').trim().toLowerCase().replace(/@student\.hcmus\.edu\.vn$/i, '');
const normEmail = raw => { const u = normEmailUser(raw); return u ? u + EMAIL_DOMAIN : '' };
const userKey = em => 'hcmus_u_' + String(em || DEMO_EMAIL).toLowerCase();
const emptyTT = () => Object.fromEntries(TT_SEMS.map(k => [k, []]));
const def = () => ({ isDemo: true, auth: false, pw: 'hcmus2025', theme: 'auto', read: { 1: 0, 2: 0, 3: 0, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1 }, star: {}, subs: {}, unsub: {}, delAs: [], dueOv: {}, metaOv: {}, customNotifs: [], customAs: [], tt: cloneTT(TT_DATA, true), plan: clonePlan(PLAN0), grades: G0.map(g => ({ ma: g.ma, hk: g.hk, comps: g.comps.map(c => ({ ...c })) })), st: {}, prof: { name: 'Nguyễn Văn A', dob: '15/08/2005', sex: 'Nam', phone: '0388123456', addr: 'TP. Hồ Chí Minh', email: DEMO_EMAIL, avatar: '' }, lang: 'vi', plans: [], simPlan: null, nset: { Email: 1, 'Thông báo đẩy': 1, 'Nhắc hạn nộp': 1 }, langCert: { type: '', score: '', passed: false }, gdqpCert: false, migGdqp: true, migTTCut: true, migP2: true, migTTStd: true, migGdqp3w: true });
const defBlank = (name, email, pw) => ({ isDemo: false, auth: false, pw, theme: 'auto', read: {}, star: {}, subs: {}, unsub: {}, delAs: AS.map(a => a.id), dueOv: {}, metaOv: {}, customNotifs: [], customAs: [], tt: emptyTT(), plan: clonePlan(PLAN0), grades: [], st: {}, prof: { name, dob: '', sex: '', phone: '', addr: '', email: email.toLowerCase(), avatar: '' }, lang: 'vi', plans: [], simPlan: null, nset: { Email: 1, 'Thông báo đẩy': 1, 'Nhắc hạn nộp': 1 }, langCert: { type: '', score: '', passed: false }, gdqpCert: false, migGdqp: true, migTTCut: true, migP2: true, migTTStd: true, migGdqp3w: true });
function loadAccounts() {
    const base = [{ name: 'Nguyễn Văn A', email: DEMO_EMAIL, pw: 'hcmus2025' }];
    try {
        const raw = JSON.parse(localStorage.getItem('hcmus_accounts') || 'null');
        if (Array.isArray(raw) && raw.length) {
            if (!raw.some(a => a.email.toLowerCase() == DEMO_EMAIL)) raw.unshift(base[0]);
            return raw;
        }
        const leg = JSON.parse(localStorage.getItem('hcmus_v2') || 'null');
        if (leg && Array.isArray(leg.accounts) && leg.accounts.length) {
            localStorage.setItem('hcmus_accounts', JSON.stringify(leg.accounts));
            return leg.accounts;
        }
    } catch (e) { }
    return base;
}
let ACCOUNTS = loadAccounts();
const saveAccounts = () => { try { localStorage.setItem('hcmus_accounts', JSON.stringify(ACCOUNTS)) } catch (e) { } };
const getSession = () => { try { return sessionStorage.getItem('hcmus_session') || '' } catch (e) { return '' } };
const setSession = em => { try { em ? sessionStorage.setItem('hcmus_session', em.toLowerCase()) : sessionStorage.removeItem('hcmus_session') } catch (e) { } };
function loadUserState(email, acc) {
    const em = String(email || DEMO_EMAIL).toLowerCase(), isDemo = em == DEMO_EMAIL;
    const base = isDemo ? def() : defBlank((acc && acc.name) || normEmailUser(em), em, (acc && acc.pw) || '');
    let saved = null;
    try {
        saved = JSON.parse(localStorage.getItem(userKey(em)) || 'null');
        if (!saved && isDemo) {
            const leg = JSON.parse(localStorage.getItem('hcmus_v2') || 'null');
            if (leg && (!leg.prof || !leg.prof.email || leg.prof.email.toLowerCase() == DEMO_EMAIL)) saved = leg;
        }
    } catch (e) { }
    if (!saved) return base;
    const merged = {
        ...base, ...saved, isDemo, auth: false,
        prof: { ...base.prof, ...(saved.prof || {}), email: em },
        tt: cloneTT(saved.tt, isDemo),
        plan: clonePlan(saved.plan),
        delAs: Array.isArray(saved.delAs) ? saved.delAs : base.delAs,
        dueOv: saved.dueOv || {},
        metaOv: saved.metaOv || {},
        customNotifs: saved.customNotifs || [], customAs: saved.customAs || [], unsub: saved.unsub || {},
        simPlan: saved.simPlan && typeof saved.simPlan == 'object' ? saved.simPlan : null,
        langCert: { ...base.langCert, ...(saved.langCert || {}) }
    };
    if (isDemo && !merged.migP2) {
        merged.plan['HK2 - 2025'] = (merged.plan['HK2 - 2025'] || []).filter(m => m != 'PHY00081' && m != 'BAA00030');
        if (!(merged.plan['HK1 - 2026'] || []).includes('BAA00030')) merged.plan['HK1 - 2026'].push('BAA00030');
        merged.grades = (merged.grades || []).filter(g => !(g.ma == 'PHY00081' && g.hk == '2025-2') && !(g.ma == 'BAA00030' && g.hk == '2025-2'));
        merged.gdqpCert = false; merged.migP2 = true;
    }
    if (!merged.migTTCut) {
        ['HK2 - 2026', 'HK1 - 2027', 'HK2 - 2027', 'HK1 - 2028', 'HK2 - 2028'].forEach(k => merged.tt[k] = []);
        merged.migTTCut = true;
    }
    if (isDemo && !merged.migTTStd) {
        ['HK1 - 2025', 'HK2 - 2025', 'HK1 - 2026'].forEach(k => {
            merged.tt[k] = (TT_DATA[k] || []).map(x => [...x]);
        });
        merged.migTTStd = true;
    }
    if (!merged.migGdqp3w) {
        TT_SEMS.forEach(k => {
            if (!Array.isArray(merged.tt[k])) return;
            const hadGdqp = merged.tt[k].some(t => t[2] == 'BAA00030');
            if (hadGdqp) {
                merged.tt[k] = merged.tt[k].filter(t => t[2] != 'BAA00030');
                if (isHk1Sem(k)) merged.tt[k].push(mkGdqpSlot(k));
            }
        });
        merged.migGdqp3w = true;
    }
    return merged;
}
const sv = (silent = false) => {
    const em = (S && S.prof && S.prof.email) ? S.prof.email.toLowerCase() : DEMO_EMAIL;
    const copy = { ...S }; delete copy.auth; delete copy.accounts;
    try {
        localStorage.setItem(userKey(em), JSON.stringify(copy));
        return true;
    } catch (e) {
        try {
            const slim = JSON.parse(JSON.stringify(copy, (k, val) => k === 'dataUrl' && typeof val === 'string' && val.length > 200000 ? '' : val));
            localStorage.setItem(userKey(em), JSON.stringify(slim));
        } catch (e2) { }
        if (!silent) toast('Cảnh báo: Tệp vượt quá giới hạn bộ nhớ localStorage của trình duyệt. Tệp vẫn tải được trong phiên hiện tại nhưng không lưu dài hạn khi tải lại trang.');
        return false;
    }
};
const fmtSize = b => {
    if (b == null || isNaN(b)) return '';
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
    return (b / 1048576).toFixed(2) + ' MB';
};
const fileMeta = f => {
    if (!f) return null;
    if (typeof f === 'object' && f.name) return { name: f.name, size: f.size, type: f.type || '', dataUrl: f.dataUrl || '' };
    const raw = String(f).trim();
    if (!raw) return null;
    const m = raw.match(/^(.*?)\s*\(([\d.]+\s*(?:B|KB|MB|GB))\)$/i);
    return { name: m ? m[1].trim() : raw, sizeText: m ? m[2] : '', size: null, type: '', dataUrl: '' };
};
const fileSizeLbl = fm => !fm ? '' : (fm.size != null ? fmtSize(fm.size) : (fm.sizeText || ''));
function readFileObj(f, onDone) {
    if (!f) return;
    if (!/\.(pdf|docx|zip)$/i.test(f.name)) return toast('Chỉ hỗ trợ tệp PDF, DOCX hoặc ZIP.');
    if (f.size > 50 * 1048576) return toast('Tệp vượt quá 50 MB.');
    if (f.size > 3.5 * 1048576) toast('Lưu ý: Tệp lớn hơn 3.5 MB có thể vượt giới hạn bộ nhớ localStorage của trình duyệt.');
    const rd = new FileReader();
    U.readingFile = true;
    rd.onload = () => {
        U.readingFile = false;
        onDone({ name: f.name, size: f.size, type: f.type || '', dataUrl: String(rd.result || '') });
    };
    rd.onerror = () => {
        U.readingFile = false;
        toast('Không thể đọc nội dung tệp. Vui lòng thử lại.');
    };
    rd.readAsDataURL(f);
}
function downloadFileObj(f, fallbackInfo) {
    const fm = fileMeta(f);
    if (!fm) return toast('Không tìm thấy tệp để tải xuống.');
    if (fm.dataUrl) {
        try {
            const a = document.createElement('a');
            a.href = fm.dataUrl;
            a.download = fm.name;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            toast('Đang tải xuống: ' + fm.name);
            return;
        } catch (e) {
            return toast('Không thể tải xuống tệp ' + fm.name);
        }
    }
    try {
        const infoText = fallbackInfo || `Tệp minh họa: ${fm.name}\nHCMUS Student Dashboard (Offline)\nGhi chú: Đây là tệp mẫu mặc định chưa có nội dung nhị phân gốc. Hãy tải lên tệp thực tế để lưu và tải lại nguyên vẹn.`;
        const blob = new Blob([infoText], { type: fm.type || 'application/octet-stream' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fm.name;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast('Đã tải tệp minh họa: ' + fm.name);
    } catch (e) {
        toast('Không thể tạo tệp tải xuống.');
    }
}
const initSess = getSession();
const initAcc = initSess ? ACCOUNTS.find(a => a.email.toLowerCase() == initSess.toLowerCase()) : null;
let S = initAcc ? loadUserState(initAcc.email, initAcc) : def();
S.auth = !!initAcc;
const curSid = () => (S && S.prof && S.prof.email ? normEmailUser(S.prof.email) : SID);
const U = { r: 'home', authTab: 'login', q: '', qOpen: false, modal: null, nf: 'Tất cả', nq: '', ns: 1, wkOff: 0, selDay: null, calYM: null, tv: 'Theo tuần', ttSem: CUR_SEM, af: 'Tất cả', aq: '', as: 1, hwSem: CUR_SEM, resub: null, files: {}, newAsFile: null, editAsFile: null, readingFile: false, sem: CUR_SEM, stt: 'Tổng quan', stf: [], ctBlk: 'all', ctType: 'all', ctSts: [], ctQ: '', gp: 1, gq: '', ghk: 'Tất cả học kỳ', gFail: false, gsid: curSid(), gf: { ma: 'CSC10003', hk: '2026-1', comps: defComps(8, 8, 9) }, gm: null, sim: { goal: '8.50', sc: 'imp', off: {}, tg: {} }, imp: { stage: 1, rows: [], raw: null, w: [20, 30, 50], fileW: null, ok: false, done: false }, impHk: '2026-1', exp: { hk: 'Tất cả', fmt: 'xlsx', cmp: true, type: 'detail' }, sset: 'Thông tin tài khoản', edit: false, profDraft: null, profErr: {}, profLastAddr: '', profAddrRej: false, sb: false, sbCol: false, lerr: '', lcsDraft: null, lcsErr: '', rep: [] };
function hydrateSim() {
    const sp = S && S.simPlan;
    if (sp && typeof sp == 'object') {
        U.sim = {
            goal: sp.goal != null ? String(sp.goal) : '8.50',
            sc: ['imp', 'retake_imp', 'all'].includes(sp.sc) ? sp.sc : 'imp',
            off: { ...(sp.off || {}) },
            tg: { ...(sp.tg || {}) }
        };
    } else {
        U.sim = { goal: '8.50', sc: 'imp', off: {}, tg: {} };
    }
}
hydrateSim();
function resetSessionUI() {
    U.r = 'home'; U.q = ''; U.qOpen = false; U.modal = null; U.nq = ''; U.aq = ''; U.resub = null; U.files = {}; U.newAsFile = null; U.editAsFile = null; U.readingFile = false;
    U.stf = []; U.ctSts = []; U.gp = 1; U.gq = ''; U.ghk = 'Tất cả học kỳ'; U.gFail = false; U.gsid = curSid(); U.gm = null; U.lcsDraft = null; U.lcsErr = '';
    U.imp = { stage: 1, rows: [], raw: null, w: [20, 30, 50], fileW: null, ok: false, done: false }; U.rep = []; U.edit = false; U.profDraft = null; U.profErr = {}; U.profLastAddr = ''; U.profAddrRej = false; U.lerr = '';
    hydrateSim();
}
const avHtml = (sz = 34) => `<span class="av" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.42)}px;overflow:hidden">${S.prof.avatar ? `<img src="${S.prof.avatar}" alt="Avatar">` : esc((S.prof.name || 'A').trim().split(' ').pop()[0] || 'A')}</span>`;
function validateProf(d) {
    const err = {};
    if (!String(d.name || '').trim()) err.name = 'Vui lòng nhập họ và tên.';
    const ph = String(d.phone || '').replace(/\s+/g, '');
    if (ph && !/^0\d{9}$/.test(ph)) err.phone = 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.';
    const dobStr = String(d.dob || '').trim();
    if (dobStr) {
        const m = dobStr.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
        if (!m) err.dob = 'Ngày sinh phải đúng định dạng DD/MM/YYYY (VD: 15/08/2005).';
        else {
            const dd = +m[1], mm = +m[2], yy = +m[3], dt = new Date(yy, mm - 1, dd), td = now();
            const age = (td - dt) / (365.25 * DAY);
            if (dt.getFullYear() != yy || dt.getMonth() != mm - 1 || dt.getDate() != dd || dt > td || age < 16 || age > 60) err.dob = 'Ngày sinh không hợp lệ (ngày thực tế, tuổi từ 16 đến 60).';
        }
    }
    const addrStr = String(d.addr || '').trim();
    if (addrStr && !matchProvince(addrStr)) err.addr = 'Vui lòng chọn Quê quán hợp lệ từ danh sách gợi ý (34 tỉnh/thành phố).';
    const eu = normEmailUser(d.emailUser);
    if (!eu || !/^[a-zA-Z0-9._-]+$/.test(eu)) err.emailUser = 'Tên email không hợp lệ (chỉ dùng chữ cái, số và ký tự . _ -).';
    return err;
}
function syncProfFieldErr(fk) {
    const msg = (U.profErr && U.profErr[fk]) || '';
    const inp = $('#pd_' + fk);
    if (inp) {
        const wrap = fk == 'emailUser' ? inp.closest('.email-grp') : inp;
        if (wrap) wrap.classList.toggle('in-err', !!msg);
    }
    const errEl = $('#err_' + fk);
    if (errEl) { errEl.textContent = msg; errEl.style.display = msg ? '' : 'none'; }
}
function checkProfFieldOnBlur(el) {
    if (!el || !U.edit) return;
    const id = el.id || '';
    if (!id.startsWith('pd_')) return;
    const fk = id.slice(3);
    U.profDraft = U.profDraft || {};
    U.profErr = U.profErr || {};
    if (fk == 'addr') {
        const raw = String(el.value || '').trim();
        if (!raw) {
            U.profDraft.addr = '';
            U.profLastAddr = '';
            U.profAddrRej = false;
            delete U.profErr.addr;
        } else {
            const hit = matchProvince(raw);
            if (hit) {
                U.profDraft.addr = hit;
                U.profLastAddr = hit;
                U.profAddrRej = false;
                el.value = hit;
                delete U.profErr.addr;
            } else {
                const prev = U.profLastAddr || '';
                U.profDraft.addr = prev;
                el.value = prev;
                U.profAddrRej = true;
                U.profErr.addr = 'Vui lòng chọn Quê quán hợp lệ từ danh sách gợi ý (34 tỉnh/thành phố).';
            }
        }
        syncProfFieldErr('addr');
        return;
    }
    U.profDraft[fk] = el.value;
    const allErr = validateProf(U.profDraft);
    if (allErr[fk]) U.profErr[fk] = allErr[fk];
    else delete U.profErr[fk];
    syncProfFieldErr(fk);
}
function compressAvatar(file) {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) return toast('Chỉ hỗ trợ ảnh định dạng JPG, PNG hoặc WebP.');
    if (file.size > 10 * 1048576) return toast('Ảnh quá lớn (tối đa 10 MB).');
    const rd = new FileReader();
    rd.onload = () => {
        const img = new Image();
        img.onload = () => {
            const sz = 256, cv = document.createElement('canvas');
            cv.width = sz; cv.height = sz;
            const ctx = cv.getContext('2d'), minS = Math.min(img.width, img.height), sx = (img.width - minS) / 2, sy = (img.height - minS) / 2;
            ctx.drawImage(img, sx, sy, minS, minS, 0, 0, sz, sz);
            S.prof.avatar = cv.toDataURL('image/jpeg', 0.82);
            sv(); toast('Đã cập nhật ảnh đại diện thành công.'); render();
        };
        img.onerror = () => toast('Không thể đọc tệp ảnh này.');
        img.src = rd.result;
    };
    rd.readAsDataURL(file);
}
/* Quy tắc tính điểm và xếp loại học lực HCMUS (K2025):
   - Điểm tổng kết học phần tính trên thang 10, làm tròn 1 chữ số thập phân (r1).
   - Điểm chữ (let_) và hệ 4 (h4) quy đổi theo quy chế; hỗ trợ điểm đặc biệt I, M, BL.
   - ĐTB tích lũy (ĐTBTL – chỉ tính môn đạt >= 5.0) và ĐTB học kỳ/toàn khóa (tính cả môn rớt < 5.0) làm tròn 2 chữ số thập phân (r2).
   - Xếp loại học lực 6 bậc HCMUS (Xuất sắc: 9.0–10, Giỏi: 8.0–<9.0, Khá: 7.0–<8.0, Trung bình: 5.0–<7.0, Yếu: 4.0–<5.0, Kém: <4.0) và quy tắc hạ bậc tốt nghiệp khi TC học lại > 10% (13.8 TC). */
const r1 = x => Math.round((x + 1e-9) * 10) / 10, r2 = x => Math.round((x + 1e-9) * 100) / 100, f2 = x => r2(x).toFixed(2);
const SP_META = {
    I: { label: 'I – Hoãn thi', short: 'Hoãn thi (I)', cls: 'wa', pass: false, fail: false, acc: false },
    M: { label: 'M – Miễn học', short: 'Miễn học (M)', cls: 'ok', pass: true, fail: false, acc: true },
    BL: { label: 'BL – Bảo lưu điểm', short: 'Bảo lưu (BL)', cls: 'ok', pass: true, fail: false, acc: true }
};
const spOf = g => (g && g.special && SP_META[g.special]) ? g.special : '';
const isSpecial = g => !!spOf(g);
const tot = g => { if (isSpecial(g)) return null; const cs = getComps(g); return r1(cs.reduce((a, c) => a + (+c.score || 0) * (+c.w || 0), 0) / 100) };
const let_ = x => x >= 9 ? 'A+' : x >= 8 ? 'A' : x >= 7 ? 'B+' : x >= 6 ? 'B' : x >= 5 ? 'C' : x >= 4 ? 'D+' : x >= 3 ? 'D' : 'F';
const h4 = x => x >= 9 ? 4.0 : x >= 8 ? 3.5 : x >= 7 ? 3.0 : x >= 6 ? 2.5 : x >= 5 ? 2.0 : x >= 4 ? 1.5 : x >= 3 ? 1.0 : 0.0;
const pass = x => x >= 5;
const gradePass = g => { const sp = spOf(g); return sp ? SP_META[sp].pass : pass(tot(g)); };
const gradeFail = g => { const sp = spOf(g); return sp ? SP_META[sp].fail : !pass(tot(g)); };
const rank10 = (x, tc = 1) => {
    if (!tc) return 'Chưa xếp loại';
    const v = r2(x);
    return v >= 9 ? 'Xuất sắc' : v >= 8 ? 'Giỏi' : v >= 7 ? 'Khá' : v >= 5 ? 'Trung bình' : v >= 4 ? 'Yếu' : 'Kém';
};
const rankInfo = (x, tc) => {
    if (!tc) return { label: 'Chưa xếp loại', group: '' };
    const v = r2(x);
    return { label: rank10(v, tc), group: v >= 5 ? 'Loại đạt' : 'Loại không đạt' };
};
const gradRankInfo = (x, tc, retakeTc) => {
    const base = rankInfo(x, tc);
    if (!tc) return { ...base, demoted: false, origLabel: base.label };
    const demoted = retakeTc > 13.8 && (base.label == 'Xuất sắc' || base.label == 'Giỏi');
    const label = demoted ? (base.label == 'Xuất sắc' ? 'Giỏi' : 'Khá') : base.label;
    return { label, group: base.group, demoted, origLabel: base.label };
};
const isGdqp = m => !!(CS[m] && CS[m].cg == 'gdqp');
const isAv = m => !!(CS[m] && CS[m].cg == 'av');
function evalLangCert(type, scoreStr) {
    const t = String(type || '').trim(), raw = String(scoreStr || '').trim();
    if (!t || !raw) return { evaluated: false, ok: false, invalid: false, msg: '' };
    const up = raw.toUpperCase(), norm = raw.replace(/,/g, '.');
    if (/(?:^|[^\dA-Z])-\s*\d/.test(norm)) return { evaluated: true, ok: false, invalid: true, msg: 'Điểm số không được là số âm.' };
    const nums = (norm.match(/\d+(?:\.\d+)?/g) || []).map(Number);
    if (t == 'IELTS') {
        if (!nums.length) return { evaluated: true, ok: false, invalid: true, msg: 'Vui lòng nhập điểm số IELTS hợp lệ từ 0.0 đến 9.0 (bước nhảy 0.5).' };
        const v = nums[0], halfStep = Math.abs(v * 2 - Math.round(v * 2)) < 1e-6;
        if (v < 0 || v > 9.0 || !halfStep) return { evaluated: true, ok: false, invalid: true, msg: `Điểm IELTS không hợp lệ (${v}): chỉ nhận từ 0.0 – 9.0 theo bước nhảy 0.5 (VD: 4.5, 5.0, 6.5).` };
        const ok = v >= 4.5;
        return { evaluated: true, ok, invalid: false, msg: ok ? `Đạt chuẩn đầu ra (IELTS ${v.toFixed(1)} ≥ 4.5)` : `Chưa đạt ngưỡng IELTS ≥ 4.5 (hiện nhập: ${v.toFixed(1)})` };
    }
    if (t == 'TOEIC 4 kỹ năng') {
        if (!nums.length) return { evaluated: true, ok: false, invalid: true, msg: 'Vui lòng nhập điểm TOEIC (VD: 500/200 cho Nghe-Đọc / Nói-Viết).' };
        if (nums[0] < 0 || nums[0] > 990) return { evaluated: true, ok: false, invalid: true, msg: `Điểm TOEIC Nghe-Đọc không hợp lệ (${nums[0]}): thang chuẩn 0 – 990.` };
        if (nums.length >= 2 && (nums[1] < 0 || nums[1] > 400)) return { evaluated: true, ok: false, invalid: true, msg: `Điểm TOEIC Nói-Viết không hợp lệ (${nums[1]}): thang chuẩn 0 – 400.` };
        if (nums.length < 2) return { evaluated: true, ok: false, invalid: false, msg: 'Nhập đủ 2 điểm Nghe-Đọc / Nói-Viết (VD: 500/200; chuẩn ≥ 450 & ≥ 181).' };
        const ok = nums[0] >= 450 && nums[1] >= 181;
        return { evaluated: true, ok, invalid: false, msg: ok ? `Đạt chuẩn đầu ra (Nghe-Đọc ${nums[0]} ≥ 450, Nói-Viết ${nums[1]} ≥ 181)` : `Chưa đạt ngưỡng TOEIC 4 kỹ năng (cần Nghe-Đọc ≥ 450 & Nói-Viết ≥ 181)` };
    }
    if (t == 'VSTEP (Khung 6 bậc VN)') {
        if (/BẬC\s*(?:0|[7-9]|\d{2,})/i.test(up)) return { evaluated: true, ok: false, invalid: true, msg: 'Khung năng lực ngoại ngữ Việt Nam chỉ có từ Bậc 1 đến Bậc 6 (VD: Bậc 3, B1, 4.0).' };
        const hasLvl = /A[12]|B[12]|C[12]|BẬC\s*[1-6]/i.test(up);
        if (nums.length && !hasLvl && (nums[0] < 0 || nums[0] > 10)) return { evaluated: true, ok: false, invalid: true, msg: `Điểm VSTEP không hợp lệ (${nums[0]}): chỉ nhận thang điểm từ 0.0 – 10.0 hoặc bậc B1–C2.` };
        if (!hasLvl && !nums.length) return { evaluated: true, ok: false, invalid: true, msg: 'Vui lòng nhập điểm VSTEP (0.0 – 10.0) hoặc bậc (B1, B2, Bậc 3/6...).' };
        const isLowLvl = /\bA[12]\b|BẬC\s*[12](?:\D|$)/i.test(up);
        const ok = !isLowLvl && (/B[12]|C[12]|BẬC\s*[3-6]/i.test(up) || (nums.length >= 1 && nums[0] >= 4.0 && nums[0] <= 10));
        return { evaluated: true, ok, invalid: false, msg: ok ? `Đạt chuẩn đầu ra VSTEP (${raw} ≥ B1 / 4.0)` : `Chưa đạt ngưỡng VSTEP (cần B1, Bậc 3/6 hoặc ≥ 4.0)` };
    }
    if (t == 'TOEFL iBT') {
        if (!nums.length || nums[0] < 0 || nums[0] > 120) return { evaluated: true, ok: false, invalid: true, msg: `Điểm TOEFL iBT không hợp lệ: chỉ nhận từ 0 – 120.` };
        const ok = nums[0] >= 45;
        return { evaluated: true, ok, invalid: false, msg: ok ? `Đạt chuẩn đầu ra (TOEFL iBT ${nums[0]} ≥ 45)` : `Chưa đạt ngưỡng TOEFL iBT ≥ 45` };
    }
    if (t == 'TOEFL ITP') {
        if (!nums.length || nums[0] < 0 || nums[0] > 677) return { evaluated: true, ok: false, invalid: true, msg: `Điểm TOEFL ITP không hợp lệ: chỉ nhận từ 0 – 677.` };
        const ok = nums[0] >= 450;
        return { evaluated: true, ok, invalid: false, msg: ok ? `Đạt chuẩn đầu ra (TOEFL ITP ${nums[0]} ≥ 450)` : `Chưa đạt ngưỡng TOEFL ITP ≥ 450` };
    }
    if (t == 'TOEFL CBT') {
        if (!nums.length || nums[0] < 0 || nums[0] > 300) return { evaluated: true, ok: false, invalid: true, msg: `Điểm TOEFL CBT không hợp lệ: chỉ nhận từ 0 – 300.` };
        const ok = nums[0] >= 133;
        return { evaluated: true, ok, invalid: false, msg: ok ? `Đạt chuẩn đầu ra (TOEFL CBT ${nums[0]} ≥ 133)` : `Chưa đạt ngưỡng TOEFL CBT ≥ 133` };
    }
    if (t == 'PET (Cambridge)') {
        if (nums.length && (nums[0] < 0 || nums[0] > 230)) return { evaluated: true, ok: false, invalid: true, msg: `Điểm Cambridge PET không hợp lệ (${nums[0]}): thang chuẩn 0 – 230 hoặc bậc B1–C2.` };
        const ok = /B[12]|C[12]|PASS|ĐẠT|MERIT|DISTINCTION/i.test(up) || (nums.length >= 1 && nums[0] >= 140);
        return { evaluated: true, ok, invalid: false, msg: ok ? `Đạt chuẩn đầu ra Cambridge PET (${raw})` : `Chưa đạt ngưỡng Cambridge PET (cần B1 hoặc ≥ 140)` };
    }
    if (t == 'BULATS') {
        if (!nums.length || nums[0] < 0 || nums[0] > 100) return { evaluated: true, ok: false, invalid: true, msg: `Điểm BULATS không hợp lệ: chỉ nhận từ 0 – 100.` };
        const ok = nums[0] >= 40;
        return { evaluated: true, ok, invalid: false, msg: ok ? `Đạt chuẩn đầu ra (BULATS ${nums[0]} ≥ 40)` : `Chưa đạt ngưỡng BULATS ≥ 40` };
    }
    const ok = /ĐẠT|PASS|CÓ|CỬ NHÂN|B[12]|C[12]/i.test(up);
    return { evaluated: true, ok, invalid: false, msg: ok ? `Đạt chuẩn đầu ra (${t})` : `Nhập "Đạt" hoặc kết quả hợp lệ để tự động xác nhận` };
}
function autoEvalLangCert() {
    const rawVal = U.lcsDraft !== null ? U.lcsDraft : S.langCert.score;
    const ev = evalLangCert(S.langCert.type, rawVal);
    if (ev.invalid) {
        U.lcsErr = ev.msg;
        return false;
    }
    U.lcsErr = '';
    if (U.lcsDraft !== null) {
        S.langCert.score = U.lcsDraft;
        U.lcsDraft = null;
    }
    if (!ev.evaluated) { sv(); return true; }
    if (ev.ok && !S.langCert.passed) {
        S.langCert.passed = true;
        syncAllTT();
        sv();
        toast('Tự động xác nhận Đạt chuẩn Ngoại ngữ (' + S.langCert.type + ') & đồng bộ Quản lí học tập.');
    } else if (!ev.ok && S.langCert.passed) {
        S.langCert.passed = false;
        syncAllTT();
        sv();
    } else {
        sv();
    }
    return true;
}
// Đồng bộ hai chiều giữa trạng thái học phần (Quản lí học tập) và Thời khóa biểu
function courseStatus(m, sem, stObj = S) {
    const hk = semToHk(sem);
    const gr = (stObj.grades || []).find(g => g.ma == m && g.hk == hk);
    const grFail = gr && gradeFail(gr);
    if (isGdqp(m) && stObj && stObj.gdqpCert && !grFail) return 'Đã hoàn thành';
    if (isAv(m) && stObj && stObj.langCert && stObj.langCert.passed) return 'Đã hoàn thành';
    if (gr) {
        const sp = spOf(gr);
        if (sp == 'I') return 'Đang học';
        if (sp == 'M' || sp == 'BL') return 'Đã hoàn thành';
        return pass(tot(gr)) ? 'Đã hoàn thành' : 'Chưa đạt';
    }
    const savedSt = stObj.st && stObj.st[m + sem];
    if (savedSt && savedSt != 'Đang chờ') return savedSt;
    return (stObj.isDemo && sem == CUR_SEM ? ST0[m] : null) || 'Chưa học';
}
function findFreeSlot(existing, ma) {
    const room = ma == 'BAA00030' ? 'Khu GDQP' : ma.startsWith('BAA0002') ? 'Sân TD' : ma.startsWith('CSC') ? 'B.204' : ma.startsWith('MTH') ? 'E.202' : ma.startsWith('PHY') ? 'F.104' : 'C.301';
    for (const [p1, p2] of [[1, 3], [6, 8], [4, 5], [9, 10]]) {
        for (let d = 0; d < 6; d++) {
            const cand = mkPeriod(d, ma, room, 'cs2', p1, p2);
            if (!existing.some(t => slotsOverlap(t, cand))) return cand;
        }
    }
    return mkPeriod(0, ma, room, 'cs2', 9, 10);
}
function syncTT(sem, stObj = S) {
    if (!stObj) return;
    stObj.tt = stObj.tt || emptyTT();
    const pl = (stObj.plan && stObj.plan[sem]) || [];
    const isPast = TT_SEMS.indexOf(sem) < TT_SEMS.indexOf(CUR_SEM);
    const isCancelled = m => stObj.st && stObj.st[m + sem] == 'Đã hủy';
    const isCertExempt = m => !isPast && ((isGdqp(m) && stObj.gdqpCert && !(stObj.grades || []).some(g => g.ma == m && g.hk == semToHk(sem) && gradeFail(g))) || (isAv(m) && stObj.langCert && stObj.langCert.passed));
    const active = pl.filter(m => {
        if (isCancelled(m) || isCertExempt(m)) return false;
        const sv_ = courseStatus(m, sem, stObj);
        return (isPast && stObj.isDemo) ? sv_ != 'Đã hủy' : ['Đang học', 'Đã đăng ký'].includes(sv_);
    });
    const cur = Array.isArray(stObj.tt[sem]) ? stObj.tt[sem] : [];
    const keep = m => {
        if (!pl.includes(m) || isCancelled(m) || isCertExempt(m)) return false;
        const sv_ = courseStatus(m, sem, stObj);
        return (isPast && stObj.isDemo) ? sv_ != 'Đã hủy' : ['Đang học', 'Đã đăng ký', 'Đã hoàn thành', 'Chưa đạt'].includes(sv_);
    };
    const next = cur.filter(t => keep(t[2]));
    active.forEach(ma => {
        if (next.some(t => t[2] == ma)) return;
        if (isGdqp(ma)) {
            if (isHk1Sem(sem)) next.push(mkGdqpSlot(sem));
            return;
        }
        const tpl = (TT_DATA[sem] || []).filter(t => t[2] == ma);
        if (tpl.length) tpl.forEach(t => next.push([...t]));
        else next.push(findFreeSlot(next, ma));
    });
    stObj.tt[sem] = next;
}
function syncAllTT(stObj = S) { TT_SEMS.forEach(sm => syncTT(sm, stObj)); }
syncAllTT(S);
function findConflicts(sem, codes) {
    const slots = getTT(sem).filter(t => codes.includes(t[2]) && !isGdqpIntensive(t));
    const out = [];
    for (let i = 0; i < slots.length; i++) {
        for (let j = i + 1; j < slots.length; j++) {
            const a = slots[i], b = slots[j];
            if (a[2] != b[2] && slotsOverlap(a, b)) {
                const ra = slotRange(a), rb = slotRange(b);
                out.push(`${a[2]} (${ra.timeStr}) và ${b[2]} (${rb.timeStr}) trùng giờ ${DN[a[0]]}`);
            }
        }
    }
    return [...new Set(out)];
}
/* Tổng hợp tín chỉ tích lũy, ĐTBTL (chỉ tính môn đạt >= 5.0), ĐTB toàn khóa (gồm cả môn rớt),
   tổng TC học lại (Điều 19.3), tiến độ 4 khối kiến thức và 7 môn điều kiện theo QĐ 3087/2026. */
function stats() {
    const best = {}, retakeSet = new Set();
    S.grades.forEach(g => {
        if (!CS[g.ma]) return;
        const sp = spOf(g), x = sp ? null : tot(g);
        if (!isCond(g.ma) && !sp && !pass(x)) retakeSet.add(g.ma);
        const prev = best[g.ma];
        if (!prev || (sp !== 'I' && (prev.sp === 'I' || String(g.hk).localeCompare(String(prev.g.hk)) >= 0))) best[g.ma] = { g, x, sp };
    });
    let tc = 0, tcPassGpa = 0, tcGpa = 0, tcCondAcc = 0, s10Pass = 0, s4Pass = 0, s10All = 0;
    const bad = [], blk = { dc: 0, csn: 0, nganh: 0, tn: 0 }, cond = { av: 0, gdtc: 0, gdqp: 0 };
    const hasPA3Base = !!(best['CSC10204'] && gradePass(best['CSC10204'].g));
    let pa3ElectiveUsed = false;
    const addBlock = (info, c) => {
        if (info.g && info.block != 'tn' && hasPA3Base && !pa3ElectiveUsed) {
            blk.tn += c;
            pa3ElectiveUsed = true;
        } else if (blk[info.block] !== undefined) {
            blk[info.block] += c;
        }
    };
    Object.keys(best).forEach(ma => {
        const { g, x, sp } = best[ma], info = CS[ma], c = info.tc;
        if (info.block == 'cond') {
            if (sp == 'M' || sp == 'BL' || (!sp && pass(x))) {
                cond[info.cg] = (cond[info.cg] || 0) + c;
                if (info.cg == 'gdtc' || info.cg == 'gdqp') tcCondAcc += c;
            }
            return;
        }
        if (sp == 'I') return;
        if (sp == 'M' || sp == 'BL') {
            tc += c;
            addBlock(info, c);
            return;
        }
        tcGpa += c;
        s10All += x * c;
        if (pass(x)) {
            tc += c;
            tcPassGpa += c;
            s10Pass += x * c;
            s4Pass += h4(x) * c;
            addBlock(info, c);
        } else {
            bad.push(g);
        }
    });
    const gdqpFailed = !!(best['BAA00030'] && gradeFail(best['BAA00030'].g));
    const gdqpPassedCourse = !!(best['BAA00030'] && gradePass(best['BAA00030'].g));
    const passTd1 = !!(best['BAA00021'] && gradePass(best['BAA00021'].g));
    const passTd2 = !!(best['BAA00022'] && gradePass(best['BAA00022'].g));
    if (S.gdqpCert && !gdqpFailed && cond.gdqp < 4) {
        tcCondAcc += (4 - cond.gdqp);
        cond.gdqp = 4;
    }
    const avCourseTc = cond.av;
    if (S.langCert && S.langCert.passed && cond.av < 12) {
        cond.av = 12;
    }
    const retakeTc = [...retakeSet].reduce((a, ma) => a + tcOf(ma), 0);
    const retakePct = r2(retakeTc / 138 * 100);
    const g10 = tcPassGpa ? r2(s10Pass / tcPassGpa) : 0;
    const g4 = tcPassGpa ? r2(s4Pass / tcPassGpa) : 0;
    const g10All = tcGpa ? r2(s10All / tcGpa) : 0;
    return { tc, tcPassGpa, tcGpa, tcAll: tc + tcCondAcc, tcCondAcc, g10, g4, g10All, bad, s10: s10Pass, s4: s4Pass, s10All, blk, cond, best, retakeTc, retakePct, avCourseTc, gdqpFailed, gdqpPassedCourse, passTd1, passTd2 };
}
function blocks(s) {
    const st = s && s.blk ? s : stats();
    return [
        ['Giáo dục đại cương', Math.min(st.blk.dc, 56), 56, st.blk.dc, '42 BB + 14 TC'],
        ['Cơ sở ngành', Math.min(st.blk.csn, 38), 38, st.blk.csn, '38 BB'],
        ['Ngành / Chuyên ngành', Math.min(st.blk.nganh, 34), 34, st.blk.nganh, '16 BB + 8 TC + 10 tự do'],
        ['Tốt nghiệp', Math.min(st.blk.tn, 10), 10, st.blk.tn, '10 TC']
    ];
}
function semGpa() {
    const byHk = {};
    S.grades.forEach(g => {
        if (!CS[g.ma] || isCond(g.ma) || isSpecial(g)) return;
        const c = tcOf(g.ma), x = tot(g);
        if (!byHk[g.hk]) byHk[g.hk] = { s10: 0, tc: 0 };
        byHk[g.hk].s10 += x * c;
        byHk[g.hk].tc += c;
    });
    return Object.keys(byHk).sort((a, b) => a.localeCompare(b)).map(hk => {
        const p = hk.split('-'), lbl = p.length == 2 ? `HK${p[1]}-${p[0].slice(-2)}` : hk;
        return [lbl, byHk[hk].tc ? r2(byHk[hk].s10 / byHk[hk].tc) : 0, hk];
    });
}
function semWarnings() {
    return semGpa().map((item, idx) => {
        const [lbl, gpa, hk] = item, lim = idx === 0 ? 2.0 : 2.5;
        return gpa < lim ? { hk, lbl, gpa, lim, isFirst: idx === 0 } : null;
    }).filter(Boolean);
}
const ring = (p, c, sz) => { const r = 44, L = 2 * Math.PI * r; return `<div class="ring" style="width:${sz || 120}px;height:${sz || 120}px"><svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--bd)" stroke-width="9"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="${c || 'var(--p)'}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${L * p / 100} ${L}" transform="rotate(-90 50 50)"/></svg><b>${Math.round(p)}%</b></div>` };
let UNDO_FN = null;
function toast(m, undoFn) {
    const t = $('#toast');
    UNDO_FN = typeof undoFn == 'function' ? undoFn : null;
    t.innerHTML = `<div class="toast" role="status"><span>${esc(m)}</span>${UNDO_FN ? `<button type="button" class="btn-undo" data-a="undo">Hoàn tác</button>` : ''}</div>`;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { t.innerHTML = ''; UNDO_FN = null; }, UNDO_FN ? 8000 : 2600);
}
const allNotifs = () => [...(S.isDemo ? NT : []), ...(S.customNotifs || []).map(n => ({ ...n, at: new Date(n.at) }))].sort((a, b) => b.at - a.at);
function pushNotif({ cat = 'Học vụ', t, from = 'Hệ thống tự động', body = '', rows = [], notes = [], auto = true, at, asId = null }) {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    S.customNotifs = S.customNotifs || [];
    S.customNotifs.unshift({ id, cat, t, from, at: (at ? new Date(at) : now()).toISOString(), body, rows, notes, auto, ...(asId != null ? { asId } : {}) });
    S.read[id] = 0;
    sv();
    return id;
}
const allAs = sem => {
    const del = new Set(S.delAs || []), ov = S.dueOv || {};
    const applyOv = a => {
        const o = ov[a.id];
        if (!o) return a;
        const patch = typeof o == 'string' ? { due: o } : o;
        return { ...a, ...patch, due: new Date(patch.due || a.due) };
    };
    const list = [...AS.map(applyOv), ...(S.customAs || []).map(a => applyOv({ ...a, due: new Date(a.due) }))].filter(a => !del.has(a.id));
    return sem ? list.filter(a => a.sem == sem) : list;
};
function pruneOrphanNotifs() {
    if (!Array.isArray(S.customNotifs) || !S.customNotifs.length) return;
    const curList = allAs(), liveIds = new Set(curList.map(a => a.id)), liveTitles = new Set(curList.map(a => `Nhắc deadline mới: ${a.ma} – ${a.title}`));
    const before = S.customNotifs.length;
    S.customNotifs = S.customNotifs.filter(n => {
        if (n.asId != null) return liveIds.has(n.asId);
        if (n.auto && typeof n.t == 'string' && n.t.startsWith('Nhắc deadline mới: ')) return liveTitles.has(n.t);
        return true;
    });
    if (S.customNotifs.length != before) sv();
}
pruneOrphanNotifs();
const asSubInfo = a => {
    if (S.unsub && S.unsub[a.id]) return null;
    const s = S.subs[a.id];
    if (s) return typeof s == 'string' ? { at: s, file: 'Bai-nop_' + a.ma + '.pdf', note: '' } : s;
    if (a.sub) return { at: a.sub, file: a.subFile || ('Bai-lam_' + a.ma + '.pdf'), note: a.gradeNote || '' };
    return null;
};
const unread = () => allNotifs().filter(n => !S.read[n.id]).length;
const dl = a => a.getTime ? Math.ceil((a - now()) / DAY) : 0;
const asStat = a => asSubInfo(a) ? 'sub' : a.due < now() ? 'late' : 'todo';
const asSub = a => { const s = asSubInfo(a); return s ? s.at : '' };
const left = a => { const n = Math.ceil((a.due - now()) / DAY); if (n <= 0) return 'Hôm nay'; return n >= 7 ? Math.round(n / 7) + ' tuần nữa' : n + ' ngày nữa' };
function wkStart(off) {
    const d0 = now(), day = (d0.getDay() + 6) % 7;
    const mon = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() - day + (off ?? U.wkOff) * 7);
    mon.setHours(0, 0, 0, 0);
    return mon;
}
const NAV = [['home', 'Trang chủ', 'home'], ['notif', 'Thông báo', 'bell'], ['tt', 'Thời khoá biểu', 'cal'], ['hw', 'Bài tập', 'edit'], ['study', 'Quản lí học tập', 'cap'], ['res', 'Kết quả học tập', 'chart'], ['set', 'Cài đặt', 'gear']];
const nav = r => ({ grad: 'res', exp: 'res' }[r] || r);
// Các hàm dựng giao diện SPA theo từng phân hệ chức năng
function login() {
    const isReg = U.authTab == 'register';
    const pwField = (label, name, ac, min = 0) => `<label class="f">${label}<div class="pw-wrap"><input class="in" type="password" name="${name}" autocomplete="${ac}" ${min ? `minlength="${min}"` : ''} required><button type="button" class="pw-eye" data-a="tpw" aria-label="Hiện mật khẩu">${ic('eye')}</button></div></label>`;
    return `<div class="lgn"><div class="cd" style="max-width:440px;width:100%;padding:24px"><div style="text-align:center;margin-bottom:16px"><svg viewBox="0 0 24 24" class="i" style="width:48px;height:48px;color:var(--p)"><path d="${P.cap}"/></svg><h1 style="margin:8px 0 0;font-size:22px">HCMUS Student Dashboard</h1><p class="sub">Học tập thông minh · Kết nối tương lai</p></div>
<div class="tabs" style="width:100%;margin-bottom:16px"><button type="button" class="${!isReg ? 'on' : ''}" style="flex:1" data-a="authtab" data-v="login">Đăng nhập</button><button type="button" class="${isReg ? 'on' : ''}" style="flex:1" data-a="authtab" data-v="register">Đăng ký tài khoản</button></div>
${!isReg ? `<form data-f="login">
<label class="f">Email sinh viên<div class="email-grp"><input class="in" name="email" placeholder="VD: 25120001" autocomplete="username" required><span class="em-suf">${EMAIL_DOMAIN}</span></div></label>
${pwField('Mật khẩu', 'pw', 'current-password')}
<div style="text-align:right;margin:-6px 0 8px"><button type="button" data-a="forgotpw" style="color:var(--p);font-size:13px;font-weight:600;padding:2px 4px">Quên mật khẩu?</button></div>
${U.lerr ? `<div class="msg er" role="alert">${ic('warn')} ${esc(U.lerr)}</div>` : ''}
<button class="btn" style="width:100%;margin-top:8px">Đăng nhập</button>
</form>` : `<form data-f="register">
<label class="f">Họ và tên sinh viên<input class="in" name="name" placeholder="VD: Nguyễn Văn A" required></label>
<label class="f">Email sinh viên<div class="email-grp"><input class="in" name="email" placeholder="VD: 25120001" autocomplete="username" required><span class="em-suf">${EMAIL_DOMAIN}</span></div></label>
${pwField('Mật khẩu (tối thiểu 8 ký tự)', 'pw', 'new-password', 8)}
${pwField('Nhập lại mật khẩu', 'pw2', 'new-password', 8)}
${U.lerr ? `<div class="msg er" role="alert">${ic('warn')} ${esc(U.lerr)}</div>` : ''}
<button class="btn" style="width:100%;margin-top:12px">Tạo tài khoản & Đăng nhập</button>
</form>`}
</div></div>`
}
function netBadge() {
    const on = navigator.onLine !== false;
    return `<span id="net-badge" class="pill ${on ? 'ok' : 'wa'}" role="status" aria-live="polite" title="${on ? 'Đang trực tuyến – Dữ liệu vẫn được lưu cục bộ trên thiết bị' : 'Đang ngoại tuyến – Mọi thao tác được lưu an toàn trong localStorage'}"><span class="ndot"></span>${on ? 'Online' : 'Offline – Đang lưu cục bộ'}</span>`;
}
function syncNetBadge(notify) {
    const el = $('#net-badge');
    if (el) el.outerHTML = netBadge();
    if (notify) toast(navigator.onLine ? 'Đã kết nối lại Internet.' : 'Đang ở chế độ Offline – Dữ liệu tiếp tục lưu cục bộ.');
}
function quickSearchHtml() {
    const q = U.q.trim().toLowerCase();
    let drop = '';
    if (U.qOpen && q) {
        const csHits = Object.keys(CS).filter(m => (m + ' ' + CS[m].name + ' ' + CS[m].sub).toLowerCase().includes(q)).slice(0, 5);
        const asHits = allAs().filter(a => (a.ma + ' ' + nm(a.ma) + ' ' + (a.title || '')).toLowerCase().includes(q)).slice(0, 4);
        const ntHits = allNotifs().filter(n => (n.t + ' ' + n.from + ' ' + n.body).toLowerCase().includes(q)).slice(0, 4);
        const parts = [];
        if (csHits.length) parts.push(`<div class="sg">Học phần CTĐT (${csHits.length})</div>${csHits.map(m => `<button class="li" data-a="qcs" data-v="${m}"><span class="ico">${ic('book')}</span><div class="x"><b>${m} – ${esc(CS[m].name)}</b><small>${CS[m].tc} TC · ${esc(CS[m].sub)}</small></div></button>`).join('')}`);
        if (asHits.length) parts.push(`<div class="sg">Bài tập (${asHits.length})</div>${asHits.map(a => `<button class="li" data-a="qas" data-v="${a.id}"><span class="ico">${ic('edit')}</span><div class="x"><b>${a.ma} – ${esc(nm(a.ma))}</b><small>Hạn: ${fd(a.due)} · ${asStat(a) == 'sub' ? 'Đã nộp' : asStat(a) == 'late' ? 'Quá hạn' : 'Chưa nộp'}</small></div></button>`).join('')}`);
        if (ntHits.length) parts.push(`<div class="sg">Thông báo (${ntHits.length})</div>${ntHits.map(n => `<button class="li" data-a="qnt" data-v="${n.id}"><span class="ico">${ic('bell')}</span><div class="x"><b>${esc(n.t)}</b><small>${esc(n.from)} · ${fd(n.at)}</small></div></button>`).join('')}`);
        drop = `<div class="sdrop" role="listbox">${parts.join('') || '<p class="sub" style="padding:10px;margin:0;text-align:center">Không tìm thấy kết quả phù hợp.</p>'}</div>`;
    }
    return `<div class="srch"><span class="sico">${ic('search')}</span><input class="in" id="gsearch" data-i="q" placeholder="Tìm học phần, bài tập, thông báo..." value="${esc(U.q)}" autocomplete="off" aria-label="Tìm kiếm nhanh">${U.q ? `<button class="sclr" data-a="qclr" aria-label="Xóa tìm kiếm">${ic('x')}</button>` : ''}${drop}</div>`;
}
function shell(c) {
    const u = unread(); return `<div class="app${U.sbCol ? ' sb-col' : ''}">${U.sb ? '<div class="sb-ov" data-a="sb" aria-hidden="true"></div>' : ''}<nav class="sb${U.sb ? ' open' : ''}" aria-label="Điều hướng"><div class="lg"><svg viewBox="0 0 24 24" class="i" style="color:#9DC1FF"><path d="${P.cap}"/></svg>HCMUS</div>
${NAV.map(n => `<button class="nv${nav(U.r) == n[0] ? ' on' : ''}" data-a="go" data-v="${n[0]}">${ic(n[2])}${n[1]}${n[0] == 'notif' && u ? `<span class="bg">${u}</span>` : ''}</button>`).join('')}<div class="ft">Learn · Grow · Connect<br><button class="nv" data-a="logout" style="justify-content:center;margin-top:8px">Đăng xuất</button></div></nav>
<div class="mn"><header class="tb"><button class="btn o mb" data-a="sb" aria-label="Đóng/mở menu điều hướng" title="Đóng/mở menu điều hướng" style="padding:0 10px">${ic('menu')}</button><div><h1>HCMUS Student Dashboard</h1><small>Học tập thông minh · Kết nối tương lai</small></div><span class="sp"></span>
${quickSearchHtml()}
${netBadge()}
<button class="btn o" data-a="theme" aria-label="Đổi giao diện sáng/tối" style="padding:0 10px">${ic('moon')}</button>
<button data-a="go" data-v="notif" aria-label="Thông báo" style="position:relative;padding:8px">${ic('bell')}${u ? '<span class="dot" style="position:absolute;top:6px;right:6px"></span>' : ''}</button>
<button class="row" data-a="go" data-v="set">${avHtml(34)}<b>${esc(S.prof.name)}</b></button></header>
<main class="ct">${c}</main></div></div>`
}
function hdr(t, s, back) { return `<div class="row"><div><h1 class="pg">${t}</h1><p class="sub">${s || ''}</p></div><span class="sp"></span>${back ? `<button class="btn o" data-a="go" data-v="res">${ic('back')} Về Kết quả học tập</button>` : ''}</div>` }
function stuBar() { return `<div class="cd row" style="padding:10px 16px">${ic('user')}<span>Mã sinh viên: <b>${esc(curSid())}</b> · <b>${esc(S.prof.name)}</b> · Trí tuệ nhân tạo — Khóa 2025</span><span class="sp"></span><span class="pill in2">${S.isDemo ? 'Dữ liệu minh họa' : 'Tài khoản cá nhân'}</span></div>` }
function home() {
    const s = stats(), mon = (S.plan && S.plan[CUR_SEM]) || [], stt = m => courseStatus(m, CUR_SEM);
    const activeMon = mon.filter(m => ['Đang học', 'Đã đăng ký'].includes(stt(m)));
    const gradedCnt = Object.keys(s.best).length, monCnt = activeMon.length || gradedCnt, monLbl = activeMon.length ? 'Môn học' : (gradedCnt ? 'Môn đã có điểm' : 'Môn học');
    const tc = activeMon.reduce((a, m) => a + regTcOf(m), 0), pr = Math.min(100, s.tc / 138 * 100), sg = semGpa();
    const activeSpecSet = new Set(TT_SEMS.flatMap(sm => ((S.plan && S.plan[sm]) || []).filter(m => !isCond(m) && ['Đang học', 'Đã đăng ký'].includes(courseStatus(m, sm)) && !(s.best[m] && gradePass(s.best[m].g)))));
    const curSpec = [...activeSpecSet].reduce((a, m) => a + tcOf(m), 0);
    const hw = allAs(CUR_SEM).filter(a => asStat(a) == 'todo').sort((a, b) => a.due - b.due).slice(0, 3), ns = allNotifs().slice(0, 3);
    const st = (i, v, l, r, sub = '') => `<button class="cd st" data-a="go" data-v="${r}">${ic(i)}<div><b>${v}</b><span>${l}</span>${sub ? `<br><small class="sub">${sub}</small>` : ''}</div></button>`;
    return `<div class="cd"><h2 style="font-size:22px;margin:0">Xin chào, ${esc(S.prof.name)}! 👋</h2><p class="sub" style="margin:0">Chúc bạn có một ngày học tập hiệu quả!</p></div>
<div class="g4">${st('book', monCnt, monLbl, activeMon.length ? 'study' : 'res')}${st('cap', tc, 'Tín chỉ học kỳ', 'study')}${st('star', f2(s.g10), 'ĐTB tích lũy', 'res', rankInfo(s.g10, s.tcPassGpa).label)}<button class="cd st" data-a="go" data-v="grad">${ring(pr, 'var(--ok)', 64)}<div><b>${Math.round(pr)}%</b><span>Tiến độ</span></div></button></div>
<div class="g2"><div class="cd"><h3>${ic('cal')} Thời khóa biểu tuần này <button class="btn o" style="margin-left:auto;min-height:32px" data-a="go" data-v="tt">Xem chi tiết</button></h3>${[...weekSlotsFor(CUR_SEM, wkStart(0))].sort((a, b) => (a[0] - b[0]) || (slotRange(a).startMin - slotRange(b).startMin)).map(t => `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--bd)"><span class="pill in2" style="width:60px;justify-content:center">${DN[t[0]]}</span><b>${t[2]} – ${esc(nm(t[2]))}</b><span class="sp"></span><span>${esc(t[4] || slotRange(t).timeStr)}</span><span>${ic('pin')} ${isGdqpIntensive(t) ? esc(t[3]) : 'Phòng ' + esc(t[3])}${!isGdqpIntensive(t) && t[5] && campusTag(t[5]) ? ' · ' + esc(campusTag(t[5])) : ''}</span></div>`).join('') || '<p class="sub">Chưa có lịch học trong tuần này.</p>'}</div>
<div class="cd"><h3>${ic('edit')} Bài tập sắp đến hạn <button class="btn o" style="margin-left:auto;min-height:32px" data-a="go" data-v="hw">Xem tất cả</button></h3>${hw.length ? hw.map(a => `<button class="li" data-a="qas" data-v="${a.id}"><span class="ico">${ic('file')}</span><div class="x"><b>${a.ma} – ${esc(nm(a.ma))}</b><small>Hạn: ${fd(a.due)}</small></div><span class="pill ${dl(a.due) <= 3 ? 'wa' : 'in2'}">${left(a)}</span></button>`).join('') : '<p class="sub">Không có bài tập sắp đến hạn.</p>'}</div></div>
<div class="g3"><div class="cd"><h3>${ic('chart')} Tiến độ học tập</h3><div class="row">${ring(pr)}<div><div class="lg2"><i style="background:var(--ok)"></i>Đã hoàn thành ${s.tc} TC</div><div class="lg2"><i style="background:var(--p)"></i>Đang học (CTĐT) ${curSpec} TC</div><div class="lg2"><i style="background:var(--bd)"></i>Còn lại ${Math.max(0, 138 - s.tc - curSpec)} TC</div></div></div></div>
<div class="cd"><h3>ĐTB theo học kỳ (Hệ 10)</h3>${sg.length ? `<div class="bars">${sg.map(g => `<div title="ĐTB học kỳ (Hệ 10): ${f2(g[1])} / 10"><i style="height:${Math.max(6, g[1] / 10 * 100)}px"></i><b>${f2(g[1])}</b><br><small class="sub">${g[0]}</small></div>`).join('')}</div>` : '<p class="sub">Chưa có dữ liệu điểm học kỳ.</p>'}</div>
<div class="cd"><h3>Thông báo mới nhất</h3>${ns.length ? ns.map(n => `<button class="li" data-a="open" data-v="${n.id}"><span class="ico">${ic('bell')}</span><div class="x"><b>${esc(n.t)}</b><small>${fd(n.at)} ${ft(n.at)}</small></div></button>`).join('') : '<p class="sub">Chưa có thông báo nào.</p>'}</div></div>`
}
function notif() {
    const all = allNotifs(), cats = ['Tất cả', 'Học vụ', 'Đào tạo', 'Sự kiện', 'Khác'], cnt = c => all.filter(n => c == 'Tất cả' || n.cat == c).length;
    const q = U.nq.toLowerCase(), L = all.filter(n => (U.nf == 'Tất cả' || n.cat == U.nf) && (n.t + n.from + n.body).toLowerCase().includes(q)), sel = all.find(n => n.id == U.ns) || all[0];
    const curNow = now(), yest = new Date(curNow.getTime() - DAY);
    const grp = {}; L.forEach(n => { const k = isSameDay(n.at, curNow) ? 'Hôm nay' : isSameDay(n.at, yest) ? 'Hôm qua' : 'Trước đó'; (grp[k] = grp[k] || []).push(n) });
    const isCustom = sel && (S.customNotifs || []).some(x => x.id == sel.id);
    return `<div class="g2" style="grid-template-columns:3fr 2fr"><div class="cd"><div class="row"><h1 class="pg" style="font-size:22px">${ic('bell')} Thông báo</h1><span class="sp"></span><button class="btn" data-a="newnotif">${ic('plus')} Tạo nhắc nhở</button><button class="btn o" data-a="readall">${ic('check')} Đánh dấu tất cả đã đọc</button></div>
<div class="tabs" style="margin:12px 0">${cats.map(c => `<button class="${U.nf == c ? 'on' : ''}" data-a="nf" data-v="${c}">${c} (${cnt(c)})</button>`).join('')}</div>
<input class="in" id="nq" data-i="nq" placeholder="Tìm kiếm thông báo..." value="${esc(U.nq)}" aria-label="Tìm kiếm thông báo">
${Object.keys(grp).map(k => `<h3 style="margin:16px 0 4px">${k}</h3>${grp[k].map(n => `<button class="li${sel && n.id == sel.id ? ' on' : ''}" data-a="open" data-v="${n.id}">${S.read[n.id] ? '<span style="width:8px"></span>' : '<span class="dot" title="Chưa đọc"></span>'}<span class="ico">${ic(S.star[n.id] ? 'star' : 'bell')}</span><div class="x"><b>${esc(n.t)}</b><small>${esc(n.from)} · ${ft(n.at)}, ${fd(n.at)}</small></div>${ic('go')}</button>`).join('')}`).join('') || '<p class="sub">Không có thông báo phù hợp.</p>'}</div>
<div class="cd">${sel ? `<div class="row"><span class="pill in2">${esc(sel.cat)}</span>${sel.auto ? '<span class="pill ok">Tự động</span>' : isCustom ? '<span class="pill wa">Nhắc nhở cá nhân</span>' : ''}<span class="sp"></span><button data-a="star" data-v="${sel.id}" aria-label="Đánh dấu quan trọng" style="color:${S.star[sel.id] ? 'var(--wa)' : 'var(--t2)'}">${ic('star')}</button></div><h2 style="font-size:20px;margin-top:12px">${esc(sel.t)}</h2><p class="sub"><b>${esc(sel.from)}</b><br>${ft(sel.at)}, ${fd(sel.at)}</p><p style="white-space:pre-line">${esc(sel.body)}</p>${(sel.rows || []).map(r => `<div class="row" style="padding:8px 0;border-top:1px solid var(--bd)"><b style="width:130px">${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join('')}${(sel.notes || []).length ? `<b>Lưu ý</b><ul>${sel.notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${sel.file ? `<div class="li" style="background:var(--soft)">${ic('file')}<div class="x"><b>${esc(sel.file.split(' (')[0])}</b><small>(${esc(sel.file.split(' (')[1] || '')}</small></div><button class="btn o" data-a="attach" data-v="${sel.id}" aria-label="Tải tệp đính kèm">${ic('down')}</button></div>` : ''}<div class="row" style="margin-top:12px"><button class="btn o" data-a="read" data-v="${sel.id}">${S.read[sel.id] ? 'Đánh dấu chưa đọc' : 'Đánh dấu đã đọc'}</button>${isCustom ? `<button class="btn o" style="color:var(--er)" data-a="delnotif" data-v="${sel.id}">${ic('trash')} Xóa nhắc nhở</button>` : ''}</div>` : '<p class="sub">Chọn một thông báo để xem chi tiết.</p>'}</div></div>`
}
function tt() {
    const curNow = now(), ws = wkStart(), we = new Date(ws.getTime() + 6 * DAY), dd = i => new Date(ws.getTime() + i * DAY);
    const curTT = getTT(U.ttSem), sc = [...new Set(curTT.map(t => t[2]))];
    const weekTT = weekSlotsFor(U.ttSem, ws);
    const hasGdqpInSem = curTT.some(isGdqpIntensive);
    const cw0 = wkStart(0), cw1 = wkStart(1);
    const upcoming = [cw0, cw1].flatMap(base => weekSlotsFor(CUR_SEM, base).map(t => {
        const sr = slotRange(t);
        return { t, sr, at: new Date(base.getTime() + t[0] * DAY + sr.startMin * 60000) };
    })).filter(x => x.at >= curNow).sort((a, b) => a.at - b.at);
    const nxt = upcoming[0];
    const isoOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const isSelD = d => U.selDay && isoOf(d) == U.selDay;
    const totalH = (CAL_END - CAL_START) * HOUR_H, curMin = curNow.getHours() * 60 + curNow.getMinutes();
    const hours = Array.from({ length: CAL_END - CAL_START + 1 }, (_, i) => CAL_START + i);
    const hrBg = Array.from({ length: CAL_END - CAL_START }, () => '<div class="gcal-hr"></div>').join('');
    const dayCol = c => {
        const dt = dd(c), td = isSameDay(dt, curNow), sd = !td && isSelD(dt);
        const placed = layoutDayEvents(weekTT.filter(x => x[0] == c));
        const evHtml = placed.map(({ t, r, col, cols }) => {
            const clStart = Math.max(CAL_START * 60, Math.min(CAL_END * 60 - 15, r.startMin));
            const clEnd = Math.max(clStart + 25, Math.min(CAL_END * 60, r.endMin));
            const topPx = ((clStart - CAL_START * 60) * HOUR_H / 60).toFixed(1);
            const hPx = Math.max(30, (clEnd - clStart) * HOUR_H / 60 - 2).toFixed(1);
            const wPct = (100 / cols).toFixed(3), lPct = (col * 100 / cols).toFixed(3);
            const isG = isGdqpIntensive(t), csTxt = isG ? '' : campusShort(r.campus), csTag = isG ? 'GDQP' : campusTag(r.campus);
            const roomMeta = isG ? esc(t[3]) : `P.${esc(t[3])}${csTxt ? ' · ' + esc(csTxt) : ''}`;
            const tip = `${t[2]} – ${nm(t[2])}\n${r.periodLbl ? r.periodLbl + ' · ' : ''}${r.timeStr}\n${isG ? t[3] : 'Phòng ' + t[3] + ' · ' + csTxt}`;
            return `<button type="button" class="gcal-ev" data-a="clsdet" data-v="${t[2]}" title="${esc(tip)}" style="--h:${hue(t[2])};top:${topPx}px;height:${hPx}px;left:calc(${lPct}% + 2px);width:calc(${wPct}% - 4px)"><div class="gcal-ev-top"><span>${t[2]}</span>${csTag ? `<span class="gcal-ev-cs">${esc(csTag)}</span>` : ''}</div><div class="gcal-ev-nm">${esc(nm(t[2]))}</div><div class="gcal-ev-meta">${r.periodLbl ? `<b>${esc(r.periodLbl)}</b> · ` : ''}${esc(r.timeStr)}</div><div class="gcal-ev-meta">${roomMeta}</div></button>`;
        }).join('');
        const nowLine = td && curMin >= CAL_START * 60 && curMin <= CAL_END * 60
            ? `<div class="gcal-now" style="top:${((curMin - CAL_START * 60) * HOUR_H / 60).toFixed(1)}px" title="Thời gian hiện tại: ${ft(curNow)}"></div>`
            : '';
        return `<div class="gcal-col ${td ? 'today-c' : sd ? 'sel-c' : ''}" style="height:${totalH}px">${hrBg}${evHtml}${nowLine}</div>`;
    };
    const calY = U.calYM ? U.calYM.y : ws.getFullYear(), calM = U.calYM ? U.calYM.m : ws.getMonth();
    const mo = new Date(calY, calM, 1), off = (mo.getDay() + 6) % 7, dm = new Date(calY, calM + 1, 0).getDate();
    let main;
    if (!curTT.length) main = `<div class="msg in2" style="margin-top:12px">${ic('info')} Chưa có thời khóa biểu cho học kỳ này (<b>${esc(U.ttSem)}</b>). Bấm <b>+ Thêm lịch học</b> để tự thêm buổi học mới.</div>`;
    else if (U.tv == 'Theo tuần') main = `<div class="row" style="justify-content:center;margin:12px 0"><button class="btn o" data-a="wk" data-v="-1" aria-label="Tuần trước">${ic('back')}</button><b>${U.wkOff == 0 ? 'Tuần này · ' : ''}${fd(ws).slice(0, 5)} – ${fd(we)}</b><button class="btn o" data-a="wk" data-v="1" aria-label="Tuần sau">${ic('go')}</button><button class="btn o" data-a="today">${ic('cal')} Hôm nay (${fd(curNow).slice(0, 5)})</button></div><div class="tw"><div class="gcal"><div class="gcal-hdr"><div>Giờ</div>${DN.map((x, i) => { const dt = dd(i), td = isSameDay(dt, curNow), sd = !td && isSelD(dt); return `<div class="${td ? 'today-h' : sd ? 'sel-h' : ''}">${x}<br>${fd(dt).slice(0, 5)}</div>` }).join('')}</div><div class="gcal-body"><div class="gcal-times" style="height:${totalH}px">${hours.map((h, idx) => `<span class="gcal-tlbl${idx == 0 ? ' first' : idx == hours.length - 1 ? ' last' : ''}" style="top:${idx * HOUR_H}px">${String(h).padStart(2, '0')}:00</span>`).join('')}</div>${[0, 1, 2, 3, 4, 5].map(dayCol).join('')}</div></div></div>`;
    else if (U.tv == 'Theo học kỳ') main = `<div class="tw" style="margin-top:12px"><table class="tt-sem-tbl"><tr><th>Mã HP</th><th>Tên học phần</th><th>Giảng viên phụ trách</th><th class="col-time">Thời gian học</th><th class="col-room">Phòng học</th><th style="width:136px">Thao tác</th></tr>${sc.map(m => {
        const mt = metaOf(m), mSlots = curTT.filter(t => t[2] == m).sort((a, b) => (a[0] - b[0]) || (slotRange(a).startMin - slotRange(b).startMin));
        const isG = mSlots.some(isGdqpIntensive), wG = gdqpWindow(U.ttSem) || gdqpWindow(CUR_SEM);
        const timeHtml = isG
            ? `<div class="tt-slot-line"><b>${esc(mSlots[0][4] || wG.label)}</b></div><div class="sub" style="font-size:12px">${esc(wG.dailyNote)}</div>`
            : mSlots.map(t => `<div class="tt-slot-line"><b>${DN[t[0]]}</b> · ${esc(t[4] || slotRange(t).timeStr)}</div>`).join('');
        const roomHtml = isG
            ? `<div class="tt-room-line"><b>${esc(mSlots[0][3])}</b></div>`
            : mSlots.map(t => `<div class="tt-room-line"><b>${esc(t[3])}</b>${t[5] && campusShort(t[5]) ? ` <small class="sub">(${esc(campusShort(t[5]))})</small>` : ''}</div>`).join('');
        return `<tr><td><span class="ch" style="--h:${hue(m)};padding:2px 8px"><b>${m}</b></span></td><td class="col-name">${esc(nm(m))}</td><td class="col-gv">${esc(mt.gv)}</td><td class="col-time">${timeHtml}</td><td class="col-room">${roomHtml}</td><td class="col-act"><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn o" style="min-height:30px;padding:0 9px;font-size:12px" data-a="edittt" data-v="${m}" title="Chỉnh sửa lịch học">${ic('edit')} Sửa lịch</button><button class="ibtn del" style="width:30px;height:30px" data-a="deltt" data-v="${m}" title="Xóa ${m} khỏi Thời khóa biểu" aria-label="Xóa ${m}">${ic('trash')}</button></div></td></tr>`;
    }).join('')}</table></div>`;
    else main = `<div class="tw" style="margin-top:12px"><table><tr><th>Mã lớp</th><th>Tên học phần</th><th>TC</th><th>Giảng viên & Email liên hệ</th><th>Sĩ số</th><th style="width:104px">Thao tác</th></tr>${sc.map(m => { const mt = metaOf(m); return `<tr class="tr-click" data-a="clsdet" data-v="${m}" title="Bấm để xem chi tiết lớp học phần"><td><b>${esc(mt.cls)}</b><br><small class="sub">${m}</small></td><td><b>${esc(nm(m))}</b></td><td>${tcOf(m)}</td><td>${esc(mt.gv)}<br><small class="sub">${esc(mt.email)}</small></td><td><span class="pill in2">${mt.size} SV</span></td><td><button class="btn o" style="min-height:30px;padding:0 9px;font-size:12px" data-a="editcls" data-v="${m}" title="Chỉnh sửa thông tin lớp học">${ic('edit')} Sửa lớp</button></td></tr>` }).join('')}</table></div>`;
    return `<div class="g2" style="grid-template-columns:3fr 1fr;align-items:start"><div class="cd"><div class="row"><h1 class="pg" style="font-size:22px">${ic('cal')} Thời khoá biểu</h1><span class="sp"></span><button class="btn o" style="min-height:36px" data-a="expics" title="Tải xuống file lịch chuẩn iCalendar (.ics) để nhập vào ứng dụng lịch">${ic('down')} Xuất file lịch (.ics)</button><button class="btn" style="min-height:36px" data-a="addtt">${ic('plus')} Thêm lịch học</button></div><div class="row" style="margin-top:12px"><div class="tabs">${['Theo tuần', 'Theo học kỳ', 'Danh sách lớp'].map(v => `<button class="${U.tv == v ? 'on' : ''}" data-a="tv" data-v="${v}">${v}</button>`).join('')}</div><span class="sp"></span><select class="in" style="width:auto" data-s="ttSem" aria-label="Học kỳ">${TT_SEMS.map(x => `<option value="${x}" ${U.ttSem == x ? 'selected' : ''}>${x}${x == CUR_SEM ? ' (Hiện tại)' : ''}</option>`).join('')}</select></div>${main}</div>
<div style="display:grid;gap:16px"><div class="cd"><h3>${ic('list')} Chú thích (${esc(U.ttSem)})</h3>${sc.length ? sc.map(m => `<div class="lg2"><i style="background:hsl(${hue(m)} 80% var(--cl))"></i>${m} – ${esc(nm(m))}</div>`).join('') : '<small class="sub">Chưa có môn học trong học kỳ này.</small>'}</div>
<div class="cd"><div class="row" style="margin-bottom:10px;gap:6px"><h3 style="margin:0;flex:1">${ic('cal')} Tháng ${calM + 1}/${calY}</h3><button type="button" class="ibtn" style="width:28px;height:28px" data-a="calmo" data-v="-1" aria-label="Tháng trước" title="Tháng trước">${ic('back')}</button><button type="button" class="ibtn" style="width:28px;height:28px" data-a="calmo" data-v="1" aria-label="Tháng sau" title="Tháng sau">${ic('go')}</button></div><div class="cal">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<b>${x}</b>`).join('')}${'<span></span>'.repeat(off)}${Array.from({ length: dm }, (_, i) => { const dt = new Date(calY, calM, i + 1), iso = isoOf(dt), isT = isSameDay(dt, curNow), isS = isSelD(dt), isG = hasGdqpInSem && gdqpWeekIndex(dt, U.ttSem) > 0; return `<button type="button" class="${isT ? 'on' : ''}${isS ? ' sel' : ''}${isG ? ' gdqp-d' : ''}" data-a="pickday" data-v="${iso}" title="${isG ? 'Đợt học tập trung GDQP-AN · ' : ''}Xem tuần chứa ngày ${fd(dt)}">${i + 1}</button>` }).join('')}</div></div>
<div class="cd"><h3>${ic('clock')} Lịch học sắp tới</h3>${nxt ? `<div class="li"><span class="pill in2">${DN[nxt.t[0]]}<br>${fd(nxt.at).slice(0, 5)}</span><div class="x"><b>${nxt.t[2]} – ${esc(nm(nxt.t[2]))}</b><small>${esc(nxt.t[4] || nxt.sr.timeStr)} · ${isGdqpIntensive(nxt.t) ? esc(nxt.t[3]) : 'Phòng ' + esc(nxt.t[3])}${!isGdqpIntensive(nxt.t) && nxt.t[5] && campusTag(nxt.t[5]) ? ' (' + esc(campusTag(nxt.t[5])) + ')' : ''}</small></div></div>` : '<p class="sub">Không có buổi học sắp tới.</p>'}</div></div></div>`
}
function hw() {
    const f = U.af, q = U.aq.toLowerCase(), all = allAs(U.hwSem), cnt = k => all.filter(a => k == 'Tất cả' || asStat(a) == k).length;
    const m = { 'Tất cả': 'Tất cả', 'Chưa nộp': 'todo', 'Đã nộp': 'sub', 'Quá hạn': 'late' };
    const fl = all.filter(a => (f == 'Tất cả' || asStat(a) == m[f]) && (a.ma + ' ' + nm(a.ma) + ' ' + (a.title || '')).toLowerCase().includes(q));
    const sel = all.find(a => a.id == U.as) || all[0], ss = sel ? asStat(sel) : '', subInfo = sel ? asSubInfo(sel) : null;
    const roomOf = ma => (getTT(U.hwSem).find(t => t[2] == ma) || [0, 0, 0, '—'])[3];
    const grp = (t, k, ic_, cls, fn) => { const l = fl.filter(a => asStat(a) == k); return l.length ? `<h3 class="pill ${cls}" style="display:flex;padding:6px 12px;margin:12px 0 4px">${ic(ic_)} ${t} (${l.length})</h3>${l.map(a => `<button class="li${sel && a.id == sel.id ? ' on' : ''}" data-a="as" data-v="${a.id}"><span class="ico">${ic('file')}</span><div class="x"><b>${a.ma} – ${esc(a.title || nm(a.ma))}</b><small>${esc(nm(a.ma))} · Phòng ${esc(roomOf(a.ma))}</small></div><span class="pill ${cls}">${fn(a)}</span></button>`).join('')}` : '' };
    const fl2 = sel ? fileMeta(U.files[sel.id]) : null, isResub = !!(sel && U.resub == sel.id);
    const attFm = sel ? fileMeta(sel.attach) : null, attSize = fileSizeLbl(attFm);
    const subFm = subInfo ? fileMeta(subInfo.file) : null, subSize = fileSizeLbl(subFm);
    const subCardHtml = subInfo && subFm ? `<div class="sub-box"><div class="sub-head">${ic('check')} <span>Đã nộp bài lúc ${esc(subInfo.at)}</span></div><div class="file-card">${ic('file')}<div class="x"><b>${esc(subFm.name)}</b><small>${subSize ? esc(subSize) + ' · ' : ''}Tệp bài đã nộp</small></div><button class="btn o" data-a="dlassub" data-v="${sel.id}" title="Tải xuống tệp bài đã nộp" aria-label="Tải xuống tệp bài đã nộp">${ic('down')} Tải xuống</button></div>${subInfo.note ? `<div class="sub-note">Kết quả / Nhận xét: <b>${esc(subInfo.note)}</b></div>` : ''}${isResub ? `<small style="display:block;margin-top:8px;opacity:.9">Tệp bài nộp cũ đang được giữ nguyên. Bấm <b>Hủy</b> bên dưới nếu bạn không muốn thay đổi.</small>` : ''}</div>` : '';
    const dropzoneHtml = sel ? `<div class="dz" id="dz" style="margin-top:12px">${ic('up')}<br>${isResub ? 'Kéo thả tệp mới vào đây để thay thế hoặc' : 'Kéo thả tệp vào đây hoặc'} <label style="color:var(--p);font-weight:600;cursor:pointer">chọn tệp<input type="file" id="hf" accept=".pdf,.docx,.zip" hidden></label><br><small>Hỗ trợ: PDF, DOCX, ZIP (tối đa 50 MB)</small>${fl2 ? `<div class="msg in2" style="display:flex;align-items:center;justify-content:center;gap:6px">${ic('file')} <span><b>${esc(fl2.name)}</b>${fileSizeLbl(fl2) ? ' (' + esc(fileSizeLbl(fl2)) + ')' : ''}</span></div>` : ''}</div><div class="row" style="margin-top:12px"><button class="btn sp" data-a="submit" data-v="${sel.id}">${ic('send')} ${isResub ? 'Xác nhận nộp bài' : 'Nộp bài'}</button>${isResub ? `<button class="btn o" data-a="cancelresub" data-v="${sel.id}">${ic('x')} Hủy</button>` : ''}</div>` : '';
    return `<div class="g2" style="grid-template-columns:3fr 2fr;align-items:start"><div class="cd"><div class="row"><h1 class="pg" style="font-size:22px">${ic('edit')} Bài tập</h1><span class="sp"></span><button class="btn" data-a="newas">${ic('plus')} Tạo bài tập</button></div><div class="tabs" style="margin:12px 0">${['Tất cả', 'Chưa nộp', 'Đã nộp', 'Quá hạn'].map(c => `<button class="${f == c ? 'on' : ''}" data-a="af" data-v="${c}">${c} (${cnt(m[c] == 'Tất cả' ? 'Tất cả' : m[c])})</button>`).join('')}</div>
<div class="row"><input class="in sp" id="aq" data-i="aq" placeholder="Tìm kiếm bài tập..." value="${esc(U.aq)}" aria-label="Tìm kiếm bài tập"><select class="in" style="width:auto" data-s="hwSem" aria-label="Học kỳ">${TT_SEMS.map(x => `<option value="${x}" ${U.hwSem == x ? 'selected' : ''}>${x}${x == CUR_SEM ? ' (Hiện tại)' : ''}</option>`).join('')}</select></div>
${grp('Sắp đến hạn', 'todo', 'clock', 'wa', a => 'Hạn: ' + fd(a.due) + ', ' + ft(a.due))}${grp('Đã nộp', 'sub', 'check', 'ok', a => 'Đã nộp: ' + asSub(a))}${grp('Quá hạn', 'late', 'warn', 'er', a => 'Quá hạn: ' + fd(a.due))}${fl.length ? '' : `<p class="sub">${all.length ? 'Không có bài tập phù hợp.' : 'Chưa có bài tập nào cho ' + esc(U.hwSem) + '.'}</p>`}</div>
<div class="cd">${sel ? `<div class="row"><span class="ico li" style="width:44px;padding:0;justify-content:center">${ic('file')}</span><div class="sp"><h2 style="margin:0;font-size:18px">${esc(sel.title || (sel.ma + ' – ' + nm(sel.ma)))}</h2><small class="sub">${sel.ma} – ${esc(nm(sel.ma))}</small></div><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="ibtn" data-a="editdue" data-v="${sel.id}" title="Chỉnh sửa bài tập" aria-label="Chỉnh sửa bài tập">${ic('edit')}</button><button class="ibtn del" data-a="delas" data-v="${sel.id}" title="Xóa bài tập" aria-label="Xóa bài tập">${ic('trash')}</button></div></div>
<div class="due-hero">${ic('clock')}<div><small class="sub">Hạn nộp bài tập</small><br><b>${fd(sel.due)}, ${ft(sel.due)}</b></div><span class="sp"></span><span class="pill ${ss == 'sub' ? 'ok' : ss == 'late' ? 'er' : 'wa'}" style="font-size:13px;padding:4px 12px">${ss == 'sub' ? '✓ Đã nộp' : ss == 'late' ? '✕ Quá hạn' : 'Chưa nộp · ' + left(sel)}</span></div>
<h3>Thông tin môn học</h3><p style="margin-top:0">Mã môn học: <b>${sel.ma}</b><br>Tên môn học: <b>${esc(nm(sel.ma))}</b><br>Phòng học: <b>${esc(roomOf(sel.ma))}</b></p>
<h3>Mô tả bài tập</h3><p style="white-space:pre-line;margin-top:0">${esc(sel.desc || 'Hoàn thành bài tập theo hướng dẫn của giảng viên và nộp đúng hạn.')}</p>
${attFm ? `<h3>Tệp đính kèm</h3><div class="file-card">${ic('file')}<div class="x"><b>${esc(attFm.name)}</b><small>Tài liệu đề bài${attSize ? ' · ' + esc(attSize) : ''}</small></div><button class="btn o" data-a="dlasattach" data-v="${sel.id}" title="Tải xuống tệp đề bài" aria-label="Tải xuống tệp đề bài">${ic('down')} Tải xuống</button></div>` : ''}
<h3 style="margin-top:16px">Bài nộp của bạn</h3>
${ss == 'sub' && !isResub ? `${subCardHtml}<div class="row" style="margin-top:10px"><button class="btn o sp" data-a="resub" data-v="${sel.id}">${ic('refresh')} Nộp lại bài mới</button><button class="btn o" style="color:var(--er)" data-a="unsub" data-v="${sel.id}">${ic('x')} Hủy nộp bài</button></div>` : `${ss == 'sub' ? subCardHtml : ''}${dropzoneHtml}`}` : '<p class="sub">Chưa có bài tập nào được chọn. Bấm <b>+ Tạo bài tập</b> để thêm mới.</p>'}</div></div>`
}
function study() {
    const s = stats(), pl = (S.plan && S.plan[U.sem]) || [];
    const curHk = semToHk(U.sem);
    const sgMap = Object.fromEntries(semGpa().map(x => [x[2], x[1]])), curSemGpa = sgMap[curHk];
    const prevGradeOf = (m, hk) => S.grades.filter(g => g.ma == m && String(g.hk) < String(hk)).sort((a, b) => String(a.hk).localeCompare(String(b.hk))).pop();
    const retakeTag = (m, hk) => { const pg_ = prevGradeOf(m, hk); if (!pg_ || spOf(pg_) == 'I') return ''; return gradePass(pg_) ? ' <span class="pill wa" style="font-size:11px;padding:1px 6px">Học cải thiện</span>' : ' <span class="pill er" style="font-size:11px;padding:1px 6px">Học lại</span>'; };
    const stt = m => courseStatus(m, U.sem);
    const ssel = U.stf.length ? pl.filter(m => U.stf.includes(stt(m))) : pl;
    const tc = pl.filter(m => stt(m) != 'Đã hủy').reduce((a, m) => a + regTcOf(m), 0), done = Math.min(100, Math.round(s.tc / 138 * 100));
    const selReg = pl.filter(m => ['Đang học', 'Đã đăng ký'].includes(stt(m)));
    const cur = selReg.reduce((a, m) => a + regTcOf(m), 0);
    const sts = ['Đã hoàn thành', 'Chưa đạt', 'Đang học', 'Đã đăng ký', 'Chưa học', 'Đã hủy'];
    const semProg = (() => {
        const idx = TT_SEMS.indexOf(U.sem), curIdx = TT_SEMS.indexOf(CUR_SEM);
        if (idx < curIdx) return { pct: 100, lbl: 'Đã kết thúc · 15/15 tuần' };
        if (idx > curIdx) return { pct: 0, lbl: 'Chưa bắt đầu · 0/15 tuần' };
        const start = new Date(2026, 8, 7), totalDays = 15 * 7, elapsed = Math.max(0, Math.min(totalDays, (now() - start) / DAY));
        const wk = Math.min(15, Math.max(1, Math.ceil(elapsed / 7)));
        return { pct: Math.min(100, Math.max(0, Math.round(elapsed / totalDays * 100))), lbl: `Tuần ${wk}/15` };
    })();
    const hasSemGpa = curSemGpa != null, semRank = hasSemGpa ? rank10(curSemGpa, 1) : '';
    const c3 = `<div class="g4"><div class="cd st" style="cursor:default">${ic('book')}<div><b>${pl.length}</b><span>Môn học trong học kỳ</span></div></div><div class="cd st" style="cursor:default">${ic('grid')}<div><b>${tc}</b><span>Tín chỉ học kỳ</span></div></div><div class="cd st" style="cursor:default">${ic('star')}<div><b>${hasSemGpa ? f2(curSemGpa) : '--'}</b><span>ĐTB học kỳ</span><br><small class="sub">${hasSemGpa ? `Xếp loại: ${semRank}` : 'Chưa có điểm'}</small></div></div><div class="cd st" style="cursor:default">${ic('chart')}<div><b>${semProg.pct}%</b><span>Tiến độ học kỳ · ${semProg.lbl}</span></div></div></div>`;
    const list = `<div class="cd"><div class="row" style="margin-bottom:8px"><h3 style="margin:0">${ic('list')} Danh sách học phần (${esc(U.sem)})</h3><span class="sp"></span>${curSemGpa != null ? `<span class="pill ok">ĐTB học kỳ: ${f2(curSemGpa)}</span>` : ''}</div><div class="row" style="margin-bottom:10px;gap:6px"><button type="button" class="btn ${U.stf.length ? 'o' : ''}" style="min-height:30px;padding:0 12px;font-size:12px" data-a="stfclr">Tất cả (${pl.length})</button><details class="pop-w" style="margin:0"><summary class="btn o" style="display:inline-flex;min-height:30px;padding:0 12px;font-size:12px">Lọc trạng thái ▾ ${U.stf.length ? '(' + U.stf.length + ')' : ''}</summary><div class="cd pop-m">${sts.map(x => `<label style="display:flex;gap:8px;padding:4px;cursor:pointer"><input type="checkbox" data-a="stf" data-v="${x}" ${U.stf.includes(x) ? 'checked' : ''}> <span class="pill ${STC[x]}">${x}</span></label>`).join('')}</div></details>${U.stf.map(x => `<button type="button" class="pill ${STC[x] || 'ne'}" style="cursor:pointer" data-a="stftog" data-v="${x}" title="Bỏ lọc ${x}">${x} ✕</button>`).join('')}</div><div class="tw"><table><tr><th>Mã học phần</th><th>Tên học phần</th><th>Tín chỉ</th><th>Trạng thái</th></tr>${ssel.map(m => { const stv = stt(m), avEx = isAv(m) && S.langCert && S.langCert.passed; return `<tr><td><b>${m}</b></td><td>${esc(nm(m))}</td><td>${tcOf(m)}</td><td><span class="pill ${STC[stv] || 'ne'}">${stv == 'Chưa đạt' ? '✕ Chưa đạt' : stv}${avEx ? ' / Miễn' : ''}</span></td></tr>` }).join('') || '<tr><td colspan="4">Không có học phần phù hợp.</td></tr>'}</table></div></div>`;
    const activeSpecSet = new Set(TT_SEMS.flatMap(sm => ((S.plan && S.plan[sm]) || []).filter(m => !isCond(m) && ['Đang học', 'Đã đăng ký'].includes(courseStatus(m, sm)) && !(s.best[m] && gradePass(s.best[m].g)))));
    const curSpec = [...activeSpecSet].reduce((a, m) => a + tcOf(m), 0);
    const prog = `<div class="cd"><h3>${ic('chart')} Tiến độ tích lũy tín chỉ</h3><div class="row">${ring(done)}<div><div class="lg2"><i style="background:var(--ok)"></i>Đã tích lũy: ${s.tc} TC</div><div class="lg2"><i style="background:var(--p)"></i>Đang học (CTĐT): ${curSpec} TC</div><div class="lg2"><i style="background:var(--bd)"></i>Còn lại: ${Math.max(0, 138 - s.tc - curSpec)} TC</div></div><div class="cd" style="margin-left:auto;text-align:center">${ic('cap')}<br><b>Tổng: 138 TC</b></div></div><div style="margin-top:12px;display:grid;gap:6px">${blocks(s).map(b => `<div class="row" style="font-size:12px"><span style="width:142px;flex:none">${b[0]}</span><div class="bar sp ${b[1] >= b[2] ? 'g' : ''}"><i style="width:${b[1] / b[2] * 100}%"></i></div><b>${b[1]}/${b[2]} TC</b></div>`).join('')}</div></div>`;
    const planBox = `<div class="cd"><h3>Kế hoạch học tập <button class="btn o" style="margin-left:auto;min-height:32px" data-a="stt" data-v="Kế hoạch học tập">Chỉnh sửa 8 kỳ</button></h3><div class="row" style="justify-content:space-between;gap:6px">${TT_SEMS.slice(0, 4).map(x => `<button data-a="sem" data-v="${x}" style="text-align:center;font-size:11px"><span style="display:block;width:14px;height:14px;border-radius:50%;margin:0 auto 4px;border:2px solid var(--p);background:${x == U.sem ? 'var(--p)' : 'var(--sf)'}"></span>${x}${x == CUR_SEM ? '<br>(Hiện tại)' : ''}</button>`).join('')}</div></div>`;
    const tdIdx = (now().getDay() + 6) % 7, tdSlots = weekSlotsFor(CUR_SEM, wkStart(0)).filter(t => t[0] == tdIdx).sort((a, b) => slotRange(a).startMin - slotRange(b).startMin);
    const today = `<div class="cd"><h3>Lịch học hôm nay (${tdIdx < 6 ? DN[tdIdx] : 'Chủ nhật'})</h3>${tdSlots.length ? tdSlots.map(t => `<div class="row" style="padding:4px 0"><span class="pill in2">${esc(t[4] || slotRange(t).timeStr)}</span><b>${t[2]} – ${esc(nm(t[2]))}</b><span class="sp"></span>${isGdqpIntensive(t) ? esc(t[3]) : 'Phòng ' + esc(t[3])}${!isGdqpIntensive(t) && t[5] && campusTag(t[5]) ? ' · ' + esc(campusTag(t[5])) : ''}</div>`).join('') : '<small class="sub">Hôm nay không có lịch học.</small>'}</div>`;
    const activeSet = new Set(TT_SEMS.flatMap(sm => ((S.plan && S.plan[sm]) || []).filter(m => ['Đang học', 'Đã đăng ký'].includes(courseStatus(m, sm)))));
    const ctKey = m => {
        if (isGdqp(m) && S.gdqpCert && !s.gdqpFailed) return 'passed';
        if (isAv(m) && S.langCert && S.langCert.passed) return 'passed';
        const b = s.best[m];
        if (b) {
            const sp = spOf(b.g);
            if (sp == 'M' || sp == 'BL') return 'passed';
            if (sp == 'I') return 'active';
            if (pass(b.x)) return 'passed';
            return 'failed';
        }
        if (activeSet.has(m)) return 'active';
        return 'none';
    };
    const ctBadge = m => {
        const b = s.best[m], k = ctKey(m), sp = b ? spOf(b.g) : '';
        if (k == 'passed') {
            if (b && (sp == 'M' || sp == 'BL')) return `<span class="pill ok">✓ Đã đạt (${sp})</span>`;
            if (b && !sp && pass(b.x)) return `<span class="pill ok">✓ Đã đạt (${b.x.toFixed(1)})</span>`;
            if (isGdqp(m) && S.gdqpCert) return `<span class="pill ok">✓ Đã đạt (Chứng chỉ)</span>`;
            if (isAv(m) && S.langCert && S.langCert.passed) return `<span class="pill ok">✓ Đã hoàn thành / Miễn</span>`;
            return `<span class="pill ok">✓ Đã đạt</span>`;
        }
        if (k == 'failed') return `<span class="pill er">✕ Chưa đạt (${b.x.toFixed(1)})</span>`;
        if (k == 'active') return sp == 'I' ? `<span class="pill wa">Hoãn thi (I)</span>` : `<span class="pill wa">Đang học</span>`;
        return `<span class="pill ne">Chưa đăng ký</span>`;
    };
    const blkNames = { dc: 'Giáo dục đại cương', csn: 'Cơ sở ngành', nganh: 'Ngành / Chuyên ngành', tn: 'Tốt nghiệp', cond: 'Môn điều kiện' };
    const blkDots = { dc: 'var(--b-dc)', csn: 'var(--b-csn)', nganh: 'var(--b-nganh)', tn: 'var(--b-tn)', cond: 'var(--b-cond)' };
    let body;
    if (U.stt == 'Tổng quan') body = c3 + `<div class="g2">${list}<div style="display:grid;gap:16px">${prog}${planBox}${today}</div></div>`;
    else if (U.stt == 'Chương trình đào tạo') {
        const q = U.ctQ.trim().toLowerCase();
        const allKeys = Object.keys(CS);
        const ctStOpts = [['passed', 'Đã đạt', 'ok'], ['active', 'Đang học', 'wa'], ['failed', 'Chưa đạt', 'er'], ['none', 'Chưa đăng ký', 'ne'], ...(S.grades.some(isSpecial) ? [['special', 'Đặc biệt (I/M/BL)', 'in2']] : [])];
        const filt = allKeys.filter(m => {
            const c = CS[m];
            const okB = U.ctBlk == 'all' || c.block == U.ctBlk || (U.ctBlk == 'tn' && c.g);
            const okT = U.ctType == 'all' || (U.ctType == 'Bắt buộc' ? c.type == 'Bắt buộc' : c.type != 'Bắt buộc');
            const isSpM = !!(s.best[m] && isSpecial(s.best[m].g));
            const okS = !U.ctSts.length || U.ctSts.includes(ctKey(m)) || (U.ctSts.includes('special') && isSpM);
            const okQ = !q || (m + ' ' + c.name + ' ' + c.sub).toLowerCase().includes(q);
            return okB && okT && okS && okQ;
        });
        body = `<div class="cd"><div class="row" style="margin-bottom:12px"><h3 style="margin:0">${ic('book')} Chương trình đào tạo ngành Trí tuệ nhân tạo (138 TC)</h3></div>
<div class="row" style="margin-bottom:10px">
<select class="in" style="width:auto" data-s="ctBlk" aria-label="Lọc khối kiến thức">
<option value="all" ${U.ctBlk == 'all' ? 'selected' : ''}>Tất cả khối kiến thức</option>
<option value="dc" ${U.ctBlk == 'dc' ? 'selected' : ''}>Giáo dục đại cương</option>
<option value="csn" ${U.ctBlk == 'csn' ? 'selected' : ''}>Cơ sở ngành</option>
<option value="nganh" ${U.ctBlk == 'nganh' ? 'selected' : ''}>Ngành / Chuyên ngành</option>
<option value="tn" ${U.ctBlk == 'tn' ? 'selected' : ''}>Tốt nghiệp</option>
<option value="cond" ${U.ctBlk == 'cond' ? 'selected' : ''}>Môn điều kiện</option>
</select>
<select class="in" style="width:auto" data-s="ctType" aria-label="Lọc loại môn">
<option value="all" ${U.ctType == 'all' ? 'selected' : ''}>Tất cả loại môn</option>
<option value="Bắt buộc" ${U.ctType == 'Bắt buộc' ? 'selected' : ''}>Bắt buộc</option>
<option value="Tự chọn" ${U.ctType == 'Tự chọn' ? 'selected' : ''}>Tự chọn / Tự chọn tự do</option>
</select>
<input class="in sp" id="ctQ" data-i="ctQ" placeholder="Tìm mã học phần hoặc tên môn (VD: CSC14005, Học máy...)" value="${esc(U.ctQ)}" aria-label="Tìm học phần CTĐT">
</div>
<div class="row" style="margin-bottom:12px;gap:6px"><small class="sub">Trạng thái:</small><button type="button" class="btn ${U.ctSts.length ? 'o' : ''}" style="min-height:28px;padding:0 10px;font-size:12px" data-a="ctstclr">Tất cả</button>${ctStOpts.map(([k, lbl, cls]) => `<button type="button" class="btn ${U.ctSts.includes(k) ? '' : 'o'}" style="min-height:28px;padding:0 10px;font-size:12px" data-a="ctst" data-v="${k}">${U.ctSts.includes(k) ? '✓ ' : ''}${lbl}</button>`).join('')}</div>
<div class="tw"><table><tr><th>Mã HP</th><th>Tên học phần</th><th>TC</th><th>Khối kiến thức</th><th>Loại</th><th>Trạng thái</th><th></th></tr>${filt.map(m => { const c = CS[m]; return `<tr><td><b>${m}</b></td><td>${esc(c.name)}</td><td>${c.tc}</td><td><small>${esc(blkNames[c.block] || c.block)} · ${esc(c.sub)}</small></td><td><span class="pill ${c.type == 'Bắt buộc' ? 'in2' : 'ne'}">${esc(c.type)}</span></td><td>${ctBadge(m)}</td><td><button class="btn o" style="min-height:30px;padding:0 10px;font-size:12px" data-a="qcs" data-v="${m}">Nhập điểm</button></td></tr>` }).join('') || '<tr><td colspan="7">Không tìm thấy học phần phù hợp.</td></tr>'}</table></div></div>`;
    }
    else if (U.stt == 'Kế hoạch học tập') {
        body = `<div class="row"><small class="sub">Lộ trình 8 học kỳ · CTĐT AI K2025</small><span class="sp"></span><button class="btn o" data-a="resetplan">${ic('refresh')} Khôi phục lộ trình chuẩn K2025</button></div>
<div class="row" style="gap:14px;font-size:12px;color:var(--t2)">${Object.keys(blkNames).map(bk => `<span class="row" style="gap:5px"><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${blkDots[bk]}"></i>${blkNames[bk]}</span>`).join('')}</div>
<div class="g2" style="grid-template-columns:1fr 1fr">${TT_SEMS.map(x => {
            const listM = (S.plan && S.plan[x]) || [], sumTc = listM.reduce((a, m) => a + regTcOf(m), 0), xHk = semToHk(x), xGpa = sgMap[xHk];
            return `<div class="cd"><div class="row" style="margin-bottom:8px;gap:6px"><h3 style="margin:0">${x}${x == CUR_SEM ? ' <span class="pill ok">Hiện tại</span>' : ''}</h3><span class="sp"></span>${xGpa != null ? `<span class="pill ok">ĐTB học kỳ: ${f2(xGpa)}</span>` : ''}<span class="pill ${sumTc > 25 ? 'er' : 'in2'}">${sumTc} TC</span><button class="btn o" style="min-height:30px;padding:0 10px;font-size:12px" data-a="addplan" data-v="${x}">${ic('plus')} Thêm môn</button></div>${listM.map(m => { const bk = (CS[m] && CS[m].block) || 'dc', bcol = blkDots[bk] || 'var(--b-cond)', mst = courseStatus(m, x); return `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--bd);gap:8px"><i style="width:8px;height:8px;border-radius:50%;background:${bcol};flex:none" title="${esc(blkNames[bk] || '')}"></i><b style="font-size:12px;min-width:74px;color:${bcol}">${m}</b><span class="sp" style="min-width:120px;font-size:13px">${esc(nm(m))} <small class="sub">(${tcOf(m)} TC${m == 'BAA00030' ? ' · Ngoài 25 TC' : ''})</small>${mst == 'Chưa đạt' ? ' <span class="pill er" style="font-size:11px;padding:1px 6px">✕ Chưa đạt</span>' : ''}${isGdqp(m) && S.gdqpCert && !s.gdqpFailed ? ' <span class="pill ok" style="font-size:11px;padding:1px 6px">✓ Đã hoàn thành</span>' : ''}${isAv(m) && S.langCert && S.langCert.passed ? ' <span class="pill ok" style="font-size:11px;padding:1px 6px">✓ Đã hoàn thành / Miễn</span>' : ''}${retakeTag(m, xHk)}</span><select class="in" style="width:auto;min-height:28px;padding:2px 6px;font-size:12px" data-s="mvplan:${x}|${m}" aria-label="Di chuyển ${m}">${TT_SEMS.map(ds => `<option value="${ds}" ${ds == x ? 'selected' : ''}>${ds}</option>`).join('')}</select><button class="ibtn del" style="width:28px;height:28px" data-a="rmplan" data-v="${x}|${m}" title="Xóa ${m} khỏi ${x}" aria-label="Xóa ${m}">${ic('x')}</button></div>` }).join('') || '<p class="sub">Chưa có môn học trong học kỳ này.</p>'}</div>`;
        }).join('')}</div>`;
    }
    else {
        const conflicts = findConflicts(U.sem, selReg);
        const slotText = m => getTT(U.sem).filter(t => t[2] == m).sort((a, b) => (a[0] - b[0]) || (slotRange(a).startMin - slotRange(b).startMin)).map(t => isGdqpIntensive(t) ? `${t[4] || (gdqpWindow(U.sem) || gdqpWindow(CUR_SEM)).label}` : `${DN[t[0]]} · ${t[4] || slotRange(t).timeStr}`).join('; ') || 'Chưa xếp lịch';
        const regOpts = ['Đã đăng ký', 'Đang học', 'Đã hủy', 'Chưa đăng ký'];
        const regVal = stv => regOpts.includes(stv) ? stv : 'Chưa đăng ký';
        const tcCls = cur > 25 ? 'er' : (cur > 0 && cur < 14) ? 'wa' : 'ok';
        body = `<div class="cd"><div class="row" style="margin-bottom:10px"><div><h3 style="margin:0">${ic('cap')} Danh sách dự kiến đăng ký học phần – ${esc(U.sem)}</h3><small class="sub">Định mức: 14 – 25 TC/học kỳ (GDQP-AN ngoài trần)</small></div><span class="sp"></span>${curSemGpa != null ? `<span class="pill ok" style="font-size:13px;padding:4px 12px">ĐTB học kỳ: ${f2(curSemGpa)}</span>` : ''}<span class="pill ${tcCls}" style="font-size:13px;padding:4px 12px">Tổng đăng ký: ${cur} / 25 TC</span><button class="btn o" style="min-height:34px" data-a="addplan" data-v="${esc(U.sem)}">${ic('plus')} Thêm môn dự kiến</button></div>
${cur > 25 ? `<div class="msg er" style="margin-bottom:10px">${ic('warn')} <b>Vượt trần tín chỉ:</b> Tổng đăng ký hiện tại (${cur} TC) đang vượt quá giới hạn tối đa <b>25 TC/học kỳ</b>.</div>` : (cur > 0 && cur < 14) ? `<div class="msg wa" style="margin-bottom:10px">${ic('warn')} <b>Chưa đạt mức tối thiểu:</b> Tổng đăng ký hiện tại (${cur} TC) đang thấp hơn quy định tối thiểu <b>14 TC/học kỳ</b>.</div>` : ''}
${conflicts.length ? `<div class="msg er" style="margin-bottom:12px">${ic('warn')} <b>Cảnh báo trùng lịch học:</b><ul style="margin:4px 0 0;padding-left:18px">${conflicts.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : `<div class="msg ok" style="margin-bottom:12px">${ic('check')} Không phát hiện trùng lịch học giữa các môn đã đăng ký.</div>`}
<div class="tw"><table><tr><th>Mã HP</th><th>Tên học phần</th><th>TC</th><th>Lịch học dự kiến</th><th>Trạng thái</th><th style="width:92px;text-align:center">Thao tác</th></tr>${pl.map(m => { const stv = stt(m), isDone = stv == 'Đã hoàn thành', isFail = stv == 'Chưa đạt', avEx = isAv(m) && S.langCert && S.langCert.passed, rv = regVal(stv), rcls = STC[rv] || 'ne'; return `<tr><td><b>${m}</b></td><td>${esc(nm(m))}${m == 'BAA00030' ? ' <span class="pill ne" title="Học phần điều kiện ngoài trần 25 TC & không tính 138 TC">Ngoài 25 TC</span>' : ''}${retakeTag(m, curHk)}</td><td>${tcOf(m)}</td><td><small>${esc(slotText(m))}</small></td><td>${isDone ? `<span class="pill in2">Đã hoàn thành${avEx ? ' / Miễn' : ''}</span>` : isFail ? `<span class="pill er">✕ Chưa đạt</span>` : `<select class="in st-sel ${rcls}" data-s="regst:${m}" aria-label="Trạng thái ${m}">${regOpts.map(o => `<option value="${o}" ${rv == o ? 'selected' : ''}>${o}</option>`).join('')}</select>`}</td><td><div class="row" style="gap:6px;justify-content:center;flex-wrap:nowrap"><button class="ibtn" style="width:28px;height:28px" data-a="gscore" data-v="${m}|${curHk}" title="Nhập / Cập nhật điểm ${m} (${curHk})" aria-label="Cập nhật điểm ${m}">${ic('edit')}</button><button class="ibtn del" style="width:28px;height:28px" data-a="rmplan" data-v="${esc(U.sem)}|${m}" title="Xóa ${m} khỏi danh sách dự kiến" aria-label="Xóa ${m}">${ic('x')}</button></div></td></tr>` }).join('') || '<tr><td colspan="6">Chưa có môn dự kiến trong kế hoạch học kỳ này.</td></tr>'}</table></div></div>`;
    }
    const curTab = ['Tổng quan', 'Chương trình đào tạo', 'Kế hoạch học tập', 'Đăng ký học phần'].includes(U.stt) ? U.stt : 'Tổng quan';
    return `<div class="row"><h1 class="pg">${ic('cap')} Quản lí học tập</h1><span class="sp"></span>${curSemGpa != null ? `<span class="pill ok" style="font-size:13px;padding:4px 12px">ĐTB học kỳ (${esc(U.sem)}): ${f2(curSemGpa)}</span>` : ''}<select class="in" style="width:auto" data-s="sem" aria-label="Học kỳ">${TT_SEMS.map(x => `<option value="${x}" ${x == U.sem ? 'selected' : ''}>${x}${x == CUR_SEM ? ' (Hiện tại)' : ''}</option>`).join('')}</select></div><div class="tabs">${['Tổng quan', 'Chương trình đào tạo', 'Kế hoạch học tập', 'Đăng ký học phần'].map(x => `<button class="${curTab == x ? 'on' : ''}" data-a="stt" data-v="${x}">${x}</button>`).join('')}</div>${body}`
}
function gradeCalc(f) {
    const cs = getComps(f);
    const W = Math.round(cs.reduce((a, c) => a + (+c.w || 0), 0) * 100) / 100;
    const okw = W == 100;
    const okv = cs.length > 0 && cs.every(c => String(c.name ?? '').trim() !== '' && String(c.score ?? '').trim() !== '' && !isNaN(+c.score) && +c.score >= 0 && +c.score <= 10 && String(c.w ?? '').trim() !== '' && !isNaN(+c.w) && +c.w > 0 && +c.w <= 100);
    const t10 = okv ? r1(cs.reduce((a, c) => a + (+c.score) * (+c.w), 0) / 100) : 0;
    return { cs, W, okw, okv, t10, fCond: isCond(f.ma) };
}
function syncGradePreview() {
    const { W, okw, okv, t10, fCond } = gradeCalc(U.gf);
    const pv = $('#gf-preview'), wb = $('#gf-wbar');
    if (pv) pv.innerHTML = `<b>Tổng kết</b><div style="font-size:22px;font-weight:700">${okv && okw ? t10.toFixed(1) : '—'} / 10</div>${okv && okw ? `${fCond ? 'Không tính GPA' : `${let_(t10)} · ${f2(h4(t10))}/4`} <span class="pill ${pass(t10) ? 'ok' : 'er'}">${pass(t10) ? 'Đạt' : 'Chưa đạt'}</span>` : '<small class="sub">Kiểm tra điểm & trọng số</small>'}`;
    if (wb) {
        wb.className = okw && okv ? '' : 'er pill';
        wb.innerHTML = `Tổng trọng số: <b>${W}%</b> ${okw ? '✓' : W < 100 ? `(còn thiếu ${100 - W}%, phải bằng 100%)` : `(vượt quá ${W - 100}%, phải bằng 100%)`}${!okv ? ' · ✕ Tên cột không được trống, điểm trong 0–10 và trọng số > 0' : ''}${fCond ? ' · <span class="pill ne">Học phần điều kiện (không tính GPA & không tính vào 138 TC)</span>' : ''}`;
    }
}
function res() {
    const s = stats(), ri = rankInfo(s.g10, s.tcPassGpa), f = U.gf, sp = spOf(f), { cs, W, okw, okv, t10, fCond } = gradeCalc(f);
    const existsGr = S.grades.some(g => g.ma == f.ma && g.hk == f.hk);
    const q = U.gq.toLowerCase(), rows = S.grades.filter(g => (U.ghk == 'Tất cả học kỳ' || g.hk == U.ghk) && (!U.gFail || gradeFail(g)) && (g.ma + nm(g.ma)).toLowerCase().includes(q)), pg = Math.max(1, Math.ceil(rows.length / 8)), P_ = Math.max(1, Math.min(U.gp, pg)), vis = rows.slice((P_ - 1) * 8, P_ * 8);
    U.gp = P_;
    const semName = hkToSem(f.hk), semPlan = (S.plan && S.plan[semName]) || [];
    const otherKeys = Object.keys(CS).filter(m => !semPlan.includes(m));
    const optHtml = m => `<option value="${m}" ${f.ma == m ? 'selected' : ''}>${m} · ${esc(nm(m))}${isCond(m) ? ' (Điều kiện)' : ''}</option>`;
    const spDesc = {
        I: 'Điểm <b>I – Hoãn thi</b>: Không tính vào ĐTB học kỳ / ĐTBTL, không cộng tín chỉ tích lũy và không tính là môn không đạt (Điều 11.7.a).',
        M: 'Điểm <b>M – Miễn học</b>: Không tính vào ĐTB / ĐTBTL, nhưng được công nhận tích lũy vào định mức 138 TC và khối kiến thức tương ứng (Điều 11.7.b).',
        BL: 'Điểm <b>BL – Bảo lưu điểm</b>: Không tính vào ĐTB / ĐTBTL, nhưng được công nhận tích lũy vào định mức 138 TC và khối kiến thức tương ứng (Điều 18.3.b).'
    };
    return `<div class="row"><div><h1 class="pg">Kết quả học tập</h1><p class="sub">Theo dõi điểm số và tiến độ tích lũy 138 tín chỉ của bạn (QĐ 3087/2026)</p></div><span class="sp"></span><button class="btn o" data-a="go" data-v="exp">${ic('down')} Nhập/Xuất dữ liệu điểm</button><button class="btn o" data-a="go" data-v="grad">${ic('cap')} Xét tốt nghiệp</button></div>${stuBar()}
<div class="g4"><button class="cd st" data-a="go" data-v="study">${ic('book')}<div><span>Tín chỉ tích lũy</span><b>${s.tc} / 138</b></div></button><div class="cd st" style="cursor:default">${ic('star')}<div><span>ĐTB tích lũy (Hệ 10)</span><b>${f2(s.g10)}</b></div></div><div class="cd st" style="cursor:default">${ic('cap')}<div><span>Xếp loại học lực</span><b style="font-size:20px">${ri.label}</b></div></div><button class="cd st" data-a="gfail" style="${U.gFail ? 'border-color:var(--p);box-shadow:0 0 0 2px var(--soft)' : ''}" title="Bấm để lọc các học phần chưa đạt ngay bên dưới">${ic('file')}<div><span>Học phần chưa đạt</span><b>${s.bad.length}</b></div></button></div>
<div class="cd"><div class="row" style="margin-bottom:8px"><h3 style="margin:0">${ic('edit')} Nhập / cập nhật điểm <span class="pill in2">Cột điểm động</span></h3><span class="sp"></span>${!sp ? `<button class="btn o" style="min-height:34px" data-a="addcomp">${ic('plus')} Thêm cột điểm</button>` : ''}</div>
<div class="g4"><label class="f">Mã sinh viên<input class="in" id="gsid" data-i="gsid" value="${esc(U.gsid)}"></label><label class="f">Mã học kỳ<select class="in" data-s="ghk2">${ALL_HK.map(m => `<option ${f.hk == m ? 'selected' : ''}>${m}</option>`).join('')}</select></label><label class="f">Mã học phần<select class="in" data-s="gma">${semPlan.length ? `<optgroup label="Kế hoạch ${esc(semName)}">${semPlan.filter(m => CS[m]).map(optHtml).join('')}</optgroup>` : ''}<optgroup label="Tất cả học phần CTĐT">${otherKeys.map(optHtml).join('')}</optgroup></select></label><label class="f">Loại kết quả<select class="in" data-s="gsp"><option value="" ${!sp ? 'selected' : ''}>Điểm số (0 – 10)</option><option value="I" ${sp == 'I' ? 'selected' : ''}>I – Hoãn thi</option><option value="M" ${sp == 'M' ? 'selected' : ''}>M – Miễn học</option><option value="BL" ${sp == 'BL' ? 'selected' : ''}>BL – Bảo lưu điểm</option></select></label></div>
${sp ? `<div class="msg flex ${SP_META[sp].cls}" style="margin:4px 0 8px">${ic('info')} <div>${spDesc[sp]}${fCond ? ' <span class="pill ne">Học phần điều kiện</span>' : ''}</div></div>` : `<div class="row" style="align-items:stretch;gap:10px">${cs.map((c, idx) => `<div class="cd" style="padding:10px;flex:1;min-width:190px"><div class="row" style="margin-bottom:6px;gap:6px"><input class="in sp" id="cn_${idx}" data-i="cn:${idx}" style="min-height:32px;font-weight:600;padding:4px 8px" value="${esc(c.name)}" placeholder="Tên cột điểm" aria-label="Tên cột điểm">${cs.length > 1 ? `<button class="ibtn del" style="width:28px;height:28px" data-a="rmcomp" data-v="${idx}" title="Xóa cột điểm" aria-label="Xóa cột">${ic('x')}</button>` : ''}</div><div class="row" style="gap:8px"><label style="flex:1;font-size:12px">Điểm (0–10)<input class="in" id="cs_${idx}" data-i="cs:${idx}" type="text" inputmode="decimal" value="${esc(c.score)}" placeholder="0 – 10" style="min-height:34px;margin-top:2px"></label><label style="flex:1;font-size:12px">Trọng số (%)<input class="in" id="cw_${idx}" data-i="cw:${idx}" type="text" inputmode="numeric" value="${esc(c.w)}" placeholder="%" style="min-height:34px;margin-top:2px"></label></div></div>`).join('')}<div class="cd" id="gf-preview" style="background:var(--soft);min-width:175px;display:flex;flex-direction:column;justify-content:center"><b>Tổng kết</b><div style="font-size:22px;font-weight:700">${okv && okw ? t10.toFixed(1) : '—'} / 10</div>${okv && okw ? `${fCond ? 'Không tính GPA' : `${let_(t10)} · ${f2(h4(t10))}/4`} <span class="pill ${pass(t10) ? 'ok' : 'er'}">${pass(t10) ? 'Đạt' : 'Chưa đạt'}</span>` : '<small class="sub">Kiểm tra điểm & trọng số</small>'}</div></div>
<p id="gf-wbar" class="${okw && okv ? '' : 'er pill'}" style="margin:10px 0 4px">Tổng trọng số: <b>${W}%</b> ${okw ? '✓' : W < 100 ? `(còn thiếu ${100 - W}%, phải bằng 100%)` : `(vượt quá ${W - 100}%, phải bằng 100%)`}${!okv ? ' · ✕ Tên cột không được trống, điểm trong 0–10 và trọng số > 0' : ''}${fCond ? ' · <span class="pill ne">Học phần điều kiện (không tính GPA & không tính vào 138 TC)</span>' : ''}</p>`}
${U.gm ? `<div class="msg ${U.gm[0]}" role="status">${U.gm[1]}</div>` : ''}<div class="row" style="justify-content:flex-end;margin-top:8px"><button class="btn" id="gf-savebtn" data-a="gsave">${ic('check')} ${existsGr ? 'Cập nhật điểm' : 'Lưu điểm'}</button></div></div>
<div class="cd" id="grade-tbl"><div class="row"><h3 style="margin:0">Bảng điểm chi tiết</h3><span class="sp"></span><select class="in" style="width:auto" data-s="ghk" aria-label="Lọc học kỳ">${['Tất cả học kỳ', ...ALL_HK].map(x => `<option ${U.ghk == x ? 'selected' : ''}>${x}</option>`).join('')}</select><input class="in" id="gq" data-i="gq" style="width:220px" placeholder="Tìm mã hoặc tên học phần" value="${esc(U.gq)}" aria-label="Tìm học phần"></div>
${U.gFail ? `<div class="msg row er" style="margin:10px 0">${ic('warn')} <span>Đang lọc: <b>Học phần chưa đạt (${rows.length} môn)</b></span><span class="sp"></span><button class="btn o" style="min-height:30px;padding:0 12px;font-size:12px" data-a="gfailclr">Xem tất cả</button></div>` : ''}
<div class="tw"><table><tr><th>Mã HP</th><th>Tên học phần</th><th>Mã HK</th><th>TC</th><th>Điểm thành phần</th><th>Hệ 10</th><th title="Quy đổi tham khảo theo Điều 11">Điểm chữ</th><th title="Quy đổi tham khảo theo Điều 11">Hệ 4 (TK)</th><th>Trạng thái</th><th>Thao tác</th></tr>${vis.map(g => { const gsp = spOf(g), x = gsp ? null : tot(g), cd = isCond(g.ma); return `<tr class="${g.ma == f.ma && g.hk == f.hk ? 'hl' : ''}"><td><b>${g.ma}</b></td><td>${esc(nm(g.ma))}${cd ? ' <span class="pill ne" title="Không tính GPA, không thuộc 138 TC">ĐK</span>' : ''}</td><td>${g.hk}</td><td>${tcOf(g.ma)}</td><td style="white-space:normal;min-width:210px"><small>${gsp ? esc(SP_META[gsp].label) : esc(fmtComps(g))}</small></td><td><b>${gsp ? gsp : x.toFixed(1)}</b></td><td>${gsp || cd ? '—' : let_(x)}</td><td>${gsp || cd ? '—' : f2(h4(x))}</td><td>${gsp ? `<span class="pill ${SP_META[gsp].cls}">${SP_META[gsp].short}</span>` : `<span class="pill ${pass(x) ? 'ok' : 'er'}">${pass(x) ? '✓ Đạt' : '✕ Chưa đạt'}</span>`}</td><td><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="ibtn" data-a="gedit" data-v="${g.ma}|${g.hk}" title="Chọn để chỉnh sửa" aria-label="Sửa ${g.ma}">${ic('edit')}</button><button class="ibtn del" data-a="gdel" data-v="${g.ma}|${g.hk}" title="Xóa điểm học phần" aria-label="Xóa ${g.ma}">${ic('trash')}</button></div></td></tr>` }).join('') || '<tr><td colspan="10">Không có dữ liệu phù hợp.</td></tr>'}</table></div>
<div class="row" style="margin-top:8px"><small class="sub">Hiển thị ${vis.length}/${rows.length} học phần</small><span class="sp"></span><button class="btn o" data-a="gp" data-v="-1" ${P_ <= 1 ? 'disabled' : ''} aria-label="Trang trước">${ic('back')}</button><b>${P_}/${pg}</b><button class="btn o" data-a="gp" data-v="1" ${P_ >= pg ? 'disabled' : ''} aria-label="Trang sau">${ic('go')}</button></div></div>`
}
const SIM_TARGETS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10];
function parseSimGoal(raw) {
    const str = String(raw ?? '').trim();
    if (str === '') return { empty: true, valid: false, value: null, err: '' };
    const norm = str.replace(',', '.');
    if (!/^\d*(?:\.\d*)?$/.test(norm) || norm === '.') {
        return { empty: false, valid: false, value: null, err: 'Mục tiêu ĐTBTL phải là số hợp lệ từ 0.00 đến 10.00 (VD: 8.5 hoặc 9,00).' };
    }
    const v = Number(norm);
    if (isNaN(v) || v < 0 || v > 10) {
        return { empty: false, valid: false, value: null, err: 'Mục tiêu ĐTBTL phải nằm trong khoảng 0.00 – 10.00.' };
    }
    return { empty: false, valid: true, value: r2(v), err: '' };
}
function simRows(s = stats()) {
    const sc = ['imp', 'retake_imp', 'all'].includes(U.sim.sc) ? U.sim.sc : 'imp';
    const graded = Object.values(s.best).filter(b => !isCond(b.g.ma) && !isSpecial(b.g));
    let cand;
    if (sc == 'imp') cand = graded.filter(b => b.x >= 5 && b.x < 7);
    else if (sc == 'retake_imp') cand = graded.filter(b => b.x < 7);
    else cand = graded;
    cand.sort((a, b) => {
        const af = a.x < 5 ? 0 : 1, bf = b.x < 5 ? 0 : 1;
        if (af !== bf) return af - bf;
        const dc = tcOf(b.g.ma) - tcOf(a.g.ma);
        if (dc !== 0) return dc;
        if (a.x !== b.x) return a.x - b.x;
        return a.g.ma.localeCompare(b.g.ma);
    });
    return cand.map(({ g, x }) => {
        const k = g.ma + '|' + g.hk, legK = g.ma + g.hk, c = tcOf(g.ma), isRetake = x < 5;
        const defT = isRetake ? 8.0 : x < 7 ? 8.5 : Math.min(10, Math.ceil((x + 0.5) * 2) / 2);
        const savedT = U.sim.tg[k] ?? U.sim.tg[legK];
        const t = savedT != null && SIM_TARGETS.includes(+savedT) ? +savedT : defT;
        const isOff = !!(U.sim.off[k] ?? U.sim.off[legK]);
        const delta = r1(isRetake ? t * c : (t - x) * c);
        return { g, k, x, c, t, isRetake, on: !isOff, delta };
    });
}
function simCompute(s = stats(), rw = simRows(s)) {
    const T = s.tcPassGpa, sel = rw.filter(r => r.on);
    const retakeSel = sel.filter(r => r.isRetake), impSel = sel.filter(r => !r.isRetake);
    const addTc = retakeSel.reduce((a, r) => a + r.c, 0), impTc = impSel.reduce((a, r) => a + r.c, 0);
    const selTc = addTc + impTc;
    const deltaSum = r1(sel.reduce((a, r) => a + r.delta, 0));
    const T_new = T + addTc, newSum = r1(s.s10 + deltaSum);
    const np = T_new ? r2(newSum / T_new) : 0, diff = T_new ? r2(np - s.g10) : 0;
    const curRank = rankInfo(s.g10, T).label, newRank = rankInfo(np, T_new).label;
    const gp = parseSimGoal(U.sim.goal), goalOk = gp.valid && gp.value > 0;
    const reached = T_new > 0 && goalOk && r2(np) >= r2(gp.value);
    const miss = (T_new > 0 && goalOk && !reached) ? Math.max(0.1, r1(gp.value * T_new - newSum)) : 0;
    const signD = deltaSum >= 0 ? '+' : '-';
    const formula = T_new
        ? `(${s.s10.toFixed(1)} ${signD} ${Math.abs(deltaSum).toFixed(1)}) / ${addTc ? `(${T} + ${addTc})` : T} = ${f2(np)}`
        : 'Chưa có tín chỉ tích lũy có điểm số để mô phỏng';
    return { T, sel, retakeSel, impSel, addTc, impTc, selTc, deltaSum, T_new, newSum, np, diff, curRank, newRank, gp, goalOk, reached, miss, formula };
}
function simErrHtml(cm) {
    return cm.gp.err ? `<div class="msg er" role="alert">${ic('warn')} ${esc(cm.gp.err)}</div>` : '';
}
function simCardHtml(s, cm) {
    const dCls = cm.diff > 0 ? 'ok' : cm.diff < 0 ? 'er' : 'ne';
    const dTxt = cm.diff > 0 ? '+' + f2(cm.diff) : f2(cm.diff);
    let statusHtml;
    if (!cm.T_new) {
        statusHtml = `<div class="msg ne">${ic('info')} Chưa có dữ liệu điểm tích lũy để mô phỏng</div>`;
    } else if (cm.gp.empty) {
        statusHtml = `<div class="msg ne">${ic('info')} Nhập mục tiêu ĐTBTL (0.01 – 10.00) để so sánh</div>`;
    } else if (!cm.gp.valid) {
        statusHtml = `<div class="msg wa">${ic('warn')} Mục tiêu chưa hợp lệ (phải trong 0.00 – 10.00)</div>`;
    } else if (cm.gp.value <= 0) {
        statusHtml = `<div class="msg ne">${ic('info')} Nhập mục tiêu lớn hơn 0 để kiểm tra đạt mục tiêu</div>`;
    } else if (cm.reached) {
        statusHtml = `<div class="msg ok">${ic('check')} Đạt mục tiêu (${f2(cm.np)} ≥ ${f2(cm.gp.value)})</div>`;
    } else {
        statusHtml = `<div class="msg wa">${ic('warn')} Còn thiếu <b>${cm.miss.toFixed(1)}</b> điểm × tín chỉ</div><div class="msg er">✕ Chưa đạt mục tiêu</div>`;
    }
    const goalLbl = cm.gp.empty ? '<span class="sub">Chưa nhập</span>' : !cm.gp.valid ? '<span style="color:var(--er)">Không hợp lệ</span>' : `<b>${f2(cm.gp.value)}</b>`;
    return `<small class="sub">ĐTBTL DỰ KIẾN</small>
<div class="row" style="gap:8px;margin:4px 0"><div style="font-size:28px;font-weight:700;line-height:1.1">${f2(cm.np)} <small style="font-size:15px;font-weight:500">/ 10</small></div><span class="pill ${dCls}">${dTxt}</span></div>
<div style="font-size:13px;line-height:1.6">Hiện tại: <b>${f2(s.g10)}</b> (${esc(cm.curRank)}) → Dự kiến: <b>${f2(cm.np)}</b> (<b>${esc(cm.newRank)}</b>)<br>Mục tiêu ĐTBTL: ${goalLbl}</div>
${statusHtml}`;
}
function syncSimPanel() {
    const s = stats(), rw = simRows(s), cm = simCompute(s, rw);
    const goalIn = $('#goal');
    if (goalIn) goalIn.classList.toggle('in-err', !!cm.gp.err);
    const errBox = $('#sim-err'); if (errBox) errBox.innerHTML = simErrHtml(cm);
    const card = $('#sim-card'); if (card) card.innerHTML = simCardHtml(s, cm);
    const formEl = $('#sim-formula'); if (formEl) formEl.textContent = cm.formula;
    const denEl = $('#sim-den'); if (denEl) denEl.value = cm.addTc ? `${cm.T_new} TC (+${cm.addTc})` : `${cm.T_new} TC`;
}
function commitSimGoal(el) {
    const gp = parseSimGoal(U.sim.goal);
    if (gp.valid) {
        U.sim.goal = f2(gp.value);
        if (el) el.value = U.sim.goal;
    }
    syncSimPanel();
}
function grad() {
    const s = stats(), b = blocks(s), pr = Math.min(100, Math.round(s.tc / 138 * 1000) / 10), rw = simRows(s), cm = simCompute(s, rw);
    const ri = rankInfo(s.g10, s.tcPassGpa), gri = gradRankInfo(s.g10, s.tcPassGpa, s.retakeTc), warns = semWarnings();
    const okGdtc = s.passTd1 && s.passTd2;
    const okGdqp = !s.gdqpFailed && s.cond.gdqp >= 4 && !!S.gdqpCert;
    const okLangCert = !!(S.langCert && S.langCert.passed);
    const okLang = okLangCert || s.avCourseTc >= 12;
    const okGpa = s.tcPassGpa === 0 ? s.tc >= 138 : s.g10 >= 5;
    const ok = s.tc >= 138 && b.every(x => x[1] >= x[2]) && !s.bad.length && okGpa && okGdtc && okGdqp && okLang;
    const missGdtcParts = [...(s.passTd1 ? [] : ['Thể dục 1 (2 TC)']), ...(s.passTd2 ? [] : ['Thể dục 2 (2 TC)'])];
    const cond = [
        ...s.bad.map(g => `${g.ma} · ${esc(nm(g.ma))} — Chưa đạt (${tot(g).toFixed(1)}), cần học lại`),
        ...b.filter(x => x[1] < x[2]).map(x => `Hoàn tất thêm ${x[2] - x[1]} TC khối ${x[0]} (hiện ${x[1]}/${x[2]} TC)`),
        ...(!okGpa && s.tcPassGpa > 0 ? [`Nâng ĐTB tích lũy lên tối thiểu 5.00 (hiện ${f2(s.g10)}/10)`] : []),
        ...(okGdtc ? [] : [`Hoàn thành Giáo dục thể chất (${s.cond.gdtc}/4 TC — còn thiếu ${missGdtcParts.join(' & ')})`]),
        ...(okGdqp ? [] : [s.gdqpFailed ? `Học lại học phần GDQP-AN (Chưa đạt ${tot(s.best['BAA00030'].g).toFixed(1)}) vào đợt tập trung đầu HK1 năm học tiếp theo & xác nhận chứng chỉ GDQP-AN` : s.cond.gdqp >= 4 ? `Xác nhận đã có chứng chỉ GDQP-AN (đã đạt học phần 4/4 TC)` : `Hoàn thành học phần GDQP-AN (4 TC) & xác nhận chứng chỉ GDQP-AN (hiện ${s.cond.gdqp}/4 TC)`]),
        ...(okLang ? [] : [`Hoàn thành Chuẩn ngoại ngữ đầu ra Bậc 3/6: học đủ 4 học phần Anh văn 1–4 (hiện ${s.avCourseTc}/12 TC) hoặc nộp chứng chỉ hợp lệ`])
    ];
    const allChecked = rw.length > 0 && rw.every(r => r.on);
    const emptySimMsg = U.sim.sc == 'imp'
        ? (s.tcPassGpa > 0
            ? 'Tất cả học phần đã đạt của bạn đều từ 7.0 trở lên, hiện không có học phần thuộc diện cần học cải thiện.'
            : 'Chưa có học phần đã đạt nào để mô phỏng học cải thiện.')
        : U.sim.sc == 'retake_imp'
            ? (Object.values(s.best).some(x => !isCond(x.g.ma) && !isSpecial(x.g))
                ? 'Không có học phần chưa đạt (< 5.0) hoặc dưới 7.0 nào cần học lại / cải thiện.'
                : 'Chưa có học phần có điểm chính thức để mô phỏng.')
            : 'Chưa có học phần có điểm chính thức để mô phỏng.';
    const tcBreakdown = cm.addTc && cm.impTc
        ? `${cm.addTc} TC học lại + ${cm.impTc} TC cải thiện = ${cm.selTc} TC`
        : cm.addTc ? `${cm.addTc} TC học lại` : `${cm.impTc} TC cải thiện`;
    const sp = S.simPlan;
    return `${hdr('Xét tốt nghiệp', 'Kiểm tra tiến độ CTĐT K2025 (138 TC) và lập kế hoạch cải thiện điểm theo quy chế HCMUS', 1)}${stuBar()}
<div class="g3"><div class="cd"><small class="sub">TÍN CHỈ TÍCH LŨY (CTĐT 138 TC)</small><div style="font-size:24px;font-weight:700">${s.tc} / 138 TC</div><div class="row"><div class="bar sp ${s.tc >= 138 ? 'g' : ''}"><i style="width:${pr}%"></i></div><b>${Math.round(pr)}%</b></div><small class="sub">Hoàn thành ${pr}% · Còn ${Math.max(0, 138 - s.tc)} TC · Tổng gồm GDTC/GDQP: <b>${s.tcAll} TC</b> · Học lại: <b>${s.retakeTc} TC (${s.retakePct}%)</b></small></div>
<div class="cd"><small class="sub">ĐTB TÍCH LŨY (HỆ 10)</small><div style="font-size:24px;font-weight:700">${f2(s.g10)} <small>/10</small></div><small class="sub">Xếp loại học lực: <b>${ri.label}</b>${gri.demoted ? `<br>Hạng TN dự kiến: <b style="color:var(--wa)">${gri.label}</b> (hạ từ ${gri.origLabel})` : ''}</small></div>
<div class="cd"><small class="sub">TRẠNG THÁI XÉT TỐT NGHIỆP</small><div class="row"><b style="font-size:18px;color:${ok ? 'var(--ok)' : warns.length ? 'var(--er)' : 'inherit'}">● ${ok ? 'Đủ điều kiện' : warns.length ? 'Cảnh báo học tập' : (s.g10 >= 5 || !s.tcPassGpa ? 'Đang tích lũy' : 'Cần chú ý')}</b><span class="pill ${ok ? 'ok' : warns.length ? 'er' : 'wa'}">${ok ? '✓ Đủ điều kiện xét tốt nghiệp' : warns.length ? 'Cảnh báo học tập' : 'Chưa đủ điều kiện tốt nghiệp'}</span></div><small class="sub">${ok ? 'Đã hoàn tất đủ 138 TC & toàn bộ điều kiện bắt buộc' : warns.length ? `Vi phạm ĐTB HK: ${warns.map(w => `${w.hk} (${f2(w.gpa)} < ${w.lim.toFixed(2)})`).join(', ')}` : (s.bad.length ? `Còn ${s.bad.length} học phần chưa đạt · ${cond.length} điều kiện cần hoàn tất` : `Còn ${cond.length} điều kiện cần hoàn tất`)}</small></div></div>
${gri.demoted ? `<div class="msg flex wa">${ic('warn')} <div><b>Lưu ý hạ bậc hạng tốt nghiệp (Điều 19.3.a – QĐ 3087/2026):</b> Tổng khối lượng học phần phải học lại là <b>${s.retakeTc} TC (${s.retakePct}%)</b>, vượt quá ngưỡng <b>10% (13,8 TC)</b> của chương trình đào tạo 138 TC. Hạng tốt nghiệp dự kiến bị hạ 1 bậc từ <b>${gri.origLabel}</b> xuống <b>${gri.label}</b>.</div></div>` : ''}
${warns.length ? `<div class="msg flex er">${ic('warn')} <div><b>Cảnh báo học tập (Điều 17.1 – QĐ 3087/2026):</b> Có <b>${warns.length}</b> học kỳ có ĐTB học kỳ dưới ngưỡng quy định (&lt; 2,00 ở HK đầu khóa hoặc &lt; 2,50 ở các HK tiếp theo): ${warns.map(w => `<b>${w.hk}</b> (ĐTB ${f2(w.gpa)}/10)`).join('; ')}.</div></div>` : ''}
<div class="g2" style="grid-template-columns:1fr 1fr"><div class="cd"><h3>Tiến độ theo 4 khối kiến thức (138 TC)</h3><div style="display:grid;gap:10px">${b.map(x => `<div><div class="row" style="margin-bottom:4px;gap:8px"><span><b>${x[0]}</b> <small class="sub">(${x[4]})</small></span><span class="sp"></span><b>${x[1]}/${x[2]} TC${x[3] > x[2] ? ` <small class="sub">(+${x[3] - x[2]} dư)</small>` : ''}</b></div><div class="bar ${x[1] >= x[2] ? 'g' : ''}"><i style="width:${x[1] / x[2] * 100}%"></i></div></div>`).join('')}</div></div>
<div class="cd"><h3>${ic('list')} Điều kiện cần hoàn tất ${cond.length ? `<span class="pill wa" style="margin-left:auto">${cond.length} mục</span>` : '<span class="pill ok" style="margin-left:auto">✓ Hoàn tất 100%</span>'}</h3><div style="display:grid;gap:6px">${cond.length ? cond.map(c => `<div class="li" style="background:var(--wab)"><span style="color:var(--wa);display:grid">${ic('warn')}</span><span>${c}</span></div>`).join('') : `<div class="li" style="background:var(--okb)"><span style="color:var(--ok);display:grid">${ic('check')}</span><span><b>Chúc mừng!</b> Bạn đã hoàn tất toàn bộ 138 TC (4 khối kiến thức) và đầy đủ các điều kiện bắt buộc — <b>Đủ điều kiện xét tốt nghiệp!</b></span></div>`}</div></div></div>
<div class="cd"><h3>${ic('globe')} Môn điều kiện ngoài 138 TC &amp; Chuẩn ngoại ngữ đầu ra (Bậc 3/6)</h3>
<div class="g3" style="margin-bottom:12px">
<div class="cd" style="background:var(--soft)"><div class="row"><b>Giáo dục thể chất</b><span class="sp"></span><span class="pill ${okGdtc ? 'ok' : 'wa'}">${okGdtc ? '4/4 TC · Hoàn thành' : s.cond.gdtc + '/4 TC'}</span></div><small class="sub">Thể dục 1 (${s.passTd1 ? '✓ Đạt' : 'Chưa đạt'}) &amp; Thể dục 2 (${s.passTd2 ? '✓ Đạt' : 'Chưa đạt'}) · Không tính vào 138 TC &amp; GPA</small></div>
<div class="cd" style="background:var(--soft)"><div class="row"><b>GDQP – An ninh</b><span class="sp"></span><span class="pill ${okGdqp ? 'ok' : s.gdqpFailed ? 'er' : 'wa'}">${okGdqp ? '4/4 TC · Hoàn thành' : s.gdqpFailed ? 'Chưa đạt HP' : s.cond.gdqp >= 4 ? '4/4 TC · Chưa có CC' : s.cond.gdqp + '/4 TC'}</span></div><label class="row" style="margin-top:6px;font-size:12px;cursor:pointer"><input type="checkbox" data-a="gdqpcert" ${S.gdqpCert && !s.gdqpFailed ? 'checked' : ''} ${s.gdqpFailed ? 'disabled' : ''}> Đã có chứng chỉ GDQP-AN</label></div>
<div class="cd" style="background:var(--soft)"><div class="row"><b>Anh văn &amp; Chuẩn đầu ra</b><span class="sp"></span><span class="pill ${okLang ? 'ok' : 'wa'}">${okLangCert ? '12/12 TC (Miễn)' : okLang ? '12/12 TC · Hoàn thành' : s.avCourseTc + '/12 TC'}</span></div><small class="sub">${okLangCert ? '<b>Đã đạt chuẩn Bậc 3/6 (Miễn AV 1–4)</b>' : okLang ? '<b>Đã đạt đủ 4/4 học phần Anh văn 1–4</b>' : `Anh văn đã đạt: ${s.avCourseTc}/12 TC · Hoặc nộp chứng chỉ Bậc 3/6`} (Không tính 138 TC &amp; GPA)</small></div>
</div>
<div class="g3" style="align-items:end">
<label class="f" style="margin:0">Loại chứng chỉ công nhận (Bậc 3/6)<select class="in" data-s="lct"><option value="">— Chọn chứng chỉ ngoại ngữ —</option>${LANG_CERTS.map(c => `<option value="${esc(c[0])}" ${S.langCert.type == c[0] ? 'selected' : ''}>${esc(c[0])} (${esc(c[1])})</option>`).join('')}</select></label>
<label class="f" style="margin:0">Điểm số / Kết quả (tự động kiểm tra chuẩn)<input class="in ${U.lcsErr ? 'in-err' : ''}" id="lcs" data-i="lcs" placeholder="VD: 5.5, 500/200, B1, 4.5..." value="${esc(U.lcsDraft !== null ? U.lcsDraft : S.langCert.score)}"></label>
<div class="row"><button class="btn ${okLangCert ? 'o' : ''}" data-a="lcert" style="width:100%">${ic(okLangCert ? 'x' : 'check')} ${okLangCert ? 'Hủy xác nhận chuẩn ngoại ngữ' : 'Xác nhận đạt chuẩn Bậc 3/6'}</button></div>
</div>
${U.lcsErr ? `<div class="msg er" role="alert">${ic('warn')} <b>Điểm không hợp lệ (chưa lưu):</b> ${esc(U.lcsErr)}</div>` : (() => { const ev = evalLangCert(S.langCert.type, S.langCert.score); return okLangCert ? `<div class="msg ok">${ic('check')} Đã xác nhận đạt chuẩn ngoại ngữ đầu ra Bậc 3/6 (${esc(S.langCert.type || 'Chứng chỉ hợp lệ')}${S.langCert.score ? ' · ' + esc(S.langCert.score) : ''}) — <b>Được miễn đăng ký học các học phần Anh văn 1–4</b>.${ev.evaluated && ev.ok ? ` <small>(${esc(ev.msg)})</small>` : ''}</div>` : (ev.evaluated && !ev.ok ? `<div class="msg wa">${ic('warn')} ${esc(ev.msg)}</div>` : ''); })()}</div>
<div class="cd"><h3>${ic('chart')} Cải thiện điểm (Mô phỏng ĐTBTL)</h3>
<div class="sim-ctrl">
<label class="f" style="margin:0">Mục tiêu ĐTBTL hệ 10<input class="in ${cm.gp.err ? 'in-err' : ''}" id="goal" data-i="goal" type="text" inputmode="decimal" autocomplete="off" placeholder="VD: 8.50" value="${esc(U.sim.goal)}"></label>
<label class="f" style="margin:0">Phạm vi mô phỏng<select class="in" data-s="sc"><option value="imp" ${U.sim.sc == 'imp' ? 'selected' : ''}>Học cải thiện (5.0 – dưới 7.0)</option><option value="retake_imp" ${U.sim.sc == 'retake_imp' ? 'selected' : ''}>Học lại &amp; Cải thiện (dưới 7.0)</option><option value="all" ${U.sim.sc == 'all' ? 'selected' : ''}>Tất cả học phần có điểm</option></select></label>
<label class="f" style="margin:0">Mẫu số ĐTBTL<input class="in" id="sim-den" value="${cm.addTc ? `${cm.T_new} TC (+${cm.addTc})` : `${cm.T_new} TC`}" readonly title="Tổng tín chỉ các học phần chuyên môn đã đạt có điểm số (cộng thêm TC khi học lại môn chưa đạt)"></label>
</div>
<div id="sim-err">${simErrHtml(cm)}</div>
<div class="g2" style="margin-top:12px;align-items:start">
<div class="tw">
${rw.length ? `<table><tr><th style="width:42px;text-align:center"><input type="checkbox" data-a="sall" ${allChecked ? 'checked' : ''} title="Chọn / bỏ chọn tất cả" aria-label="Chọn tất cả học phần"></th><th>Mã HP / Tên học phần</th><th>TC</th><th>Điểm hiện tại</th><th>Điểm mục tiêu</th><th>Chênh lệch điểm × TC</th></tr>${rw.map(r => {
        const tag = r.isRetake ? '<span class="pill er" style="font-size:11px;padding:1px 6px">Học lại</span>' : r.x < 7 ? '<span class="pill wa" style="font-size:11px;padding:1px 6px">Cải thiện</span>' : '<span class="pill ne" style="font-size:11px;padding:1px 6px">Đã đạt</span>';
        const dCls = r.delta > 0 ? 'sim-pos' : r.delta < 0 ? 'sim-neg' : 'sub';
        const dStr = r.isRetake ? `+${r.delta.toFixed(1)} (+${r.c} TC)` : `${r.delta >= 0 ? '+' : ''}${r.delta.toFixed(1)}`;
        return `<tr class="${r.on ? '' : 'sim-off'}"><td style="text-align:center"><input type="checkbox" data-a="soff" data-v="${esc(r.k)}" ${r.on ? 'checked' : ''} aria-label="Chọn ${r.g.ma}"></td><td style="white-space:normal;min-width:170px"><b>${r.g.ma}</b> ${tag}<br><small class="sub">${esc(nm(r.g.ma))}</small></td><td>${r.c}</td><td><b>${r.x.toFixed(1)}</b> <small class="sub">(${let_(r.x)})</small></td><td><select class="in" style="width:86px;min-height:32px;padding:2px 8px" data-s="tg:${esc(r.k)}" aria-label="Điểm mục tiêu ${r.g.ma}">${SIM_TARGETS.map(v => `<option value="${v.toFixed(1)}" ${Math.abs(v - r.t) < 1e-6 ? 'selected' : ''}>${v.toFixed(1)}</option>`).join('')}</select></td><td class="${dCls}">${dStr}</td></tr>`;
    }).join('')}</table>
<small class="sub" style="display:block;margin-top:8px">Đã chọn <b>${cm.sel.length}/${rw.length}</b> học phần · ${tcBreakdown} · Tổng chênh lệch: <b class="${cm.deltaSum > 0 ? 'sim-pos' : cm.deltaSum < 0 ? 'sim-neg' : ''}">${cm.deltaSum >= 0 ? '+' : ''}${cm.deltaSum.toFixed(1)} điểm × tín chỉ</b></small>` : `<div class="msg flex in2" style="margin:0">${ic('info')} <div>${esc(emptySimMsg)}${U.sim.sc == 'imp' && s.bad.length ? `<div style="margin-top:8px"><button type="button" class="btn o" style="min-height:32px;padding:0 12px;font-size:12px" data-a="simsc" data-v="retake_imp">Chuyển sang Học lại &amp; Cải thiện (${s.bad.length} môn chưa đạt)</button></div>` : ''}</div></div>`}
</div>
<div class="cd" id="sim-card" style="background:var(--soft)">${simCardHtml(s, cm)}</div>
</div>
<div class="row" style="margin-top:12px"><code class="cd sp" id="sim-formula" style="padding:8px">${esc(cm.formula)}</code><button class="btn" id="sim-savebtn" data-a="splan" ${cm.T_new ? '' : 'disabled'}>${ic('check')} Lưu kế hoạch cải thiện</button></div>
<div class="msg wa">${ic('warn')} <b>Mô phỏng, không phải điểm được bảo đảm.</b> Học cải thiện (5.0 – &lt; 7.0) thay thế điểm cũ và không cộng thêm tín chỉ tích lũy; học lại môn chưa đạt (&lt; 5.0) sẽ cộng thêm tín chỉ vào mẫu số ĐTBTL khi đạt.</div>
${sp ? `<div class="msg row ok" style="margin-top:8px">${ic('check')} <span><b>Kế hoạch đã lưu (${esc(sp.savedAt || '')}):</b> ${sp.items ? sp.items.length : 0} học phần · ĐTBTL dự kiến <b>${esc(sp.expectedGpa)}</b> (${esc(sp.expectedRank || '')})${sp.goal ? ` · Mục tiêu ${esc(sp.goal)}` : ''}.</span><span class="sp"></span><button type="button" class="btn o" style="min-height:30px;padding:0 10px;font-size:12px" data-a="splanclr">Xóa kế hoạch đã lưu</button></div>` : ''}</div>`
}
function exp() {
    const I = U.imp, e = U.exp, iw = I.fileW || I.w || [20, 30, 50];
    const wNums = iw.map(x => Number(String(x ?? '').replace(',', '.')));
    const wValid = wNums.every(x => !isNaN(x) && x > 0 && x <= 100);
    const wSum = wValid ? r2(wNums.reduce((a, b) => a + b, 0)) : NaN;
    const wOk = wValid && Math.abs(wSum - 100) < 1e-6;
    const okc = I.rows.filter(r => !r.err).length, bad = I.rows.length - okc;
    const steps = ['Tải file', 'Kiểm tra', 'Xem trước', 'Xác nhận'], cur = I.done ? 4 : I.rows.length ? (I.ok && wOk && okc ? 4 : 3) : 1;
    const sNow = stats(), riNow = rankInfo(sNow.g10, sNow.tcPassGpa);
    const isSum = e.type == 'summary';
    const up = `<div class="cd"><h3>${ic('up')} Nhập dữ liệu điểm</h3><div class="row" style="justify-content:space-between;margin-bottom:12px">${steps.map((x, i) => `<span class="row"><span class="pill ${i < cur ? 'ok' : 'ne'}">${i + 1}</span>${x}</span>`).join('')}</div>
<div class="g2" style="grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
<label class="f" style="margin:0">Học kỳ nhập điểm<select class="in" data-s="impHk">${ALL_HK.map(x => `<option ${U.impHk == x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
<div class="f" style="margin:0">Trọng số nhập (QT / GK / CK %)<div class="row" style="gap:6px;flex-wrap:nowrap;margin-top:4px"><input class="in ${!wOk ? 'in-err' : ''}" id="iw_0" data-i="iw:0" type="text" inputmode="decimal" value="${esc(iw[0])}" ${I.fileW ? 'readonly' : ''} title="Trọng số QT (%)" aria-label="Trọng số QT"><input class="in ${!wOk ? 'in-err' : ''}" id="iw_1" data-i="iw:1" type="text" inputmode="decimal" value="${esc(iw[1])}" ${I.fileW ? 'readonly' : ''} title="Trọng số GK (%)" aria-label="Trọng số GK"><input class="in ${!wOk ? 'in-err' : ''}" id="iw_2" data-i="iw:2" type="text" inputmode="decimal" value="${esc(iw[2])}" ${I.fileW ? 'readonly' : ''} title="Trọng số CK (%)" aria-label="Trọng số CK"></div></div>
</div>
${!wOk ? `<div class="msg er" style="margin:0 0 8px" role="alert">${ic('warn')} <b>Tổng trọng số không hợp lệ:</b> ${isNaN(wSum) ? 'Trọng số phải là số dương > 0' : `Hiện là <b>${wSum}%</b> (bắt buộc đúng bằng <b>100%</b>)`}.</div>` : ''}
<div class="dz" id="dz">${ic('file')}<br>Kéo thả hoặc <label style="color:var(--p);font-weight:600;cursor:pointer">chọn file Excel (.xlsx) / CSV<input type="file" id="imf" accept=".xlsx,.csv" hidden></label><div class="row" style="justify-content:center;margin-top:10px;gap:8px"><button class="btn o" style="min-height:34px;font-size:12px" data-a="itplx">${ic('down')} Tải file mẫu (.xlsx)</button><button class="btn o" style="min-height:34px;font-size:12px" data-a="itplc">${ic('down')} Tải file mẫu (.csv)</button><button class="btn o" style="min-height:34px;font-size:12px" data-a="idemo">Dùng dữ liệu minh họa</button></div></div>
${I.rows.length ? `<div class="row" style="margin-top:12px"><span class="pill ${wOk ? 'ok' : 'er'}">${wOk ? 'Định dạng & trọng số 100%' : 'Lỗi trọng số ≠ 100%'}</span>${bad ? `<span class="pill wa">${bad} dòng cần sửa</span>` : '<span class="pill ok">Không có dòng lỗi</span>'}</div><div class="g3" style="margin-top:8px"><div class="cd st" style="cursor:default">${ic('file')}<div><span>Đã kiểm tra</span><b>${I.rows.length}</b></div></div><div class="cd st" style="cursor:default;background:var(--okb)">${ic('check')}<div><span>${I.done ? 'Nhập thành công' : 'Hợp lệ'}</span><b>${okc}</b></div></div><div class="cd st" style="cursor:default;background:var(--erb)">${ic('x')}<div><span>Dòng lỗi</span><b>${bad}</b></div></div></div>` : ''}<small class="sub" style="display:block;margin-top:8px">Cột chuẩn: <b>MaHP, TenHP, QT, GK, CK</b> (hỗ trợ cả dấu chấm <code>.</code> và dấu phẩy <code>,</code>; có thể kèm trọng số ở tiêu đề hoặc cột <code>W_QT, W_GK, W_CK</code>)</small></div>`;
    const out = `<div class="cd"><h3>${ic('down')} Xuất báo cáo</h3><div class="g2" style="grid-template-columns:1fr 1fr"><label class="f">Mã số sinh viên<input class="in" value="${esc(curSid())}" readonly title="Tự động khóa theo MSSV tài khoản đang đăng nhập"></label><label class="f">Mã học kỳ<select class="in" data-s="ehk" ${isSum ? 'disabled' : ''}>${isSum ? '<option selected>Toàn khóa (tất cả học kỳ)</option>' : ['Tất cả', ...ALL_HK].map(x => `<option ${e.hk == x ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div><label class="f">Yêu cầu báo cáo<select class="in" data-s="expType"><option value="detail" ${e.type == 'detail' ? 'selected' : ''}>Bảng điểm chi tiết theo học kỳ</option><option value="summary" ${e.type == 'summary' ? 'selected' : ''}>Báo cáo tổng hợp tiến độ &amp; GPA toàn khóa</option></select></label>
<div class="row">${[['xlsx', 'Excel (.xlsx)'], ['pdf', 'PDF (.pdf)'], ['csv', 'CSV (.csv)']].map(f => `<label class="li ${e.fmt == f[0] ? 'on' : ''}" style="width:auto"><input type="radio" name="fm" data-a="efmt" data-v="${f[0]}" ${e.fmt == f[0] ? 'checked' : ''}> ${f[1]}</label>`).join('')}</div><label class="row" style="margin:8px 0"><input type="checkbox" data-a="ecmp" ${e.cmp ? 'checked' : ''}> Bao gồm điểm thành phần, trọng số và điểm quy đổi</label><button class="btn" style="width:100%" data-a="export">${ic('down')} Xuất báo cáo</button>
<h3 style="margin-top:12px">Tệp báo cáo</h3>${U.rep.map((r, i) => `<div class="li">${ic('file')}<div class="x"><b>${esc(r.name)}</b><small>${esc(r.at || '')}${r.fmt ? ' · ' + esc(r.fmt.toUpperCase()) : ''}</small></div><button class="btn o" style="min-height:32px;padding:0 10px;font-size:12px" data-a="redl" data-v="${i}" title="Tải lại ${esc(r.name)}" aria-label="Tải lại ${esc(r.name)}">${ic('down')} Tải lại</button></div>`).join('') || '<small class="sub">Chưa có tệp nào được tạo.</small>'}</div>`;
    const prev = I.rows.length ? `<div class="cd"><h3>${ic('grid')} Bảng xem trước dữ liệu (HK ${esc(U.impHk)}) ${I.done ? '<span class="pill ok">Đã xác nhận</span>' : ''}</h3><div class="tw"><table><tr><th>Dòng</th><th>Mã HP</th><th>Tên học phần</th><th>QT ${wValid ? wNums[0] + '%' : ''}</th><th>GK ${wValid ? wNums[1] + '%' : ''}</th><th>CK ${wValid ? wNums[2] + '%' : ''}</th><th>Tổng kết</th><th>Kết quả xử lý</th></tr>${I.rows.map((r, i) => {
        const rw_ = r.w || wNums;
        const sc = !r.err ? tot({ comps: defComps(+r.qt, +r.gk, +r.ck, rw_) }) : null;
        return `<tr class="${r.err ? 'bad' : ''}"><td>${i + 1}</td><td><b>${esc(r.ma || '—')}</b></td><td>${esc(!r.ma ? 'Thiếu mã HP' : nm(r.ma) == r.ma ? 'Không có trong CTĐT' : nm(r.ma))}</td><td>${esc(r.qt)}</td><td>${esc(r.gk)}</td><td>${esc(r.ck)}</td><td><b>${sc != null ? sc.toFixed(1) : '—'}</b></td><td><span class="pill ${r.err ? 'er' : I.done ? 'ok' : 'in2'}">${r.err ? '✕ ' + esc(r.err) : I.done ? '✓ Đã lưu' : 'Hợp lệ'}</span></td></tr>`;
    }).join('')}</table></div>${bad ? `<div class="msg er">${ic('warn')} <b>Chi tiết lỗi:</b> ${I.rows.map((r, i) => r.err ? `Dòng ${i + 1} (${esc(r.ma || 'trống')}) — ${esc(r.err)}` : '').filter(Boolean).join('; ')}</div>` : ''}
<div class="row" style="margin-top:8px"><label class="row"><input type="checkbox" data-a="iok" ${I.ok ? 'checked' : ''} ${I.done || !okc || !wOk ? 'disabled' : ''}> Đã xem trước và xác nhận nhập ${okc} dòng hợp lệ vào học kỳ <b>${esc(U.impHk)}</b></label><span class="sp"></span><button class="btn o" data-a="ierr" ${bad ? '' : 'disabled'}>${ic('down')} Tải danh sách lỗi</button><button class="btn" data-a="iconf" ${I.ok && !I.done && okc && wOk ? '' : 'disabled'}>${I.done ? '✓ Đã xác nhận nhập' : 'Xác nhận nhập'}</button></div></div>` : '';
    const after = I.done ? `<div class="cd"><div class="row" style="margin-bottom:10px"><h3 style="margin:0">${ic('cap')} Dữ liệu điểm sau khi xác nhận (HK ${esc(U.impHk)})</h3><span class="sp"></span><span class="pill ok">TC tích lũy: ${sNow.tc}/138</span><span class="pill in2">ĐTBTL: ${f2(sNow.g10)} (${esc(riNow.label)})</span><button class="btn o" style="min-height:32px;padding:0 12px;font-size:12px" data-a="go" data-v="res">Xem bảng điểm</button></div><div class="g3">${I.rows.filter(r => !r.err).map(r => { const x = tot({ comps: defComps(+r.qt, +r.gk, +r.ck, r.w || wNums) }); return `<div class="li" style="border-color:var(--bd)">${ic('cap')}<div class="x"><b>${r.ma} · ${esc(nm(r.ma))}</b><small>${x.toFixed(1)}/10 · ${isCond(r.ma) ? 'Học phần điều kiện' : `${let_(x)} · ${f2(h4(x))}/4`}</small></div><span class="pill ${pass(x) ? 'ok' : 'er'}">${pass(x) ? 'Đạt' : 'Chưa đạt'}</span></div>` }).join('')}</div></div>` : '';
    return `${hdr('Nhập/Xuất dữ liệu điểm', 'Nhập điểm từ file Excel/CSV và xuất báo cáo học tập (100% Offline)', 1)}${stuBar()}<div class="g2" style="grid-template-columns:1fr 1fr;align-items:start">${up}${out}</div>${I.done ? `<div class="msg ok">${ic('check')} Đã xác nhận và lưu ${okc} dòng hợp lệ vào học kỳ <b>${esc(U.impHk)}</b>${bad ? `, bỏ qua ${bad} dòng lỗi` : ''}. ĐTB tích lũy hiện tại: <b>${f2(sNow.g10)}</b> (${esc(riNow.label)}) · <b>${sNow.tc}/138 TC</b>.</div>` : ''}${prev}${after}`
}
function set() {
    const p = S.prof, m = ['Thông tin tài khoản', 'Thông báo', 'Mật khẩu', 'Giao diện', 'Ngôn ngữ', 'Giới thiệu', 'Dữ liệu & Khôi phục'], mi = ['user', 'bell', 'lock', 'moon', 'globe', 'info', 'refresh'];
    if (!m.includes(U.sset)) U.sset = m[0];
    const k = U.sset; let b;
    if (k == m[0]) {
        const d = U.profDraft || { name: p.name, phone: p.phone, dob: p.dob, addr: p.addr, sex: p.sex, emailUser: normEmailUser(p.email) };
        const er = U.profErr || {};
        const rowView = (l, val) => `<div style="padding:8px 0"><small class="sub" style="display:block">${l}</small>${String(val || '').trim() ? `<b>${esc(val)}</b>` : '<span class="sub" style="font-style:italic">Chưa cập nhật</span>'}</div>`;
        const rowIn = (l, key, ph = '') => `<div style="padding:6px 0"><label class="f" style="margin:0">${l}<input class="in ${er[key] ? 'in-err' : ''}" id="pd_${key}" data-i="pd_${key}" value="${esc(d[key] ?? '')}" placeholder="${esc(ph)}" aria-label="${l}"></label><small class="ferr" id="err_${key}" style="${er[key] ? '' : 'display:none'}">${esc(er[key] || '')}</small></div>`;
        const addrIn = `<div style="padding:6px 0"><label class="f" style="margin:0">Quê quán<input class="in ${er.addr ? 'in-err' : ''}" id="pd_addr" data-i="pd_addr" list="vn-provinces" autocomplete="off" value="${esc(d.addr ?? '')}" placeholder="Chọn hoặc tìm 1 trong 34 tỉnh/thành phố..." aria-label="Quê quán"></label><datalist id="vn-provinces">${VN_PROVINCES.map(x => `<option value="${esc(x)}">`).join('')}</datalist><small class="ferr" id="err_addr" style="${er.addr ? '' : 'display:none'}">${esc(er.addr || '')}</small></div>`;
        const sexIn = `<div style="padding:6px 0"><label class="f" style="margin:0">Giới tính<select class="in" id="pd_sex" data-s="pd_sex" aria-label="Giới tính"><option value="" ${!d.sex ? 'selected' : ''}>— Chưa cập nhật —</option><option value="Nam" ${d.sex == 'Nam' ? 'selected' : ''}>Nam</option><option value="Nữ" ${d.sex == 'Nữ' ? 'selected' : ''}>Nữ</option></select></label></div>`;
        const emailIn = `<div style="padding:6px 0"><label class="f" style="margin:0">Email sinh viên<div class="email-grp ${er.emailUser ? 'in-err' : ''}"><input class="in" id="pd_emailUser" data-i="pd_emailUser" value="${esc(d.emailUser ?? '')}" placeholder="VD: 25120001" aria-label="Email sinh viên"><span class="em-suf">${EMAIL_DOMAIN}</span></div></label><small class="ferr" id="err_emailUser" style="${er.emailUser ? '' : 'display:none'}">${esc(er.emailUser || '')}</small></div>`;
        b = `<div class="cd row" style="gap:16px"><label class="av-pick" for="avf" title="Bấm để đổi ảnh đại diện">${avHtml(76)}<span class="av-ov">${ic('cam')}</span></label><input type="file" id="avf" accept="image/jpeg,image/png,image/webp" hidden><div><h2 style="margin:0">${esc(p.name)}</h2><div class="sub">MSSV: <b>${esc(curSid())}</b> · ${esc(p.email)}</div><div class="row" style="margin-top:8px;gap:8px"><label class="btn o" for="avf" style="min-height:32px;padding:0 12px;font-size:12px;cursor:pointer">${ic('cam')} Đổi ảnh đại diện</label>${p.avatar ? `<button class="btn o" style="min-height:32px;padding:0 12px;font-size:12px;color:var(--er)" data-a="rmav">${ic('trash')} Xóa ảnh</button>` : ''}</div></div><span class="sp"></span>${U.edit ? `<div class="row" style="gap:8px"><button class="btn o" data-a="canceledit">Hủy</button><button class="btn" data-a="edit">${ic('check')} Lưu thông tin</button></div>` : `<button class="btn o" data-a="edit">${ic('edit')} Chỉnh sửa thông tin</button>`}</div>
<div class="cd"><h3>${ic('user')} Thông tin cá nhân</h3><div class="g2" style="grid-template-columns:1fr 1fr">${U.edit ? `${rowIn('Họ và tên', 'name', 'Nguyễn Văn A')}${rowIn('Số điện thoại', 'phone', '0388123456')}${rowIn('Ngày sinh (DD/MM/YYYY)', 'dob', '15/08/2005')}${addrIn}${sexIn}${emailIn}` : `${rowView('Họ và tên', p.name)}${rowView('Số điện thoại', p.phone)}${rowView('Ngày sinh', p.dob)}${rowView('Quê quán', p.addr)}${rowView('Giới tính', p.sex)}${rowView('Email sinh viên', p.email)}`}</div></div>
<div class="cd"><h3>${ic('cap')} Thông tin học tập</h3><div class="g4"><div><b>Khoa</b><br>Công nghệ thông tin</div><div><b>Khoá học</b><br>2025 – 2029</div><div><b>Lớp</b><br>25TTNT1</div><div><b>Chương trình</b><br>Đại học chính quy · Trí tuệ nhân tạo</div></div></div>`;
    }
    else if (k == m[1]) b = `<div class="cd"><h3>Cài đặt thông báo</h3>${Object.keys(S.nset).map(x => `<label class="row" style="padding:8px 0"><input type="checkbox" data-a="ns" data-v="${x}" ${S.nset[x] ? 'checked' : ''}> ${x}</label>`).join('')}</div>`;
    else if (k == m[2]) {
        const pwIn = (lbl, nm_, min = 0) => `<label class="f">${lbl}<div class="pw-wrap"><input class="in" type="password" name="${nm_}" ${min ? `minlength="${min}"` : ''} required><button type="button" class="pw-eye" data-a="tpw" aria-label="Hiện mật khẩu">${ic('eye')}</button></div></label>`;
        b = `<form class="cd" data-f="pw"><h3>${ic('lock')} Đổi mật khẩu</h3>${pwIn('Mật khẩu hiện tại', 'o')}${pwIn('Mật khẩu mới (≥ 8 ký tự)', 'n', 8)}${pwIn('Nhập lại mật khẩu mới', 'c', 8)}<button class="btn">Cập nhật mật khẩu</button></form>`;
    }
    else if (k == m[3]) b = `<div class="cd"><h3>Giao diện</h3>${[['auto', 'Theo hệ thống'], ['light', 'Sáng (Light)'], ['dark', 'Tối (Dark)']].map(x => `<label class="li ${S.theme == x[0] ? 'on' : ''}"><input type="radio" name="th" data-a="th" data-v="${x[0]}" ${S.theme == x[0] ? 'checked' : ''}> ${x[1]}</label>`).join('')}</div>`;
    else if (k == m[4]) b = `<div class="cd"><h3>Ngôn ngữ</h3><select class="in" data-s="lang" style="max-width:240px"><option value="vi" ${S.lang == 'vi' ? 'selected' : ''}>Tiếng Việt</option><option value="en" ${S.lang == 'en' ? 'selected' : ''}>English</option></select><p class="sub" style="margin-top:10px">Phiên bản hiện tại hỗ trợ giao diện tiếng Việt. Phiên bản song ngữ tiếng Anh sẽ được cập nhật trong các bản phát hành tiếp theo.</p></div>`;
    else if (k == m[5]) b = `<div class="cd"><h3>${ic('cap')} Về HCMUS Student Dashboard</h3><p><b>HCMUS Student Dashboard</b> là không gian học tập số toàn diện được thiết kế dành riêng cho sinh viên ngành <b>Trí tuệ nhân tạo – Khóa tuyển 2025</b>, Khoa Công nghệ thông tin, Trường Đại học Khoa học Tự nhiên – ĐHQG-HCM.</p><p class="sub">Ứng dụng đồng hành cùng sinh viên trong suốt 4 năm đại học: từ theo dõi thời khóa biểu, nhắc nhở deadline bài tập, lập kế hoạch 8 học kỳ, tính toán GPA linh hoạt theo cột điểm động cho đến mô phỏng cải thiện điểm và đối chiếu điều kiện xét tốt nghiệp — vận hành <b>100% Offline-First</b>, nhanh gọn và bảo mật dữ liệu ngay trên thiết bị cá nhân.</p><div class="cd" style="background:var(--soft);margin-top:14px"><b>Đội ngũ phát triển – Nhóm Bình Yên</b><br><small class="sub">Đồ án môn học: <b>Nhập môn Công nghệ thông tin</b> · Giảng viên hướng dẫn: <b>ThS. Đặng Hoài Thương</b></small><div class="tw" style="margin-top:10px"><table><tr><th style="width:64px">STT</th><th>Họ và tên thành viên</th></tr><tr><td>1</td><td><b>Đỗ Hồng Ân</b></td></tr><tr><td>2</td><td><b>Nguyễn Thị Thanh Hoài</b></td></tr><tr><td>3</td><td><b>Văn Phú Hương</b></td></tr><tr><td>4</td><td><b>Ngô Thế Nam</b></td></tr><tr><td>5</td><td><b>Nguyễn Văn Nhật</b></td></tr></table></div></div></div>`;
    else b = `<div class="cd"><h3>${ic('refresh')} Dữ liệu & Khôi phục</h3><p>Toàn bộ dữ liệu tài khoản hiện được lưu trữ cục bộ trên trình duyệt qua <code>localStorage</code> theo từng email sinh viên.</p><div class="msg flex wa" style="margin:12px 0">${ic('warn')} <div><b>Lưu ý:</b> Khôi phục dữ liệu mặc định sẽ xóa các thay đổi hiện tại của tài khoản này.</div></div><button class="btn o" style="color:var(--er)" data-a="reset">${ic('refresh')} Khôi phục dữ liệu mẫu mặc định</button></div>`;
    return `<div class="g2" style="grid-template-columns:260px 1fr;align-items:start"><div class="cd"><h1 class="pg" style="font-size:22px;margin-bottom:12px">${ic('gear')} Cài đặt</h1>${m.map((x, i) => `<button class="li ${k == x ? 'on' : ''}" data-a="sset" data-v="${x}">${ic(mi[i])}<b>${x}</b></button>`).join('')}</div><div style="display:grid;gap:16px"><div><h2 style="margin:0">${k}</h2></div>${b}</div></div>`
}
const V = { home, notif, tt, hw, study, res, grad, exp, set };
function renderModal() {
    const m = U.modal, box = $('#modal');
    if (!box) return;
    if (!m) { box.innerHTML = ''; return }
    if (m.form) {
        box.innerHTML = `<div class="modal-bg" role="dialog" aria-modal="true"><form class="cd modal-card" style="max-width:520px" data-f="${m.form}" ${m.novalidate ? 'novalidate' : ''}><div class="row" style="margin-bottom:12px"><h3 style="margin:0">${ic(m.icon || 'plus')} ${esc(m.title)}</h3><span class="sp"></span><button type="button" data-a="mcancel" aria-label="Đóng">${ic('x')}</button></div>${m.body}<div class="row" style="justify-content:flex-end;margin-top:12px"><button type="button" class="btn o" data-a="mcancel">Hủy</button><button type="submit" class="btn">${esc(m.okText || 'Lưu')}</button></div></form></div>`;
        return;
    }
    if (m.info) {
        box.innerHTML = `<div class="modal-bg" role="dialog" aria-modal="true"><div class="cd modal-card" style="max-width:500px"><div class="row" style="margin-bottom:12px"><h3 style="margin:0">${ic(m.icon || 'info')} ${esc(m.title)}</h3><span class="sp"></span><button type="button" data-a="mcancel" aria-label="Đóng">${ic('x')}</button></div>${m.body}<div class="row" style="justify-content:flex-end;margin-top:14px"><button type="button" class="btn" data-a="mcancel">Đóng</button></div></div></div>`;
        return;
    }
    box.innerHTML = `<div class="modal-bg" role="dialog" aria-modal="true"><div class="cd modal-card"><h3 style="margin:0 0 8px">${ic('warn')} ${esc(m.title)}</h3><p style="margin:0 0 16px">${m.body}</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn o" data-a="mcancel">Hủy</button><button type="button" class="btn ${m.cls || 'dng'}" data-a="mok">${esc(m.okText || 'Xác nhận')}</button></div></div></div>`;
}
function render() {
    const ae = document.activeElement, id = ae && ae.id, sp = ae && ae.selectionStart, sc = document.scrollingElement.scrollTop;
    const th = S.theme == 'auto' ? null : S.theme; th ? document.documentElement.dataset.theme = th : delete document.documentElement.dataset.theme;
    $('#app').innerHTML = S.auth ? shell(V[U.r]()) : login(); document.scrollingElement.scrollTop = sc;
    renderModal();
    if (id) { const e = document.getElementById(id); if (e) { e.focus(); try { e.setSelectionRange(sp, sp) } catch (x) { } } } bind()
}
function bind() {
    const dz = $('#dz'); if (dz) { ['dragover', 'dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.toggle('dr', ev == 'dragover'); if (ev == 'drop') pick(e.dataTransfer.files[0]) })); }
    const hf = $('#hf'); hf && hf.addEventListener('change', e => pick(e.target.files[0]));
    const im = $('#imf'); im && im.addEventListener('change', e => { readImp(e.target.files[0]); e.target.value = ''; });
    const avf = $('#avf'); avf && avf.addEventListener('change', e => { compressAvatar(e.target.files[0]); e.target.value = ''; });
    const naf = $('#newas_f'); naf && naf.addEventListener('change', e => {
        const f = e.target.files[0]; if (!f) return;
        const lbl = $('#newas_fn');
        if (!/\.(pdf|docx|zip)$/i.test(f.name) || f.size > 50 * 1048576) e.target.value = '';
        else if (lbl) lbl.innerHTML = `<span class="pill ne">Đang đọc tệp...</span>`;
        readFileObj(f, obj => {
            U.newAsFile = obj;
            const lb = $('#newas_fn');
            if (lb) lb.innerHTML = `<span class="pill in2">${ic('file')} ${esc(obj.name)} (${esc(fmtSize(obj.size))})</span>`;
        });
    });
    const eaf = $('#editas_f'); eaf && eaf.addEventListener('change', e => {
        const f = e.target.files[0]; if (!f) return;
        const lbl = $('#editas_fn');
        if (!/\.(pdf|docx|zip)$/i.test(f.name) || f.size > 50 * 1048576) e.target.value = '';
        else if (lbl) lbl.innerHTML = `<span class="pill ne">Đang đọc tệp...</span>`;
        readFileObj(f, obj => {
            U.editAsFile = obj;
            const lb = $('#editas_fn');
            if (lb) lb.innerHTML = `<span class="pill ok">${ic('file')} Tệp mới: ${esc(obj.name)} (${esc(fmtSize(obj.size))})</span>`;
        });
    });
}
// Xử lý Nhập/Xuất dữ liệu điểm ngoại tuyến (Excel .xlsx qua SheetJS, CSV và in PDF khổ A4)
function pick(f) {
    if (!f) return;
    if (U.r == 'exp') return readImp(f);
    const curList = allAs(U.hwSem), curSel = curList.find(a => a.id == U.as) || curList[0];
    if (!curSel) return;
    const targetId = curSel.id;
    readFileObj(f, obj => {
        U.files[targetId] = obj;
        render();
    });
}
function parseCSV(text) {
    const clean = String(text || '').replace(/^\uFEFF/, '');
    const lines = clean.split(/\r?\n/).filter(l => l.trim() !== '');
    if (!lines.length) return [];
    const first = lines[0];
    const countUnquoted = (line, sep) => { let c = 0, q = false; for (let i = 0; i < line.length; i++) { if (line[i] == '"') q = !q; else if (!q && line[i] == sep) c++; } return c; };
    const delim = countUnquoted(first, '\t') > 0 ? '\t' : (countUnquoted(first, ';') > countUnquoted(first, ',')) ? ';' : ',';
    return lines.map(line => {
        const out = []; let cur = '', inQ = false;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (inQ) {
                if (ch == '"' && line[i + 1] == '"') { cur += '"'; i++; }
                else if (ch == '"') inQ = false;
                else cur += ch;
            } else if (ch == '"') inQ = true;
            else if (ch == delim) { out.push(cur.trim()); cur = ''; }
            else cur += ch;
        }
        out.push(cur.trim());
        return out;
    });
}
const isNumStr = s => /^-?\d+(?:\.\d+)?$/.test(String(s ?? '').trim());
function detectImpHeader(row) {
    if (!Array.isArray(row) || !row.length) return { isHeader: false, hasName: null, fileW: null };
    const c0 = String(row[0] ?? '').replace(/^\uFEFF/, '').trim();
    const cells = row.map(c => String(c ?? '').trim());
    const looksHdrCol0 = /^(?:ma\s*hp|mã\s*(?:hp|học\s*phần)|mahp|code|course|stt)$/i.test(c0);
    const tail = cells.slice(1).filter(Boolean);
    const tailHasNum = tail.some(x => isNumStr(x.replace(',', '.')));
    const isHeader = looksHdrCol0 || (!/^[A-Za-z]{2,4}\d{3,6}$/.test(c0) && !tailHasNum);
    if (!isHeader) return { isHeader: false, hasName: null, fileW: null };
    const hasName = cells.length >= 5 && /ten|tên|name|môn|học\s*phần/i.test(cells[1] || '');
    const scoreHdrs = hasName ? cells.slice(2, 5) : cells.slice(1, 4);
    const pcts = scoreHdrs.map(h => { const m = String(h || '').match(/(\d+(?:[.,]\d+)?)\s*%/); return m ? Number(m[1].replace(',', '.')) : null; });
    const fileW = pcts.length == 3 && pcts.every(p => p !== null) ? pcts : null;
    return { isHeader: true, hasName, fileW };
}
function chk(a, opt = {}) {
    const ma = String(a[0] ?? '').replace(/^\uFEFF/, '').trim().toUpperCase();
    const c1 = String(a[1] ?? '').trim();
    const hasName = opt.hasName != null ? opt.hasName : (a.length >= 5 && (c1 === '' || !isNumStr(c1.replace(',', '.'))));
    const vIdx = hasName ? 2 : 1;
    const v = a.slice(vIdx, vIdx + 3).map(x => String(x ?? '').trim().replace(',', '.'));
    while (v.length < 3) v.push('');
    const rowWCells = a.slice(vIdx + 3, vIdx + 6).map(x => String(x ?? '').trim().replace(',', '.')).filter(x => x !== '');
    let rowW = opt.w || [20, 30, 50], wErr = '';
    if (rowWCells.length) {
        if (rowWCells.length != 3 || rowWCells.some(x => !isNumStr(x) || +x <= 0 || +x > 100)) {
            wErr = 'Trọng số dòng không hợp lệ';
        } else {
            rowW = rowWCells.map(Number);
            const ws = r2(rowW.reduce((s, n) => s + n, 0));
            if (Math.abs(ws - 100) > 1e-6) wErr = `Tổng trọng số bằng ${ws}% (phải bằng 100%)`;
        }
    } else {
        const wsNums = rowW.map(x => Number(String(x ?? '').replace(',', '.')));
        if (wsNums.some(x => isNaN(x) || x <= 0 || x > 100)) wErr = 'Trọng số không hợp lệ (> 0)';
        else {
            const ws = r2(wsNums.reduce((s, n) => s + n, 0));
            if (Math.abs(ws - 100) > 1e-6) wErr = `Tổng trọng số bằng ${ws}% (phải bằng 100%)`;
            else rowW = wsNums;
        }
    }
    const r = { ma, qt: v[0], gk: v[1], ck: v[2], w: rowW };
    const errs = [];
    if (!ma) errs.push('Thiếu mã HP');
    else if (!CS[ma]) errs.push('Mã HP không có trong CTĐT K2025');
    if (v.some(x => x === '' || !isNumStr(x))) errs.push('Điểm không phải số hợp lệ');
    else if (v.some(x => +x < 0 || +x > 10)) errs.push('Điểm ngoài khoảng 0–10');
    if (wErr) errs.push(wErr);
    if (errs.length) r.err = errs.join('; ');
    return r;
}
function recheckImp() {
    const raw = U.imp.raw;
    if (!raw) return;
    const activeW = U.imp.fileW || U.imp.w || [20, 30, 50];
    U.imp.rows = raw.rows.map(r => chk(r, { hasName: raw.hasName, w: activeW }));
    U.imp.done = false;
    U.imp.ok = false;
}
function setRows(rs) {
    const cleaned = (rs || []).filter(r => Array.isArray(r) && r.some(cell => String(cell ?? '').replace(/^\uFEFF/, '').trim() !== ''));
    if (!cleaned.length) {
        U.imp = { ...U.imp, stage: 1, rows: [], raw: null, fileW: null, ok: false, done: false };
        toast('Tệp không có dữ liệu điểm nào để nhập.');
        return render();
    }
    const hdrInfo = detectImpHeader(cleaned[0]);
    const dataRows = hdrInfo.isHeader ? cleaned.slice(1) : cleaned;
    if (!dataRows.length) {
        U.imp = { ...U.imp, stage: 1, rows: [], raw: null, fileW: null, ok: false, done: false };
        toast('Tệp chỉ có dòng tiêu đề, chưa có dữ liệu điểm.');
        return render();
    }
    const activeW = hdrInfo.fileW || U.imp.w || [20, 30, 50];
    U.imp = {
        stage: 2,
        w: U.imp.w || [20, 30, 50],
        fileW: hdrInfo.fileW,
        raw: { rows: dataRows, hasName: hdrInfo.hasName },
        rows: dataRows.map(r => chk(r, { hasName: hdrInfo.hasName, w: activeW })),
        ok: false,
        done: false
    };
    render();
}
function readImp(f) {
    if (!f) return;
    const n = f.name.toLowerCase(), R = new FileReader();
    if (n.endsWith('.csv')) {
        R.onload = () => setRows(parseCSV(R.result));
        R.onerror = () => toast('Không thể đọc tệp CSV. Vui lòng thử lại.');
        R.readAsText(f, 'UTF-8');
    } else if (n.endsWith('.xlsx')) {
        if (!window.XLSX) return toast('Không tìm thấy thư viện SheetJS cục bộ (libs/xlsx.full.min.js).');
        R.onload = () => {
            try {
                const w = XLSX.read(R.result, { type: 'array' });
                setRows(XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]], { header: 1, defval: '' }));
            } catch (e) { toast('Không thể đọc file Excel (.xlsx). Vui lòng kiểm tra định dạng tệp.'); }
        };
        R.onerror = () => toast('Không thể đọc tệp Excel. Vui lòng thử lại.');
        R.readAsArrayBuffer(f);
    } else toast('Chỉ hỗ trợ file .xlsx hoặc .csv.');
}
async function save(name, rows, fmt) {
    let data, mime, fn = name + '.' + fmt;
    if (fmt == 'xlsx' && window.XLSX) {
        const ws = XLSX.utils.aoa_to_sheet(rows), wb = XLSX.utils.book_new();
        const colMax = [];
        rows.forEach(r => (r || []).forEach((c, idx) => { colMax[idx] = Math.max(colMax[idx] || 10, Math.min(44, String(c ?? '').length + 3)); }));
        ws['!cols'] = colMax.map(wch => ({ wch }));
        XLSX.utils.book_append_sheet(wb, ws, 'Bang diem');
        data = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });
        mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    } else {
        fn = name + '.csv';
        data = '\ufeff' + rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
        mime = 'text/csv;charset=utf-8';
    }
    try {
        const blob = new Blob([data], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fn;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast('Đã tải tệp ' + fn);
        return { name: fn, rows, fmt, at: fd(now()) + ', ' + ft(now()) };
    } catch (e) {
        toast('Không thể tạo tệp tải xuống.');
    }
}
function printReport(hk, cmp, type = 'detail') {
    const isSum = type == 'summary';
    const L = S.grades.filter(g => isSum || hk == 'Tất cả' || g.hk == hk);
    if (!L.length) return toast('Không có dữ liệu điểm cho học kỳ đã chọn.');
    const s = stats(), ri = rankInfo(s.g10, s.tcPassGpa), gri = gradRankInfo(s.g10, s.tcPassGpa, s.retakeTc), nowStr = fd(new Date()) + ' ' + ft(new Date());
    const body = L.map((g, idx) => {
        const gsp = spOf(g), x = gsp ? null : tot(g), cd = isCond(g.ma);
        return `<tr><td>${idx + 1}</td><td><b>${esc(g.ma)}</b></td><td>${esc(nm(g.ma))}${cd ? ' (ĐK)' : ''}</td><td>${esc(g.hk)}</td><td>${tcOf(g.ma)}</td>${cmp ? `<td>${gsp ? esc(SP_META[gsp].label) : esc(fmtComps(g))}</td>` : ''}<td><b>${gsp ? gsp : x.toFixed(1)}</b></td>${cmp ? `<td>${gsp || cd ? '—' : let_(x)}</td><td>${gsp || cd ? '—' : f2(h4(x))}</td>` : ''}<td>${gsp ? SP_META[gsp].short : (pass(x) ? 'Đạt' : 'Chưa đạt')}</td></tr>`;
    }).join('');
    const blkHtml = isSum ? `<h2 style="font-size:13px;margin:12px 0 6px">Tiến độ tích lũy theo 4 khối kiến thức (138 TC)</h2><table><thead><tr><th>Khối kiến thức</th><th>Đã tích lũy</th><th>Định mức CTĐT</th><th>Tỷ lệ hoàn thành</th></tr></thead><tbody>${blocks(s).map(b => `<tr><td>${b[0]}</td><td><b>${b[1]} TC</b></td><td>${b[2]} TC</td><td>${Math.round(b[1] / b[2] * 100)}%</td></tr>`).join('')}</tbody></table>` : '';
    $('#print-area').innerHTML = `<div class="phdr"><div style="font-size:11px;font-weight:600">ĐẠI HỌC QUỐC GIA THÀNH PHỐ HỒ CHÍ MINH</div><div style="font-size:13px;font-weight:700">TRƯỜNG ĐẠI HỌC KHOA HỌC TỰ NHIÊN – KHOA CÔNG NGHỆ THÔNG TIN</div><h1>${isSum ? 'Báo cáo tổng hợp tiến độ & ĐTB toàn khóa' : 'Báo cáo kết quả học tập cá nhân'}</h1><div style="font-size:11px;color:#475569">Chương trình đào tạo ngành Trí tuệ nhân tạo – Khóa tuyển 2025 (138 tín chỉ · QĐ 3087/2026)</div></div>
<div class="pmeta"><div><b>Họ và tên:</b> ${esc(S.prof.name)}</div><div><b>Mã số sinh viên:</b> ${esc(curSid())}</div><div><b>Ngành học:</b> Trí tuệ nhân tạo (7480107)</div><div><b>Phạm vi báo cáo:</b> ${isSum || hk == 'Tất cả' ? 'Toàn khóa (tất cả học kỳ)' : 'Học kỳ ' + esc(hk)}</div><div><b>Email:</b> ${esc(S.prof.email)}</div><div><b>Ngày xuất:</b> ${nowStr}</div></div>
<table><thead><tr><th>STT</th><th>Mã HP</th><th>Tên học phần</th><th>Mã HK</th><th>TC</th>${cmp ? '<th>Điểm thành phần & trọng số</th>' : ''}<th>Hệ 10</th>${cmp ? '<th>Điểm chữ</th><th>Hệ 4 (TK)</th>' : ''}<th>Trạng thái</th></tr></thead><tbody>${body}</tbody></table>${blkHtml}
<div class="psum"><div><b>Tín chỉ tích lũy (CTĐT 138 TC):</b> ${s.tc} / 138 TC (${Math.round(Math.min(100, s.tc / 138 * 100))}%)</div><div><b>Tổng TC gồm GDTC/GDQP · Học lại:</b> ${s.tcAll} TC · Học lại ${s.retakeTc} TC (${s.retakePct}%)</div><div><b>ĐTB tích lũy – ĐTBTL:</b> ${f2(s.g10)} / 10 · Hệ 4 (trọng số TC): ${f2(s.g4)} / 4.00</div><div><b>Xếp loại học lực / Hạng TN:</b> ${ri.label}${gri.demoted ? ` → Hạ bậc: ${gri.label} (Điều 19.3.a)` : ''}</div><div><b>GDTC / GDQP-AN:</b> ${s.cond.gdtc}/4 TC · ${s.cond.gdqp}/4 TC (${S.gdqpCert && !s.gdqpFailed ? 'Đã có CC' : 'Chưa xác nhận CC'})</div><div><b>Chuẩn ngoại ngữ Bậc 3/6:</b> ${S.langCert.passed ? '12/12 TC – Miễn (' + esc(S.langCert.type) + (S.langCert.score ? ' – ' + esc(S.langCert.score) : '') + ')' : s.avCourseTc >= 12 ? '12/12 TC – Đã đạt đủ AV 1–4' : 'Chưa đạt chuẩn (AV: ' + s.avCourseTc + '/12 TC)'}</div></div>
<div class="pft"><span>HCMUS Student Dashboard · Nhóm Bình Yên (Offline-First)</span><span>Tài liệu tổng hợp tham khảo cá nhân</span></div>`;
    toast('Đang mở hộp thoại in / lưu PDF...');
    setTimeout(() => window.print(), 60);
    return { name: (isSum ? 'tong-hop-tien-do_' : 'bang-diem_') + curSid() + (isSum || hk == 'Tất cả' ? '' : '_' + hk) + '.pdf', fmt: 'pdf', hk, cmp, type, at: nowStr };
}
async function exportRep() {
    const e = U.exp, isSum = e.type == 'summary', L = S.grades.filter(g => isSum || e.hk == 'Tất cả' || g.hk == e.hk);
    if (!L.length) return toast('Không có dữ liệu điểm cho học kỳ đã chọn.');
    if (e.fmt == 'pdf') { const r = printReport(e.hk, e.cmp, e.type); if (r) { U.rep.unshift(r); render() } return }
    const s = stats(), ri = rankInfo(s.g10, s.tcPassGpa), gri = gradRankInfo(s.g10, s.tcPassGpa, s.retakeTc), nowStr = fd(now()) + ' ' + ft(now());
    const scopeLbl = isSum || e.hk == 'Tất cả' ? 'Toàn khóa (tất cả học kỳ)' : 'Học kỳ ' + e.hk;
    const rows = [
        [isSum ? 'BÁO CÁO TỔNG HỢP TIẾN ĐỘ & ĐTB TOÀN KHÓA (QĐ 3087/2026)' : 'BẢNG ĐIỂM CHI TIẾT SINH VIÊN – HCMUS (K2025)'],
        ['Họ và tên', S.prof.name, 'Mã số sinh viên', curSid(), 'Ngày xuất', nowStr],
        ['Ngành học', 'Trí tuệ nhân tạo (7480107)', 'Email', S.prof.email, 'Phạm vi', scopeLbl],
        [],
        ['STT', 'Mã HP', 'Tên học phần', 'Mã HK', 'TC', ...(e.cmp ? ['Điểm thành phần & trọng số'] : []), 'Hệ 10', ...(e.cmp ? ['Điểm chữ (TK)', 'Hệ 4 (TK)'] : []), 'Trạng thái'],
        ...L.map((g, idx) => {
            const gsp = spOf(g), x = gsp ? null : tot(g), cd = isCond(g.ma);
            return [idx + 1, g.ma, nm(g.ma) + (cd ? ' (ĐK)' : ''), g.hk, tcOf(g.ma), ...(e.cmp ? [gsp ? SP_META[gsp].label : fmtComps(g)] : []), gsp ? gsp : x.toFixed(1), ...(e.cmp ? [gsp || cd ? '—' : let_(x), gsp || cd ? '—' : f2(h4(x))] : []), gsp ? SP_META[gsp].short : (pass(x) ? 'Đạt' : 'Chưa đạt')];
        }),
        [],
        ['TỔNG HỢP KẾT QUẢ HỌC TẬP (QĐ 3087/2026)', 'TC tích lũy (CTĐT 138 TC)', `${s.tc} / 138 TC (${Math.round(Math.min(100, s.tc / 138 * 100))}%)`, 'ĐTB tích lũy (Hệ 10)', f2(s.g10), 'Xếp loại học lực', gri.demoted ? `${ri.label} -> Hạ bậc ${gri.label} (Học lại ${s.retakeTc} TC > 10%)` : ri.label]
    ];
    if (isSum) {
        rows.push(['Điều kiện tốt nghiệp', 'GDTC', `${s.cond.gdtc}/4 TC`, 'GDQP-AN', `${s.cond.gdqp}/4 TC (${S.gdqpCert && !s.gdqpFailed ? 'Đã có CC' : 'Chưa có CC'})`, 'Chuẩn ngoại ngữ Bậc 3/6', S.langCert.passed ? `Đạt / Miễn AV 1-4 (${S.langCert.type})` : s.avCourseTc >= 12 ? 'Đạt đủ 4/4 học phần AV 1-4 (12/12 TC)' : `Chưa đạt (AV: ${s.avCourseTc}/12 TC)`]);
        rows.push([], ['Khối kiến thức (138 TC)', 'Đã tích lũy', 'Định mức', 'Tỷ lệ hoàn thành']);
        blocks(s).forEach(b => rows.push([b[0], `${b[1]} TC`, `${b[2]} TC`, Math.round(b[1] / b[2] * 100) + '%']));
    }
    const r = await save((isSum ? 'tong-hop-tien-do_' : 'bang-diem_') + curSid() + (isSum || e.hk == 'Tất cả' ? '' : '_' + e.hk), rows, e.fmt);
    if (r) { U.rep.unshift(r); render() }
}
function upsert() {
    const f = U.gf, mySid = curSid(), sid = document.getElementById('gsid');
    if (sid && sid.value.trim().toLowerCase() != mySid.toLowerCase()) { U.gm = ['er', '✕ Không tìm thấy sinh viên ' + esc(sid.value) + '.']; return render(); }
    const sp = spOf(f), i = S.grades.findIndex(g => g.ma == f.ma && g.hk == f.hk), upd = i >= 0;
    let row;
    if (sp) {
        row = { ma: f.ma, hk: f.hk, special: sp, comps: [] };
    } else {
        const { cs, okw, okv, W } = gradeCalc(f);
        if (!okv) { U.gm = ['er', '✕ Vui lòng kiểm tra: tên cột điểm không được trống, điểm phải từ 0 đến 10 và trọng số > 0.']; return render(); }
        if (!okw) { U.gm = ['er', `✕ Tổng trọng số hiện là ${W}% (phải đúng bằng 100% mới có thể lưu).`]; return render(); }
        row = { ma: f.ma, hk: f.hk, comps: cs.map(c => ({ name: String(c.name).trim(), score: +c.score, w: +c.w })) };
    }
    upd ? S.grades[i] = row : S.grades.push(row);
    syncAllTT();
    sv();
    if (!sp) {
        const sc = tot(row);
        if (!pass(sc)) pushNotif({ cat: 'Học vụ', t: `Cảnh báo học vụ: Chưa đạt ${row.ma} (${sc.toFixed(1)}/10)`, body: `Học phần ${row.ma} – ${nm(row.ma)} ở học kỳ ${row.hk} có điểm tổng kết ${sc.toFixed(1)}/10 (< 5.0). Bạn cần lập kế hoạch đăng ký học lại để tích lũy đủ tín chỉ tốt nghiệp.`, rows: [['Học phần', `${row.ma} – ${nm(row.ma)}`], ['Học kỳ', row.hk], ['Điểm tổng kết', `${sc.toFixed(1)} / 10 (Chưa đạt)`]], notes: ['Kiểm tra lại tiến độ ở mục Kết quả học tập › Xét tốt nghiệp.'] });
        const hkWarn = semWarnings().find(w => w.hk == row.hk);
        if (hkWarn) pushNotif({ cat: 'Học vụ', t: `Cảnh báo học tập (Điều 17.1): Học kỳ ${hkWarn.hk} (ĐTB ${f2(hkWarn.gpa)}/10)`, body: `ĐTB học kỳ ${hkWarn.hk} hiện đạt ${f2(hkWarn.gpa)}/10, thấp hơn ngưỡng cảnh báo học tập ${hkWarn.lim.toFixed(2)}/10 theo Điều 17.1 – QĐ 3087/QĐ-KHTN (2026).`, rows: [['Học kỳ', hkWarn.hk], ['ĐTB học kỳ', `${f2(hkWarn.gpa)} / 10`], ['Ngưỡng quy định', `${hkWarn.lim.toFixed(2)} / 10 (${hkWarn.isFirst ? 'HK đầu khóa' : 'HK tiếp theo'})`]], notes: ['Chủ động liên hệ cố vấn học tập và lập kế hoạch cải thiện tại Kết quả học tập › Xét tốt nghiệp.'] });
    }
    U.gm = ['ok', `${ic('check')} Đã ${upd ? 'cập nhật' : 'lưu'} ${sp ? `kết quả ${SP_META[sp].label}` : 'điểm'} ${f.ma} · ${mySid} · ${f.hk} thành công.`];
    render();
}
// Bộ lắng nghe sự kiện tập trung (Event Delegation) cho toàn bộ thao tác người dùng
document.addEventListener('click', async e => {
    if (e.target.classList && e.target.classList.contains('modal-bg')) { U.modal = null; return render(); }
    if (U.qOpen && !e.target.closest('.srch')) { U.qOpen = false; render(); }
    const t = e.target.closest('[data-a]'); if (!t) return; const a = t.dataset.a, v = t.dataset.v;
    if (t.matches('input') && ['stf', 'soff', 'sall', 'iok', 'efmt', 'ecmp', 'ns', 'th', 'gdqpcert'].indexOf(a) < 0) return;
    switch (a) {
        case 'go': U.r = v; U.sb = false; U.qOpen = false; break; case 'sb': if (window.innerWidth <= 800) U.sb = !U.sb; else U.sbCol = !U.sbCol; break; case 'logout': setSession(''); S.auth = false; resetSessionUI(); U.authTab = 'login'; break;
        case 'authtab': U.authTab = v; U.lerr = ''; break;
        case 'forgotpw': {
            U.modal = {
                form: 'resetPw', icon: 'lock', title: 'Đặt lại mật khẩu (Offline)', okText: 'Đặt lại mật khẩu',
                body: `<div class="msg flex in2" style="margin:0 0 12px;font-size:12px">${ic('info')} <div><b>Chế độ Offline cục bộ:</b> Dữ liệu tài khoản được lưu trực tiếp trong <code>localStorage</code> của trình duyệt này (không cần máy chủ/email). Hãy xác nhận đúng <b>MSSV / Email sinh viên</b> để đặt mật khẩu mới hoặc để trống ô mật khẩu mới nhằm khôi phục về mặc định <code>123456</code>.</div></div>
<label class="f">MSSV / Email sinh viên đã đăng ký<div class="email-grp"><input class="in" name="email" placeholder="VD: 25120001" required><span class="em-suf">${EMAIL_DOMAIN}</span></div></label>
<label class="f">Mật khẩu mới (tùy chọn)<div class="pw-wrap"><input class="in" type="password" name="newpw" placeholder="Để trống để khôi phục mặc định: 123456"><button type="button" class="pw-eye" data-a="tpw" aria-label="Hiện mật khẩu">${ic('eye')}</button></div></label>`
            };
            break;
        }
        case 'tpw': { const inp = t.parentElement && t.parentElement.querySelector('input'); if (inp) { const show = inp.type == 'password'; inp.type = show ? 'text' : 'password'; t.innerHTML = ic(show ? 'eyeOff' : 'eye'); t.setAttribute('aria-label', show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'); } return; }
        case 'rmav': S.prof.avatar = ''; sv(); toast('Đã xóa ảnh đại diện.'); break;
        case 'qclr': U.q = ''; U.qOpen = false; break;
        case 'qcs': { U.r = 'res'; U.gf.ma = v; U.gf.special = ''; U.gm = null; U.gq = v; U.ghk = 'Tất cả học kỳ'; U.gp = 1; U.qOpen = false; const g = S.grades.filter(x => x.ma == v).sort((a, b) => String(a.hk).localeCompare(String(b.hk))).pop(); if (g) U.gf = { ma: g.ma, hk: g.hk, special: spOf(g), comps: getComps(g).map(c => ({ ...c })) }; break }
        case 'qas': { const hit = allAs().find(x => x.id == v); if (hit) U.hwSem = hit.sem; U.r = 'hw'; U.as = +v; U.qOpen = false; break }
        case 'qnt': U.r = 'notif'; U.ns = +v; S.read[v] = 1; U.qOpen = false; sv(); break;
        case 'mcancel': U.modal = null; U.readingFile = false; break;
        case 'mok': { const fn = U.modal && U.modal.onOk; U.modal = null; if (fn) fn(); break }
        case 'theme': S.theme = document.documentElement.dataset.theme == 'dark' || (S.theme == 'auto' && matchMedia('(prefers-color-scheme:dark)').matches) ? 'light' : 'dark'; sv(); break;
        case 'nf': U.nf = v; break; case 'open': U.r = 'notif'; U.ns = +v; S.read[v] = 1; sv(); break; case 'read': S.read[v] = S.read[v] ? 0 : 1; sv(); break; case 'star': S.star[v] = !S.star[v]; sv(); break; case 'readall': allNotifs().forEach(n => S.read[n.id] = 1); sv(); toast('Đã đánh dấu tất cả là đã đọc.'); break;
        case 'newnotif': { const iso = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16); U.modal = { form: 'newNotif', icon: 'bell', title: 'Tạo nhắc nhở học vụ cá nhân', okText: 'Lưu nhắc nhở', body: `<label class="f">Tiêu đề nhắc nhở<input class="in" name="t" placeholder="VD: Ôn tập giữa kỳ Xác suất thống kê" required></label><div class="g2" style="grid-template-columns:1fr 1fr"><label class="f">Phân loại<select class="in" name="cat"><option>Học vụ</option><option>Đào tạo</option><option>Sự kiện</option><option>Khác</option></select></label><label class="f">Thời gian<input class="in" type="datetime-local" name="at" value="${iso}" required></label></div><label class="f">Nội dung chi tiết<textarea class="in" name="body" rows="3" placeholder="Ghi chú công việc, phòng học hoặc tài liệu cần chuẩn bị..." required></textarea></label>` }; break }
        case 'delnotif': { U.modal = { title: 'Xóa nhắc nhở cá nhân', body: 'Bạn có chắc chắn muốn xóa nhắc nhở này khỏi danh sách thông báo?', okText: 'Xóa', cls: 'dng', onOk: () => { S.customNotifs = (S.customNotifs || []).filter(x => x.id != v); sv(); toast('Đã xóa nhắc nhở.'); } }; break }
        case 'attach': {
            const n = allNotifs().find(x => x.id == v), rawName = n && n.file ? n.file.split(' (')[0] : String(v || 'tai-lieu.pdf');
            const ext = (rawName.split('.').pop() || '').toLowerCase(), base = rawName.replace(/\.[^.]+$/, '');
            if (ext == 'pdf') {
                const rowsHtml = n && n.rows && n.rows.length ? `<table><thead><tr><th style="width:32%">Hạng mục</th><th>Nội dung chi tiết</th></tr></thead><tbody>${n.rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>` : '';
                const notesHtml = n && n.notes && n.notes.length ? `<h2 style="font-size:13px;margin:12px 0 6px">Lưu ý quan trọng</h2><ul style="margin:0;padding-left:18px">${n.notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
                $('#print-area').innerHTML = `<div class="phdr"><div style="font-size:11px;font-weight:600">ĐẠI HỌC QUỐC GIA THÀNH PHỐ HỒ CHÍ MINH</div><div style="font-size:13px;font-weight:700">TRƯỜNG ĐẠI HỌC KHOA HỌC TỰ NHIÊN – KHOA CÔNG NGHỆ THÔNG TIN</div><h1>${esc(n ? n.t : base)}</h1><div style="font-size:11px;color:#475569">Tệp đính kèm: ${esc(rawName)} · Ban hành bởi: ${esc(n ? n.from : 'Khoa CNTT')}</div></div>
<div class="pmeta"><div><b>Người nhận:</b> ${esc(S.prof.name)} (${esc(curSid())})</div><div><b>Ngày ban hành:</b> ${n ? fd(n.at) + ' ' + ft(n.at) : fd(now())}</div></div>
<p style="white-space:pre-line;margin:10px 0">${esc(n ? n.body : 'Tài liệu đính kèm bài tập / thông báo học vụ: ' + rawName)}</p>${rowsHtml}${notesHtml}
<div class="pft"><span>HCMUS Student Dashboard · Xuất PDF Offline</span><span>${esc(rawName)}</span></div>`;
                toast('Đang mở hộp thoại lưu PDF: ' + rawName);
                setTimeout(() => window.print(), 60);
                return;
            }
            const xRows = [['Thông báo / Tài liệu', n ? n.t : rawName], ['Đơn vị phát hành', n ? n.from : 'HCMUS'], ['Ngày ban hành', n ? fd(n.at) : fd(now())], ['Nội dung', n ? n.body : 'Tài liệu đính kèm'], ...((n && n.rows) || []), ...((n && n.notes) || []).map((nt_, idx) => ['Lưu ý ' + (idx + 1), nt_])];
            await save(base, xRows, ext == 'csv' ? 'csv' : 'xlsx');
            return;
        }
        case 'wk': U.wkOff += +v; U.calYM = null; break;
        case 'today': U.wkOff = 0; U.selDay = null; U.calYM = null; U.ttSem = CUR_SEM; break;
        case 'calmo': {
            const ws0 = wkStart(), cy = U.calYM ? U.calYM.y : ws0.getFullYear(), cm = U.calYM ? U.calYM.m : ws0.getMonth();
            const nd = new Date(cy, cm + (+v), 1);
            U.calYM = { y: nd.getFullYear(), m: nd.getMonth() };
            break;
        }
        case 'pickday': {
            const [yy, mm, dd_] = v.split('-').map(Number);
            const picked = new Date(yy, mm - 1, dd_), pDay = (picked.getDay() + 6) % 7;
            const pMon = new Date(yy, mm - 1, dd_ - pDay); pMon.setHours(0, 0, 0, 0);
            const curMon = wkStart(0);
            U.wkOff = Math.round((pMon - curMon) / (7 * DAY));
            const targetSem = mm >= 9 ? `HK1 - ${yy}` : mm == 1 ? `HK1 - ${yy - 1}` : `HK2 - ${yy - 1}`;
            if (TT_SEMS.includes(targetSem)) U.ttSem = targetSem;
            U.selDay = v; U.calYM = { y: yy, m: mm - 1 }; U.tv = 'Theo tuần';
            break;
        }
        case 'undo': {
            if (UNDO_FN) {
                const fn = UNDO_FN;
                UNDO_FN = null;
                clearTimeout(toast.t);
                const tb = $('#toast'); if (tb) tb.innerHTML = '';
                fn();
                sv();
                toast('Đã hoàn tác thao tác xóa thành công.');
            }
            break;
        }
        case 'expics': exportICS(U.ttSem); return;
        case 'tv': U.tv = v; break;
        case 'addtt': {
            const defT = { campus: 'cs2', mode: 'period', labId: 's1', p1: 1, p2: 3, t1: '07:30', t2: '10:00', flex: false };
            const semPl = (S.plan && S.plan[U.ttSem]) || [];
            const activeM = semPl.filter(m => ['Đang học', 'Đã đăng ký'].includes(courseStatus(m, U.ttSem)));
            const initM = activeM.length ? activeM : (semPl.length ? semPl : Object.keys(CS));
            const onlySem = activeM.length > 0 || semPl.length > 0;
            U.modal = {
                form: 'addTT', novalidate: true, icon: 'plus', title: 'Thêm lịch học mới', okText: 'Lưu lịch học',
                body: `<div class="g2" style="grid-template-columns:1fr 2fr;gap:8px"><label class="f">Học kỳ<select class="in" name="sem" data-ttsem="1">${TT_SEMS.map(x => `<option value="${x}" ${U.ttSem == x ? 'selected' : ''}>${x}</option>`).join('')}</select></label><label class="f">Học phần (${onlySem ? 'Học kỳ đang chọn' : 'CTĐT K2025'})<select class="in" name="ma" data-ttma="1">${initM.map(m => `<option value="${m}">${m} · ${esc(nm(m))} (${tcOf(m)} TC)</option>`).join('')}</select></label></div>
<label class="row" style="gap:6px;font-size:12px;margin:-4px 0 10px;cursor:pointer"><input type="checkbox" data-ttall="1" ${onlySem ? '' : 'checked'}> Hiển thị tất cả học phần CTĐT</label>
<div class="g2" style="grid-template-columns:1fr 1fr;gap:8px"><label class="f">Thứ<select class="in" name="d">${DN.map((dn, di) => `<option value="${di}">${dn}</option>`).join('')}</select></label><label class="f">Phòng học<input class="in" name="room" placeholder="VD: B.203" required></label></div>
${ttTimeFields('new', defT)}
<div class="g2" style="grid-template-columns:1fr 1fr;gap:8px"><label class="f">Mã lớp (tùy chọn)<input class="in" name="cls" placeholder="VD: 25TNT1"></label><label class="f">Sĩ số lớp (tùy chọn)<input class="in" type="text" inputmode="numeric" name="size" data-clsfield="size" placeholder="VD: 55"></label></div>
<div class="g2" style="grid-template-columns:1fr 1fr;gap:8px"><label class="f">Giảng viên phụ trách (tùy chọn)<input class="in" name="gv" placeholder="VD: TS. Nguyễn Văn B"></label><label class="f">Email liên hệ (tùy chọn)<input class="in" type="text" name="email" data-clsfield="email" placeholder="VD: gv@fit.hcmus.edu.vn"></label></div>`
            };
            break;
        }
        case 'edittt': {
            const sem = U.ttSem, slots = getTT(sem).map((t, idx) => ({ t, idx })).filter(x => x.t[2] == v);
            const wG = gdqpWindow(sem) || gdqpWindow(CUR_SEM);
            U.modal = {
                form: 'editTT', icon: 'cal', title: `Chỉnh sửa lịch học · ${v}`, okText: 'Lưu lịch học',
                body: `<input type="hidden" name="sem" value="${esc(sem)}"><input type="hidden" name="ma" value="${esc(v)}"><p class="sub" style="margin:0 0 10px"><b>${esc(nm(v))}</b> (${esc(sem)})</p>
${slots.map((x, n) => isGdqpIntensive(x.t)
                    ? `<div class="cd" style="padding:10px;margin-bottom:8px;background:var(--soft)"><div style="font-weight:600;font-size:12px;margin-bottom:6px">Đợt học quân sự tập trung (3 tuần)</div><input type="hidden" name="idx_${n}" value="${x.idx}"><input type="hidden" name="gdqp_${n}" value="1"><div class="msg in2" style="margin:0 0 8px;font-size:12px">${ic('info')} ${esc(wG.label)} (${esc(wG.shortRange)}). ${esc(wG.dailyNote)}.</div><label class="f" style="margin-bottom:8px">Địa điểm học tập trung<input class="in" name="r_${n}" value="${esc(x.t[3])}" required></label><label class="f" style="margin:0">Nhãn thời gian hiển thị<input class="in" name="glbl_${n}" value="${esc(x.t[4] || wG.label)}" required></label></div>`
                    : `<div class="cd" style="padding:10px;margin-bottom:8px;background:var(--soft)"><div style="font-weight:600;font-size:12px;margin-bottom:6px">Buổi ${n + 1}</div><input type="hidden" name="idx_${n}" value="${x.idx}"><div class="g2" style="grid-template-columns:1fr 1fr;gap:8px"><label class="f" style="margin:0">Thứ<select class="in" name="d_${n}">${DN.map((dn, di) => `<option value="${di}" ${x.t[0] == di ? 'selected' : ''}>${dn}</option>`).join('')}</select></label><label class="f" style="margin:0">Phòng học<input class="in" name="r_${n}" value="${esc(x.t[3])}" required></label></div>${ttTimeFields(String(n), parseSlotDefaults(x.t))}</div>`).join('')}<input type="hidden" name="cnt" value="${slots.length}">`
            };
            break;
        }
        case 'editcls': {
            const mt = metaOf(v), slots = getTT(U.ttSem).filter(t => t[2] == v).sort((a, b) => (a[0] - b[0]) || (slotRange(a).startMin - slotRange(b).startMin));
            const fmtClsSlot = t => isGdqpIntensive(t) ? `<b>${esc(t[4] || (gdqpWindow(U.ttSem) || gdqpWindow(CUR_SEM)).label)}</b> · ${esc(t[3])}` : `<b>${DN[t[0]]}</b> (${esc(t[4] || slotRange(t).timeStr)}) · Phòng ${esc(t[3])}${t[5] && campusShort(t[5]) ? ' · ' + esc(campusShort(t[5])) : ''}`;
            U.modal = {
                form: 'editCls', novalidate: true, icon: 'cap', title: `Chỉnh sửa thông tin lớp học · ${v}`, okText: 'Lưu thông tin lớp',
                body: `<input type="hidden" name="ma" value="${esc(v)}"><p class="sub" style="margin:0 0 10px"><b>${esc(nm(v))}</b> (${esc(U.ttSem)})</p>
<div class="g2" style="grid-template-columns:1fr 1fr;gap:8px">
<div style="margin-bottom:12px"><label class="f" style="margin:0">Mã lớp<input class="in" id="cls_cls" name="cls" data-clsfield="cls" value="${esc(mt.cls)}" placeholder="VD: 25CTT2" required></label><small class="ferr" id="err_cls_cls" style="display:none"></small></div>
<div style="margin-bottom:12px"><label class="f" style="margin:0">Sĩ số lớp (≥ 1)<input class="in" id="cls_size" name="size" type="text" inputmode="numeric" data-clsfield="size" value="${esc(mt.size)}" placeholder="VD: 63" required></label><small class="ferr" id="err_cls_size" style="display:none"></small></div>
</div>
<div style="margin-bottom:12px"><label class="f" style="margin:0">Giảng viên phụ trách<input class="in" id="cls_gv" name="gv" data-clsfield="gv" value="${esc(mt.gv)}" placeholder="VD: TS. Đinh Bá Tiến" required></label><small class="ferr" id="err_cls_gv" style="display:none"></small></div>
<div style="margin-bottom:12px"><label class="f" style="margin:0">Email giảng viên<input class="in" id="cls_email" name="email" type="text" inputmode="email" data-clsfield="email" value="${esc(mt.email)}" placeholder="VD: nvk@fit.hcmus.edu.vn"></label><small class="ferr" id="err_cls_email" style="display:none"></small></div>
<div class="cd" style="padding:10px;background:var(--soft)"><small class="sub" style="display:block;margin-bottom:4px">Lịch học hiện tại (được cập nhật từ mục Theo học kỳ — bạn có thể chỉnh giờ tại tab Theo học kỳ)</small><div style="font-size:13px">${slots.map(fmtClsSlot).join('<br>') || '<span class="sub">Chưa có lịch học.</span>'}</div></div>`
            };
            break;
        }
        case 'deltt': {
            U.modal = {
                title: 'Xóa lịch học khỏi Thời khóa biểu',
                body: `Bạn có chắc chắn muốn xóa môn <b>${esc(v)} – ${esc(nm(v))}</b> khỏi Thời khóa biểu <b>${esc(U.ttSem)}</b>?`,
                okText: 'Xóa lịch học', cls: 'dng',
                onOk: () => {
                    const sem = U.ttSem;
                    S.tt = S.tt || emptyTT();
                    const prevTT = (S.tt[sem] || []).map(x => [...x]), hadSt = Object.prototype.hasOwnProperty.call(S.st, v + sem), prevSt = S.st[v + sem];
                    S.tt[sem] = (S.tt[sem] || []).filter(t => t[2] != v);
                    S.st[v + sem] = 'Đã hủy';
                    sv();
                    toast(`Đã xóa ${v} khỏi Thời khóa biểu.`, () => {
                        S.tt[sem] = prevTT;
                        if (hadSt) S.st[v + sem] = prevSt; else delete S.st[v + sem];
                    });
                }
            };
            break;
        }
        case 'clsdet': { const mt = metaOf(v), slots = getTT(U.ttSem).filter(t => t[2] == v).sort((a, b) => (a[0] - b[0]) || (slotRange(a).startMin - slotRange(b).startMin)), c = CS[v], fmtDetSlot = t => isGdqpIntensive(t) ? `${esc(t[4] || (gdqpWindow(U.ttSem) || gdqpWindow(CUR_SEM)).label)} · ${esc(t[3])}` : `${DN[t[0]]} (${esc(t[4] || slotRange(t).timeStr)}) · Phòng ${esc(t[3])}${t[5] && campusShort(t[5]) ? ' · ' + esc(campusShort(t[5])) : ''}`; U.modal = { info: true, icon: 'cap', title: `${v} – ${nm(v)}`, body: `<div class="row" style="margin-bottom:10px"><span class="pill in2">Mã lớp: ${esc(mt.cls)}</span><span class="pill ok">${tcOf(v)} tín chỉ</span><span class="pill ne">${esc(U.ttSem)}</span></div><div class="row" style="padding:6px 0;border-top:1px solid var(--bd)"><b style="width:140px">Giảng viên</b><span>${esc(mt.gv)}</span></div><div class="row" style="padding:6px 0;border-top:1px solid var(--bd)"><b style="width:140px">Email giảng viên</b><span>${esc(mt.email || 'Chưa cập nhật')}</span></div><div class="row" style="padding:6px 0;border-top:1px solid var(--bd)"><b style="width:140px">Lịch học</b><span style="flex:1">${slots.map(fmtDetSlot).join('<br>') || '—'}</span></div><div class="row" style="padding:6px 0;border-top:1px solid var(--bd)"><b style="width:140px">Sĩ số lớp</b><span>${mt.size} sinh viên</span></div><div class="row" style="padding:6px 0;border-top:1px solid var(--bd)"><b style="width:140px">Thuộc khối CTĐT</b><span>${c ? esc(c.sub) + ' (' + esc(c.type) + ')' : '—'}</span></div><div class="row" style="margin-top:12px"><button type="button" class="btn o" data-a="editcls" data-v="${v}">${ic('edit')} Chỉnh sửa thông tin lớp học</button></div>` }; break }
        case 'dlasattach': {
            const target = allAs().find(x => x.id == v);
            if (!target || !target.attach) return toast('Không tìm thấy tệp đề bài.');
            downloadFileObj(target.attach, `Tài liệu đề bài: ${target.ma} – ${target.title}\nMô tả: ${target.desc || ''}`);
            return;
        }
        case 'dlassub': {
            const target = allAs().find(x => x.id == v), si = target ? asSubInfo(target) : null;
            if (!si || !si.file) return toast('Không tìm thấy tệp bài nộp.');
            downloadFileObj(si.file, `Bài nộp của sinh viên ${S.prof.name} (${curSid()})\nBài tập: ${target.ma} – ${target.title}\nThời gian nộp: ${si.at}`);
            return;
        }
        case 'af': U.af = v; break; case 'as': U.as = +v; U.resub = null; break;
        case 'newas': {
            U.newAsFile = null; U.readingFile = false;
            const ttCourses = [...new Set(getTT(CUR_SEM).map(t => t[2]))];
            const planCourses = (S.plan && S.plan[CUR_SEM]) || [];
            const curCourses = ttCourses.length ? ttCourses : (planCourses.length ? planCourses : Object.keys(CS).slice(0, 15));
            const defDue = new Date(Date.now() + 3 * DAY - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            U.modal = { form: 'newAs', icon: 'edit', title: 'Tạo bài tập / Deadline cá nhân', okText: 'Lưu bài tập', body: `<label class="f">Môn học (${CUR_SEM})<select class="in" name="ma">${curCourses.map(m => `<option value="${m}">${m} · ${esc(nm(m))}</option>`).join('')}</select></label><label class="f">Tiêu đề bài tập<input class="in" name="title" placeholder="VD: Lab 05 – Cài đặt thuật toán tìm kiếm" required></label><div class="g2" style="grid-template-columns:1fr 1fr"><label class="f">Học kỳ hiện tại<input class="in" value="${CUR_SEM} (Hiện tại)" disabled><input type="hidden" name="sem" value="${CUR_SEM}"></label><label class="f">Hạn nộp<input class="in" type="datetime-local" name="due" value="${defDue}" required></label></div><label class="f">Mô tả yêu cầu chi tiết<textarea class="in" name="desc" rows="3" placeholder="Liệt kê các đầu việc hoặc yêu cầu nộp bài..." required></textarea></label><div class="f" style="margin-bottom:0">Tệp đính kèm đề bài (tùy chọn)<div class="dz" style="padding:12px;margin-top:4px">${ic('up')} <label style="color:var(--p);font-weight:600;cursor:pointer">Chọn tệp đề bài<input type="file" id="newas_f" accept=".pdf,.docx,.zip" hidden></label><br><small>Hỗ trợ: PDF, DOCX, ZIP (tối đa 50 MB)</small><div id="newas_fn" style="margin-top:6px"><small class="sub">Chưa chọn tệp nào</small></div></div></div>` };
            break;
        }
        case 'editdue': {
            const target = allAs().find(x => x.id == v);
            if (!target) break;
            U.editAsFile = null; U.readingFile = false;
            const curIso = new Date(target.due.getTime() - target.due.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            const curAtt = fileMeta(target.attach), curAttSz = fileSizeLbl(curAtt);
            U.modal = {
                form: 'editDue', icon: 'edit', title: 'Chỉnh sửa bài tập', okText: 'Lưu thay đổi',
                body: `<input type="hidden" name="id" value="${target.id}"><div class="row" style="margin-bottom:10px"><span class="pill in2">${esc(target.ma)} – ${esc(nm(target.ma))}</span><span class="pill ne">${esc(target.sem)}</span></div><label class="f">Tiêu đề bài tập<input class="in" name="title" value="${esc(target.title || '')}" required></label><label class="f">Ngày & giờ hạn nộp (Deadline)<input class="in" type="datetime-local" name="due" value="${curIso}" required></label><label class="f">Mô tả yêu cầu bài tập<textarea class="in" name="desc" rows="3" required>${esc(target.desc || '')}</textarea></label><div class="f" style="margin-bottom:0">Tệp đề bài đính kèm (tùy chọn)<div class="dz" style="padding:12px;margin-top:4px">${ic('up')} <label style="color:var(--p);font-weight:600;cursor:pointer">Chọn tệp mới để thay thế<input type="file" id="editas_f" accept=".pdf,.docx,.zip" hidden></label><br><small>Hỗ trợ: PDF, DOCX, ZIP (tối đa 50 MB) · Để trống nếu giữ nguyên tệp cũ</small><div id="editas_fn" style="margin-top:6px">${curAtt ? `<span class="pill in2">${ic('file')} Hiện tại: ${esc(curAtt.name)}${curAttSz ? ' (' + esc(curAttSz) + ')' : ''}</span>` : '<small class="sub">Chưa có tệp đính kèm</small>'}</div></div></div>`
            };
            break;
        }
        case 'delas': {
            U.modal = {
                title: 'Xác nhận xóa bài tập',
                body: 'Bạn có chắc chắn muốn xóa bài tập này khỏi danh sách? Thông báo nhắc deadline tự động đi kèm (nếu có) cũng sẽ được xóa đồng bộ.',
                okText: 'Xóa bài tập', cls: 'dng',
                onOk: () => {
                    const idNum = +v, target = allAs().find(x => x.id == idNum), matchTitle = target ? `Nhắc deadline mới: ${target.ma} – ${target.title}` : '';
                    const snapCust = JSON.parse(JSON.stringify(S.customAs || [])), snapDel = [...(S.delAs || [])], snapNotifs = JSON.parse(JSON.stringify(S.customNotifs || []));
                    const snapSub = S.subs[v] ? JSON.parse(JSON.stringify(S.subs[v])) : undefined, snapUnsub = S.unsub ? S.unsub[v] : undefined;
                    const isCust = (S.customAs || []).some(x => x.id == idNum);
                    if (isCust) S.customAs = S.customAs.filter(x => x.id != idNum);
                    else { S.delAs = S.delAs || []; if (!S.delAs.includes(idNum)) S.delAs.push(idNum); }
                    S.customNotifs = (S.customNotifs || []).filter(n => { const drop = n.asId == idNum || (matchTitle && n.auto && n.t == matchTitle); if (drop) { delete S.read[n.id]; delete S.star[n.id]; } return !drop; });
                    delete S.subs[v]; if (S.unsub) delete S.unsub[v];
                    sv();
                    toast('Đã xóa bài tập và thông báo liên quan.', () => {
                        S.customAs = snapCust; S.delAs = snapDel; S.customNotifs = snapNotifs;
                        if (snapSub !== undefined) S.subs[v] = snapSub;
                        if (snapUnsub !== undefined) { S.unsub = S.unsub || {}; S.unsub[v] = snapUnsub; }
                        U.as = idNum;
                    });
                }
            };
            break;
        }
        case 'resub': U.resub = +v; delete U.files[v]; break;
        case 'cancelresub': U.resub = null; if (v) delete U.files[v]; break;
        case 'unsub': { U.modal = { title: 'Xác nhận hủy nộp bài', body: 'Bài tập này sẽ được đưa về lại trạng thái <b>Chưa nộp</b> (hoặc <b>Quá hạn</b> nếu đã qua hạn nộp). Bạn có chắc chắn muốn hủy nộp?', okText: 'Hủy nộp bài', cls: 'dng', onOk: () => { delete S.subs[v]; S.unsub = S.unsub || {}; S.unsub[v] = true; U.resub = null; delete U.files[v]; sv(); toast('Đã hủy nộp bài tập.'); } }; break }
        case 'submit': {
            if (U.readingFile) return toast('Đang đọc tệp bài nộp, vui lòng đợi giây lát...');
            if (!U.files[v]) return toast('Hãy chọn tệp bài làm trước khi nộp.');
            const ts = fd(now()) + ', ' + ft(now());
            S.subs[v] = { at: ts, file: U.files[v] };
            if (S.unsub) delete S.unsub[v];
            delete U.files[v];
            U.resub = null;
            const savedOk = sv(true);
            toast(savedOk ? 'Nộp bài thành công lúc ' + ts + '.' : 'Đã nộp bài lúc ' + ts + ', nhưng tệp vượt giới hạn bộ nhớ localStorage nên chỉ lưu tạm trong phiên này.');
            break;
        }
        case 'stt': U.stt = v; break; case 'sem': U.sem = v; break;
        case 'stf': U.stf = t.checked ? [...new Set([...U.stf, v])] : U.stf.filter(x => x != v); break;
        case 'stfclr': U.stf = []; break;
        case 'stftog': U.stf = U.stf.filter(x => x != v); break;
        case 'ctstclr': U.ctSts = []; break;
        case 'ctst': U.ctSts = U.ctSts.includes(v) ? U.ctSts.filter(x => x != v) : [...U.ctSts, v]; break;
        case 'addplan': {
            const exist = (S.plan && S.plan[v]) || [], st_ = stats(), avail = Object.keys(CS).filter(m => !exist.includes(m));
            const tag = m => {
                const b = st_.best[m], parts = [];
                if (b && spOf(b.g) != 'I') parts.push(gradePass(b.g) ? '[Học cải thiện]' : '[Học lại]');
                if (isGdqp(m) && !isHk1Sem(v)) parts.push('[Chỉ mở đầu HK1]');
                return parts.length ? ' · ' + parts.join(' ') : '';
            };
            const initErr = avail.length ? gdqpSemError(avail[0], v) : '';
            U.modal = {
                form: 'addPlan', icon: 'plus', title: `Thêm học phần vào ${v}`, okText: 'Thêm vào danh sách',
                body: `<input type="hidden" name="sem" value="${esc(v)}"><label class="f">Chọn học phần thuộc CTĐT AI K2025<select class="in" name="ma" data-apma="1">${avail.map(m => `<option value="${m}">${m} · ${esc(nm(m))} (${tcOf(m)} TC)${tag(m)}</option>`).join('')}</select></label><div id="addplan-err">${initErr ? `<div class="msg er" role="alert" style="margin:0">${ic('warn')} ${esc(initErr)}</div>` : ''}</div>`
            };
            break;
        }
        case 'rmplan': { const [sm, ma] = v.split('|'); S.plan[sm] = (S.plan[sm] || []).filter(x => x != ma); delete S.st[ma + sm]; syncTT(sm); sv(); toast(`Đã xóa ${ma} khỏi danh sách ${sm} và đồng bộ Thời khóa biểu.`); break }
        case 'resetplan': U.modal = { title: 'Khôi phục lộ trình chuẩn K2025', body: 'Toàn bộ thay đổi trên kế hoạch 8 học kỳ sẽ được đưa về đúng <b>Dự kiến kế hoạch giảng dạy CTĐT AI K2025</b>. Tiếp tục?', okText: 'Khôi phục', cls: 'dng', onOk: () => { S.plan = clonePlan(PLAN0); syncAllTT(); sv(); toast('Đã khôi phục lộ trình chuẩn 8 học kỳ K2025 và đồng bộ TKB.'); } }; break;
        case 'gscore': { const [ma, hk] = v.split('|'), g = S.grades.find(x => x.ma == ma && x.hk == hk); U.r = 'res'; U.gsid = curSid(); U.gf = g ? { ma: g.ma, hk: g.hk, special: spOf(g), comps: getComps(g).map(c => ({ ...c })) } : { ma, hk: hk || '2026-1', special: '', comps: defComps(8, 8, 9) }; U.gm = null; toast(`Đã chuyển sang nhập/cập nhật điểm ${ma} (${hk}).`); window.scrollTo({ top: 0, behavior: 'smooth' }); break }
        case 'gfail': { U.gFail = !U.gFail; U.gp = 1; render(); const tbl = $('#grade-tbl'); if (U.gFail && tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'start' }); return }
        case 'gfailclr': U.gFail = false; U.gp = 1; break;
        case 'addcomp': { U.gf.comps = getComps(U.gf).map(c => ({ ...c })); U.gf.comps.push({ name: 'Cột điểm ' + (U.gf.comps.length + 1), score: 8, w: 10 }); U.gm = null; break }
        case 'rmcomp': { U.gf.comps = getComps(U.gf).filter((_, i) => i != +v); U.gm = null; break }
        case 'gp': U.gp += +v; break; case 'gsave': return upsert();
        case 'gedit': { const [ma, hk] = v.split('|'), g = S.grades.find(x => x.ma == ma && x.hk == hk); if (g) { U.gf = { ma: g.ma, hk: g.hk, special: spOf(g), comps: getComps(g).map(c => ({ ...c })) }; U.gm = null; toast(`Đã nạp ${ma} (${hk}) lên biểu mẫu để chỉnh sửa.`); window.scrollTo({ top: 0, behavior: 'smooth' }) } break }
        case 'gdel': {
            const [ma, hk] = v.split('|');
            U.modal = {
                title: 'Xác nhận xóa điểm học phần',
                body: `Bạn có chắc chắn muốn xóa kết quả của học phần <b>${esc(ma)} – ${esc(nm(ma))}</b> (Học kỳ <b>${esc(hk)}</b>)?`,
                okText: 'Xóa điểm', cls: 'dng',
                onOk: () => {
                    const snapGrades = JSON.parse(JSON.stringify(S.grades || []));
                    S.grades = S.grades.filter(g => !(g.ma == ma && g.hk == hk));
                    syncAllTT();
                    sv();
                    U.gm = ['ok', `${ic('check')} Đã xóa điểm học phần ${esc(ma)} (${esc(hk)}).`];
                    toast(`Đã xóa điểm ${ma} (${hk}).`, () => { S.grades = snapGrades; syncAllTT(); U.gm = null; });
                }
            };
            break;
        }
        case 'soff': U.sim.off[v] = !t.checked; break;
        case 'sall': { const rw_ = simRows(); rw_.forEach(r => { U.sim.off[r.k] = !t.checked; }); break; }
        case 'simsc': U.sim.sc = v; break;
        case 'splan': {
            const s = stats(), rw = simRows(s), cm = simCompute(s, rw);
            if (!cm.T_new) return toast('Chưa có dữ liệu điểm để lưu kế hoạch cải thiện.');
            if (!cm.gp.empty && !cm.gp.valid) return toast('Mục tiêu ĐTBTL không hợp lệ (0.00 – 10.00). Vui lòng sửa trước khi lưu.');
            if (cm.gp.valid) U.sim.goal = f2(cm.gp.value);
            const ts = fd(now()) + ', ' + ft(now());
            S.simPlan = {
                goal: U.sim.goal,
                sc: U.sim.sc,
                off: { ...U.sim.off },
                tg: { ...U.sim.tg },
                items: cm.sel.map(r => ({ ma: r.g.ma, hk: r.g.hk, name: nm(r.g.ma), tc: r.c, cur: r.x, target: r.t, isRetake: r.isRetake })),
                expectedGpa: f2(cm.np),
                expectedRank: cm.newRank,
                addTc: cm.addTc,
                impTc: cm.impTc,
                T_new: cm.T_new,
                savedAt: ts
            };
            S.plans = S.plans || [];
            S.plans.push(f2(cm.np));
            sv();
            toast(`Đã lưu kế hoạch cải thiện (${cm.sel.length} học phần · ĐTBTL dự kiến ${f2(cm.np)}) thành công.`);
            break;
        }
        case 'splanclr': S.simPlan = null; hydrateSim(); sv(); toast('Đã xóa kế hoạch cải thiện đã lưu.'); break;
        case 'gdqpcert': {
            if (t.checked && stats().gdqpFailed) { t.checked = false; return toast('Học phần GDQP-AN hiện chưa đạt (< 5.0), cần đạt học phần trước khi xác nhận chứng chỉ.'); }
            S.gdqpCert = t.checked; syncAllTT(); sv();
            toast(S.gdqpCert ? 'Đã xác nhận có chứng chỉ GDQP-AN (4/4 TC) và đồng bộ trạng thái sang Quản lí học tập.' : 'Đã bỏ xác nhận chứng chỉ GDQP-AN và khôi phục trạng thái thực tế trong Quản lí học tập.');
            break;
        }
        case 'lcert': {
            if (!S.langCert.passed) {
                if (U.lcsErr) return toast('Điểm chứng chỉ chưa hợp lệ. Vui lòng nhập đúng thang điểm trước khi xác nhận.');
                if (!S.langCert.type) return toast('Vui lòng chọn loại chứng chỉ ngoại ngữ trước khi xác nhận.');
                const evLc = evalLangCert(S.langCert.type, S.langCert.score);
                if (evLc.evaluated && !evLc.ok) return toast(evLc.msg || 'Kết quả chứng chỉ chưa đạt ngưỡng chuẩn đầu ra Bậc 3/6.');
            }
            S.langCert.passed = !S.langCert.passed; syncAllTT(); sv();
            if (S.langCert.passed) pushNotif({ cat: 'Đào tạo', t: `Chúc mừng đạt Chuẩn ngoại ngữ đầu ra Bậc 3/6 (${S.langCert.type})`, body: `Hệ thống đã ghi nhận chứng chỉ ${S.langCert.type}${S.langCert.score ? ' (' + S.langCert.score + ')' : ''}. Bạn được miễn đăng ký học 4 học phần Anh văn (ADD00031–ADD00034) và đã thỏa điều kiện ngoại ngữ xét tốt nghiệp.`, rows: [['Chứng chỉ', S.langCert.type], ['Kết quả', S.langCert.score || 'Đạt Bậc 3/6'], ['Quyền lợi', 'Miễn học Anh văn 1–4']] });
            toast(S.langCert.passed ? 'Đã xác nhận đạt chuẩn ngoại ngữ Bậc 3/6 (Miễn Anh văn 1–4) và đồng bộ sang Quản lí học tập.' : 'Đã hủy xác nhận chuẩn ngoại ngữ và khôi phục trạng thái thực tế của Anh văn 1–4.');
            break;
        }
        case 'itplx': case 'itplc': { const tplRows = [['MaHP', 'TenHP', 'QT', 'GK', 'CK'], ['CSC10006', 'Cơ sở dữ liệu', 8.0, 8.5, 9.0], ['CSC14003', 'Cơ sở trí tuệ nhân tạo', 8.5, 8.0, 9.0], ['MTH00056', 'Phương pháp toán cho trí tuệ nhân tạo', 7.5, 8.0, 8.5]]; await save('mau_nhap_diem_K2025', tplRows, a == 'itplx' ? 'xlsx' : 'csv'); return; }
        case 'idemo': setRows([['MaHP', 'TenHP', 'QT', 'GK', 'CK'], ['CSC10006', 'Cơ sở dữ liệu', '8,0', '8,5', '9,0'], ['CSC14003', 'Cơ sở trí tuệ nhân tạo', 9, 9, 9], ['CSC10108', 'Trực quan hóa dữ liệu', 7, 7.5, 6.5], ['MTH00044', 'Xác suất thống kê', 5, 6, 11], ['PHY00002', 'Vật lý đại cương 2', -1, 7, 8], ['CSC99999', 'Mã không hợp lệ', 8, 8, 9]]); return;
        case 'iok': U.imp.ok = t.checked; break;
        case 'iconf': {
            const impHk = U.impHk || '2026-1', activeW = U.imp.fileW || U.imp.w || [20, 30, 50];
            const wNums = activeW.map(x => Number(String(x ?? '').replace(',', '.')));
            if (wNums.some(x => isNaN(x) || x <= 0) || Math.abs(r2(wNums.reduce((a, b) => a + b, 0)) - 100) > 1e-6) {
                return toast('Tổng trọng số phải đúng bằng 100% trước khi xác nhận nhập.');
            }
            const validRows = U.imp.rows.filter(r => !r.err);
            if (!validRows.length) return toast('Không có dòng hợp lệ nào để nhập.');
            validRows.forEach(r => {
                const i = S.grades.findIndex(g => g.ma == r.ma && g.hk == impHk);
                const n = { ma: r.ma, hk: impHk, comps: defComps(+r.qt, +r.gk, +r.ck, r.w || wNums) };
                i >= 0 ? S.grades[i] = n : S.grades.push(n);
            });
            U.imp.done = true;
            syncAllTT();
            sv();
            const sAfter = stats(), riAfter = rankInfo(sAfter.g10, sAfter.tcPassGpa);
            toast(`Đã nhập ${validRows.length} học phần vào HK ${impHk} · ĐTBTL: ${f2(sAfter.g10)} (${riAfter.label}) · ${sAfter.tc}/138 TC.`);
            break;
        }
        case 'ierr': await save('dong-loi_' + U.impHk, [['Dòng', 'Mã HP', 'QT', 'GK', 'CK', 'Lỗi'], ...U.imp.rows.map((r, i) => r.err ? [i + 1, r.ma, r.qt, r.gk, r.ck, r.err] : null).filter(Boolean)], 'csv'); return;
        case 'efmt': U.exp.fmt = v; break; case 'ecmp': U.exp.cmp = t.checked; break; case 'export': return exportRep(); case 'redl': { const r = U.rep[v]; if (!r) return; if (r.fmt == 'pdf') { printReport(r.hk, r.cmp, r.type); return } await save(r.name.replace(/\.[^.]+$/, ''), r.rows, r.fmt); return }
        case 'sset': U.sset = v; U.edit = false; U.profDraft = null; U.profErr = {}; U.profLastAddr = ''; U.profAddrRej = false; break;
        case 'canceledit': U.edit = false; U.profDraft = null; U.profErr = {}; U.profLastAddr = ''; U.profAddrRej = false; break;
        case 'edit': {
            if (!U.edit) {
                const validInitAddr = matchProvince(S.prof.addr);
                U.profDraft = { name: S.prof.name, phone: S.prof.phone, dob: S.prof.dob, addr: validInitAddr, sex: S.prof.sex, emailUser: normEmailUser(S.prof.email) };
                U.profLastAddr = validInitAddr;
                U.profAddrRej = false;
                U.profErr = {}; U.edit = true;
            } else {
                const err = validateProf(U.profDraft || {});
                if (U.profAddrRej) {
                    err.addr = (U.profErr && U.profErr.addr) || 'Vui lòng chọn Quê quán hợp lệ từ danh sách gợi ý (34 tỉnh/thành phố).';
                    U.profAddrRej = false;
                }
                if (err.addr && U.profDraft) {
                    U.profDraft.addr = U.profLastAddr || '';
                }
                if (Object.keys(err).length) { U.profErr = err; toast('Vui lòng kiểm tra lại các trường thông tin bị lỗi.'); break; }
                const oldEmail = S.prof.email.toLowerCase(), newEmail = normEmail(U.profDraft.emailUser).toLowerCase();
                if (newEmail != oldEmail && ACCOUNTS.some(x => x.email.toLowerCase() == newEmail)) { U.profErr = { emailUser: 'Email sinh viên này đã thuộc về một tài khoản khác.' }; break; }
                const cleanAddr = matchProvince(U.profDraft.addr);
                S.prof = { ...S.prof, name: U.profDraft.name.trim(), phone: U.profDraft.phone.replace(/\s+/g, ''), dob: U.profDraft.dob.trim(), addr: cleanAddr, sex: U.profDraft.sex, email: newEmail };
                const acc = ACCOUNTS.find(x => x.email.toLowerCase() == oldEmail);
                if (acc) { acc.name = S.prof.name; acc.email = newEmail; saveAccounts(); }
                if (newEmail != oldEmail) { localStorage.removeItem(userKey(oldEmail)); setSession(newEmail); U.gsid = curSid(); }
                U.edit = false; U.profDraft = null; U.profErr = {}; U.profLastAddr = ''; U.profAddrRej = false; sv(); toast('Đã lưu thông tin tài khoản thành công.');
            }
            break;
        }
        case 'ns': S.nset[v] = t.checked; sv(); break; case 'th': S.theme = v; sv(); break;
        case 'reset': U.modal = { title: 'Khôi phục dữ liệu mặc định', body: S.isDemo ? 'Thao tác này sẽ đưa tài khoản mẫu <b>Nguyễn Văn A</b> về bộ dữ liệu mẫu chuẩn Năm 1 K2025 ban đầu. Bạn có muốn tiếp tục?' : 'Thao tác này sẽ xóa toàn bộ điểm số, kế hoạch và dữ liệu cá nhân của tài khoản hiện tại về trạng thái trống ban đầu. Bạn có muốn tiếp tục?', okText: 'Khôi phục ngay', cls: 'dng', onOk: () => { const em = S.prof.email.toLowerCase(); localStorage.removeItem(userKey(em)); if (S.isDemo) { localStorage.removeItem('hcmus_v2'); const acc = ACCOUNTS.find(a => a.email.toLowerCase() == DEMO_EMAIL); if (acc) { acc.name = 'Nguyễn Văn A'; acc.pw = 'hcmus2025'; saveAccounts(); } } S = S.isDemo ? { ...def(), auth: true } : { ...defBlank(S.prof.name, em, S.pw), auth: true }; syncAllTT(); sv(); resetSessionUI(); toast('Đã khôi phục dữ liệu mặc định và đồng bộ toàn hệ thống.'); } }; break;
    }
    render()
});
document.addEventListener('keydown', e => {
    if (e.key == 'Escape' && (U.modal || U.qOpen || U.sb)) { U.modal = null; U.qOpen = false; U.sb = false; render(); }
    if (e.key == 'Enter' && e.target && e.target.id == 'goal') { e.preventDefault(); commitSimGoal(e.target); e.target.blur(); }
});
const isValidEmail = em => /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(String(em || '').trim());
function validateClsField(el, requiredSize = true) {
    if (!el || !el.dataset || !el.dataset.clsfield) return '';
    const f = el.dataset.clsfield, val = String(el.value || '').trim();
    let msg = '';
    if (f == 'cls' && !val) msg = 'Vui lòng nhập mã lớp học phần.';
    else if (f == 'gv' && !val) msg = 'Vui lòng nhập tên giảng viên phụ trách.';
    else if (f == 'size') {
        if (!val) { if (requiredSize) msg = 'Sĩ số lớp phải là số nguyên dương (≥ 1).'; }
        else if (!/^\d+$/.test(val) || parseInt(val, 10) < 1) msg = 'Sĩ số lớp phải là số nguyên dương (≥ 1), không được âm hoặc bằng 0.';
    } else if (f == 'email' && val && !isValidEmail(val)) {
        msg = 'Email giảng viên không đúng định dạng (VD: nvk@fit.hcmus.edu.vn).';
    }
    el.classList.toggle('in-err', !!msg);
    const errEl = $('#err_cls_' + f);
    if (errEl) { errEl.textContent = msg; errEl.style.display = msg ? '' : 'none'; }
    return msg;
}
document.addEventListener('focusout', e => {
    if (e.target && e.target.id == 'goal') commitSimGoal(e.target);
    if (e.target && e.target.id && e.target.id.startsWith('pd_')) checkProfFieldOnBlur(e.target);
    if (e.target && e.target.dataset && e.target.dataset.clsfield) {
        const form = e.target.closest('form');
        validateClsField(e.target, !(form && form.dataset.f == 'addTT'));
    }
});
document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset && t.dataset.clsfield) {
        const f = t.dataset.clsfield, form = t.closest('form'), reqSz = !(form && form.dataset.f == 'addTT');
        if (f == 'size') {
            const digits = t.value.replace(/[^0-9]/g, '');
            if (digits != t.value) {
                t.value = digits;
                t.classList.add('in-err');
                const errEl = $('#err_cls_size');
                if (errEl) { errEl.textContent = 'Chỉ cho phép nhập số nguyên dương (≥ 1).'; errEl.style.display = ''; }
                return;
            }
            if (digits !== '' && parseInt(digits, 10) < 1) {
                validateClsField(t, reqSz);
                return;
            }
        }
        t.classList.remove('in-err');
        const errEl = $('#err_cls_' + f);
        if (errEl) { errEl.textContent = ''; errEl.style.display = 'none'; }
        return;
    }
    if (t.dataset && (t.dataset.ttt1 || t.dataset.ttt2)) {
        const pfx = t.dataset.ttt1 || t.dataset.ttt2;
        syncTTFieldsUI(t.closest('form'), pfx);
        return;
    }
    const k = t.dataset.i; if (!k) return;
    if (k == 'q') { U.q = t.value; U.qOpen = !!t.value.trim(); }
    else if (k == 'ctQ') U.ctQ = t.value;
    else if (k == 'gsid') { U.gsid = t.value; U.gm = null; return }
    else if (k == 'nq') U.nq = t.value; else if (k == 'aq') U.aq = t.value; else if (k == 'gq') { U.gq = t.value; U.gp = 1 }
    else if (k == 'goal') { U.sim.goal = t.value; syncSimPanel(); return }
    else if (k == 'lcs') { U.lcsDraft = t.value; autoEvalLangCert(); render(); return }
    else if (k.startsWith('cn:')) { U.gf.comps = getComps(U.gf); U.gf.comps[+k.slice(3)].name = t.value; U.gm = null; syncGradePreview(); return }
    else if (k.startsWith('cs:')) { U.gf.comps = getComps(U.gf); U.gf.comps[+k.slice(3)].score = t.value.replace(',', '.'); U.gm = null; syncGradePreview(); return }
    else if (k.startsWith('cw:')) { U.gf.comps = getComps(U.gf); U.gf.comps[+k.slice(3)].w = t.value.replace(',', '.'); U.gm = null; syncGradePreview(); return }
    else if (k.startsWith('iw:')) { U.imp.w = U.imp.w || [20, 30, 50]; U.imp.w[+k.slice(3)] = t.value.replace(',', '.'); recheckImp(); }
    else if (k.startsWith('pd_')) {
        const fk = k.slice(3);
        U.profDraft = U.profDraft || {};
        U.profDraft[fk] = t.value;
        if (fk == 'addr') {
            U.profAddrRej = false;
            const hit = matchProvince(t.value);
            if (hit) U.profLastAddr = hit;
        }
        if (U.profErr && U.profErr[fk]) { delete U.profErr[fk]; syncProfFieldErr(fk); }
        return;
    }
    render()
});
document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset && t.dataset.ttcampus) {
        const pfx = t.dataset.ttcampus, form = t.closest('form') || document, pts = periodsOf(t.value);
        ['1', '2'].forEach(n => {
            const sel = form.querySelector(`[data-ttp${n}="${pfx}"]`);
            if (!sel) return;
            const curV = Math.min(pts.length, Math.max(1, +sel.value || 1));
            sel.innerHTML = pts.map((pt, i) => `<option value="${i + 1}" ${curV == i + 1 ? 'selected' : ''}>Tiết ${i + 1} (${pt[0]}–${pt[1]})</option>`).join('');
        });
        syncTTFieldsUI(form, pfx);
        return;
    }
    if (t.dataset && (t.dataset.ttmode || t.dataset.ttp1 || t.dataset.ttp2 || t.dataset.ttlab || t.dataset.ttflex)) {
        const pfx = t.dataset.ttmode || t.dataset.ttp1 || t.dataset.ttp2 || t.dataset.ttlab || t.dataset.ttflex;
        syncTTFieldsUI(t.closest('form') || document, pfx);
        return;
    }
    if (t.dataset && (t.dataset.ttall || t.dataset.ttsem)) {
        const form = t.closest('form');
        if (!form) return;
        const semEl = form.querySelector('[data-ttsem]'), maEl = form.querySelector('[data-ttma]'), allEl = form.querySelector('[data-ttall]');
        if (!semEl || !maEl || !allEl) return;
        const sm = semEl.value, showAll = allEl.checked, prevMa = maEl.value;
        const semPl = (S.plan && S.plan[sm]) || [], activeM = semPl.filter(m => ['Đang học', 'Đã đăng ký'].includes(courseStatus(m, sm)));
        const list = showAll ? Object.keys(CS) : (activeM.length ? activeM : (semPl.length ? semPl : Object.keys(CS)));
        maEl.innerHTML = list.map(m => `<option value="${m}" ${m == prevMa ? 'selected' : ''}>${m} · ${esc(nm(m))} (${tcOf(m)} TC)</option>`).join('');
        return;
    }
    if (t.dataset && t.dataset.apma) {
        const form = t.closest('form'), semIn = form && form.querySelector('input[name="sem"]'), eb = form && form.querySelector('#addplan-err');
        const gErr = gdqpSemError(t.value, semIn ? semIn.value : U.sem);
        if (eb) eb.innerHTML = gErr ? `<div class="msg er" role="alert" style="margin:0">${ic('warn')} ${esc(gErr)}</div>` : '';
        return;
    }
    const k = t.dataset.s; if (!k) return; const v = t.value;
    if (k == 'sem') U.sem = v;
    else if (k == 'ttSem') U.ttSem = v;
    else if (k == 'hwSem') U.hwSem = v;
    else if (k == 'ctBlk') U.ctBlk = v;
    else if (k == 'ctType') U.ctType = v;
    else if (k.startsWith('regst:')) {
        const ma = k.slice(6), pl = (S.plan && S.plan[U.sem]) || [];
        if (['Đang học', 'Đã đăng ký'].includes(v)) {
            const gErr = gdqpSemError(ma, U.sem);
            if (gErr) { toast(gErr); return render(); }
        }
        const activeSt = m => courseStatus(m, U.sem);
        const curOtherTc = pl.filter(m => m != ma && ['Đang học', 'Đã đăng ký'].includes(activeSt(m))).reduce((a, m) => a + regTcOf(m), 0);
        if (['Đang học', 'Đã đăng ký'].includes(v) && curOtherTc + regTcOf(ma) > 25) {
            toast('Không thể cập nhật: tổng đăng ký vượt quá giới hạn tối đa 25 TC/học kỳ!');
            return render();
        }
        S.st[ma + U.sem] = v; syncTT(U.sem); sv(); toast(`Đã cập nhật trạng thái ${ma} → ${v} và đồng bộ Thời khóa biểu.`);
    }
    else if (k == 'impHk') { U.impHk = v; if (U.imp.done) { U.imp.done = false; U.imp.ok = false; } }
    else if (k == 'expType') U.exp.type = v;
    else if (k == 'pd_sex') { U.profDraft = U.profDraft || {}; U.profDraft.sex = v; return }
    else if (k.startsWith('mvplan:')) {
        const [fromS, ma] = k.slice(7).split('|');
        if (fromS != v) {
            const gErr = gdqpSemError(ma, v);
            if (gErr) { toast(gErr); return render(); }
            S.plan[fromS] = (S.plan[fromS] || []).filter(x => x != ma); S.plan[v] = S.plan[v] || [];
            if (!S.plan[v].includes(ma)) S.plan[v].push(ma);
            syncTT(fromS); syncTT(v); sv(); toast(`Đã chuyển ${ma} từ ${fromS} sang ${v} và đồng bộ Thời khóa biểu.`);
        }
    }
    else if (k == 'gma') { U.gf.ma = v; U.gm = null; const g = S.grades.find(x => x.ma == v && x.hk == U.gf.hk); if (g) { U.gf.special = spOf(g); U.gf.comps = getComps(g).map(c => ({ ...c })); } else U.gf.special = ''; }
    else if (k == 'ghk2') { U.gf.hk = v; U.gm = null; const g = S.grades.find(x => x.ma == U.gf.ma && x.hk == v); if (g) { U.gf.special = spOf(g); U.gf.comps = getComps(g).map(c => ({ ...c })); } else U.gf.special = ''; }
    else if (k == 'gsp') { U.gf.special = v; U.gm = null; }
    else if (k == 'ghk') { U.ghk = v; U.gp = 1 } else if (k == 'sc') U.sim.sc = v; else if (k.startsWith('tg:')) U.sim.tg[k.slice(3)] = +v; else if (k == 'ehk') U.exp.hk = v; else if (k == 'lang') { S.lang = v; sv() } else if (k == 'lct') { S.langCert.type = v; if (!v) { U.lcsErr = ''; if (S.langCert.passed) { S.langCert.passed = false; syncAllTT(); } } else autoEvalLangCert(); sv() }
    render()
});
document.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target.dataset.f, x = new FormData(e.target);
    if (f == 'login') {
        const em = normEmail(x.get('email')).toLowerCase(), pw = String(x.get('pw') || '');
        const hit = ACCOUNTS.find(a => a.email.toLowerCase() == em);
        if (hit && hit.pw === pw) {
            S = loadUserState(hit.email, hit);
            S.auth = true; S.pw = hit.pw;
            syncAllTT(S);
            setSession(hit.email);
            pruneOrphanNotifs();
            sv();
            resetSessionUI();
            toast('Đăng nhập thành công! Xin chào ' + S.prof.name + '.');
        } else {
            U.lerr = 'Sai email sinh viên hoặc mật khẩu. Vui lòng kiểm tra và nhập lại.';
        }
    }
    else if (f == 'register') {
        const name = String(x.get('name') || '').trim(), eu = normEmailUser(x.get('email')), pw = String(x.get('pw') || ''), pw2 = String(x.get('pw2') || '');
        if (!name) U.lerr = 'Vui lòng nhập họ và tên sinh viên.';
        else if (!eu || !/^[a-zA-Z0-9._-]+$/.test(eu)) U.lerr = 'Tên email chỉ được gồm chữ cái, số và ký tự . _ -.';
        else if (pw.length < 8) U.lerr = 'Mật khẩu phải có ít nhất 8 ký tự.';
        else if (pw != pw2) U.lerr = 'Mật khẩu nhập lại không khớp.';
        else {
            const email = (eu + EMAIL_DOMAIN).toLowerCase();
            if (ACCOUNTS.some(a => a.email.toLowerCase() == email)) U.lerr = 'Email sinh viên này đã được đăng ký. Hãy chuyển sang tab Đăng nhập.';
            else {
                const newAcc = { name, email, pw };
                ACCOUNTS.push(newAcc); saveAccounts();
                S = defBlank(name, email, pw); S.auth = true;
                syncAllTT(S); sv(); setSession(email);
                resetSessionUI(); U.authTab = 'login';
                toast('Đăng ký tài khoản thành công! Chào mừng ' + name + '.');
            }
        }
    }
    else if (f == 'resetPw') {
        const em = normEmail(x.get('email')).toLowerCase(), rawNew = String(x.get('newpw') || '').trim();
        const acc = ACCOUNTS.find(a => a.email.toLowerCase() == em);
        if (!acc) return toast('Không tìm thấy tài khoản với MSSV/Email này trên trình duyệt.');
        if (rawNew && rawNew.length < 6) return toast('Mật khẩu mới phải có ít nhất 6 ký tự (hoặc để trống để khôi phục 123456).');
        const nextPw = rawNew || '123456';
        acc.pw = nextPw; saveAccounts();
        try {
            const saved = JSON.parse(localStorage.getItem(userKey(acc.email)) || 'null');
            if (saved) { saved.pw = nextPw; localStorage.setItem(userKey(acc.email), JSON.stringify(saved)); }
        } catch (err) { }
        U.modal = null; U.lerr = '';
        toast(rawNew ? `Đã đặt lại mật khẩu mới cho ${normEmailUser(acc.email)} thành công.` : `Đã khôi phục mật khẩu mặc định (123456) cho ${normEmailUser(acc.email)}.`);
    }
    else if (f == 'pw') {
        const curAcc = ACCOUNTS.find(a => a.email.toLowerCase() == (S.prof.email || '').toLowerCase());
        const curPw = curAcc ? curAcc.pw : (S.pw || 'hcmus2025');
        if (x.get('o') != curPw) toast('Mật khẩu hiện tại không đúng.');
        else if (String(x.get('n') || '').length < 8) toast('Mật khẩu mới phải có ít nhất 8 ký tự.');
        else if (x.get('n') != x.get('c')) toast('Mật khẩu nhập lại không khớp.');
        else {
            S.pw = x.get('n');
            if (curAcc) { curAcc.pw = S.pw; saveAccounts(); }
            sv(); toast('Đã cập nhật mật khẩu và lưu cục bộ thành công.'); e.target.reset(); return;
        }
    }
    else if (f == 'addPlan') {
        const sm = x.get('sem'), ma = x.get('ma');
        const gErr = gdqpSemError(ma, sm);
        if (gErr) {
            const eb = e.target.querySelector('#addplan-err');
            if (eb) eb.innerHTML = `<div class="msg er" role="alert" style="margin:0">${ic('warn')} ${esc(gErr)}</div>`;
            return toast(gErr);
        }
        S.plan[sm] = S.plan[sm] || [];
        if (!S.plan[sm].includes(ma)) S.plan[sm].push(ma);
        if (U.stt == 'Đăng ký học phần') {
            const curTc = S.plan[sm].filter(m => m != ma && ['Đang học', 'Đã đăng ký'].includes(courseStatus(m, sm))).reduce((a, m) => a + regTcOf(m), 0);
            if (curTc + regTcOf(ma) <= 25) S.st[ma + sm] = 'Đã đăng ký';
        }
        syncTT(sm); sv(); U.modal = null; toast(`Đã thêm ${ma} vào ${sm} và đồng bộ Thời khóa biểu.`);
    }
    else if (f == 'newNotif') {
        const id = pushNotif({ cat: x.get('cat'), t: x.get('t').trim(), from: 'Nhắc nhở cá nhân', body: x.get('body').trim(), at: x.get('at'), auto: false });
        U.ns = id; U.modal = null; toast('Đã tạo nhắc nhở cá nhân thành công.');
    }
    else if (f == 'addTT') {
        const sem = x.get('sem'), ma = x.get('ma'), d = +x.get('d'), room = String(x.get('room') || '').trim();
        const gErr = gdqpSemError(ma, sem);
        if (gErr) return toast(gErr);
        if (!room && !isGdqp(ma)) return toast('Vui lòng nhập phòng học.');
        const tr = isGdqp(ma) ? { s: 0, ct: (gdqpWindow(sem) || gdqpWindow(CUR_SEM)).label, campus: 'cs2' } : resolveTTTime(x, 'new');
        if (tr.err) return toast(tr.err);
        const s = tr.s, ct = tr.ct, cs = tr.campus;
        const cls = String(x.get('cls') || '').trim(), gv = String(x.get('gv') || '').trim(), email = String(x.get('email') || '').trim(), szRaw = String(x.get('size') || '').trim();
        if (szRaw && (!/^\d+$/.test(szRaw) || parseInt(szRaw, 10) < 1)) return toast('Sĩ số lớp phải là số nguyên dương (≥ 1).');
        if (email && !isValidEmail(email)) return toast('Email liên hệ không đúng định dạng (VD: gv@fit.hcmus.edu.vn).');
        const sz = szRaw ? parseInt(szRaw, 10) : 0;
        S.tt = S.tt || emptyTT();
        S.tt[sem] = S.tt[sem] || [];
        const newSlot = isGdqp(ma) ? [0, 0, 'BAA00030', room || 'Trung tâm GDQP-AN ĐHQG-HCM', ct, 'cs2', 'gdqp3w'] : [d, s, ma, room, ct, cs];
        if (isGdqp(ma)) S.tt[sem] = S.tt[sem].filter(t => t[2] != 'BAA00030');
        const clash = isGdqpIntensive(newSlot) ? null : S.tt[sem].find(t => t[2] != ma && !isGdqpIntensive(t) && slotsOverlap(t, newSlot));
        S.tt[sem].push(newSlot);
        if (cls || gv || email || sz > 0) {
            S.metaOv = S.metaOv || {};
            S.metaOv[ma] = { ...(S.metaOv[ma] || {}), ...(cls ? { cls } : {}), ...(gv ? { gv } : {}), ...(email ? { email } : {}), ...(sz > 0 ? { size: sz } : {}) };
        }
        S.plan[sem] = S.plan[sem] || [];
        if (!S.plan[sem].includes(ma)) S.plan[sem].push(ma);
        S.st[ma + sem] = sem == CUR_SEM ? 'Đang học' : 'Đã đăng ký';
        U.ttSem = sem; sv(); U.modal = null;
        toast(isGdqpIntensive(newSlot) ? `Đã thêm lịch học tập trung 3 tuần ${ma} vào ${sem} và đồng bộ với Quản lí học tập.` : clash ? `Đã thêm ${ma} (Lưu ý: trùng giờ với ${clash[2]} – ${nm(clash[2])}).` : `Đã thêm lịch học ${ma} (${ct} · ${campusShort(cs)}) và đồng bộ với Quản lí học tập.`);
    }
    else if (f == 'editTT') {
        const sem = x.get('sem'), ma = x.get('ma'), cnt = +x.get('cnt');
        S.tt = S.tt || emptyTT();
        S.tt[sem] = S.tt[sem] || [];
        const updates = [];
        for (let i = 0; i < cnt; i++) {
            if (x.get('gdqp_' + i) == '1') {
                const wG = gdqpWindow(sem) || gdqpWindow(CUR_SEM);
                updates.push({ idx: +x.get('idx_' + i), gdqp: true, r: String(x.get('r_' + i) || '').trim() || 'Trung tâm GDQP-AN ĐHQG-HCM', lbl: String(x.get('glbl_' + i) || '').trim() || wG.label });
                continue;
            }
            const tr = resolveTTTime(x, String(i));
            if (tr.err) return toast(`Buổi ${i + 1}: ${tr.err}`);
            updates.push({ idx: +x.get('idx_' + i), d: +x.get('d_' + i), s: tr.s, ct: tr.ct, cs: tr.campus, r: String(x.get('r_' + i) || '').trim() || '—' });
        }
        let clashMsg = '';
        updates.forEach(u => {
            if (u.gdqp) {
                if (S.tt[sem][u.idx]) S.tt[sem][u.idx] = [0, 0, 'BAA00030', u.r, u.lbl, 'cs2', 'gdqp3w'];
                return;
            }
            const nextSlot = [u.d, u.s, S.tt[sem][u.idx] ? S.tt[sem][u.idx][2] : ma, u.r, u.ct, u.cs];
            const hit = S.tt[sem].find((t, ti) => ti != u.idx && t[2] != ma && !isGdqpIntensive(t) && slotsOverlap(t, nextSlot));
            if (hit) clashMsg = ` (Lưu ý: trùng giờ với ${hit[2]})`;
            if (S.tt[sem][u.idx]) S.tt[sem][u.idx] = nextSlot;
        });
        sv(); U.modal = null; toast('Đã lưu lịch học và đồng bộ sang Theo tuần, Trang chủ, Danh sách lớp.' + clashMsg);
    }
    else if (f == 'editCls') {
        const ma = x.get('ma'), cls = String(x.get('cls') || '').trim(), gv = String(x.get('gv') || '').trim(), email = String(x.get('email') || '').trim(), szRaw = String(x.get('size') || '').trim();
        const formEl = e.target;
        const errs = ['cls', 'size', 'gv', 'email'].map(fn => validateClsField(formEl.querySelector(`[data-clsfield="${fn}"]`), true)).filter(Boolean);
        if (errs.length || !cls || !gv || !/^\d+$/.test(szRaw) || parseInt(szRaw, 10) < 1 || (email && !isValidEmail(email))) {
            return toast(errs[0] || 'Vui lòng kiểm tra lại các trường thông tin lớp học.');
        }
        const sz = parseInt(szRaw, 10);
        if (ma) {
            S.metaOv = S.metaOv || {};
            S.metaOv[ma] = { ...(S.metaOv[ma] || {}), cls, gv, email, size: sz };
        }
        sv(); U.modal = null; toast('Đã lưu thông tin lớp học và đồng bộ sang tab Theo học kỳ.');
    }
    else if (f == 'editDue') {
        if (U.readingFile) return toast('Đang đọc tệp đính kèm, vui lòng đợi giây lát...');
        const idNum = +x.get('id'), title = String(x.get('title') || '').trim(), desc = String(x.get('desc') || '').trim(), newDue = new Date(x.get('due'));
        if (!title) return toast('Vui lòng nhập tiêu đề bài tập.');
        if (isNaN(newDue.getTime())) return toast('Thời gian hạn nộp không hợp lệ.');
        const before = allAs().find(a => a.id == idNum), oldTitle = before ? before.title : '';
        const attach = U.editAsFile !== null ? U.editAsFile : (before ? (before.attach || null) : null);
        U.editAsFile = null;
        const iso = newDue.toISOString();
        const cust = (S.customAs || []).find(a => a.id == idNum);
        if (cust) { cust.title = title; cust.desc = desc; cust.due = iso; cust.attach = attach; }
        else { S.dueOv = S.dueOv || {}; S.dueOv[idNum] = { title, desc, due: iso, attach }; }
        if (before && Array.isArray(S.customNotifs)) {
            const oldMatch = `Nhắc deadline mới: ${before.ma} – ${oldTitle}`;
            const dLeft = Math.ceil((newDue - now()) / DAY);
            S.customNotifs.forEach(n => {
                if (n.asId == idNum || (n.auto && n.t == oldMatch)) {
                    n.t = `Nhắc deadline mới: ${before.ma} – ${title}`;
                    n.body = `Bài tập "${title}" của học phần ${before.ma} – ${nm(before.ma)} đã được cập nhật hạn nộp.`;
                    n.rows = [['Học phần', `${before.ma} – ${nm(before.ma)}`], ['Hạn nộp', `${fd(newDue)}, ${ft(newDue)}`], ['Còn lại', dLeft < 0 ? 'Đã quá hạn' : dLeft == 0 ? 'Hôm nay' : dLeft + ' ngày nữa']];
                }
            });
        }
        const savedOk = sv(true);
        U.modal = null;
        toast(savedOk ? 'Đã lưu thay đổi bài tập thành công.' : 'Đã lưu thay đổi bài tập, nhưng tệp đính kèm vượt giới hạn bộ nhớ localStorage nên chỉ lưu tạm trong phiên này.');
    }
    else if (f == 'newAs') {
        if (U.readingFile) return toast('Đang đọc tệp đính kèm, vui lòng đợi giây lát...');
        const id = Date.now() + Math.floor(Math.random() * 1000), ma = x.get('ma'), title = String(x.get('title') || '').trim(), sem = CUR_SEM, due = new Date(x.get('due')), desc = String(x.get('desc') || '').trim(), attach = U.newAsFile || null;
        if (!title) return toast('Vui lòng nhập tiêu đề bài tập.');
        if (isNaN(due.getTime())) return toast('Thời gian hạn nộp không hợp lệ.');
        U.newAsFile = null;
        S.customAs = S.customAs || [];
        S.customAs.unshift({ id, sem, ma, title, desc, due: due.toISOString(), attach });
        const savedOk = sv(true);
        const daysLeft = Math.ceil((due - now()) / DAY);
        if (daysLeft <= 7 && daysLeft >= 0) pushNotif({ cat: 'Đào tạo', asId: id, t: `Nhắc deadline mới: ${ma} – ${title}`, body: `Bạn vừa tạo bài tập "${title}" cho học phần ${ma} – ${nm(ma)} với hạn nộp sắp tới.`, rows: [['Học phần', `${ma} – ${nm(ma)}`], ['Hạn nộp', `${fd(due)}, ${ft(due)}`], ['Còn lại', daysLeft <= 0 ? 'Hôm nay' : daysLeft + ' ngày nữa']] });
        U.hwSem = sem; U.as = id; U.resub = null; U.modal = null;
        toast(savedOk ? 'Đã tạo bài tập mới thành công.' : 'Đã tạo bài tập mới, nhưng tệp đính kèm vượt giới hạn bộ nhớ localStorage nên chỉ lưu tạm trong phiên này.');
    }
    render()
});
window.addEventListener('online',()=>syncNetBadge(true));
window.addEventListener('offline',()=>syncNetBadge(true));
render();
