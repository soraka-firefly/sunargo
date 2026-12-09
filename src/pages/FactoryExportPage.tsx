import { Award, BadgeCheck, FileCheck2, Leaf, ShieldCheck } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES } from '../data/catalog';
import type { PageId, RfqPrefill } from '../types';

interface FactoryExportPageProps {
  onNavigate: (page: PageId, options?: { rfqPrefill?: RfqPrefill }) => void;
}

const CERTIFICATIONS = [
  {
    id: 'brcgs',
    title: 'BRCGS Food Safety (Grade A)',
    description:
      'Tiêu chuẩn toàn cầu bắt buộc để cung ứng hàng Private Label cho siêu thị Anh và Châu Âu.',
    icon: ShieldCheck,
    iconColor: 'text-primary',
  },
  {
    id: 'fda',
    title: 'US FDA Registered & FSMA',
    description:
      'Mã số cơ sở FDA hợp lệ, hỗ trợ khai báo Prior Notice và kiểm soát FSVP cho nhà nhập khẩu Mỹ.',
    icon: FileCheck2,
    iconColor: 'text-earth-brown',
  },
  {
    id: 'iso-haccp',
    title: 'ISO 22000 & HACCP',
    description:
      'Kiểm soát 100% điểm tới hạn CCP, máy dò kim loại và X-Ray ở công đoạn đóng gói cuối.',
    icon: Award,
    iconColor: 'text-primary',
  },
  {
    id: 'halal-kosher',
    title: 'Halal & Kosher Certified',
    description:
      'Chứng nhận Halal MUI/JAKIM sẵn sàng cho thị trường Trung Đông, Malaysia và Indonesia.',
    icon: BadgeCheck,
    iconColor: 'text-earth-brown',
  },
  {
    id: 'organic',
    title: 'USDA Organic & EU Organic',
    description:
      'Dây chuyền tách biệt cho dòng xoài, dứa, chuối hữu cơ không thuốc bảo vệ thực vật.',
    icon: Leaf,
    iconColor: 'text-primary',
  },
];

export function FactoryExportPage({ onNavigate }: FactoryExportPageProps) {
  return (
    <div>
      {/* Factory Hero Full-Width Background Section */}
      <section className="relative w-full overflow-hidden">
        <ResilientImage
          src={IMAGES.factoryExportLine}
          alt="Dây chuyền sấy thăng hoa và đóng gói tự động chuẩn HACCP tại nhà máy MekongSun Agro Đồng Tháp"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackLabel="Nhà máy MekongSun Agro KCN Sa Đéc"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-[#1E1C0E]/85 via-[#1E1C0E]/65 to-[#1E1C0E]/75 lg:to-[#1E1C0E]/20"
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1E1C0E]/45 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 lg:px-8 lg:py-16 min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)] flex flex-col justify-between gap-8 lg:gap-12">
          <div className="max-w-2xl flex flex-col gap-3 lg:gap-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-[12px] leading-4 font-semibold self-start">
              Năng lực Sản xuất &amp; QC
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] lg:text-[42px] lg:leading-[50px] tracking-[-0.25px] lg:tracking-[-0.5px] font-bold text-white text-balance">
              Nhà máy 18,000 m² tại Vùng nguyên liệu Đồng Tháp
            </h1>
            <p className="text-[14px] leading-[22px] lg:text-[16px] lg:leading-6 text-apricot-cream max-w-prose">
              Thu hoạch và đưa vào dây chuyền chế biến trong vòng 6 giờ, đảm bảo truy xuất nguồn gốc GlobalG.A.P từ nông trại đến cảng xuất khẩu.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:gap-4 max-w-xl">
            <div className="bg-moss-green/95 backdrop-blur-sm text-on-moss-green rounded-xl p-4 lg:p-5 flex flex-col gap-0.5 lg:gap-1">
              <span className="font-headline text-[22px] leading-7 lg:text-[28px] lg:leading-9 font-semibold tabular-nums">
                12 tấn/ngày
              </span>
              <span className="text-[12px] lg:text-[13px] leading-4 font-semibold">
                Công suất sấy thành phẩm
              </span>
            </div>
            <div className="bg-surface-container/95 backdrop-blur-sm border border-outline-variant rounded-xl p-4 lg:p-5 flex flex-col gap-0.5 lg:gap-1">
              <span className="font-headline text-[22px] leading-7 lg:text-[28px] lg:leading-9 font-semibold text-on-surface tabular-nums">
                320+
              </span>
              <span className="text-[12px] lg:text-[13px] leading-4 font-semibold text-on-surface-variant">
                Hecta vùng trồng liên kết
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Export Certifications Grid */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="flex flex-col gap-2 mb-6 lg:mb-8">
          <h2 className="font-headline text-[22px] leading-7 lg:text-[28px] lg:leading-9 font-semibold text-on-surface">
            Chứng nhận An toàn Thực phẩm &amp; Xuất khẩu Quốc tế
          </h2>
          <p className="text-[14px] leading-[22px] text-on-surface-variant">
            Đầy đủ chứng từ kiểm định đáp ứng yêu cầu khắt khe nhất của các chuỗi bán lẻ toàn cầu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
          {CERTIFICATIONS.map((cert) => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.id}
                className="bg-surface-container border border-outline-variant rounded-xl p-5 lg:p-6 flex flex-col gap-2.5"
              >
                <span className={cert.iconColor}>
                  <Icon className="w-7 h-7" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
                  {cert.title}
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {cert.description}
                </p>
              </div>
            );
          })}

          <div className="bg-moss-green text-on-moss-green rounded-xl p-5 lg:p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-[18px] leading-6 font-semibold">
                Hồ sơ Năng lực &amp; Audit
              </h3>
              <p className="text-[14px] leading-[22px]">
                Đặt lịch tham quan nhà máy trực tiếp hoặc kiểm tra Audit trực tuyến qua video.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate('rfq', {
                  rfqPrefill: {
                    productNote: 'Đặt lịch Audit nhà máy & yêu cầu bộ hồ sơ năng lực BRCGS/FDA',
                    includeSamples: false,
                  },
                })
              }
              className="px-4 py-2.5 min-h-[42px] rounded-md bg-primary text-on-primary text-[14px] leading-5 font-semibold self-start hover:bg-earth-brown transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Đặt lịch Audit / Nhận hồ sơ
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
