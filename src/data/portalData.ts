export interface SubMenuItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
}

interface ServiceLink {
  title: string;
  href?: string;
  description?: string;
}

export interface PortalMenuItem {
  links?: ServiceLink[];
  linkGroup?: { title: string; links: ServiceLink[] };
  id: string;
  label: string;
  kind: 'dropdown' | 'modal' | 'gallery' | 'link';
  subtitle: string;
  href?: string;
  subItems?: SubMenuItem[];
}

export const PORTAL_MENU_ITEMS: PortalMenuItem[] = [
  {
    id: 'cong-thong-tin',
    label: 'CỔNG THÔNG TIN ĐIỆN TỬ',
    kind: 'link',
    href: 'https://muongthan.laichau.gov.vn/',
    subtitle: 'Tin tức hoạt động Đoàn, thông báo chỉ đạo và tra cứu đầu mối liên hệ Xã Mường Than.',
  },
  {
    id: 'ung-dung-dang',
    label: 'ỨNG DỤNG SỐ CỦA ĐẢNG',
    kind: 'dropdown',
    subtitle: 'Các ứng dụng và dịch vụ công của Đảng.',
    links: [
      { title: 'Sổ tay Đảng viên điện tử', href: 'https://sotaydangvien.dcs.vn/auth/login' },
      { title: 'Hệ điều hành tác nghiệp', href: 'https://xacthuctaptrung.dcs.vn/sso/login?appCode=dhtn&service=https://dhtn.dcs.vn/auth/sso/callback' },
      { title: 'Theo dõi, giám sát tiến độ thực hiện nhiệm vụ', href: 'https://laichau.dcs.vn/cong-tac-kiem-tra-giam-sat/' },
    ],
    linkGroup: {
      title: 'Dịch vụ công của Đảng',
      links: [
        {
          title: 'Cổng dịch vụ công của Đảng',
          description: 'Dành cho đảng viên nộp hồ sơ',
          href: 'https://dichvucong.dcs.vn/web/home',
        },
        {
          title: 'Tiếp nhận và giải quyết thủ tục hành chính',
          description: 'Dành cho cán bộ, đảng viên được phân công xử lý hồ sơ',
          href: 'https://gqtthc.dcs.vn/login',
        },
      ],
    },
  },
  {
    id: 'thu-tuc-hanh-chinh',
    label: 'NỘP HỒ SƠ THỦ TỤC HÀNH CHÍNH',
    kind: 'dropdown',
    subtitle: 'Hướng dẫn nộp hồ sơ trực tuyến, chuẩn bị giấy tờ và đặt lịch hẹn Bộ phận Một cửa.',
    links: [
      { title: 'NỘP HỒ SƠ CHỨNG THỰC', href: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-trang-chu.html' },
      { title: 'NỘP HỒ SƠ KHAI SINH', href: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-trang-chu.html' },
      { title: 'NỘP HỒ SƠ TTHC KHÁC', href: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-trang-chu.html' },
    ],
  },
  {
    id: 'phan-anh-kien-nghi',
    label: 'PHẢN ÁNH, KIẾN NGHỊ',
    kind: 'modal',
    subtitle: 'Tiếp nhận ý kiến đóng góp, phản ánh hiện trường và sáng kiến của đoàn viên, nhân dân.',
  },
  {
    id: 'quan-ly-doan-vien',
    label: 'QUẢN LÝ ĐOÀN VIÊN',
    kind: 'dropdown',
    subtitle: 'Nghiệp vụ quản lý đoàn viên, chuyển sinh hoạt Đoàn và đăng ký đội hình tình nguyện số.',
    links: [
      { title: 'QUẢN LÝ ĐOÀN VIÊN, ĐOÀN THANH NIÊN', href: 'https://quanlydoanvien.doanthanhnien.vn/login' },
      { title: 'TẢI APP TRÊN ANDROID (GOOGLE PLAY)', href: 'https://play.google.com/store/apps/details?id=com.vnpt.tnvn&hl=vi' },
      { title: 'TẢI APP TRÊN IOS (APP STORE)', href: 'https://apps.apple.com/us/app/thanh-ni%C3%AAn-vi%E1%BB%87t-nam/id1535733802' },
    ],
  },
  {
    id: 'y-te-suc-khoe',
    label: 'Y TẾ - CHĂM SÓC SỨC KHOẺ',
    kind: 'dropdown',
    subtitle: 'Thông tin liên hệ y tế.',
    links: [
      { title: 'TRẠM Y TẾ XÃ MƯỜNG THAN' },
    ],
  },
  {
    id: 'du-lich-so',
    label: 'DU LỊCH SỐ',
    kind: 'link',
    href: 'https://dulich.laichau.gov.vn/',
    subtitle: 'Khám phá di tích lịch sử, không gian văn hóa và điểm đến đặc trưng tại Mường Than.',
  },
  {
    id: 'binh-dan-hoc-vu',
    label: 'BÌNH DÂN HỌC VỤ',
    kind: 'link',
    href: 'https://www.binhdanhocvuso.gov.vn/',
    subtitle: 'Phong trào "Bình dân học vụ số" — phổ cập kỹ năng số, VNeID và an toàn mạng cho cộng đồng.',
  },
];

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
}

export const PORTAL_NEWS: NewsItem[] = [
  {
    id: 'n1',
    date: '28/11/2026',
    category: 'Chuyển đổi số',
    title: 'Đoàn Xã Mường Than ra quân Tổ Công nghệ số cộng đồng hỗ trợ cài đặt VNeID mức 2',
    summary:
      'Đội hình thanh niên tình nguyện trực tiếp hướng dẫn người dân kích hoạt định danh điện tử, thanh toán không dùng tiền mặt và nộp hồ sơ dịch vụ công tại ấp.',
  },
  {
    id: 'n2',
    date: '22/11/2026',
    category: 'Hoạt động Đoàn',
    title: 'Ngày Chủ nhật xanh: Chỉnh trang tuyến đường thanh niên tự quản và số hóa bảng tin',
    summary:
      'Hơn 65 đoàn viên thanh niên tham gia dọn dẹp vệ sinh môi trường, trồng mới cây xanh và gắn mã QR tra cứu thông tin tại các nhà văn hóa ấp.',
  },
  {
    id: 'n3',
    date: '15/11/2026',
    category: 'Bình dân học vụ số',
    title: 'Mở lớp tập huấn kỹ năng phòng chống lừa đảo trực tuyến cho học sinh và phụ huynh',
    summary:
      'Trang bị kiến thức nhận diện đường link giả mạo, bảo mật tài khoản ngân hàng và ứng xử văn minh trên không gian mạng.',
  },
];

export interface TourismSpot {
  id: string;
  name: string;
  location: string;
  tag: string;
  description: string;
  highlights: string[];
}

export const TOURISM_SPOTS: TourismSpot[] = [
  {
    id: 'spot-1',
    name: 'Di tích Lịch sử Chiến khu & Nhà truyền thống',
    location: 'Trung tâm Xã Mường Than',
    tag: 'Di tích lịch sử',
    description:
      'Không gian lưu giữ hiện vật, tư liệu về truyền thống cách mạng kiên cường của quân và dân địa phương qua các thời kỳ kháng chiến.',
    highlights: ['Tham quan thuyết minh số qua mã QR', 'Không gian sinh hoạt truyền thống Đoàn - Hội', 'Mở cửa hàng ngày từ 07:30 - 17:00'],
  },
  {
    id: 'spot-2',
    name: 'Làng nghề & Vườn cây ăn trái ven sông',
    location: 'Khu vực ven sông Đồng Nai',
    tag: 'Sinh thái & Trải nghiệm',
    description:
      'Trải nghiệm không gian xanh mát với các vườn bưởi, sầu riêng đặc sản kết hợp tham quan mô hình nông nghiệp ứng dụng công nghệ cao.',
    highlights: ['Check-in bản đồ du lịch xanh Mường Than', 'Kết nối sản phẩm OCOP địa phương', 'Phù hợp tham quan cuối tuần'],
  },
  {
    id: 'spot-3',
    name: 'Không gian Văn hóa - Thể thao Thanh niên',
    location: 'Khu trung tâm hành chính xã',
    tag: 'Sinh hoạt cộng đồng',
    description:
      'Điểm hẹn sinh hoạt văn nghệ, thể dục thể thao, hội trại truyền thống và các ngày hội chuyển đổi số của tuổi trẻ Xã Mường Than.',
    highlights: ['Phủ sóng Wi-Fi cộng đồng miễn phí', 'Tổ chức giải thể thao thanh niên định kỳ', 'Khu vực đọc sách & không gian sáng tạo'],
  },
];

export interface LiteracyModule {
  id: string;
  title: string;
  duration: string;
  level: string;
  steps: string[];
}

export const LITERACY_MODULES: LiteracyModule[] = [
  {
    id: 'm1',
    title: '01. Định danh điện tử VNeID & Giấy tờ số',
    duration: '10 phút',
    level: 'Cơ bản',
    steps: [
      'Đăng nhập và kích hoạt định danh điện tử mức độ 2.',
      'Tích hợp thẻ BHYT, Giấy phép lái xe và thông tin cư trú.',
      'Xuất trình giấy tờ điện tử khi làm thủ tục hành chính.',
    ],
  },
  {
    id: 'm2',
    title: '02. Nộp hồ sơ Dịch vụ công trực tuyến tại nhà',
    duration: '15 phút',
    level: 'Thực hành',
    steps: [
      'Đăng nhập Cổng Dịch vụ công Quốc gia bằng tài khoản VNeID.',
      'Chụp ảnh, tải lên bản scan giấy tờ rõ nét đúng định dạng PDF/JPG.',
      'Theo dõi tiến độ xử lý hồ sơ qua mã biên nhận điện tử.',
    ],
  },
  {
    id: 'm3',
    title: '03. Thanh toán không dùng tiền mặt & An toàn mạng',
    duration: '12 phút',
    level: 'Thiết yếu',
    steps: [
      'Nhận diện dấu hiệu cuộc gọi, tin nhắn giả danh cơ quan công quyền.',
      'Không chia sẻ mã OTP, không bấm vào liên kết lạ.',
      'Kiểm tra kỹ thông tin người nhận trước khi quét mã VietQR.',
    ],
  },
  {
    id: 'm4',
    title: '04. Ứng dụng công cụ AI hỗ trợ học tập và lao động',
    duration: '15 phút',
    level: 'Nâng cao',
    steps: [
      'Đặt câu hỏi rõ ràng để tra cứu kiến thức nông nghiệp, pháp luật.',
      'Sử dụng công cụ tóm tắt văn bản, soạn thảo đơn từ hành chính mẫu.',
      'Kiểm chứng thông tin trước khi áp dụng vào thực tế.',
    ],
  },
];

export const PROCEDURE_CHECKLISTS: Record<string, string[]> = {
  'Chứng thực bản sao từ bản chính': [
    'Bản chính giấy tờ, văn bản cần chứng thực (không bị tẩy xóa, rách nát).',
    'Căn cước công dân hoặc VNeID mức 2 của người yêu cầu chứng thực.',
    'Lệ phí theo quy định (thanh toán tiền mặt hoặc quét mã QR tại quầy).',
  ],
  'Đăng ký khai sinh': [
    'Giấy chứng sinh bản chính do cơ sở y tế cấp.',
    'CCCD/VNeID của cha và mẹ; Giấy chứng nhận kết hôn (nếu có).',
    'Tờ khai đăng ký khai sinh (có thể điền trực tuyến trên Cổng DVC).',
  ],
  'Xác nhận tình trạng hôn nhân': [
    'Tờ khai cấp Giấy xác nhận tình trạng hôn nhân theo mẫu.',
    'CCCD gắn chip hoặc tài khoản định danh điện tử VNeID.',
    'Giấy tờ chứng minh tình trạng hôn nhân trước đó (nếu đã ly hôn/góa).',
  ],
};
