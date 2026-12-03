import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  LITERACY_MODULES,
  PORTAL_NEWS,
  PROCEDURE_CHECKLISTS,
  TOURISM_SPOTS,
  type PortalMenuItem,
  type SubMenuItem,
} from '../data/portalData';

export interface ActiveModalSelection {
  item: PortalMenuItem;
  subItem?: SubMenuItem;
}

interface FeedbackEntry {
  id: string;
  name: string;
  phone: string;
  topic: string;
  content: string;
  submittedAt: string;
}

interface PortalModalProps {
  selection: ActiveModalSelection | null;
  onClose: () => void;
}

export const PortalModal: React.FC<PortalModalProps> = ({ selection, onClose }) => {
  // News filter state
  const [newsFilter, setNewsFilter] = useState<string>('Tất cả');

  // Feedback form state
  const [fbName, setFbName] = useState('');
  const [fbPhone, setFbPhone] = useState('');
  const [fbTopic, setFbTopic] = useState('Hạ tầng & Môi trường');
  const [fbContent, setFbContent] = useState('');
  const [fbError, setFbError] = useState('');
  const [fbEntries, setFbEntries] = useState<FeedbackEntry[]>([]);
  const [fbSubmitted, setFbSubmitted] = useState(false);

  // Tourism spot selection
  const [selectedSpotId, setSelectedSpotId] = useState(TOURISM_SPOTS[0].id);

  // Digital literacy completion tracker
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({});

  // Administrative procedure checklist state
  const procedureNames = Object.keys(PROCEDURE_CHECKLISTS);
  const [selectedProcedure, setSelectedProcedure] = useState(procedureNames[0]);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  // Appointment booking state
  const [apptName, setApptName] = useState('');
  const [apptPhone, setApptPhone] = useState('');
  const [apptProcedure, setApptProcedure] = useState(procedureNames[0]);
  const [apptDate, setApptDate] = useState('2026-12-02');
  const [apptSlot, setApptSlot] = useState('08:00 - 09:00');
  const [apptReceipt, setApptReceipt] = useState<string | null>(null);
  const [apptError, setApptError] = useState('');

  // Youth Union registration state
  const [memberName, setMemberName] = useState('');
  const [memberBirthYear, setMemberBirthYear] = useState('');
  const [memberPhone, setMemberPhone] = useState('');
  const [memberGroup, setMemberGroup] = useState('Đội hình Công nghệ số cộng đồng');
  const [memberSuccess, setMemberSuccess] = useState(false);
  const [memberError, setMemberError] = useState('');

  useEffect(() => {
    if (!selection) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selection, onClose]);

  useEffect(() => {
    setFbSubmitted(false);
    setFbError('');
    setApptReceipt(null);
    setApptError('');
    setMemberSuccess(false);
    setMemberError('');
  }, [selection]);

  if (!selection) return null;

  const { item, subItem } = selection;
  const activeKey = subItem ? subItem.id : item.id;
  const headerTitle = subItem ? subItem.title : item.label;
  const headerSubtitle = subItem ? subItem.description : item.subtitle;

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbName.trim() || !fbPhone.trim() || !fbContent.trim()) {
      setFbError('Vui lòng điền đầy đủ họ tên, số điện thoại và nội dung phản ánh.');
      return;
    }
    const cleanedPhone = fbPhone.replace(/\s+/g, '');
    if (!/^0\d{8,10}$/.test(cleanedPhone)) {
      setFbError('Số điện thoại chưa đúng định dạng (bắt đầu bằng 0, gồm 9–11 chữ số).');
      return;
    }
    setFbError('');
    const newEntry: FeedbackEntry = {
      id: `PA-${Math.floor(1000 + Math.random() * 9000)}`,
      name: fbName.trim(),
      phone: cleanedPhone,
      topic: fbTopic,
      content: fbContent.trim(),
      submittedAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };
    setFbEntries((prev) => [newEntry, ...prev]);
    setFbName('');
    setFbPhone('');
    setFbContent('');
    setFbSubmitted(true);
  };

  const handleAppointmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apptName.trim() || !apptPhone.trim()) {
      setApptError('Vui lòng nhập họ tên và số điện thoại liên hệ.');
      return;
    }
    const cleanedPhone = apptPhone.replace(/\s+/g, '');
    if (!/^0\d{8,10}$/.test(cleanedPhone)) {
      setApptError('Số điện thoại chưa đúng định dạng.');
      return;
    }
    setApptError('');
    const code = `MC-${Math.floor(10000 + Math.random() * 90000)}`;
    setApptReceipt(`${code} · ${apptDate} (${apptSlot}) · ${apptProcedure}`);
  };

  const handleMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim() || !memberPhone.trim() || !memberBirthYear.trim()) {
      setMemberError('Vui lòng điền đầy đủ họ tên, năm sinh và số điện thoại.');
      return;
    }
    setMemberError('');
    setMemberSuccess(true);
  };

  const toggleLiteracyModule = (id: string) => {
    setCompletedModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = LITERACY_MODULES.filter((m) => completedModules[m.id]).length;

  const renderContent = () => {
    // 1. Cổng thông tin điện tử
    if (activeKey === 'cong-thong-tin') {
      const categories = ['Tất cả', 'Chuyển đổi số', 'Hoạt động Đoàn', 'Bình dân học vụ số'];
      const filteredNews =
        newsFilter === 'Tất cả'
          ? PORTAL_NEWS
          : PORTAL_NEWS.filter((n) => n.category === newsFilter);

      return (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setNewsFilter(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  newsFilter === cat
                    ? 'bg-white text-[#0D4FA8] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
            {filteredNews.map((news) => (
              <article key={news.id} className="p-4 sm:p-5 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span className="font-semibold text-[#0D4FA8]">{news.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{news.date}</span>
                </div>
                <h4 className="text-[15px] font-bold text-slate-900 leading-snug">{news.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{news.summary}</p>
              </article>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <p className="text-xs font-semibold text-slate-500">Văn phòng Đoàn Xã Mường Than</p>
              <p className="text-sm font-bold text-slate-900">Trụ sở UBND Xã Mường Than</p>
              <p className="text-xs text-slate-600 flex items-center gap-1.5 pt-1">
                <Clock className="w-3.5 h-3.5 text-[#0D4FA8]" />
                <span className="tabular-nums">Thứ 2 – Thứ 6: 07:30 – 11:30 · 13:30 – 17:00</span>
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <p className="text-xs font-semibold text-slate-500">Đường dây hỗ trợ thanh niên</p>
              <p className="text-sm font-bold text-slate-900">Tổ Công nghệ số cộng đồng</p>
              <p className="text-xs text-slate-600 flex items-center gap-1.5 pt-1 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#0D4FA8]" />
                <span>Tiếp nhận hỗ trợ trực tiếp tại Bộ phận Một cửa</span>
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 4. Phản ánh, kiến nghị
    if (activeKey === 'phan-anh-kien-nghi') {
      return (
        <div className="space-y-6">
          <form onSubmit={handleFeedbackSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">Họ và tên</span>
                <input
                  type="text"
                  value={fbName}
                  onChange={(e) => setFbName(e.target.value)}
                  placeholder="Nguyễn Văn An"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] bg-white"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">Số điện thoại liên hệ</span>
                <input
                  type="tel"
                  value={fbPhone}
                  onChange={(e) => setFbPhone(e.target.value)}
                  placeholder="0912345678"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] bg-white tabular-nums"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Lĩnh vực phản ánh</span>
              <select
                value={fbTopic}
                onChange={(e) => setFbTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] bg-white"
              >
                <option value="Hạ tầng & Môi trường">Hạ tầng & Môi trường</option>
                <option value="Thủ tục hành chính & VNeID">Thủ tục hành chính & VNeID</option>
                <option value="Hoạt động Đoàn - Hội">Hoạt động Đoàn - Hội</option>
                <option value="An ninh trật tự & Đời sống">An ninh trật tự & Đời sống</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Nội dung phản ánh, kiến nghị</span>
              <textarea
                rows={4}
                value={fbContent}
                onChange={(e) => setFbContent(e.target.value)}
                placeholder="Mô tả rõ địa điểm, sự việc hoặc đề xuất sáng kiến của bạn..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] bg-white resize-none"
              />
            </label>

            {fbError && (
              <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {fbError}
              </p>
            )}

            {fbSubmitted && (
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Đã tiếp nhận phản ánh thành công. Ban Chấp hành Đoàn xã sẽ xử lý và phản hồi sớm nhất.</span>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D4FA8] hover:bg-[#093D85] rounded-lg transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Gửi phản ánh</span>
              </button>
            </div>
          </form>

          {fbEntries.length > 0 && (
            <div className="pt-4 border-t border-slate-200 space-y-2.5">
              <p className="text-xs font-semibold text-slate-500">Phản ánh đã gửi trong phiên</p>
              <div className="space-y-2">
                {fbEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                      <span className="font-semibold text-slate-800">
                        {entry.id} · {entry.topic}
                      </span>
                      <span>{entry.submittedAt}</span>
                    </div>
                    <p className="text-sm text-slate-700">{entry.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    // 7. Du lịch số
    if (activeKey === 'du-lich-so') {
      const activeSpot =
        TOURISM_SPOTS.find((s) => s.id === selectedSpotId) ?? TOURISM_SPOTS[0];

      return (
        <div className="space-y-5">
          <div className="grid sm:grid-cols-3 gap-2.5">
            {TOURISM_SPOTS.map((spot) => {
              const selected = spot.id === activeSpot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedSpotId(spot.id)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#0D4FA8] bg-[#EEF5FF] text-[#0A3A7E]'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <p className="text-[11px] font-semibold text-slate-500">{spot.tag}</p>
                  <p className="text-sm font-bold leading-snug mt-0.5">{spot.name}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
            {/* Clean architectural editorial banner */}
            <div className="p-5 sm:p-6 bg-gradient-to-br from-[#0B469B] via-[#1564C4] to-[#2B82DB] text-white space-y-2">
              <div className="flex items-center gap-2 text-xs text-blue-100">
                <MapPin className="w-3.5 h-3.5" />
                <span>{activeSpot.location}</span>
                <span aria-hidden="true">·</span>
                <span>{activeSpot.tag}</span>
              </div>
              <h4 className="text-lg sm:text-xl font-bold leading-snug">{activeSpot.name}</h4>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed">{activeSpot.description}</p>
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500">Điểm nhấn trải nghiệm</p>
                <ul className="space-y-1.5">
                  {activeSpot.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2 text-sm text-slate-700">
                      <ChevronRight className="w-4 h-4 text-[#0D4FA8] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 8. Bình dân học vụ
    if (activeKey === 'binh-dan-hoc-vu') {
      return (
        <div className="space-y-5">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <p className="text-xs font-semibold text-slate-500">Tiến độ tự học kỹ năng số</p>
              <p className="text-base font-bold text-slate-900 tabular-nums">
                {completedCount}/{LITERACY_MODULES.length} chuyên đề đã hoàn thành
              </p>
            </div>
            <div className="w-28 h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0D4FA8] transition-all duration-200"
                style={{ width: `${(completedCount / LITERACY_MODULES.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-3">
            {LITERACY_MODULES.map((mod) => {
              const done = Boolean(completedModules[mod.id]);
              return (
                <div
                  key={mod.id}
                  className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                        <span>{mod.level}</span>
                        <span aria-hidden="true">·</span>
                        <span>{mod.duration}</span>
                      </div>
                      <h4 className="text-[15px] font-bold text-slate-900 mt-0.5">{mod.title}</h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleLiteracyModule(mod.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors shrink-0 cursor-pointer ${
                        done
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{done ? 'Đã hoàn thành' : 'Đánh dấu xong'}</span>
                    </button>
                  </div>
                  <ul className="space-y-1 text-sm text-slate-600">
                    {mod.steps.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <span className="text-[#0D4FA8] font-bold">–</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // 3b. Danh mục thành phần hồ sơ cấp xã
    if (activeKey === 'tra-cuu-ho-so') {
      const checklist = PROCEDURE_CHECKLISTS[selectedProcedure] ?? [];
      return (
        <div className="space-y-5">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600">Chọn thủ tục cần chuẩn bị</span>
            <div className="flex flex-wrap gap-2">
              {procedureNames.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelectedProcedure(name)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    selectedProcedure === name
                      ? 'bg-[#0D4FA8] border-[#0D4FA8] text-white'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <FileCheck2 className="w-4 h-4 text-[#0D4FA8]" />
              <span>Thành phần hồ sơ: {selectedProcedure}</span>
            </div>
            <div className="space-y-2">
              {checklist.map((doc, idx) => {
                const key = `${selectedProcedure}-${idx}`;
                const checked = Boolean(checkedDocs[key]);
                return (
                  <label
                    key={key}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200 cursor-pointer hover:border-slate-300"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                      className="mt-0.5 w-4 h-4 accent-[#0D4FA8]"
                    />
                    <span
                      className={`text-sm ${
                        checked ? 'line-through text-slate-400' : 'text-slate-700'
                      }`}
                    >
                      {doc}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // 3c. Đặt lịch hẹn Bộ phận Một cửa
    if (activeKey === 'dat-lich-hen') {
      return (
        <form onSubmit={handleAppointmentSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Họ và tên công dân</span>
              <input
                type="text"
                value={apptName}
                onChange={(e) => setApptName(e.target.value)}
                placeholder="Trần Thị Minh"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8]"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Số điện thoại</span>
              <input
                type="tel"
                value={apptPhone}
                onChange={(e) => setApptPhone(e.target.value)}
                placeholder="0987654321"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] tabular-nums"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-700">Thủ tục đăng ký</span>
            <select
              value={apptProcedure}
              onChange={(e) => setApptProcedure(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] bg-white"
            >
              {procedureNames.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
              <option value="Xác nhận cư trú / Thủ tục khác">Xác nhận cư trú / Thủ tục khác</option>
            </select>
          </label>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Ngày dự kiến</span>
              <input
                type="date"
                value={apptDate}
                onChange={(e) => setApptDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] tabular-nums"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Khung giờ tiếp nhận</span>
              <select
                value={apptSlot}
                onChange={(e) => setApptSlot(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] bg-white tabular-nums"
              >
                <option value="08:00 - 09:00">08:00 - 09:00</option>
                <option value="09:30 - 10:30">09:30 - 10:30</option>
                <option value="13:45 - 14:45">13:45 - 14:45</option>
                <option value="15:00 - 16:00">15:00 - 16:00</option>
              </select>
            </label>
          </div>

          {apptError && (
            <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {apptError}
            </p>
          )}

          {apptReceipt && (
            <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Đặt lịch hẹn thành công</span>
              </p>
              <p className="tabular-nums">Mã phiếu hẹn: {apptReceipt}</p>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0D4FA8] hover:bg-[#093D85] rounded-lg transition-colors cursor-pointer"
            >
              Xác nhận đặt lịch
            </button>
          </div>
        </form>
      );
    }

    // 5c. Đăng ký tham gia Chi đoàn & Tình nguyện số
    if (activeKey === 'dang-ky-doan-vien') {
      return (
        <form onSubmit={handleMemberSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <label className="block space-y-1.5 sm:col-span-2">
              <span className="text-xs font-semibold text-slate-700">Họ và tên</span>
              <input
                type="text"
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="Lê Hoàng Nam"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8]"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Năm sinh</span>
              <input
                type="text"
                value={memberBirthYear}
                onChange={(e) => setMemberBirthYear(e.target.value)}
                placeholder="2005"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] tabular-nums"
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Số điện thoại / Zalo</span>
              <input
                type="tel"
                value={memberPhone}
                onChange={(e) => setMemberPhone(e.target.value)}
                placeholder="0901234567"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] tabular-nums"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Đội hình đăng ký</span>
              <select
                value={memberGroup}
                onChange={(e) => setMemberGroup(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0D4FA8] bg-white"
              >
                <option value="Đội hình Công nghệ số cộng đồng">Đội hình Công nghệ số cộng đồng</option>
                <option value="Chi đoàn Thanh niên địa bàn ấp">Chi đoàn Thanh niên địa bàn ấp</option>
                <option value="Đội hình Thanh niên tình nguyện xanh">Đội hình Thanh niên tình nguyện xanh</option>
              </select>
            </label>
          </div>

          {memberError && (
            <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {memberError}
            </p>
          )}

          {memberSuccess && (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Đã ghi nhận thông tin đăng ký tham gia {memberGroup}. Bí thư Chi đoàn sẽ liên hệ hướng dẫn.</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0D4FA8] hover:bg-[#093D85] rounded-lg transition-colors cursor-pointer"
            >
              Gửi đăng ký
            </button>
          </div>
        </form>
      );
    }

    // Default structured guide view for all remaining dropdown sub-items
    const guidesByKey: Record<string, { steps: string[]; note: string }> = {
      'so-tay-dang-vien': {
        steps: [
          'Cài đặt ứng dụng "Sổ tay Đảng viên điện tử" trên App Store hoặc Google Play.',
          'Đăng nhập bằng số định danh cá nhân / số điện thoại đã đăng ký với Chi bộ.',
          'Theo dõi lịch sinh hoạt chi bộ định kỳ, tài liệu học tập và góp ý văn kiện trực tuyến.',
        ],
        note: 'Liên hệ Văn phòng Đảng ủy Xã Mường Than để được cấp hoặc khôi phục tài khoản.',
      },
      'hoc-tap-bac': {
        steps: [
          'Nghiên cứu chuyên đề toàn khóa và chuyên đề năm về học tập, làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh.',
          'Đăng ký cam kết tu dưỡng, rèn luyện của đoàn viên ưu tú và đảng viên trẻ.',
          'Tham gia diễn đàn chia sẻ gương người tốt, việc tốt tại địa phương.',
        ],
        note: 'Tài liệu được cập nhật định kỳ hàng quý theo hướng dẫn của Ban Tuyên giáo.',
      },
      'tuyen-giao-co-so': {
        steps: [
          'Tổng hợp thông tin thời sự nổi bật trong tỉnh và tại Xã Mường Than.',
          'Phổ biến kịp thời các chủ trương, chính sách mới về chuyển đổi số và cải cách hành chính.',
          'Cung cấp bộ infographic tuyên truyền trực quan cho các Chi đoàn trực thuộc.',
        ],
        note: 'Dành cho cán bộ Đoàn, đảng viên trẻ và tuyên truyền viên cơ sở.',
      },
      'dich-vu-cong': {
        steps: [
          'Truy cập Cổng Dịch vụ công Quốc gia hoặc Cổng Dịch vụ công Tỉnh.',
          'Chọn đăng nhập bằng tài khoản Định danh điện tử (VNeID) do Bộ Công an cấp.',
          'Tìm kiếm thủ tục hành chính cấp xã, điền biểu mẫu trực tuyến và đính kèm bản chụp giấy tờ.',
          'Thanh toán lệ phí trực tuyến (nếu có) và nhận kết quả qua bưu chính hoặc tại Bộ phận Một cửa.',
        ],
        note: 'Đội hình thanh niên tình nguyện hỗ trợ trực tiếp thao tác vào sáng Thứ 2 – Thứ 6.',
      },
      'nghiep-vu-qldv': {
        steps: [
          'Đoàn viên đăng nhập ứng dụng Thanh niên Việt Nam để kiểm tra mã định danh đoàn viên.',
          'Khi chuyển công tác, học tập hoặc nơi cư trú: gửi yêu cầu chuyển sinh hoạt Đoàn trực tuyến trên phần mềm QLĐV.',
          'Ban Chấp hành Đoàn xã xác nhận chuyển đi/chuyển đến trong vòng 3 ngày làm việc.',
        ],
        note: 'Đảm bảo 100% đoàn viên Xã Mường Than được số hóa dữ liệu trên hệ thống.',
      },
      'app-thanh-nien': {
        steps: [
          'Tải ứng dụng "Thanh niên Việt Nam" trên điện thoại thông minh.',
          'Xác thực thông tin đoàn viên để kích hoạt thẻ đoàn viên điện tử.',
          'Tham gia các cuộc thi trực tuyến, cập nhật tin tức Đoàn và tích lũy điểm rèn luyện.',
        ],
        note: 'Hỗ trợ cài đặt nhanh tại các buổi sinh hoạt Chi đoàn định kỳ hàng tháng.',
      },
      'so-suc-khoe-vneid': {
        steps: [
          'Mở ứng dụng VNeID (phiên bản mới nhất), chọn mục "Hồ sơ sức khỏe".',
          'Kiểm tra và tích hợp thông tin Thẻ Bảo hiểm y tế (BHYT) vào tài khoản mức độ 2.',
          'Sử dụng CCCD gắn chip hoặc mã QR trên VNeID/VssID khi đến khám chữa bệnh tại Trạm Y tế.',
        ],
        note: 'Thay thế hoàn toàn thẻ BHYT giấy khi đi khám chữa bệnh đúng tuyến.',
      },
      'lich-kham-tram-y-te': {
        steps: [
          'Khám chữa bệnh BHYT ban đầu: Thứ 2 – Thứ 6 (Sáng 07:30 – 11:30 · Chiều 13:30 – 17:00).',
          'Tiêm chủng mở rộng cho trẻ em: Ngày 05 và ngày 15 hàng tháng (buổi sáng).',
          'Trực cấp cứu & sơ cứu ban đầu: Phục vụ liên tục 24/7 tại Trạm Y tế Xã Mường Than.',
        ],
        note: 'Mang theo CCCD gắn chip hoặc ứng dụng VNeID/VssID khi đến khám.',
      },
      'tu-van-thanh-nien': {
        steps: [
          'Khám sức khỏe tiền hôn nhân và tư vấn sức khỏe sinh sản cho thanh niên.',
          'Hướng dẫn vệ sinh an toàn thực phẩm và phòng chống sốt xuất huyết theo mùa.',
          'Khuyến khích đoàn viên rèn luyện thể dục thể thao, hiến máu nhân đạo định kỳ.',
        ],
        note: 'Phối hợp giữa Đoàn Thanh niên và Trạm Y tế Xã Mường Than.',
      },
    };

    const guide = guidesByKey[activeKey];
    if (!guide) return null;

    return (
      <div className="space-y-4">
        <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
          <p className="text-xs font-semibold text-slate-500">Hướng dẫn thực hiện</p>
          <ol className="space-y-2.5">
            {guide.steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                <span className="w-6 h-6 rounded-md bg-[#0D4FA8] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {index + 1}
                </span>
                <span className="leading-relaxed pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-xs text-slate-600 px-1">{guide.note}</p>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 bg-slate-950/60 backdrop-blur-xs sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[calc(100dvh-1.25rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden sm:max-h-[88dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2 px-3 py-3 border-b border-[#e9ad4d] bg-[#860e1b] sm:gap-4 sm:px-6 sm:py-4">
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold text-[#ffe18a]">{item.label}</p>
            <h3
              id="portal-modal-title"
              className="text-base sm:text-lg font-bold text-[#ffe18a] leading-snug"
            >
              {headerTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#fff0bd]">{headerSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="grid size-11 place-items-center rounded-lg text-[#ffe18a] hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 sm:p-6 overflow-y-auto">{renderContent()}</div>
      </div>
    </div>
  );
};
