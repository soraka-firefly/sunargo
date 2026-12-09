import { Factory, FlaskConical, PenTool, Truck } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { PACKAGING_ITEMS } from '../data/catalog';
import type { PageId, RfqPrefill } from '../types';

interface PackagingOemPageProps {
  onNavigate: (page: PageId, options?: { rfqPrefill?: RfqPrefill }) => void;
}

const WORKFLOW_STEPS = [
  {
    id: 'rd',
    title: '1. R&D Công thức',
    mobileTitle: '1. R&D Mẫu',
    description: 'Tùy chỉnh độ ngọt, kích thước lát cắt, phối trộn hạt và gửi mẫu thử trong 7 ngày.',
    mobileSub: '7 ngày ra mẫu',
    icon: FlaskConical,
    iconBoxClass: 'bg-primary-container text-on-primary-container',
    mobileIconClass: 'text-primary',
  },
  {
    id: 'dieline',
    title: '2. Thiết kế & Dieline',
    mobileTitle: '2. Dieline',
    description: 'Cung cấp khuôn bế chuẩn, kiểm tra bảng thành phần dinh dưỡng (Nutrition Facts).',
    mobileSub: 'Chuẩn FDA / EU',
    icon: PenTool,
    iconBoxClass: 'bg-dried-mango text-on-dried-mango',
    mobileIconClass: 'text-earth-brown',
  },
  {
    id: 'qc',
    title: '3. Sản xuất & QC',
    mobileTitle: '3. Đóng gói QC',
    description: 'Đóng gói phòng sạch, dò kim loại X-Ray và kiểm nghiệm vi sinh theo từng lô.',
    mobileSub: 'X-Ray & Vi sinh',
    icon: Factory,
    iconBoxClass: 'bg-moss-green text-on-moss-green',
    mobileIconClass: 'text-primary',
  },
  {
    id: 'fob',
    title: '4. Thông quan FOB/CIF',
    mobileTitle: '4. FOB / CIF',
    description: 'Hoàn thiện C/O, Phytosanitary, Health Certificate và xếp container tại cảng Cát Lái.',
    mobileSub: 'Xuất cảng Cát Lái',
    icon: Truck,
    iconBoxClass: 'bg-earth-brown text-on-earth-brown',
    mobileIconClass: 'text-earth-brown',
  },
];

const PACKAGING_BADGE_CLASSES = {
  primary: 'bg-primary-container text-on-primary-container',
  moss: 'bg-moss-green text-on-moss-green',
  mango: 'bg-dried-mango text-on-dried-mango',
  earth: 'bg-earth-brown text-on-earth-brown',
};

export function PackagingOemPage({ onNavigate }: PackagingOemPageProps) {
  return (
    <div>
      {/* Hero & 4-Step OEM Workflow */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 pb-6 lg:py-12">
        <div className="flex flex-col gap-2 lg:gap-3 max-w-3xl mb-6 lg:mb-10">
          <span className="text-[12px] leading-4 font-semibold text-primary tracking-wide">
            Private Label &amp; Contract Manufacturing
          </span>
          <h1 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-bold text-on-surface text-balance">
            Quy trình Gia công OEM &amp; Trưng bày Bao bì
          </h1>
          <p className="text-[14px] leading-[22px] lg:text-[16px] lg:leading-6 text-on-surface-variant">
            Từ tùy biến công thức R&amp;D đến in ấn bao bì đa ngôn ngữ đạt chuẩn ghi nhãn FDA, EFSA và JAS.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 items-stretch">
          {WORKFLOW_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="bg-surface-container border border-outline-variant rounded-xl p-4 lg:p-6 flex flex-col gap-2 lg:gap-3"
              >
                <span
                  className={`hidden lg:flex w-10 h-10 rounded-md items-center justify-center ${step.iconBoxClass}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className={`lg:hidden ${step.mobileIconClass}`}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="font-headline text-[16px] leading-6 lg:text-[18px] lg:leading-6 font-semibold text-on-surface">
                  <span className="hidden lg:inline">{step.title}</span>
                  <span className="lg:hidden">{step.mobileTitle}</span>
                </h2>
                <p className="hidden lg:block text-[14px] leading-[22px] text-on-surface-variant">
                  {step.description}
                </p>
                <span className="lg:hidden text-[12px] leading-4 font-semibold text-on-surface-variant">
                  {step.mobileSub}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modular Packaging Showcase */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-4 lg:py-8">
        <div className="flex items-center justify-between mb-4 lg:hidden">
          <h2 className="font-headline text-[22px] leading-7 font-semibold text-on-surface">
            Mẫu Bao bì Trưng bày
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-stretch">
          {PACKAGING_ITEMS.map((pkg) => (
            <article
              key={pkg.id}
              className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col sm:grid sm:grid-cols-12"
            >
              <ResilientImage
                src={pkg.imageUrl}
                alt={pkg.imageAlt}
                className="sm:col-span-5 w-full h-44 sm:h-full sm:min-h-[256px] object-cover"
                fallbackLabel={pkg.title}
              />
              <div className="sm:col-span-7 p-5 lg:p-6 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-[12px] leading-4 font-semibold self-start ${PACKAGING_BADGE_CLASSES[pkg.badgeVariant]}`}
                  >
                    {pkg.badgeLabel}
                  </span>
                  <h3 className="font-headline text-[18px] leading-6 lg:text-[22px] lg:leading-7 font-semibold text-on-surface">
                    {pkg.title}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {pkg.detailDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant flex items-end justify-between gap-3">
                  <div className="grid grid-cols-2 gap-4 flex-1">
                    <div>
                      <span className="text-[12px] leading-4 font-semibold text-on-surface-variant">
                        Trọng lượng tịnh
                      </span>
                      <p className="text-[15px] lg:text-[16px] leading-6 font-semibold text-on-surface tabular-nums">
                        {pkg.netWeight}
                      </p>
                    </div>
                    <div>
                      <span className="text-[12px] leading-4 font-semibold text-on-surface-variant">
                        {pkg.moqLabel}
                      </span>
                      <p className="text-[15px] lg:text-[16px] leading-6 font-semibold text-on-surface tabular-nums">
                        {pkg.moqValue}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('rfq', {
                        rfqPrefill: {
                          packagingOption: pkg.rfqOption,
                          productNote: `Yêu cầu khuôn bế Dieline & báo giá bao bì: ${pkg.title}`,
                        },
                      })
                    }
                    className="px-4 py-2 min-h-[40px] rounded-md bg-primary text-on-primary text-[12px] leading-4 font-semibold whitespace-nowrap shrink-0 hover:bg-earth-brown transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Yêu cầu Dieline
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
