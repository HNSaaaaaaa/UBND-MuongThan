/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChevronDown, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { BackgroundScene } from './components/BackgroundScene';
import { PortalModal, type ActiveModalSelection } from './components/PortalModal';
import { PORTAL_MENU_ITEMS, type PortalMenuItem, type SubMenuItem } from './data/portalData';

export default function App() {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModalSelection | null>(null);

  const handlePrimaryClick = (item: PortalMenuItem) => {
    if (item.kind === 'dropdown') {
      setOpenDropdownId((prev) => (prev === item.id ? null : item.id));
      return;
    }
    setActiveModal({ item });
  };

  const handleSubItemClick = (item: PortalMenuItem, subItem: SubMenuItem) => {
    setActiveModal({ item, subItem });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col items-center">
      <BackgroundScene />

      <main className="relative z-10 w-full max-w-[560px] mx-auto px-4 pt-24 sm:pt-28 lg:pt-[6.8vh] pb-12 flex flex-col items-center">
        {/* Hero Title matching exact blue fill, crisp white outline, and drop shadow */}
        <h1 className="hero-portal-title text-center font-extrabold uppercase tracking-[0.01em] leading-[1.08] text-[32px] sm:text-[46px] lg:text-[52px] select-none">
          <span className="block whitespace-nowrap">ĐOÀN THANH NIÊN</span>
          <span className="block whitespace-nowrap">XÃ TÂN UYÊN</span>
        </h1>

        {/* Vertical Stack of 8 Portal Action Cards */}
        <nav
          aria-label="Danh mục dịch vụ Đoàn Thanh Niên Xã Tân Uyên"
          className="w-full mt-6 sm:mt-7 space-y-2.5 sm:space-y-3"
        >
          {PORTAL_MENU_ITEMS.map((item) => {
            const cardClassName = "w-full min-h-[52px] sm:min-h-[54px] px-5 py-3.5 rounded-[10px] bg-white/95 hover:bg-white shadow-[0_6px_18px_rgba(4,28,74,0.22)] hover:shadow-[0_8px_22px_rgba(4,28,74,0.3)] flex items-center justify-between gap-3 text-left transition-all duration-150 active:scale-[0.995] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D4FA8]";
            const labelClassName = 'text-[13.5px] sm:text-[14.5px] font-bold tracking-[0.01em] text-[#152844] leading-snug';

            if (item.href) {
              return (
                <a key={item.id} href={item.href} className={cardClassName}>
                  <span className={labelClassName}>{item.label}</span>
                </a>
              );
            }

            const isDropdown = item.kind === 'dropdown';
            const isExpanded = isDropdown && openDropdownId === item.id;

            return (
              <div key={item.id} className="w-full">
                <button
                  type="button"
                  onClick={() => handlePrimaryClick(item)}
                  aria-expanded={isDropdown ? isExpanded : undefined}
                  className={cardClassName}
                >
                  <span className={labelClassName}>
                    {item.label}
                  </span>

                  {isDropdown && (
                    <ChevronDown
                      className={`w-[18px] h-[18px] text-[#1D3557] stroke-[2.2] shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  )}

                  {item.kind === 'gallery' && (
                    <ImageIcon
                      className="w-[17px] h-[17px] text-[#1D3557] stroke-[2] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>

                {isExpanded && item.subItems && (
                  <div className="mt-1.5 rounded-[10px] bg-white/98 shadow-[0_10px_26px_rgba(4,28,74,0.26)] border border-blue-100 divide-y divide-slate-100 overflow-hidden">
                    {item.subItems.map((subItem) => (
                      <button
                        key={subItem.id}
                        type="button"
                        onClick={() => handleSubItemClick(item, subItem)}
                        className="w-full px-5 py-3 text-left hover:bg-[#F2F7FF] transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:bg-[#EAF2FF]"
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-bold text-[#142742] leading-snug">
                            {subItem.title}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                            {subItem.description}
                          </p>
                        </div>
                        <ChevronRight
                          className="w-4 h-4 text-[#0D4FA8] shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </main>

      <PortalModal selection={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
