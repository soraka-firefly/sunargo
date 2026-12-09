import { ResilientImage } from '../components/ResilientImage';
import {
  PRODUCTS,
  TECH_MATRIX_ROWS,
  techCategoryToRfqOption,
} from '../data/catalog';
import type { PageId, RfqPrefill, TechCategory } from '../types';

interface ProductsTechPageProps {
  selectedTech: TechCategory;
  onSelectTech: (tech: TechCategory) => void;
  onNavigate: (page: PageId, options?: { rfqPrefill?: RfqPrefill }) => void;
}

const FILTER_TABS: { id: TechCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả dòng sản phẩm (6)' },
  { id: 'freeze', label: 'Freeze-Dried' },
  { id: 'soft', label: 'Soft-Dried' },
  { id: 'vacuum', label: 'Vacuum-Fried' },
];

const BADGE_CLASSES = {
  freeze: 'bg-primary-container text-on-primary-container',
  soft: 'bg-dried-mango text-on-dried-mango',
  vacuum: 'bg-earth-brown text-on-earth-brown',
};

export function ProductsTechPage({
  selectedTech,
  onSelectTech,
  onNavigate,
}: ProductsTechPageProps) {
  const filteredProducts =
    selectedTech === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.tech === selectedTech);

  return (
    <div>
      {/* Page Title & Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 lg:pt-12 pb-4 lg:pb-6">
        <div className="flex flex-col gap-3 lg:gap-4 max-w-3xl mb-6 lg:mb-8">
          <span className="text-[12px] leading-4 font-semibold text-earth-brown tracking-wide">
            Danh mục xuất khẩu &amp; R&amp;D
          </span>
          <h1 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-bold text-on-surface text-balance">
            Sản phẩm Trái cây Sấy &amp; Ma trận Công nghệ
          </h1>
          <p className="text-[14px] leading-[22px] lg:text-[16px] lg:leading-6 text-on-surface-variant">
            Chọn công nghệ sấy phù hợp với định vị giá, thời hạn bảo quản và khẩu vị thị trường nhập khẩu của bạn.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Lọc theo công nghệ sấy"
          className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-xl lg:rounded-full bg-surface-container-low border border-outline-variant"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = selectedTech === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectTech(tab.id)}
                className={`px-4 lg:px-5 py-2 min-h-[40px] rounded-full text-[13px] lg:text-[14px] leading-5 font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Catalog Modular Grid */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-4 lg:py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <ResilientImage
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  className="w-full h-44 lg:h-48 object-cover"
                  fallbackLabel={product.name}
                />
                <div className="p-5 lg:p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-[12px] leading-4 font-semibold ${BADGE_CLASSES[product.badgeStyle]}`}
                    >
                      {product.techLabel}
                    </span>
                    <span className="text-[12px] leading-4 font-semibold text-on-surface-variant tabular-nums">
                      {product.hsCode}
                    </span>
                  </div>
                  <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
                    {product.name}
                  </h2>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="px-5 lg:px-6 py-4 bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-3">
                <span className="text-[12px] leading-4 font-semibold text-on-surface-variant tabular-nums">
                  {product.moq}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('rfq', {
                      rfqPrefill: {
                        techOption: techCategoryToRfqOption(product.tech),
                        productNote: `Báo giá dòng sản phẩm: ${product.name} (${product.hsCode}, ${product.moq})`,
                        includeSamples: true,
                      },
                    })
                  }
                  className="px-4 py-2 min-h-[40px] rounded-md bg-primary text-on-primary text-[12px] leading-4 font-semibold whitespace-nowrap hover:bg-earth-brown transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Nhận báo giá
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technical Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col gap-2 mb-5 lg:mb-6">
          <h2 className="font-headline text-[22px] leading-7 lg:text-[28px] lg:leading-9 font-semibold text-on-surface">
            Bảng So sánh Thông số 3 Công nghệ Sấy
          </h2>
          <p className="text-[14px] leading-[22px] text-on-surface-variant">
            Dữ liệu tiêu chuẩn từ phòng Lab QA MekongSun Agro phục vụ hồ sơ nhập khẩu.
          </p>
        </div>

        <div className="bg-surface-container border border-outline-variant rounded-xl overflow-x-auto">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-outline-variant">
              <tr>
                <th scope="col" className="px-4 lg:px-6 py-4 text-[12px] leading-4 font-semibold text-on-surface-variant">
                  Tiêu chí kỹ thuật
                </th>
                <th scope="col" className="px-4 lg:px-6 py-4 text-[12px] leading-4 font-semibold text-primary">
                  Freeze-Dried (Sấy thăng hoa)
                </th>
                <th scope="col" className="px-4 lg:px-6 py-4 text-[12px] leading-4 font-semibold text-earth-brown">
                  Soft-Dried (Sấy dẻo lạnh)
                </th>
                <th scope="col" className="px-4 lg:px-6 py-4 text-[12px] leading-4 font-semibold text-on-surface">
                  Vacuum-Fried (Chiên chân không)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {TECH_MATRIX_ROWS.map((row) => (
                <tr key={row.criterion} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-4 lg:px-6 py-4 text-[14px] leading-5 font-semibold text-on-surface">
                    {row.criterion}
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-[14px] leading-[22px] text-on-surface tabular-nums">
                    {row.freeze}
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-[14px] leading-[22px] text-on-surface tabular-nums">
                    {row.soft}
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-[14px] leading-[22px] text-on-surface tabular-nums">
                    {row.vacuum}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
