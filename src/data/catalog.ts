import type { PackagingItem, ProductItem, TechCategory, TechComparisonSummary } from '../types';

export const IMAGES = {
  heroBg: '/assets/aistudio/Khay_tr_i_c_y_s_y_b_n_d_ng_s_ng_l_c_ho_ng_h_n_2ddb5e1c.png',
  techFreezeDried:
    'https://lh3.googleusercontent.com/aida/ALJJyrCZakOpgqcpcYfpby_Qftt__KNYaTJtXa0MAEy2HD8nsgavkhq2-fRAhjNWaWM_u4DEWb5NniSOSWHy4HEfRS2LmKDp4nuz2Dk6i6ZL3Vm4Zgg1U1vxWZfEyRj6uytJ0GuTBAY7tpbDkPgDWG8jIwHWPEpbsKFPpnuTt8Cizo57RUYgMXkLpYcE7fwzGj28lWD4MHmj8QP4cyhC3pvLj0TdXCnlTObDCovHczEWUNelau6_xJVVYs8blzakew',
  techSoftDried:
    'https://lh3.googleusercontent.com/aida/ALJJyrBSAfUV26yqhZFBBWLyc8hH3ad1rb8BChFtLqEwnRs05MPwcNrgMbWTIKJjYkasfkUJheFtozzFIQW_uVc-n2cbBim6zvy6ygxONEZmB_tzbmCchrl1RGMgEb3KIYP9woWU1fR50-PwGJl62BsIQnOH0vpZYpYDq2o7v-zfiBibpF6hWPqsldtFWV4FfVDKLGio1upxk8K3sGWqVQQZbAmTNPg476Eic4wNSawvyydlBvtVBAsgJf4mq1g',
  techVacuumFried:
    'https://lh3.googleusercontent.com/aida/ALJJyrA91HopAU9Val3c_lEjMza4KjQl9P5gjx-Jv53ZlVu5F69FL7ML1UhJUybZ7h6NmRDg5LRgODDW7wjdikVFkThtEX8z3GuDewk1ALPiP9NN6bUi5VotmgYCEbNQwIYpA2pPKSVh670q9VeFO6xkjB1BpcxFl2woLJbyaTtCNPU9b5cT6agbKPIglInPWgtgZJ4f8J3k-ZT7flucwe4yEMbtlgS1YMQ1E-FaLH967Mxc-Ml6XsfQIkSXxmgaAA',
  prodSoftPineapple:
    'https://lh3.googleusercontent.com/aida/ALJJyrAru9GO-xUt3PpX5vdnBwdo7EWxTQ5kTPBlZivNg4m3S3Lh6ZHXqQXaYrfpz_wNdbg6wcyosjcKAFPWKuw7YbhfjCo9jSMY9buAALLdZVM59QOqJztE1QhTO2VLEj6yqjUCouDdJDY-Dns4Uc7Rihd8N9qJ8fiBOELRBwV4TUcR_p68sqbKaVPjgguPoqa6NoX5UjIEhHOgFdFw3jO4cr1BR6gCmoiu4jF-DrIwoO9EsdjtiCUwWN7yuoOryUpj',
  prodFreezeDurian:
    'https://lh3.googleusercontent.com/aida/ALJJyrDYrkLhHJkerL6_MhKS9t-8DSJ35FeYHx7vlfCJlGJJivyKBVAfcJbgwlbWCmJ4Zg0nNu0imxP3hQnbMQ0ZfnYxIxGALkgAypQJ_DIg3d-BycXXaUJchTYoJGfiwWpIjyGnUj4X-kTzRBT5lFuJgl2J88WU0TFbwUUgU75KcOvRklRXr8v2RcG_vetsfvDTNHQOS4E-L707pYgy_-QQaJJBsSKHb6DweyxOegc_xjgP3UDEL6anvC84kvtJ2E0',
  prodVacuumVeggieMix:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLHIbDR9QmXPspjV1rtqFx6EZ-wz2VY5JbAb_d6mICAv2YPVKC0oJu8IBVw3SfiASTkzPhEKw70ggIyU3wdWW-k7vqwn3LuH7AqGuYJEsIcbGYJx_ZiN6WY1nlLOSpD5cVOK5ulomFtGo39sHw0_56eycn2uEBuZq0OFMQ19bWzJBgz5H2N-n2qeftyDBgYAMHYF0CFiDnAhIbbo7k8IgTzRgs_O5DyC6Zval8VUvrgMc1-9XUVwK9pSOIflOIPpgz',
  pkgStandupPouch:
    'https://lh3.googleusercontent.com/aida/ALJJyrBAE7IAxpyMrgw-N_MIsYv_2h1PsDltkwLTmMSO0QrL4OR2BzuJ0ltjQgwq_Q8Rupg-cPDcxalzVlyNUvlBsuSc2qiSHBQUtu6CghRQ6xsodrjIPxZoa4wOKNNpQrwTg7MBiXqJcFnDiBy2UN-B6MZqM1Pflm8qdwTCApbqF9U1rLPKPc5El51fBbuUVOekLR16g0SJkGrysXjplO8jqcG-0aebdddXCuZY_0i5e6V5TKdSBNg6ABOp4X5-8A',
  pkgKraftGusset:
    'https://lh3.googleusercontent.com/aida/ALJJyrDWY2M3OtVBAJPWqcUtVzoHr-dlEVKGbE8RcLn_P9mM3Sk2LJz1WyeLiSSfX-MFC0Xgh2AkaKZGY5CBl_V9lE60z7zh6JXnyRmgCQMnp9yqvtGK8i-H8DozD5rsXEDTKQ_DKJNRUPoNkT5B9mX5swxD9ufOLHbvpHoBcXdXEAF1ZaRpWMHTKTsMKmyj6woexoX6gZnqKu2M_1xYG2fQe9FXHwO87UYrW5fdtG8NNtpJ5GciYqWKL2lrtM5t',
  pkgTinCanister:
    'https://lh3.googleusercontent.com/aida/ALJJyrASVRitA2xxcd371OXo_jPGsSKp1z8o20qhYV_LW7DX2CDnVpA5R4uQnPwrbyqWdTpnsh8m3Ft1ZU4mSDFRPTn9wtUuhWf0koh2bcjIa9WaH6T_qlo13PC75bjB74gaCGsnHmFw5o5kVaNPlhEVyKG-0Vcwmv60iu5P_Ye0lp7E8IfMbSfdJiFXi-3oJn5FTZp1B1nByDLk96mibnaaTVADTz-u414fAo1ZNUF8ODx5zA-OQ9GW1WNX5Y7N',
  pkgExportCarton:
    'https://lh3.googleusercontent.com/aida/ALJJyrC6wJctlCQHUW8d73bAHv41vbiC_RfX6QU72bvxePgx5Fb9FrJNkYVbjJ4jteMIkyA-zlUcJhnaZb2aB34mFXQPAqgphTkCwWLBJPYlIOCrnC5J8knmF4tI3_-xZep2zMGoLkP4RzwL9HCN_f5eKJSAwXa5wfopNQIlsvP57LQPAhxHxANndxw4e3jSn25gz0jIad5txTG3v2mQHkrXJpzAOV4XQyR9mxYpCJu1-b9OlaL2Q0ZxM0WkeNdg3w',
  factoryExportLine: '/assets/aistudio/7818_328acd45.jpg',
};

export const TECH_SUMMARIES: TechComparisonSummary[] = [
  {
    id: 'freeze',
    badgeLabel: 'Freeze-Dried',
    badgeVariant: 'freeze',
    moisture: 'Độ ẩm < 3%',
    title: 'Sấy Thăng Hoa Chân Không',
    description:
      'Thăng hoa ở -40°C giúp giữ trọn 97% vitamin, màu sắc nguyên bản và cấu trúc giòn xốp tan ngay.',
    mobileDescription: 'Giữ 97% dinh dưỡng và cấu trúc giòn xốp tan ngay.',
    shelfLife: '24 tháng',
    markets: 'Mỹ, Nhật, EU',
    imageUrl: IMAGES.techFreezeDried,
    imageAlt: 'Trái cây sấy thăng hoa giòn xốp',
  },
  {
    id: 'soft',
    badgeLabel: 'Soft-Dried',
    badgeVariant: 'soft',
    moisture: 'Độ ẩm 12–15%',
    title: 'Sấy Dẻo Nhiệt Lạnh',
    description:
      'Sấy tuần hoàn ở 45–55°C cho lát trái cây mềm dẻo tự nhiên, không cháy cạnh, tùy chọn 0% đường.',
    mobileDescription: 'Mềm dẻo tự nhiên, tùy chọn 0% đường tinh luyện.',
    shelfLife: '12 tháng',
    markets: 'Hàn, Úc, EU',
    imageUrl: IMAGES.techSoftDried,
    imageAlt: 'Xoài sấy dẻo lạnh màu vàng óng',
  },
  {
    id: 'vacuum',
    badgeLabel: 'Vacuum-Fried',
    badgeVariant: 'vacuum',
    moisture: 'Độ ẩm < 4.5%',
    title: 'Chiên Chân Không Ít Dầu',
    description:
      'Chiên áp suất thấp ở 85–95°C kết hợp ly tâm tách dầu, tạo độ giòn rụm và giảm 65% chất béo.',
    mobileDescription: 'Giòn rụm, ly tâm tách dầu giảm 65% chất béo.',
    shelfLife: '15 tháng',
    markets: 'Trung Đông, Mỹ',
    imageUrl: IMAGES.techVacuumFried,
    imageAlt: 'Mít và khoai môn chiên chân không giòn rụm',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'mango-soft',
    name: 'Xoài Cát Chu Sấy Dẻo',
    tech: 'soft',
    techLabel: 'Soft-Dried',
    badgeStyle: 'soft',
    hsCode: 'HS: 0804.50',
    moq: 'MOQ 500 kg',
    description:
      'Lát xoài dày 6–8mm, độ ẩm 13%, tùy chọn không thêm đường (No Added Sugar) hoặc phủ muối ớt.',
    mobileDescription: 'Độ ẩm 13%, tùy chọn không đường, đạt chuẩn BRCGS & FDA.',
    imageUrl: IMAGES.techSoftDried,
    imageAlt: 'Xoài Cát Chu sấy dẻo lạnh',
  },
  {
    id: 'dragonfruit-freeze',
    name: 'Thanh Long Đỏ Sấy Thăng Hoa',
    tech: 'freeze',
    techLabel: 'Freeze-Dried',
    badgeStyle: 'freeze',
    hsCode: 'HS: 0813.40',
    moq: 'MOQ 300 kg',
    description:
      'Cắt khối 10x10mm hoặc lát mỏng, giữ 97% sắc tố Betacyanin và độ giòn xốp tan ngay.',
    mobileDescription: 'Cắt khối 10x10mm, giữ 97% vitamin và màu tự nhiên.',
    imageUrl: IMAGES.techFreezeDried,
    imageAlt: 'Thanh long đỏ sấy thăng hoa',
  },
  {
    id: 'jackfruit-vacuum',
    name: 'Mít Nghệ Chiên Chân Không',
    tech: 'vacuum',
    techLabel: 'Vacuum-Fried',
    badgeStyle: 'vacuum',
    hsCode: 'HS: 2008.99',
    moq: 'MOQ 1,000 kg',
    description:
      'Mít Tiền Giang tách múi xé đôi, chiên chân không dầu cọ RSPO, giòn rụm và giữ hương thơm.',
    mobileDescription: 'Giòn rụm, ly tâm tách dầu RSPO giảm 65% chất béo.',
    imageUrl: IMAGES.techVacuumFried,
    imageAlt: 'Mít nghệ chiên chân không',
  },
  {
    id: 'pineapple-soft',
    name: 'Dứa Khoanh MD2 Sấy Dẻo',
    tech: 'soft',
    techLabel: 'Soft-Dried',
    badgeStyle: 'soft',
    hsCode: 'HS: 0804.30',
    moq: 'MOQ 500 kg',
    description:
      'Vị chua ngọt cân bằng, không chất bảo quản lưu huỳnh (SO2-free), phù hợp thị trường Organic EU.',
    mobileDescription: 'Chua ngọt cân bằng, không SO2, đạt chuẩn Organic EU.',
    imageUrl: IMAGES.prodSoftPineapple,
    imageAlt: 'Dứa khoanh MD2 sấy dẻo',
  },
  {
    id: 'durian-freeze',
    name: 'Sầu Riêng Ri6 Sấy Thăng Hoa',
    tech: 'freeze',
    techLabel: 'Freeze-Dried',
    badgeStyle: 'freeze',
    hsCode: 'HS: 0810.90',
    moq: 'MOQ 250 kg',
    description:
      '100% cơm sầu riêng tươi cấp đông nhanh -35°C, đóng gói hút chân không chống thấm mùi.',
    mobileDescription: '100% cơm sầu riêng tươi, hút chân không chống thấm mùi.',
    imageUrl: IMAGES.prodFreezeDurian,
    imageAlt: 'Sầu riêng Ri6 sấy thăng hoa',
  },
  {
    id: 'veggie-vacuum',
    name: 'Mix Rau Củ & Chuối Giòn',
    tech: 'vacuum',
    techLabel: 'Vacuum-Fried',
    badgeStyle: 'vacuum',
    hsCode: 'HS: 2008.97',
    moq: 'MOQ 1,000 kg',
    description:
      'Phối trộn chuối xiêm, khoai lang tím, đậu bắp và cà rốt, tùy chỉnh gia vị BBQ hoặc phô mai.',
    mobileDescription: 'Chuối xiêm, khoai lang tím, đậu bắp, tùy chỉnh gia vị.',
    imageUrl: IMAGES.prodVacuumVeggieMix,
    imageAlt: 'Mix rau củ và chuối giòn chiên chân không',
  },
];

export const TECH_MATRIX_ROWS = [
  {
    criterion: 'Nhiệt độ vận hành',
    shortCriterion: 'Nhiệt độ',
    freeze: '-40°C đến +30°C',
    soft: '45°C – 55°C',
    vacuum: '85°C – 95°C (chân không)',
  },
  {
    criterion: 'Độ ẩm thành phẩm',
    shortCriterion: 'Độ ẩm',
    freeze: '< 3.0%',
    soft: '12.0% – 15.0%',
    vacuum: '< 4.5%',
  },
  {
    criterion: 'Bảo toàn dinh dưỡng',
    shortCriterion: 'Dinh dưỡng',
    freeze: '97% Vitamin & Enzyme',
    soft: '85% Chất xơ & Khoáng',
    vacuum: '78% Dinh dưỡng tự nhiên',
  },
  {
    criterion: 'Hạn sử dụng xuất khẩu',
    shortCriterion: 'Hạn dùng',
    freeze: '24 tháng',
    soft: '12 tháng',
    vacuum: '15 tháng',
  },
  {
    criterion: 'Bao bì khuyến nghị',
    shortCriterion: 'Bao bì',
    freeze: 'Lon thiếc / Túi nhôm 4 lớp bơm Nitơ',
    soft: 'Túi Zip Kraft cửa sổ / Túi Mono-PE',
    vacuum: 'Túi đứng OPP/MPET cản sáng',
  },
];

export const PACKAGING_ITEMS: PackagingItem[] = [
  {
    id: 'standup-kraft',
    title: 'Túi Zip Đứng Kraft Cửa Sổ',
    shortTitle: 'Túi Zip Kraft Cửa Sổ',
    badgeLabel: 'Phổ biến nhất • Bán lẻ',
    badgeVariant: 'primary',
    homeKicker: 'Bán lẻ siêu thị • 50g – 250g',
    homeDescription:
      'Màng ghép 3 lớp chống ẩm, in ống đồng 9 màu hoặc dán nhãn decal cho lô nhỏ từ 3,000 túi.',
    detailDescription:
      'Cấu trúc Kraft/PET/PE cản ẩm cao, khóa kéo tái đóng mở, lỗ treo Euro-slot cho kệ siêu thị.',
    mobileDescription: 'Màng ghép 3 lớp chống ẩm, MOQ 5,000 túi / SKU.',
    netWeight: '50g – 250g',
    moqLabel: 'MOQ In ống đồng',
    moqValue: '5,000 túi',
    rfqOption: 'Túi Zip Đứng Kraft Cửa Sổ (50g–250g)',
    imageUrl: IMAGES.pkgStandupPouch,
    imageAlt: 'Túi zip đứng Kraft cửa sổ',
  },
  {
    id: 'flat-bottom',
    title: 'Túi Đáy Bằng Flat-Bottom',
    shortTitle: 'Túi Đáy Bằng Tái Chế Mono-PE',
    badgeLabel: 'Eco-Friendly • Mono-PE',
    badgeVariant: 'moss',
    homeKicker: 'Thân thiện môi trường • 150g – 500g',
    homeDescription:
      'Đạt chuẩn tái chế EU, đứng vững trên kệ trưng bày, van khóa khí nitơ bảo vệ độ giòn.',
    detailDescription:
      'Thiết kế 5 mặt in ấn nổi bật, chất liệu tái chế 100% đáp ứng thuế bao bì xanh tại Châu Âu.',
    mobileDescription: 'Tái chế 100% chuẩn EU, MOQ 10,000 túi / SKU.',
    netWeight: '150g – 500g',
    moqLabel: 'MOQ In ống đồng',
    moqValue: '10,000 túi',
    rfqOption: 'Túi Đáy Bằng Mono-PE Tái chế',
    imageUrl: IMAGES.pkgKraftGusset,
    imageAlt: 'Túi đáy bằng Flat-Bottom Gusset',
  },
  {
    id: 'tin-canister',
    title: 'Lon Thiếc Nắp Nhôm EOE',
    shortTitle: 'Lon Thiếc Nắp Nhôm EOE',
    badgeLabel: 'Premium • Sân bay & Quà tặng',
    badgeVariant: 'mango',
    homeKicker: 'Cao cấp & Quà tặng • 80g – 200g',
    homeDescription:
      'Ngăn ánh sáng và oxy tuyệt đối, lý tưởng cho trái cây sấy thăng hoa xuất khẩu sân bay.',
    detailDescription:
      'Chống va đập và chống ẩm tuyệt đối cho trái cây sấy thăng hoa, kèm nắp nhựa đậy lại tiện lợi.',
    mobileDescription: 'Cản sáng & oxy tuyệt đối, MOQ 3,000 lon / SKU.',
    netWeight: '60g – 200g',
    moqLabel: 'MOQ Đặt lon',
    moqValue: '3,000 lon',
    rfqOption: 'Lon Thiếc Nắp Nhôm EOE',
    imageUrl: IMAGES.pkgTinCanister,
    imageAlt: 'Lon thiếc và hộp quà cao cấp',
  },
  {
    id: 'export-carton',
    title: 'Thùng Carton Xuất khẩu',
    shortTitle: 'Thùng Carton Xuất khẩu',
    badgeLabel: 'B2B Bulk & Repack',
    badgeVariant: 'earth',
    homeKicker: 'B2B Bulk • 5kg – 10kg',
    homeDescription:
      'Túi hút chân không PA/PE 5kg–10kg dành cho đối tác nhập khẩu tự đóng gói hoặc chuỗi F&B.',
    detailDescription:
      'Túi hút chân không PA/PE 5kg–10kg dành cho đối tác nhập khẩu tự đóng gói hoặc chuỗi F&B.',
    mobileDescription: 'Túi hút chân không PA/PE 2 x 5kg / thùng carton 5 lớp.',
    netWeight: '2 x 5kg / thùng',
    moqLabel: 'Quy cách chuẩn',
    moqValue: '2 x 5kg / thùng',
    rfqOption: 'Thùng Bulk 5kg–10kg (Repack)',
    imageUrl: IMAGES.pkgExportCarton,
    imageAlt: 'Thùng carton xuất khẩu 5 lớp và túi hút chân không',
  },
];

export const TECH_RFQ_OPTIONS = [
  'Soft-Dried (Xoài, Dứa, Đu đủ)',
  'Freeze-Dried (Thanh long, Sầu riêng, Dâu)',
  'Vacuum-Fried (Mít, Chuối, Khoai môn)',
  'Kết hợp nhiều công nghệ',
];

export const PACKAGING_RFQ_OPTIONS = [
  'Túi Zip Đứng Kraft Cửa Sổ (50g–250g)',
  'Túi Đáy Bằng Mono-PE Tái chế',
  'Lon Thiếc Nắp Nhôm EOE',
  'Thùng Bulk 5kg–10kg (Repack)',
];

export function techCategoryToRfqOption(tech: Exclude<TechCategory, 'all'>): string {
  switch (tech) {
    case 'freeze':
      return TECH_RFQ_OPTIONS[1];
    case 'soft':
      return TECH_RFQ_OPTIONS[0];
    case 'vacuum':
      return TECH_RFQ_OPTIONS[2];
    default:
      return TECH_RFQ_OPTIONS[0];
  }
}
