import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { FactoryExportPage } from './pages/FactoryExportPage';
import { HomePage } from './pages/HomePage';
import { PackagingOemPage } from './pages/PackagingOemPage';
import { ProductsTechPage } from './pages/ProductsTechPage';
import { RfqContactPage } from './pages/RfqContactPage';
import type { PageId, RfqPrefill, RfqSubmission, TechCategory } from './types';

const RFQ_STORAGE_KEY = 'mekongsun_rfq_submissions_v1';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'MekongSun Agro OEM — Nhà máy Nông sản & Trái cây Sấy khô Xuất khẩu',
  products: 'Sản phẩm & So sánh Công nghệ Sấy — MekongSun Agro OEM',
  packaging: 'Gia công OEM & Mẫu Bao bì — MekongSun Agro OEM',
  factory: 'Năng lực Nhà máy & Chứng nhận Xuất khẩu — MekongSun Agro OEM',
  rfq: 'Yêu cầu Báo giá & Mẫu thử OEM — MekongSun Agro OEM',
};

function readInitialSubmissions(): RfqSubmission[] {
  try {
    const raw = window.localStorage.getItem(RFQ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedTech, setSelectedTech] = useState<TechCategory>('all');
  const [rfqPrefill, setRfqPrefill] = useState<RfqPrefill | null>(null);
  const [submissions, setSubmissions] = useState<RfqSubmission[]>(readInitialSubmissions);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const handleNavigate = (
    page: PageId,
    options?: { techFilter?: TechCategory; rfqPrefill?: RfqPrefill }
  ) => {
    if (options?.techFilter) {
      setSelectedTech(options.techFilter);
    }
    if (options?.rfqPrefill) {
      setRfqPrefill(options.rfqPrefill);
    } else if (page !== 'rfq') {
      setRfqPrefill(null);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitRfq = (submission: RfqSubmission) => {
    setSubmissions((prev) => {
      const updated = [submission, ...prev];
      try {
        window.localStorage.setItem(RFQ_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-apricot-cream text-on-surface">
      <Header activePage={activePage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'products' && (
          <ProductsTechPage
            selectedTech={selectedTech}
            onSelectTech={setSelectedTech}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'packaging' && <PackagingOemPage onNavigate={handleNavigate} />}
        {activePage === 'factory' && <FactoryExportPage onNavigate={handleNavigate} />}
        {activePage === 'rfq' && (
          <RfqContactPage
            prefill={rfqPrefill}
            submissions={submissions}
            onSubmitRfq={handleSubmitRfq}
          />
        )}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}
