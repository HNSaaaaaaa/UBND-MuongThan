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
    <div className="relative isolate min-h-screen w-full overflow-x-hidden flex flex-col items-center">
      <BackgroundScene />

      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-10 pb-12 sm:px-8 sm:pt-16">
        <header className="@container mx-auto flex w-full items-center justify-center gap-2 sm:gap-6">
          <img
            src="/assets/muong-than-logo.png"
            alt="Biểu trưng xã Mường Than"
            className="portal-logo size-[min(19cqw,216px)] shrink-0 rounded-full object-cover"
          />
          <h1 className="hero-portal-title text-center text-[min(8.6cqw,8.625rem)] leading-none font-extrabold tracking-tight whitespace-nowrap">
            XÃ MƯỜNG THAN
          </h1>
        </header>

        <nav
          aria-label="Danh mục dịch vụ xã Mường Than"
          className="mt-8 grid w-full grid-cols-2 items-start gap-2.5 sm:mt-12 sm:gap-5"
        >
          {[0, 1].map((column) => (
            <div key={column} className="grid min-w-0 gap-2.5 sm:gap-5">
              {PORTAL_MENU_ITEMS.filter((_, index) => index % 2 === column).map((item) => {
                const cardClassName = 'flex min-h-20 w-full items-center justify-between gap-2 rounded-xl border border-portal-yellow bg-portal-red px-3 py-3 text-left text-portal-yellow shadow-lg transition-colors hover:bg-portal-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portal-yellow sm:min-h-24 sm:px-6';
                const labelClassName = 'min-w-0 wrap-anywhere text-lg font-bold leading-snug sm:text-2xl';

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
                  <div key={item.id} className="min-w-0">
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
                          className={`w-[18px] h-[18px] stroke-[2.2] shrink-0 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      )}

                      {item.kind === 'gallery' && (
                        <ImageIcon
                          className="w-[17px] h-[17px] stroke-[2] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {isExpanded && item.links && (
                      <div className="party-services">
                        {item.links.map((link) => (
                          <a key={link.title} href={link.href}>{link.title}</a>
                        ))}
                        {item.linkGroup && (
                          <details>
                            <summary>{item.linkGroup.title}</summary>
                            <div className="party-services">
                              {item.linkGroup.links.map((link) => (
                                <a key={link.title} href={link.href}>
                                  {link.title}
                                  <small>{link.description}</small>
                                </a>
                              ))}
                            </div>
                          </details>
                        )}
                      </div>
                    )}
                    {isExpanded && item.subItems && (
                      <div className="mt-1.5 rounded-[10px] bg-portal-red-dark shadow-lg border border-portal-yellow/75 divide-y divide-portal-yellow/30 overflow-hidden">
                        {item.subItems.map((subItem) => (
                          <button
                            key={subItem.id}
                            type="button"
                            onClick={() => handleSubItemClick(item, subItem)}
                            className="w-full px-2.5 py-3 text-left hover:bg-portal-red sm:px-5 transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:bg-portal-red"
                          >
                            <div className="min-w-0">
                              <p className="text-lg sm:text-[1.3125rem] font-bold text-portal-yellow leading-snug">
                                {subItem.title}
                              </p>
                              <p className="text-lg text-[#f9dca3] mt-0.5 line-clamp-1">
                                {subItem.description}
                              </p>
                            </div>
                            <ChevronRight
                              className="w-4 h-4 text-portal-yellow shrink-0"
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </nav>
      </main>

      <PortalModal selection={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
