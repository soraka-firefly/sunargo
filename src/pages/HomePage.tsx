import { ArrowRight, BadgeCheck, Package } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES, PACKAGING_ITEMS, TECH_SUMMARIES } from '../data/catalog';
import type { PageId, RfqPrefill, TechCategory } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, options?: { techFilter?: TechCategory; rfqPrefill?: RfqPrefill }) => void;
}

const BADGE_CLASSES = {
  freeze: 'bg-primary-container text-on-primary-container',
  soft: 'bg-dried-mango text-on-dried-mango',
  vacuum: 'bg-earth-brown text-on-earth-brown',
};

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredPackaging = PACKAGING_ITEMS.slice(0, 3);

  return (
    <div>
      {/* Hero Full-Width Background Section */}
      <section className="relative w-full overflow-hidden">
        <ResilientImage
          src={IMAGES.heroBg}
          alt="Trái cây sấy MekongSun Agro gồm xoài sấy dẻo, thanh long sấy thăng hoa và mít sấy giòn trên nền vườn cây ăn trái Đồng bằng sông Cửu Long lúc hoàng hôn"
          className="absolute inset-0 w-full h-full object-cover object-right lg:object-center"
          fallbackLabel="MekongSun Agro OEM — Đồng bằng sông Cửu Long"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-[#1E1C0E]/80 via-[#1E1C0E]/55 to-[#1E1C0E]/65 lg:to-[#1E1C0E]/15"
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1E1C0E]/50 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 lg:px-8 lg:py-16 min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)] flex flex-col justify-between gap-8 lg:gap-12">
          <div className="max-w-2xl flex flex-col gap-4 lg:gap-6">
            <div className="flex flex-wrap items-center gap-2 lg:gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-[12px] leading-4 font-semibold">
                <BadgeCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>BRCGS • FDA • ISO 22000</span>
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-dried-mango text-on-dried-mango text-[12px] leading-4 font-semibold">
                MOQ chỉ từ 500 kg
              </span>
            </div>

            <h1 className="font-headline text-[32px] leading-[38px] lg:text-[48px] lg:leading-[56px] tracking-[-0.5px] lg:tracking-[-0.75px] font-bold text-white text-balance">
              Gia công Trái cây Sấy &amp; Snack Lành mạnh Chuẩn Xuất khẩu
            </h1>

            <p className="text-[14px] leading-[22px] lg:text-[16px] lg:leading-6 text-apricot-cream max-w-prose">
              Giải pháp OEM/ODM trọn gói từ nguồn nông sản Đồng bằng sông Cửu Long đến bao bì thương hiệu riêng sẵn sàng lên kệ siêu thị Mỹ, EU, Nhật Bản và Hàn Quốc.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 lg:gap-4 pt-2">
              <button
                type="button"
                onClick={() =>
                  onNavigate('rfq', {
                    rfqPrefill: {
                      includeSamples: true,
                      productNote: 'Đặt bộ mẫu thử R&D 6 vị trái cây sấy & mẫu bao bì OEM',
                    },
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-dried-mango text-on-dried-mango text-[14px] leading-5 font-semibold whitespace-nowrap hover:bg-secondary-container transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Package className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Đặt bộ mẫu thử R&amp;D</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('packaging')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white/15 backdrop-blur-md border border-white/30 text-white text-[14px] leading-5 font-semibold whitespace-nowrap hover:bg-white/25 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Xem 12+ mẫu bao bì OEM</span>
              </button>
            </div>
          </div>

          {/* Hero KPI Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 max-w-2xl">
            <div className="bg-moss-green/95 backdrop-blur-sm text-on-moss-green rounded-xl p-4 lg:p-5 flex flex-col gap-0.5 lg:gap-1">
              <span className="font-headline text-[22px] leading-7 lg:text-[28px] lg:leading-9 font-semibold tabular-nums">
                4,200+
              </span>
              <span className="text-[12px] leading-4 font-semibold">Tấn / năm</span>
            </div>
            <div className="hidden lg:flex bg-surface-container/95 backdrop-blur-sm border border-outline-variant rounded-xl p-5 flex-col gap-1">
              <span className="font-headline text-[28px] leading-9 font-semibold text-on-surface tabular-nums">
                28
              </span>
              <span className="text-[12px] leading-4 font-semibold text-on-surface-variant">
                Quốc gia đối tác
              </span>
            </div>
            <div className="bg-earth-brown/95 backdrop-blur-sm text-on-earth-brown rounded-xl p-4 lg:p-5 flex flex-col gap-0.5 lg:gap-1">
              <span className="font-headline text-[22px] leading-7 lg:text-[28px] lg:leading-9 font-semibold tabular-nums">
                14 ngày
              </span>
              <span className="text-[12px] leading-4 font-semibold">Ra mẫu &amp; bao bì</span>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Drying Technology Comparison Module */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 lg:mb-8">
          <div className="flex flex-col gap-1.5 lg:gap-2">
            <span className="text-[12px] leading-4 font-semibold text-earth-brown tracking-wide">
              So sánh công nghệ chế biến
            </span>
            <h2 className="font-headline text-[22px] leading-7 lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-bold text-on-surface text-balance">
              Freeze-Dried vs. Soft-Dried vs. Vacuum-Fried
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products', { techFilter: 'all' })}
            className="inline-flex items-center gap-2 text-[14px] leading-5 font-semibold text-primary hover:text-earth-brown transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <span>Xem bảng thông số chi tiết</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
          {TECH_SUMMARIES.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col hover:border-primary/60 transition-colors duration-150"
            >
              <ResilientImage
                src={item.imageUrl}
                alt={item.imageAlt}
                className="w-full h-44 lg:h-52 object-cover"
                fallbackLabel={item.title}
              />
              <div className="p-5 lg:p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-[12px] leading-4 font-semibold ${BADGE_CLASSES[item.badgeVariant]}`}
                    >
                      {item.badgeLabel}
                    </span>
                    <span className="text-[12px] leading-4 font-semibold text-on-surface-variant tabular-nums">
                      {item.moisture}
                    </span>
                  </div>
                  <h3 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
                  <div className="grid grid-cols-2 gap-4 flex-1">
                    <div className="flex flex-col">
                      <span className="text-[12px] leading-4 font-semibold text-on-surface-variant">
                        Hạn dùng
                      </span>
                      <span className="text-[16px] leading-6 font-semibold text-on-surface tabular-nums">
                        {item.shelfLife}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[12px] leading-4 font-semibold text-on-surface-variant">
                        Thị trường chính
                      </span>
                      <span className="text-[16px] leading-6 font-semibold text-on-surface">
                        {item.markets}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', { techFilter: item.id })}
                    aria-label={`Xem sản phẩm ${item.badgeLabel}`}
                    className="w-9 h-9 rounded-md bg-surface-container-low text-primary hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors duration-150 shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* OEM Packaging Showcase Module */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-4 lg:py-12">
        <div className="bg-surface-container-low border border-outline-variant rounded-xl p-5 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 lg:mb-8">
            <div className="flex flex-col gap-1.5 lg:gap-2">
              <span className="text-[12px] leading-4 font-semibold text-primary tracking-wide">
                Trưng bày mẫu bao bì OEM
              </span>
              <h2 className="font-headline text-[22px] leading-7 lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-bold text-on-surface text-balance">
                Giải pháp Đóng gói Thương hiệu Riêng
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('packaging')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-moss-green text-on-moss-green text-[14px] leading-5 font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
            >
              <Package className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Tất cả quy cách bao bì</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
            {featuredPackaging.map((pkg) => (
              <article
                key={pkg.id}
                className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <ResilientImage
                    src={pkg.imageUrl}
                    alt={pkg.imageAlt}
                    className="w-full h-48 lg:h-56 object-cover"
                    fallbackLabel={pkg.title}
                  />
                  <div className="p-5 lg:p-6 flex flex-col gap-2">
                    <span
                      className={`text-[12px] leading-4 font-semibold ${
                        pkg.badgeVariant === 'mango'
                          ? 'text-on-dried-mango bg-dried-mango px-2.5 py-0.5 rounded-full self-start'
                          : pkg.badgeVariant === 'moss'
                          ? 'text-earth-brown'
                          : 'text-primary'
                      }`}
                    >
                      {pkg.homeKicker}
                    </span>
                    <h3 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
                      {pkg.shortTitle}
                    </h3>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      {pkg.homeDescription}
                    </p>
                  </div>
                </div>
                <div className="px-5 lg:px-6 pb-5 pt-3 border-t border-outline-variant/60 flex items-center justify-between gap-3">
                  <span className="text-[12px] leading-4 font-semibold text-on-surface-variant tabular-nums">
                    {pkg.moqValue}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('rfq', {
                        rfqPrefill: {
                          packagingOption: pkg.rfqOption,
                          productNote: `Quan tâm quy cách bao bì: ${pkg.shortTitle}`,
                        },
                      })
                    }
                    className="text-[13px] leading-5 font-semibold text-primary hover:text-earth-brown transition-colors cursor-pointer"
                  >
                    Yêu cầu báo giá →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-6 lg:py-12">
        <div className="bg-primary text-on-primary rounded-xl p-6 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-[22px] leading-7 lg:text-[28px] lg:leading-9 font-semibold text-balance">
              Sẵn sàng phát triển dòng Snack mang thương hiệu của bạn?
            </h2>
            <p className="text-[14px] leading-[22px] lg:text-[16px] lg:leading-6 text-primary-container">
              Nhận báo giá FOB/CIF chi tiết và bộ mẫu thử 6 vị trái cây sấy miễn phí trong 48 giờ.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigate('rfq', {
                rfqPrefill: { includeSamples: true },
              })
            }
            className="shrink-0 px-7 py-3.5 lg:py-4 rounded-md bg-dried-mango text-on-dried-mango text-[14px] leading-5 font-semibold hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Gửi yêu cầu báo giá ngay
          </button>
        </div>
      </section>
    </div>
  );
}
