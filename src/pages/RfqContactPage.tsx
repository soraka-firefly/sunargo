import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { PACKAGING_RFQ_OPTIONS, TECH_RFQ_OPTIONS } from '../data/catalog';
import type { RfqPrefill, RfqSubmission } from '../types';

interface RfqContactPageProps {
  prefill: RfqPrefill | null;
  submissions: RfqSubmission[];
  onSubmitRfq: (submission: RfqSubmission) => void;
}

interface FormErrors {
  companyName?: string;
  email?: string;
}

export function RfqContactPage({
  prefill,
  submissions,
  onSubmitRfq,
}: RfqContactPageProps) {
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [techOption, setTechOption] = useState(TECH_RFQ_OPTIONS[0]);
  const [packagingOption, setPackagingOption] = useState(PACKAGING_RFQ_OPTIONS[0]);
  const [quantity, setQuantity] = useState('');
  const [incoterms, setIncoterms] = useState('');
  const [note, setNote] = useState('');
  const [includeSamples, setIncludeSamples] = useState(true);
  const [errors, setErrors] = useState<FormErrors>({});
  const [latestSubmitted, setLatestSubmitted] = useState<RfqSubmission | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.techOption && TECH_RFQ_OPTIONS.includes(prefill.techOption)) {
      setTechOption(prefill.techOption);
    }
    if (prefill.packagingOption && PACKAGING_RFQ_OPTIONS.includes(prefill.packagingOption)) {
      setPackagingOption(prefill.packagingOption);
    }
    if (prefill.productNote !== undefined) {
      setNote(prefill.productNote);
    }
    if (prefill.includeSamples !== undefined) {
      setIncludeSamples(prefill.includeSamples);
    }
    setLatestSubmitted(null);
  }, [prefill]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!companyName.trim()) {
      nextErrors.companyName = 'Vui lòng nhập tên công ty hoặc thương hiệu.';
    }
    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Vui lòng nhập email doanh nghiệp.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Địa chỉ email chưa đúng định dạng.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const newSubmission: RfqSubmission = {
      id: `RFQ-${Math.floor(100000 + Math.random() * 900000)}`,
      companyName: companyName.trim(),
      email: email.trim(),
      techOption,
      packagingOption,
      quantity: quantity.trim() || 'Thỏa thuận theo MOQ chuẩn',
      incoterms: incoterms.trim() || 'FOB Cát Lái',
      note: note.trim(),
      includeSamples,
      submittedAt: new Date().toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
    };

    onSubmitRfq(newSubmission);
    setLatestSubmitted(newSubmission);
  };

  const handleResetForm = () => {
    setLatestSubmitted(null);
    setCompanyName('');
    setEmail('');
    setQuantity('');
    setIncoterms('');
    setNote('');
    setErrors({});
  };

  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-8 py-6 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left B2B RFQ Form */}
        <div className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-xl p-5 lg:p-10 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] leading-4 font-semibold text-primary tracking-wide">
              B2B Export RFQ
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] lg:tracking-[-0.5px] font-bold text-on-surface text-balance">
              Yêu cầu Báo giá FOB/CIF &amp; Bộ Mẫu thử
            </h1>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Điền thông số dự kiến để đội ngũ kinh doanh xuất khẩu phản hồi bảng giá chi tiết trong 24 giờ.
            </p>
          </div>

          {latestSubmitted ? (
            <div
              role="status"
              className="rounded-xl bg-surface-container-low border border-primary/30 p-6 flex flex-col gap-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
                    Đã ghi nhận yêu cầu báo giá {latestSubmitted.id}
                  </h2>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    Bộ phận Xuất khẩu MekongSun Agro sẽ gửi bảng giá FOB/CIF tới{' '}
                    <strong className="text-on-surface">{latestSubmitted.email}</strong> trong vòng 24 giờ làm việc.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-outline-variant text-[13px] leading-5">
                <div>
                  <span className="text-on-surface-variant block">Doanh nghiệp</span>
                  <span className="font-semibold text-on-surface">{latestSubmitted.companyName}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block">Công nghệ sấy</span>
                  <span className="font-semibold text-on-surface">{latestSubmitted.techOption}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block">Bao bì OEM</span>
                  <span className="font-semibold text-on-surface">{latestSubmitted.packagingOption}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block">Sản lượng · Incoterms</span>
                  <span className="font-semibold text-on-surface tabular-nums">
                    {latestSubmitted.quantity} · {latestSubmitted.incoterms}
                  </span>
                </div>
                {latestSubmitted.includeSamples && (
                  <div className="sm:col-span-2 text-primary font-semibold">
                    Đã đăng ký nhận bộ mẫu thử 6 vị trái cây sấy &amp; túi Kraft qua DHL/FedEx
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleResetForm}
                className="inline-flex items-center justify-center gap-2 self-start px-4 py-2.5 rounded-md bg-primary text-on-primary text-[13px] leading-5 font-semibold hover:bg-earth-brown transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Gửi yêu cầu báo giá khác</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 lg:gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] leading-4 font-semibold text-on-surface">
                    Tên công ty / Thương hiệu *
                  </span>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: undefined }));
                    }}
                    placeholder="Ví dụ: Pacific Healthy Foods"
                    aria-invalid={Boolean(errors.companyName)}
                    className="w-full px-4 py-3 rounded-md bg-surface-container border border-outline-variant text-[14px] leading-[22px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                  {errors.companyName && (
                    <span className="text-[12px] leading-4 font-semibold text-error">
                      {errors.companyName}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] leading-4 font-semibold text-on-surface">
                    Email doanh nghiệp *
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="buyer@company.com"
                      inputMode="email"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full pl-10 pr-4 py-3 rounded-md bg-surface-container border border-outline-variant text-[14px] leading-[22px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  {errors.email && (
                    <span className="text-[12px] leading-4 font-semibold text-error">
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] leading-4 font-semibold text-on-surface">
                    Công nghệ sấy quan tâm
                  </span>
                  <select
                    value={techOption}
                    onChange={(e) => setTechOption(e.target.value)}
                    className="w-full px-4 py-3 rounded-md bg-surface-container border border-outline-variant text-[14px] leading-[22px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    {TECH_RFQ_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] leading-4 font-semibold text-on-surface">
                    Quy cách bao bì OEM
                  </span>
                  <select
                    value={packagingOption}
                    onChange={(e) => setPackagingOption(e.target.value)}
                    className="w-full px-4 py-3 rounded-md bg-surface-container border border-outline-variant text-[14px] leading-[22px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    {PACKAGING_RFQ_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] leading-4 font-semibold text-on-surface">
                    Sản lượng dự kiến / lô
                  </span>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Ví dụ: 1,000 kg hoặc 1 Container 20ft"
                    className="w-full px-4 py-3 rounded-md bg-surface-container border border-outline-variant text-[14px] leading-[22px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] leading-4 font-semibold text-on-surface">
                    Cảng đích / Điều kiện Incoterms
                  </span>
                  <input
                    type="text"
                    value={incoterms}
                    onChange={(e) => setIncoterms(e.target.value)}
                    placeholder="Ví dụ: CIF Los Angeles / FOB Cát Lái"
                    className="w-full px-4 py-3 rounded-md bg-surface-container border border-outline-variant text-[14px] leading-[22px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>

              {note && (
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] leading-4 font-semibold text-on-surface">
                    Ghi chú sản phẩm / Yêu cầu cụ thể
                  </span>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full px-4 py-3 rounded-md bg-surface-container-low border border-outline-variant text-[14px] leading-[22px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>
              )}

              <label className="flex items-center gap-3 p-3.5 lg:p-4 rounded-lg bg-surface-container-low border border-outline-variant cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSamples}
                  onChange={(e) => setIncludeSamples(e.target.checked)}
                  className="w-4 h-4 rounded border-outline text-primary focus:ring-primary shrink-0"
                />
                <span className="text-[14px] leading-[22px] text-on-surface">
                  Gửi kèm bộ mẫu thử 6 vị trái cây sấy &amp; mẫu túi Kraft qua DHL/FedEx
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3.5 min-h-[48px] rounded-md bg-primary text-on-primary text-[14px] leading-5 font-semibold hover:bg-earth-brown transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Gửi yêu cầu báo giá &amp; đặt mẫu
              </button>
            </form>
          )}

          {submissions.length > 0 && (
            <div className="pt-4 border-t border-outline-variant flex flex-col gap-3">
              <span className="text-[12px] leading-4 font-semibold text-on-surface-variant">
                Lịch sử yêu cầu báo giá đã gửi ({submissions.length})
              </span>
              <div className="flex flex-col gap-2">
                {submissions.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-lg bg-surface-container-low border border-outline-variant flex flex-wrap items-center justify-between gap-2 text-[13px] leading-5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-primary tabular-nums">{item.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-on-surface">{item.companyName}</span>
                    </div>
                    <span className="text-on-surface-variant tabular-nums">{item.submittedAt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Export Desk Info */}
        <div className="lg:col-span-5 flex flex-col gap-4 lg:gap-6">
          <div className="bg-moss-green text-on-moss-green rounded-xl p-6 lg:p-8 flex flex-col gap-4">
            <h2 className="font-headline text-[18px] leading-6 lg:text-[22px] lg:leading-7 font-semibold">
              Phòng Kinh doanh Xuất khẩu
            </h2>
            <p className="text-[14px] leading-[22px]">
              Hỗ trợ tư vấn trực tiếp bằng Tiếng Việt, Tiếng Anh, Tiếng Nhật và Tiếng Hàn.
            </p>
            <div className="flex flex-col gap-3 pt-1">
              <a
                href="tel:+842773869988"
                className="flex items-center gap-3 hover:underline"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-[16px] leading-6 font-semibold tabular-nums">
                  +84 277 386 9988
                </span>
              </a>
              <a
                href="mailto:export@mekongsunagro.vn"
                className="flex items-center gap-3 hover:underline"
              >
                <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-[16px] leading-6 font-semibold">
                  export@mekongsunagro.vn
                </span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-[14px] leading-[22px]">
                  Lô B4, KCN Sa Đéc, TP. Sa Đéc, Đồng Tháp
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-xl p-6 lg:p-8 flex flex-col gap-4">
            <h3 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
              Cam kết Tiến độ OEM
            </h3>
            <ul className="flex flex-col gap-3 text-[14px] leading-[22px] text-on-surface-variant">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Báo giá FOB/CIF chi tiết trong 24 giờ</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Gửi mẫu thử R&amp;D quốc tế trong 5–7 ngày</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Thời gian sản xuất lô đầu tiên: 21–28 ngày</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
