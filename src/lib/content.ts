/** Toàn bộ nội dung có thể chỉnh sửa của website nằm ở file này. */

export const business = {
  name: "MAI HƯƠNG Bridal",
  phone: "0909101110",
  phoneDisplay: "0909 101 110",
  zalo: "https://zalo.me/0909101110",
  facebook: "https://www.facebook.com/maihuongbridal/",
  facebookDisplay: "facebook.com/maihuongbridal",
  address: "C4, KDC Hàng Bàng, P. An Khánh, Q. Ninh Kiều, TP. Cần Thơ",
  map: "https://www.google.com/maps/search/?api=1&query=10.03396%2C105.74719",
};

export const navigation = [
  { label: "Bộ sưu tập", href: "#bo-suu-tap" },
  { label: "Dịch vụ cưới", href: "#dich-vu" },
  { label: "Gói trọn gói", href: "#goi-cuoi" },
  { label: "Liên hệ", href: "#dat-lich" },
];

export const marquee = [
  "Thuê váy cưới",
  "Áo dài cưới truyền thống",
  "Veston chú rể",
  "Make-up cô dâu",
  "Chụp hình & quay phim trọn gói",
  "KDC Hàng Bàng, Cần Thơ",
];

const album = "/images/dich-vu-chup-anh/album-khung-cua-ho-nui";
const studio = "/images/dich-vu-chup-anh/concept-studio";
const dress = "/images/vay-cuoi";

export const heroImages = {
  backdrop: "/images/web/showroom.jpg",
  couple: `${album}/1164632323227792.png`,
  left: `${dress}/C1B104349KP/1166248189732872.png`,
  right: `${dress}/KN007/1168147166209641.png`,
};

/** Tám ảnh, xếp lần lượt vào bốn cột. */
export const gallery = [
  {
    src: `${album}/1164632609894430.png`,
    alt: "Cô dâu và chú rể ngồi bên khung cửa nhìn ra hồ",
  },
  {
    src: "/images/web/studio-om-nhau.jpg",
    alt: "Chú rể ôm cô dâu cầm hoa rum trắng",
  },
  {
    src: `${album}/1164632639894427.png`,
    alt: "Cô dâu tựa ghế trong váy cưới voan nhiều tầng",
  },
  {
    src: "/images/web/studio-khieu-vu.jpg",
    alt: "Cô dâu và chú rể nhìn nhau dưới ánh nắng studio",
  },
  {
    src: "/images/web/studio-toi-gian.jpg",
    alt: "Chú rể tạo hình trái tim bên cô dâu cầm hoa",
  },
  {
    src: `${album}/1164632403227784.png`,
    alt: "Chú rể mang giày cho cô dâu",
  },
  {
    src: `${album}/1164632519894439.png`,
    alt: "Chú rể cầm hoa đứng bên cô dâu",
  },
  {
    src: `${album}/1164632306561127.png`,
    alt: "Cô dâu ngồi trên ghế, chú rể ngồi trên sàn studio",
  },
];

export const categories = [
  { id: "all", label: "Tất cả" },
  { id: "vay", label: "Váy cưới" },
  { id: "ao-dai", label: "Áo dài cưới" },
  { id: "dich-vu", label: "Vest · Makeup · Ảnh cưới" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  name: string;
  category: Exclude<CategoryId, "all">;
  tag: string;
  description: string;
  note: string;
  action: "Đặt thử" | "Tư vấn";
  /** Ảnh đầu tiên là ảnh bìa. */
  images: string[];
};

export const products: Product[] = [
  {
    name: "Công Nương Ren Hoa",
    category: "vay",
    tag: "Váy cưới ren",
    description:
      "Phom chữ A trễ vai, thân ren đính hoa nổi và chân váy voan nhẹ nhàng.",
    note: "Mã DT073",
    action: "Đặt thử",
    images: [
      "1168139716210386",
      "1168139579543733",
      "1168139646210393",
      "1168139659543725",
      "1168139566210401",
    ].map((id) => `${dress}/DT073/${id}.png`),
  },
  {
    name: "Satin & Đính Kết Ánh Kim",
    category: "vay",
    tag: "Váy cưới bồng",
    description:
      "Thân corset cúp ngực, tà satin xòe rộng, điểm nhấn ren đính kết lấp lánh.",
    note: "Mã C1B104349KP",
    action: "Đặt thử",
    images: [
      "1166248269732864",
      "1166248196399538",
      "1166248189732872",
      "1166248333066191",
      "1166248359732855",
    ].map((id) => `${dress}/C1B104349KP/${id}.png`),
  },
  {
    name: "Áo Dài Đỏ Đính Kết",
    category: "ao-dai",
    tag: "Áo dài cưới",
    description:
      "Áo dài đỏ đính kết họa tiết trái tim, phối mấn đỏ cho cô dâu trong lễ gia tiên.",
    note: "Có mẫu cặp đôi",
    action: "Đặt thử",
    images: [
      "/images/web/ao-dai-co-dau.jpg",
      "/images/web/ao-dai-co-dau-dai.jpg",
      "/images/dich-vu-chup-anh/concept-ao-dai-do/1164630823227942.png",
    ],
  },
  {
    name: "Combo Veston & Chụp Studio",
    category: "dich-vu",
    tag: "Vest & Pre-wedding",
    description:
      "Vest đen thắt nơ cho chú rể kết hợp album chụp studio phông hồ núi.",
    note: "Trang phục & chụp ảnh",
    action: "Tư vấn",
    images: [
      "1164632519894439",
      "1164632323227792",
      "1164632403227784",
      "1164632306561127",
      "1164632416561116",
      "1164632503227774",
      "1164632639894427",
    ].map((id) => `${album}/${id}.png`),
  },
  {
    name: "Minimalist Satin Trễ Vai",
    category: "vay",
    tag: "Váy tối giản",
    description:
      "Satin trơn trễ vai, phom ôm nhẹ có tà dài, đi cùng găng tay voan đính hoa.",
    note: "Mã KN007",
    action: "Đặt thử",
    images: [
      "1168147182876306",
      "1168147166209641",
      "1168147139542977",
      "1168147246209633",
    ].map((id) => `${dress}/KN007/${id}.png`),
  },
  {
    name: "Satin Nhún Bồng Hiện Đại",
    category: "vay",
    tag: "Váy cách điệu",
    description:
      "Thân cúp ngực xếp ly, chân váy nhún bồng trước ngắn sau dài trẻ trung.",
    note: "Mã FQ115",
    action: "Đặt thử",
    images: ["1164137396610618", "1164137363277288"].map(
      (id) => `${dress}/FQ115/${id}.png`,
    ),
  },
  {
    name: "Make-up & Làm Tóc Cô Dâu",
    category: "dich-vu",
    tag: "Makeup cô dâu",
    description:
      "Trang điểm và làm tóc theo gương mặt, trang phục và phong cách của cô dâu.",
    note: "Lễ gia tiên & tiệc cưới",
    action: "Tư vấn",
    images: ["/images/web/makeup-co-dau.jpg"],
  },
  {
    name: "Ảnh Cưới Studio Tối Giản",
    category: "dich-vu",
    tag: "Ảnh cưới studio",
    description:
      "Phông sáng tinh giản, tập trung vào cảm xúc và phom dáng trang phục.",
    note: "Nhiều concept",
    action: "Tư vấn",
    images: [
      "/images/web/studio-toi-gian.jpg",
      `${studio}/1165327006491657.png`,
      `${studio}/1165320089825682.png`,
      `${studio}/1165320149825676.png`,
      `${studio}/1164630723227952.png`,
      `${studio}/1164630713227953.png`,
      `${studio}/1164630829894608.png`,
    ],
  },
  {
    name: "Veston Trắng Chú Rể",
    category: "dich-vu",
    tag: "Veston chú rể",
    description:
      "Vest trắng phối quần đen thanh lịch, dễ kết hợp cùng váy satin của cô dâu.",
    note: "Thuê kèm phụ kiện",
    action: "Đặt thử",
    images: ["/images/web/vest-trang.jpg", `${studio}/1165320156492342.png`],
  },
];

/** Các mẫu trong phần lướt ngang. `tone` là màu nền lấy theo ảnh. */
export const looks = [
  {
    name: "Satin & Đính Kết Ánh Kim",
    cover: `${dress}/C1B104349KP/1166248189732872.png`,
    detail: `${dress}/C1B104349KP/1166248359732855.png`,
    tone: "#33262a",
    light: false,
  },
  {
    name: "Minimalist Satin Trễ Vai",
    cover: `${dress}/KN007/1168147139542977.png`,
    detail: `${dress}/KN007/1168147182876306.png`,
    tone: "#d9b7a0",
    light: true,
  },
  {
    name: "Áo Dài Đỏ Đính Kết",
    cover: "/images/web/ao-dai-co-dau-dai.jpg",
    detail: "/images/web/makeup-co-dau.jpg",
    position: "50% 40%",
    tone: "#7d0f24",
    light: false,
  },
  {
    name: "Công Nương Ren Hoa",
    cover: `${dress}/DT073/1168139659543725.png`,
    detail: `${dress}/DT073/1168139716210386.png`,
    tone: "#33231c",
    light: false,
  },
  {
    name: "Satin Nhún Bồng Hiện Đại",
    cover: `${dress}/FQ115/1164137363277288.png`,
    detail: `${dress}/FQ115/1164137396610618.png`,
    tone: "#e9e2d3",
    light: true,
  },
].map(({ name, ...look }) => {
  const product = products.find((item) => item.name === name);
  if (!product) throw new Error(`Không tìm thấy mẫu "${name}"`);
  return { ...look, product };
});

export const services = [
  {
    title: "Cho thuê Váy cưới & Áo dài cưới",
    description:
      "Từ váy đi bàn nhẹ nhàng, váy bồng lộng lẫy đến áo dài cưới cặp đôi. Bạn được thử trực tiếp tại showroom để chọn phom hợp với vóc dáng.",
    image: `${dress}/C1B104349KP/1166248196399538.png`,
    alt: "Cô dâu trong váy cưới satin xòe bồng",
  },
  {
    title: "Veston chú rể & Phụ kiện đi kèm",
    description:
      "Veston chú rể với các tông đen, trắng và màu nhã, phối cùng cà vạt hoặc nơ để đồng điệu với trang phục cô dâu.",
    image: `${album}/1164632323227792.png`,
    alt: "Chú rể mặc veston đen bên cô dâu",
  },
  {
    title: "Make-up Cô dâu & Người thân",
    description:
      "Trang điểm và làm tóc cho cô dâu và người thân trong lễ gia tiên và tiệc cưới, tư vấn tông màu theo trang phục.",
    image: "/images/web/makeup-co-dau.jpg",
    alt: "Cô dâu trang điểm tông hồng trong áo dài đỏ",
  },
  {
    title: "Chụp hình & Quay phim Ngày cưới",
    description:
      "Chụp ảnh cưới tại studio với nhiều concept, chụp ảnh và quay phim lưu giữ khoảnh khắc trong ngày cưới.",
    image: `${album}/1164632403227784.png`,
    alt: "Chú rể mang giày cho cô dâu trong album cưới studio",
  },
];

/** Giá và quyền lợi lấy từ bản thiết kế, cần studio xác nhận trước khi chạy chính thức. */
export const packages = [
  {
    name: "Gói Trang Phục & Make-up",
    label: "Lựa chọn linh hoạt",
    description:
      "Phù hợp cho cặp đôi cần thuê trang phục và trang điểm chuẩn chỉnh ngày lễ.",
    price: "4.500.000đ",
    items: [
      "01 Váy cưới chính + 01 Váy đi bàn",
      "01 Bộ Áo dài cưới cặp đôi Cô dâu – Chú rể",
      "01 Bộ Veston Chú rể + phụ kiện",
      "Make-up & làm tóc Cô dâu ngày cưới",
    ],
    cta: "Nhận tư vấn gói này",
    featured: false,
  },
  {
    name: "Gói Cưới Toàn Diện A–Z",
    label: "Trọn gói",
    description:
      "Giải pháp đồng bộ từ Pre-wedding đến tiệc cưới, giúp cặp đôi tiết kiệm thời gian.",
    price: "9.900.000đ",
    items: [
      "Trọn bộ Váy cưới + Áo dài + Veston ngày cưới",
      "Make-up Cô dâu suốt lễ gia tiên & tiệc tối",
      "Chụp ảnh Pre-wedding & ảnh phóng sự ngày cưới",
      "Quay phim highlight lưu giữ khoảnh khắc trọng đại",
      "Tặng kèm hoa cưới cầm tay & chỉnh sửa trang phục",
    ],
    cta: "Đặt lịch tư vấn gói này",
    featured: true,
  },
];

export const defaultInterest =
  "Tư vấn trọn gói cưới (Váy · Vest · Makeup · Chụp quay)";
