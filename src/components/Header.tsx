import { useState } from 'react';
import { Leaf, Menu, X } from 'lucide-react';
import type { PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string; mobileLabel: string }[] = [
  { id: 'home', label: 'Trang chủ', mobileLabel: 'Trang chủ OEM' },
  { id: 'products', label: 'Sản phẩm & Công nghệ', mobileLabel: 'Sản phẩm & Công nghệ sấy' },
  { id: 'packaging', label: 'Bao bì OEM', mobileLabel: 'Gia công & Bao bì OEM' },
  { id: 'factory', label: 'Nhà máy & Xuất khẩu', mobileLabel: 'Nhà máy & Chứng nhận' },
  { id: 'rfq', label: 'Liên hệ', mobileLabel: 'Liên hệ' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-30 bg-apricot-cream/95 backdrop-blur-sm border-b border-outline-variant">
      {/* Desktop Top Bar */}
      <div className="hidden lg:flex max-w-7xl mx-auto px-8 h-20 items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 shrink-0 text-left rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        >
          <span className="w-10 h-10 rounded-md bg-moss-green text-on-moss-green flex items-center justify-center shrink-0">
            <Leaf className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-headline text-[18px] leading-6 font-semibold text-on-surface whitespace-nowrap shrink-0">
            MekongSun Agro
          </span>
        </button>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-2 text-[14px] leading-5 font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
                  isActive
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-on-surface-variant hover:text-on-surface border-b-2 border-transparent hover:border-outline-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleNav('rfq')}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-primary text-on-primary text-[14px] leading-5 font-semibold whitespace-nowrap shrink-0 hover:bg-earth-brown transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-apricot-cream"
          >
            Yêu cầu báo giá OEM
          </button>
        </div>
      </div>

      {/* Mobile Top Bar (< lg) */}
      <div className="lg:hidden px-4 h-16 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        >
          <span className="w-9 h-9 rounded-md bg-moss-green text-on-moss-green flex items-center justify-center shrink-0">
            <Leaf className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-headline text-[18px] leading-6 font-semibold text-on-surface whitespace-nowrap shrink-0">
            MekongSun
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('rfq')}
            className="px-3.5 py-2 min-h-[40px] rounded-md bg-primary text-on-primary text-[12px] leading-4 font-semibold whitespace-nowrap shrink-0 hover:bg-earth-brown transition-colors cursor-pointer"
          >
            Báo giá OEM
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="w-11 h-11 rounded-md bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="lg:hidden px-4 py-3 flex flex-col gap-1 bg-surface-container border-t border-outline-variant"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left py-2.5 px-3 min-h-[44px] rounded-md text-[14px] leading-5 font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-primary-container/50 text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`}
              >
                {item.mobileLabel}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
