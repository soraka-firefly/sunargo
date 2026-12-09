import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-earth-brown text-on-earth-brown mt-10 lg:mt-12">
      {/* Desktop Footer */}
      <div className="hidden lg:grid max-w-7xl mx-auto px-8 py-12 grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <span className="font-headline text-[18px] leading-6 font-semibold">
            MekongSun Agro OEM
          </span>
          <p className="text-[14px] leading-[22px] text-secondary-container">
            Nhà máy chế biến nông sản &amp; gia công trái cây sấy khô xuất khẩu đạt chuẩn BRCGS, FDA, ISO 22000 &amp; Halal.
          </p>
        </div>

        <div className="flex flex-col gap-2 items-start">
          <span className="font-label text-[14px] leading-5 font-semibold">Danh mục</span>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="text-[14px] leading-[22px] text-secondary-container hover:text-on-earth-brown hover:underline text-left cursor-pointer"
          >
            Sản phẩm &amp; Công nghệ sấy
          </button>
          <button
            type="button"
            onClick={() => onNavigate('packaging')}
            className="text-[14px] leading-[22px] text-secondary-container hover:text-on-earth-brown hover:underline text-left cursor-pointer"
          >
            Gia công &amp; Bao bì OEM
          </button>
          <button
            type="button"
            onClick={() => onNavigate('factory')}
            className="text-[14px] leading-[22px] text-secondary-container hover:text-on-earth-brown hover:underline text-left cursor-pointer"
          >
            Năng lực &amp; Chứng nhận
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-[14px] leading-5 font-semibold">Thị trường xuất khẩu</span>
          <span className="text-[14px] leading-[22px] text-secondary-container">
            Bắc Mỹ (FDA Prior Notice)
          </span>
          <span className="text-[14px] leading-[22px] text-secondary-container">
            Liên minh Châu Âu (EUR.1)
          </span>
          <span className="text-[14px] leading-[22px] text-secondary-container">
            Nhật Bản, Hàn Quốc &amp; Trung Đông
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-[14px] leading-5 font-semibold">Liên hệ Xuất khẩu</span>
          <span className="text-[14px] leading-[22px] text-secondary-container">
            KCN Sa Đéc, Đồng Tháp, Việt Nam
          </span>
          <a
            href="mailto:export@mekongsunagro.vn"
            className="text-[14px] leading-[22px] text-secondary-container hover:text-on-earth-brown tabular-nums"
          >
            export@mekongsunagro.vn
          </a>
          <a
            href="tel:+842773869988"
            className="text-[14px] leading-[22px] text-secondary-container hover:text-on-earth-brown tabular-nums"
          >
            +84 277 386 9988
          </a>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="lg:hidden px-4 py-8 flex flex-col gap-4">
        <span className="font-headline text-[18px] leading-6 font-semibold">
          MekongSun Agro OEM
        </span>
        <p className="text-[14px] leading-[22px] text-secondary-container">
          KCN Sa Đéc, Đồng Tháp · export@mekongsunagro.vn
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] leading-4 font-semibold text-secondary-container">
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-on-earth-brown cursor-pointer">
            Trang chủ
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" onClick={() => onNavigate('products')} className="hover:text-on-earth-brown cursor-pointer">
            Sản phẩm
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" onClick={() => onNavigate('packaging')} className="hover:text-on-earth-brown cursor-pointer">
            Bao bì OEM
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" onClick={() => onNavigate('factory')} className="hover:text-on-earth-brown cursor-pointer">
            Nhà máy
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" onClick={() => onNavigate('rfq')} className="hover:text-on-earth-brown cursor-pointer">
            Báo giá
          </button>
        </div>
      </div>
    </footer>
  );
}
