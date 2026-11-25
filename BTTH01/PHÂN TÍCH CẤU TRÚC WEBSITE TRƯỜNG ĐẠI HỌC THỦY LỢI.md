# PHÂN TÍCH CẤU TRÚC WEBSITE TRƯỜNG ĐẠI HỌC THỦY LỢI (`tlu.edu.vn`) THEO 3 LỚP SONG SONG

> **Tư duy cốt lõi:** Nhìn giao diện → Khoanh hộp → Đặt tên → Xác định cha/con → Chọn kỹ thuật dàn trang (`Block / Flexbox / Grid / Position`) → Nhận diện nội dung → Chọn HTML semantic.

---

# 1. BẢN ĐỒ BỐ CỤC TOÀN TRANG (LAYOUT MAP)

Nhìn tổng thể từ ngoài vào trong và từ trên xuống dưới, trang web chia thành các vùng lớn xếp dọc theo luồng trang (`Normal Flow`) bên trong `body` (`display: flex; flex-direction: column; min-height: 100%`):

```text
page (body)
├── site-header (sticky top)
│   ├── header-top (logo, tìm kiếm, chuyển ngữ, nút menu mobile)
│   └── main-nav (thanh điều hướng chính & dropdown menu trên desktop)
├── site-main (flex: 1)
│   ├── hero-section (băng chuyền banner ảnh & video nổi bật)
│   ├── news-section (khu vực Tin Tức: bài tiêu điểm + slider tin phụ)
│   └── [các section nội dung khác ở giữa trang — chưa có trong đoạn HTML gửi lên, cần kiểm tra thêm để xác nhận]
└── site-footer
    ├── footer-contact-grid (logo trắng + địa chỉ, email, điện thoại)
    ├── footer-links-grid (4 cột: Giới thiệu, Truy cập nhanh, Theo dõi TLU, Bản đồ)
    └── footer-copyright (dòng bản quyền & đơn vị phát triển)
```

* **Tên layout đề xuất:** `page`, `site-header`, `header-top`, `main-nav`, `site-main`, `hero-section`, `news-section`, `site-footer`.
* **Vai trò:**
  * `site-header`: Giữ nhận diện thương hiệu, công cụ tìm kiếm, chuyển đổi ngôn ngữ và điều hướng toàn trang.
  * `site-main`: Chứa nội dung trọng tâm của trang chủ, tự động giãn chiều cao (`flex: 1`) để đẩy chân trang xuống đáy màn hình.
  * `site-footer`: Cung cấp thông tin liên hệ chính thức, liên kết nhanh, mạng xã hội, bản đồ và bản quyền.
* **Phạm vi trên giao diện:** Các lớp vỏ ngoài (`site-header`, `main-nav`, `site-footer`) trải toàn chiều ngang màn hình (`width: 100%`), trong khi nội dung bên trong dùng lớp container giới hạn chiều rộng tối đa (`max-width: 1400px`).
* **Quan hệ với vùng cha:** `site-header`, `site-main`, `site-footer` là các khối con trực tiếp của khung trang (`page`).
* **Có cần container căn giữa không:** **Có.** Dùng container căn giữa (`max-width: 1400px; margin: 0 auto;`) ở tất cả các vùng chính để các cột nội dung thẳng hàng dọc theo trục trang.

---

# 2. PHÂN TÍCH TỪNG COMPONENT (3 LỚP SONG SONG)

## 1. Header Top Bar (Thanh trên của Header)

### 1. Nhận diện Layout Box

Tên hộp:

```text
header-top
```

Cấu trúc:

```text
site-header
└── header-top
    └── header-container
        ├── brand-box
        │   └── logo-link > logo-img
        └── header-actions
            ├── search-box
            │   ├── search-input
            │   └── search-btn
            ├── lang-switcher
            └── mobile-menu-trigger
```

Giải thích:

* `header-top` là dải trên cùng chứa nhận diện trường và các công cụ tiện ích nhanh.
* Cần tách hộp riêng vì thanh này có nền trắng, chiều cao riêng (`76px` – `100px`) và dàn theo hai cực trái – phải, khác với thanh điều hướng xanh bên dưới (`main-nav`).
* `header-container` là cha trực tiếp căn giữa; bên trong chia 2 khối con là `brand-box` (bên trái) và `header-actions` (bên phải).

---

### 2. Tư duy dàn trang CSS

**Layout mode chính:** **Flexbox** kết hợp **Position (`relative` / `absolute`)**.

```text
Flex Container:
- header-container (căn giữa theo chiều dọc và đẩy 2 cụm sang 2 đầu trái – phải)
- header-actions (xếp ngang ô tìm kiếm, chuyển ngôn ngữ, nút menu mobile)
- lang-switcher (căn thẳng hàng cụm chuyển đổi ngôn ngữ)

Flex Items:
- Trên header-container: brand-box, header-actions
- Trên header-actions: search-box, lang-switcher, mobile-menu-trigger
```

```css
.header-container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.search-box {
  position: relative;
  width: 500px;
}

.search-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
}
```

* **Position:** `brand-box` và `search-box` dùng `position: relative` làm mốc để ảnh logo (`fill`) và nút kính lúp định vị `position: absolute` chính xác bên trong.

---

### 3. Nhận diện nội dung bên trong

| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Logo Trường Đại học Thủy lợi | Ảnh thương hiệu, bấm về trang chủ | `a` bọc `img` |
| Ô tìm kiếm (`Tìm kiếm...`) + nút kính lúp | Biểu mẫu tìm kiếm | `form`, `label`, `input`, `button` (chứa `svg`) |
| Nút chuyển ngôn ngữ (`VN / EN`) | Điều khiển chuyển đổi ngôn ngữ | `label` + `input` (hoặc `button`) |
| Nút mở menu trên màn hình nhỏ | Nút thao tác mở điều hướng mobile | `button` (chứa `svg`) |

---

### 4. Phiên bản chỉ dùng div

```html
<div class="header-top">
  <div class="header-container">
    <div class="brand-box">
      <div class="logo-link">
        <div class="logo-img">Logo TLU</div>
      </div>
    </div>
    <div class="header-actions">
      <div class="search-box">
        <div class="search-input">Tìm kiếm...</div>
        <div class="search-btn">Icon</div>
      </div>
      <div class="lang-switcher">VN / EN</div>
      <div class="mobile-menu-trigger">Menu</div>
    </div>
  </div>
</div>
```

---

### 5. Phiên bản HTML Semantic

```html
<div class="header-top">
  <div class="header-container">
    <a class="brand-box" href="/">
      <img src="/logo.webp" alt="Trường Đại học Thủy lợi" />
    </a>

    <div class="header-actions">
      <form class="search-box" role="search">
        <label for="site-search" class="sr-only">Tìm kiếm</label>
        <input id="site-search" type="search" placeholder="Tìm kiếm..." />
        <button class="search-btn" type="submit" aria-label="Tìm kiếm">Tìm</button>
      </form>

      <div class="lang-switcher">
        <button type="button">VN</button>
        <button type="button">EN</button>
      </div>

      <button class="mobile-menu-trigger" type="button" aria-label="Mở menu">Menu</button>
    </div>
  </div>
</div>
```

---

### 6. CSS Layout minh họa

```css
.header-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
```

---

### 7. Kết luận tư duy

```text
header-top

Layout:
header-container → brand-box + header-actions (search-box, lang-switcher, mobile-menu-trigger)

CSS:
Flexbox row + justify-content: space-between + align-items: center + Position relative/absolute

HTML:
div > (a > img) + div > (form + div + button)
```

---

## 2. Main Navigation & Dropdown Menu (Thanh điều hướng chính)

### 1. Nhận diện Layout Box

Tên hộp:

```text
main-nav
```

Cấu trúc:

```text
site-header
└── main-nav
    └── nav-container
        └── nav-list
            └── nav-item (GIỚI THIỆU, TIN TỨC, TUYỂN SINH, ĐÀO TẠO, NGHIÊN CỨU, HỢP TÁC QUỐC TẾ, SINH VIÊN, eTLU)
                ├── nav-trigger (liên kết hoặc nút mở menu con)
                └── dropdown-panel (bảng menu con xổ xuống)
                    └── dropdown-list
                        └── dropdown-item > dropdown-link
```

Giải thích:

* `main-nav` là thanh điều hướng chuyên biệt nằm ngay dưới `header-top`.
* Mỗi `nav-item` bao bọc cả `nav-trigger` lẫn `dropdown-panel` để làm điểm neo định vị cho menu thả xuống.

---

### 2. Tư duy dàn trang CSS

**Layout mode chính:** **Flexbox** cho thanh danh sách ngang, kết hợp **Position (`relative` / `absolute`)** cho menu thả xuống (`dropdown-panel`).

```text
Flex Container:
- nav-list (dàn các mục menu cấp 1 thành một hàng ngang trải đều chiều rộng)
- nav-trigger (căn giữa chữ và biểu tượng mũi tên)

Flex Items:
- Trên nav-list: các nav-item (sử dụng flex: 1 / flex-auto để chia chiều rộng)
```

```css
.nav-list {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  width: 100%;
  height: 100%;
}

.nav-item {
  position: relative;
  flex: 1;
}

.nav-trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 100%;
}

.dropdown-panel {
  position: absolute;
  top: 100%;
  left: 0;
  width: 288px;
}
```

* **Nơi KHÔNG cần Flexbox:** Danh sách các mục con trong `dropdown-list` xếp dọc tự nhiên theo `Normal Flow`.

---

### 3. Nhận diện nội dung bên trong

| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Khối điều hướng chính | Điều hướng toàn trang | `nav` |
| Danh sách mục cấp 1 | Danh sách các chuyên mục chính | `ul`, `li` |
| Mục menu dẫn tới trang riêng (`GIỚI THIỆU`, `TUYỂN SINH`...) | Liên kết điều hướng | `a` (chứa `span` và `svg`) |
| Mục chỉ mở menu con không chuyển trang (`eTLU`) | Nút kích hoạt menu | `button` (chứa `span` và `svg`) |
| Các mục con trong dropdown | Danh sách liên kết con | `ul`, `li`, `a` |

---

### 4. Phiên bản chỉ dùng div

```html
<div class="main-nav">
  <div class="nav-container">
    <div class="nav-list">
      <div class="nav-item">
        <div class="nav-trigger">GIỚI THIỆU</div>
        <div class="dropdown-panel">
          <div class="dropdown-list">
            <div class="dropdown-item">Chiến lược phát triển</div>
            <div class="dropdown-item">Cơ cấu tổ chức</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

### 5. Phiên bản HTML Semantic

```html
<nav class="main-nav" aria-label="Điều hướng chính">
  <div class="nav-container">
    <ul class="nav-list">
      <li class="nav-item">
        <a class="nav-trigger" href="/gioi-thieu">
          <span>GIỚI THIỆU</span>
        </a>
        <div class="dropdown-panel">
          <ul class="dropdown-list">
            <li class="dropdown-item">
              <a href="/su-mang-muc-tieu-chien-luoc">Chiến lược phát triển</a>
            </li>
            <li class="dropdown-item">
              <a href="/co-cau-to-chuc">Cơ cấu tổ chức</a>
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </div>
</nav>
```

---

### 6. CSS Layout minh họa

```css
.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  height: 100%;
}

.nav-list {
  display: flex;
  align-items: stretch;
  height: 100%;
}

.nav-item {
  position: relative;
  flex: 1;
}

.dropdown-panel {
  position: absolute;
  top: 100%;
  left: 0;
}
```

---

### 7. Kết luận tư duy

```text
main-nav

Layout:
nav-container → nav-list → nav-item (nav-trigger + dropdown-panel)

CSS:
Flexbox row trên nav-list + Position relative/absolute cho dropdown-panel

HTML:
nav > div > ul > li > (a | button) + div > ul > li > a
```

---

## 3. Hero Carousel (Băng chuyền Banner & Video nổi bật)

### 1. Nhận diện Layout Box

Tên hộp:

```text
hero-carousel
```

Cấu trúc:

```text
hero-section
└── swiper-container
    ├── swiper-track (dãy slide trượt ngang)
    │   └── swiper-slide (từng khung chứa ảnh hoặc video)
    └── pagination-dots (cụm chấm tròn chuyển slide ở đáy banner)
```

Giải thích:

* `hero-carousel` hiển thị luân phiên nhiều hình ảnh và video sự kiện lớn ở đầu trang mà không làm tăng chiều cao trang.
* `swiper-track` xếp các `swiper-slide` nối tiếp nhau theo chiều ngang và dịch chuyển bằng `transform: translate3d(...)`.

---

### 2. Tư duy dàn trang CSS

**Layout mode chính:** **Flexbox** (cho dải slide ngang và hàng chấm điều hướng) kết hợp **Position (`relative` / `absolute`)** (cho media phủ kín khung slide và cụm chấm đè lên đáy banner).

```text
Flex Container:
- swiper-track (xếp các slide theo hàng ngang)
- pagination-dots (xếp các chấm điều hướng theo hàng ngang)

Flex Items:
- Trên swiper-track: các swiper-slide (flex-shrink: 0)
- Trên pagination-dots: các nút chấm tròn
```

```css
.swiper-container {
  position: relative;
  overflow: hidden;
}

.swiper-track {
  display: flex;
  flex-direction: row;
}

.swiper-slide {
  position: relative;
  flex-shrink: 0;
  width: 100%;
}

.hero-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pagination-dots {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
}
```

---

### 3. Nhận diện nội dung bên trong

| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Vùng banner nổi bật đầu trang | Khu vực nội dung chuyên đề | `section` |
| Hình ảnh banner đáp ứng nhiều độ phân giải | Ảnh minh họa sự kiện | `picture`, `img` |
| Video giới thiệu trong slide | Video tự chạy nền | `video` |
| Các chấm chọn banner (`1..7`) | Nút điều hướng chuyển slide | `button` |

---

### 4. Phiên bản chỉ dùng div

```html
<div class="hero-section">
  <div class="swiper-container">
    <div class="swiper-track">
      <div class="swiper-slide">
        <div class="hero-media">Banner Image</div>
      </div>
      <div class="swiper-slide">
        <div class="hero-media">Banner Video</div>
      </div>
    </div>
    <div class="pagination-dots">
      <div class="dot">1</div>
      <div class="dot">2</div>
    </div>
  </div>
</div>
```

---

### 5. Phiên bản HTML Semantic

```html
<section class="hero-section" aria-label="Nội dung nổi bật trang chủ">
  <div class="swiper-container">
    <div class="swiper-track">
      <div class="swiper-slide">
        <picture>
          <img class="hero-media" src="/banner-1.webp" alt="Hội nghị thường niên" />
        </picture>
      </div>
      <div class="swiper-slide">
        <video class="hero-media" src="/intro.mp4" muted loop playsinline></video>
      </div>
    </div>

    <div class="pagination-dots">
      <button type="button" aria-label="Đi đến banner 1"></button>
      <button type="button" aria-label="Đi đến banner 2"></button>
    </div>
  </div>
</section>
```

---

### 6. CSS Layout minh họa

```css
.swiper-container {
  position: relative;
  overflow: hidden;
}

.swiper-track {
  display: flex;
}

.swiper-slide {
  position: relative;
  flex-shrink: 0;
  width: 100%;
}
```

---

### 7. Kết luận tư duy

```text
hero-carousel

Layout:
swiper-container → swiper-track (swiper-slide) + pagination-dots

CSS:
Flexbox row + Position relative/absolute

HTML:
section > div > div > div > (picture > img | video) + div > button
```

---

## 4. News Section (Khu vực Tin Tức: Bài tiêu điểm + Slider tin phụ)

### 1. Nhận diện Layout Box

Tên hộp:

```text
news-section
```

Cấu trúc:

```text
news-section
└── news-container
    └── news-outer-grid (lưới 3 cột trên lg; cột tin tức chiếm 2 cột)
        └── news-main-column
            ├── section-heading ("Tin Tức")
            ├── news-split-row (bố cục desktop: 2 phần trái + 1 phần phải)
            │   ├── featured-news-card (bài tin lớn bên trái)
            │   │   ├── card-thumb
            │   │   └── card-body (chuyên mục, tiêu đề + icon Hot, mô tả ngắn, ngày đăng)
            │   └── side-news-slider (khung slider tin phụ bên phải)
            │       ├── slider-pages-stack
            │       │   └── slider-page-group (nhóm 2 thẻ tin xếp dọc)
            │       │       └── news-card (ảnh trên + nội dung dưới)
            │       ├── slider-controls (nút ‹ và ›)
            │       └── slider-dots (các chấm chuyển nhóm tin)
            └── mobile-news-stack (bố cục mobile: thẻ tiêu điểm + slider thẻ ngang 90x90)
```

Giải thích:

* Chia làm hai phần: một bài tiêu điểm lớn thu hút sự chú ý (`featured-news-card`) và một slider chứa nhiều tin cập nhật nhanh (`side-news-slider`).
* Mỗi trang slide (`slider-page-group`) gom 2 bài tin nhỏ xếp dọc để lật đồng thời cả cụm.

---

### 2. Tư duy dàn trang CSS

**Layout mode chính:** **CSS Grid** (chia lưới 3 cột tổng thể và hàng `2fr : 1fr`), kết hợp **Flexbox** (cho danh sách thẻ dọc trong slider, thẻ ngang trên mobile và thanh nút điều hướng) và **Position (`relative` / `absolute`)** (cho các trang slide chồng lớp và nút điều khiển).

```text
Grid Containers:
- news-outer-grid: grid-template-columns: repeat(3, minmax(0, 1fr)) (cột tin tức span 2)
- news-split-row: grid-template-columns: 2fr 1fr (tỷ lệ cột trái : cột phải là 2 : 1)

Flex Containers:
- slider-page-group: flex-direction: column; gap: 15px
- news-card (desktop slider): flex-direction: column; flex: 1
- mobile-news-card (mobile slider): flex-direction: row; gap: 10px
- slider-controls: justify-content: space-between
- slider-dots: flex-direction: row; gap: 5px
```

```css
.news-split-row {
  display: grid;
  grid-template-columns: 2fr 1fr; /* Tỷ lệ 2 : 1 */
  gap: 30px;
}

.side-news-slider {
  position: relative;
  overflow: hidden;
}

.slider-page-group {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.news-card {
  display: flex;
  flex-direction: column;
  flex: 1;
}
```

* **Tỷ lệ `2fr : 1fr`:** Cột bài viết tiêu điểm rộng gấp đôi cột slider tin phụ bên phải.
* **Nơi KHÔNG cần Flexbox:** Nội dung bên trong `featured-news-card` (`span` → `h3` → `p` → `time`) xếp dọc tự nhiên theo `Normal Flow`.

---

### 3. Nhận diện nội dung bên trong

| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Tiêu đề mục `"Tin Tức"` | Tiêu đề section & liên kết chuyên mục | `h2` > `a` |
| Từng bản tin | Bài viết độc lập | `article` |
| Ảnh đại diện bài viết | Hình ảnh minh họa có liên kết | `a` bọc `img` |
| Tên chuyên mục (`Tin tức chung`, `Hoạt động chung`) | Nhãn phân loại | `span` |
| Tiêu đề bài viết + icon `Hot` | Tiêu đề bài viết & link đọc bài | `h3` > `a` > (`span` + `img`) |
| Tóm tắt nội dung bài tiêu điểm | Đoạn văn mô tả ngắn | `p` |
| Ngày đăng (`19/10/2026`, `25/11/2026`...) | Thời gian xuất bản | `time` (kèm thuộc tính `datetime`) |
| Nút `‹`, `›` và nút chấm chuyển nhóm tin | Nút điều khiển slider | `button` |

---

### 4. Phiên bản chỉ dùng div

```html
<div class="news-section">
  <div class="news-container">
    <div class="section-heading">Tin Tức</div>
    <div class="news-split-row">
      <div class="featured-news-card">
        <div class="card-thumb">Ảnh bài nổi bật</div>
        <div class="card-body">
          <div class="card-category">Tin tức chung</div>
          <div class="card-title">Thông báo Tuyển dụng giảng viên</div>
          <div class="card-excerpt">Căn cứ nhu cầu giảng dạy...</div>
          <div class="card-date">19/10/2026</div>
        </div>
      </div>

      <div class="side-news-slider">
        <div class="slider-page-group">
          <div class="news-card">
            <div class="card-thumb">Ảnh tin nhỏ</div>
            <div class="card-body">
              <div class="card-category">Hoạt động chung</div>
              <div class="card-title">Tiêu đề tin phụ</div>
              <div class="card-date">20/11/2026</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

### 5. Phiên bản HTML Semantic

```html
<section class="news-section">
  <div class="news-container">
    <h2 class="section-heading">
      <a href="/tin-tuc-thong-bao">Tin Tức</a>
    </h2>

    <div class="news-split-row">
      <article class="featured-news-card">
        <a class="card-thumb" href="/thong-bao-tuyen-dung-giang-vien-lam-viec-tai-phan-hieu-57465">
          <img src="/thumb.webp" alt="Thông báo Tuyển dụng giảng viên làm việc tại Phân hiệu" />
        </a>
        <div class="card-body">
          <span>Tin tức chung</span>
          <h3>
            <a href="/thong-bao-tuyen-dung-giang-vien-lam-viec-tai-phan-hieu-57465">
              <span>Thông báo Tuyển dụng giảng viên làm việc tại Phân hiệu</span>
              <img src="/hot.gif" alt="Hot" />
            </a>
          </h3>
          <p>Căn cứ nhu cầu giảng dạy, yêu cầu bổ sung đội ngũ giảng viên tại Phân hiệu Trường Đại học…</p>
          <time datetime="2026-10-19T18:55:08">19/10/2026</time>
        </div>
      </article>

      <div class="side-news-slider">
        <div class="slider-page-group">
          <article class="news-card">
            <a class="card-thumb" href="/truong-dai-hoc-thuy-loi-vinh-danh-22-ca-nhan-nhan-dip-ngay-nha-giao-viet-nam-20-11-60356">
              <img src="/vinh-danh.webp" alt="Trường Đại học Thủy lợi vinh danh 22 cá nhân nhân dịp Ngày Nhà giáo Việt Nam 20/11" />
            </a>
            <div class="card-body">
              <span>Hoạt động chung</span>
              <h3>
                <a href="/truong-dai-hoc-thuy-loi-vinh-danh-22-ca-nhan-nhan-dip-ngay-nha-giao-viet-nam-20-11-60356">
                  <span>Trường Đại học Thủy lợi vinh danh 22 cá nhân nhân dịp Ngày Nhà giáo Việt Nam 20/11</span>
                </a>
              </h3>
              <time datetime="2026-11-20T08:37:47">20/11/2026</time>
            </div>
          </article>
        </div>

        <button type="button" aria-label="Tin trước">‹</button>
        <button type="button" aria-label="Tin tiếp theo">›</button>
      </div>
    </div>
  </div>
</section>
```

---

### 6. CSS Layout minh họa

```css
.news-container {
  max-width: 1400px;
  margin: 0 auto;
}

.news-split-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
}

.slider-page-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.news-card {
  display: flex;
  flex-direction: column;
  flex: 1;
}
```

---

### 7. Kết luận tư duy

```text
news-section

Layout:
news-split-row → featured-news-card + side-news-slider (slider-page-group → news-card)

CSS:
Grid (2fr : 1fr) + Flexbox column (slider-page-group, news-card) + Position cho điều khiển slider

HTML:
section > div > h2 > a + div > (article + div > div > article)
```

---

## 5. Footer Contact Grid (Khối Logo & Thông tin liên hệ ở Chân trang)

### 1. Nhận diện Layout Box

Tên hộp:

```text
footer-contact-grid
```

Cấu trúc:

```text
site-footer
└── footer-container
    └── footer-contact-grid
        ├── footer-brand-box (logo trắng của trường)
        └── footer-contact-item (Địa chỉ, Email, Điện thoại)
            ├── contact-icon
            └── contact-text
                ├── contact-label
                └── contact-value
```

Giải thích:

* Nhóm riêng phần nhận diện và thông tin liên hệ thành hàng đầu tiên của chân trang giúp người dùng tìm thấy địa chỉ, email, số điện thoại ngay lập tức.
* Mỗi `footer-contact-item` tách icon sang trái và khối chữ sang phải để văn bản nhiều dòng không tràn xuống dưới icon.

---

### 2. Tư duy dàn trang CSS

**Layout mode chính:** **CSS Grid** cho khung 4 cột tổng thể trên desktop, kết hợp **Flexbox** cho từng mục liên hệ (`footer-contact-item`) và **Position (`relative` / `absolute`)** cho ảnh logo.

```text
Grid Container:
- footer-contact-grid: grid-template-columns: 1.35fr 1fr 1fr 1fr; align-items: center

Flex Container:
- footer-contact-item: display: flex; align-items: flex-start; gap: 8px
```

```css
.footer-contact-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr 1fr 1fr; /* Tỷ lệ 1.35 : 1 : 1 : 1 */
  align-items: center;
  gap: 32px 48px;
}

.footer-contact-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.footer-brand-box {
  position: relative;
  width: 300px;
  height: 115px;
}
```

* **Tỷ lệ `1.35fr : 1fr : 1fr : 1fr`:** Cột logo đầu tiên rộng hơn 35% so với 3 cột thông tin liên hệ để logo hiển thị cân đối.

---

### 3. Nhận diện nội dung bên trong

| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Logo trắng Trường Đại học Thủy lợi | Ảnh nhận diện thương hiệu | `img` |
| Icon vị trí, phong bì, điện thoại | Biểu tượng trực quan | `span` bọc `svg` (`aria-hidden="true"`) |
| Địa chỉ (`175 Tây Sơn - P. Kim Liên - Hà Nội`) | Thông tin địa chỉ liên hệ | `address` hoặc `p` |
| Email (`daihocthuyloi@tlu.edu.vn`) | Liên kết gửi thư điện tử | `a` (`href="mailto:..."`) |
| Điện thoại (`(024) 38522201`) | Liên kết gọi điện thoại | `a` (`href="tel:..."`) |

---

### 4. Phiên bản chỉ dùng div

```html
<div class="footer-contact-grid">
  <div class="footer-brand-box">
    <div class="logo-img">Logo TLU</div>
  </div>

  <div class="footer-contact-item">
    <div class="contact-icon">Icon</div>
    <div class="contact-text">
      <div class="contact-label">Địa chỉ:</div>
      <div class="contact-value">175 Tây Sơn - P. Kim Liên - Hà Nội</div>
    </div>
  </div>

  <div class="footer-contact-item">
    <div class="contact-icon">Icon</div>
    <div class="contact-text">
      <div class="contact-label">Email:</div>
      <div class="contact-value">daihocthuyloi@tlu.edu.vn</div>
    </div>
  </div>
</div>
```

---

### 5. Phiên bản HTML Semantic

```html
<div class="footer-contact-grid">
  <div class="footer-brand-box">
    <img src="/logo-trang.webp" alt="Trường Đại học Thủy lợi" />
  </div>

  <address class="footer-contact-item">
    <span aria-hidden="true"><svg>...</svg></span>
    <div>
      <p>Địa chỉ:</p>
      <p>175 Tây Sơn - P. Kim Liên - Hà Nội</p>
    </div>
  </address>

  <div class="footer-contact-item">
    <span aria-hidden="true"><svg>...</svg></span>
    <div>
      <p>Email:</p>
      <p><a href="mailto:daihocthuyloi@tlu.edu.vn">daihocthuyloi@tlu.edu.vn</a></p>
    </div>
  </div>

  <div class="footer-contact-item">
    <span aria-hidden="true"><svg>...</svg></span>
    <div>
      <p>Điện thoại:</p>
      <p><a href="tel:02438522201">(024) 38522201</a></p>
    </div>
  </div>
</div>
```

---

### 6. CSS Layout minh họa

```css
.footer-contact-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr 1fr 1fr;
  align-items: center;
  gap: 32px 48px;
}

.footer-contact-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
```

---

### 7. Kết luận tư duy

```text
footer-contact-grid

Layout:
footer-contact-grid → footer-brand-box + 3 × footer-contact-item (icon + text)

CSS:
Grid (1.35fr : 1fr : 1fr : 1fr) + Flexbox row

HTML:
div > (div > img) + (address | div > span + div > p + p/a)
```

---

## 6. Footer Links, Map & Copyright (Khối 4 cột danh mục, Bản đồ & Bản quyền)

### 1. Nhận diện Layout Box

Tên hộp:

```text
footer-links-grid
```

Cấu trúc:

```text
site-footer
└── footer-container
    ├── footer-links-grid
    │   ├── footer-col-section ("Giới thiệu", "Truy cập nhanh", "Theo dõi TLU", "Trường Đại học Thủy lợi")
    │   │   ├── footer-col-title
    │   │   └── footer-link-list (hoặc footer-map-box)
    │   │       └── footer-link-item > social-link (icon + tên kênh)
    └── footer-copyright
```

Giải thích:

* Chia chân trang thành 4 cột chuyên đề rõ ràng (3 cột điều hướng/mạng xã hội + 1 cột bản đồ trực quan) và 1 dòng bản quyền căn giữa ở dưới cùng.

---

### 2. Tư duy dàn trang CSS

**Layout mode chính:** **CSS Grid** cho lưới 4 cột bằng nhau trên desktop (`lg:grid-cols-4`), kết hợp **Inline-flex** cho các liên kết mạng xã hội có icon; danh sách liên kết dọc và dòng bản quyền sử dụng **Normal Flow**.

```text
Grid Container:
- footer-links-grid: grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 48px

Flex Container:
- social-link: display: inline-flex; align-items: center; gap: 8px
```

```css
.footer-links-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 48px;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.footer-map-box {
  width: 100%;
  height: 152px;
}

.footer-copyright {
  text-align: center;
}
```

* **Nơi KHÔNG cần Flexbox:** Danh sách liên kết `<ul>` trong từng cột và đoạn văn bản quyền `<p>` ở đáy trang đều xếp dọc tự nhiên theo `Normal Flow`.

---

### 3. Nhận diện nội dung bên trong

| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Mỗi cột thông tin ở footer | Khối chuyên đề độc lập | `section` |
| Tiêu đề mỗi cột (`Giới thiệu`, `Truy cập nhanh`...) | Tiêu đề mục cấp 3 | `h3` (gạch chân dùng `span` `aria-hidden="true"`) |
| Các liên kết điều hướng & mạng xã hội | Danh sách liên kết | `ul`, `li`, `a` (`svg` + `span`) |
| Bản đồ Google Maps Trường ĐH Thủy lợi | Khung nhúng bản đồ | `div` > `iframe` |
| Dòng bản quyền © 2026 & đơn vị phát triển | Thông tin bản quyền | `p` > `a` |

---

### 4. Phiên bản chỉ dùng div

```html
<div class="footer-links-grid">
  <div class="footer-col-section">
    <div class="footer-col-title">Giới thiệu</div>
    <div class="footer-link-list">
      <div class="footer-link-item">Tổng quan</div>
      <div class="footer-link-item">Sứ mạng</div>
    </div>
  </div>

  <div class="footer-col-section">
    <div class="footer-col-title">Theo dõi TLU</div>
    <div class="footer-link-list">
      <div class="footer-link-item">
        <div class="social-link">
          <div class="social-icon">Icon</div>
          <div class="social-name">Facebook</div>
        </div>
      </div>
    </div>
  </div>

  <div class="footer-col-section">
    <div class="footer-col-title">Trường Đại học Thủy lợi</div>
    <div class="footer-map-box">Map iframe</div>
  </div>
</div>

<div class="footer-copyright">Bản quyền © 2026 Trường Đại học Thủy lợi...</div>
```

---

### 5. Phiên bản HTML Semantic

```html
<div class="footer-links-grid">
  <section>
    <h3>Giới thiệu<span aria-hidden="true"></span></h3>
    <ul>
      <li><a href="/gioi-thieu">Tổng quan</a></li>
      <li><a href="/su-mang-muc-tieu-chien-luoc">Sứ mạng</a></li>
    </ul>
  </section>

  <section>
    <h3>Theo dõi TLU<span aria-hidden="true"></span></h3>
    <ul>
      <li>
        <a class="social-link" href="https://www.facebook.com/daihocthuyloi1959" target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true">...</svg>
          <span>Facebook</span>
        </a>
      </li>
    </ul>
  </section>

  <section>
    <h3>Trường Đại học Thủy lợi<span aria-hidden="true"></span></h3>
    <div class="footer-map-box">
      <iframe title="Bản đồ Trường Đại học Thủy lợi" src="https://www.google.com/maps/embed?..."></iframe>
    </div>
  </section>
</div>

<p class="footer-copyright">
  Bản quyền © 2026 Trường Đại học Thủy lợi. Phát triển bởi
  <a href="https://ttth.tlu.edu.vn" target="_blank" rel="noopener noreferrer">Trung tâm Công nghệ số &amp; Học liệu TLU</a>
</p>
```

---

### 6. CSS Layout minh họa

```css
.footer-links-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 48px;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
```

---

### 7. Kết luận tư duy

```text
footer-links-grid & copyright

Layout:
footer-links-grid → 4 cột (3 cột danh sách liên kết + 1 cột bản đồ) + footer-copyright

CSS:
Grid 4 cột trên desktop + Inline-flex cho liên kết mạng xã hội + Normal Flow cho bản quyền

HTML:
div > (section > h3 + ul > li > a) + (section > h3 + div > iframe) + p > a
```

---

# 3. NHẬN DIỆN FLEXBOX TRÊN TOÀN TRANG

```text
PAGE (body)                          [FLEX - column, min-height: 100%]
│
├── SITE-HEADER
│   ├── header-container             [FLEX - row, space-between, align-center]
│   │   ├── brand-box                (Position: relative cho ảnh fill)
│   │   └── header-actions           [FLEX - row, align-center, gap: 12px]
│   │       ├── search-box           (Position: relative/absolute cho nút tìm kiếm)
│   │       ├── lang-switcher        [FLEX - row, align-center]
│   │       └── mobile-menu-trigger  (Button đơn lẻ)
│   └── nav-list                     [FLEX - row, align-stretch]
│       └── nav-item                 [FLEX ITEM (flex: 1) + Position: relative]
│           ├── nav-trigger          [FLEX - row, justify-center, align-center, gap: 6px]
│           └── dropdown-panel       (Position: absolute; danh sách con dùng Normal Flow)
│
├── SITE-MAIN                        [FLEX ITEM (flex: 1)]
│   ├── HERO-SECTION
│   │   ├── swiper-track             [FLEX - row]
│   │   └── pagination-dots          [FLEX - row, gap: 6px]
│   └── NEWS-SECTION
│       ├── slider-page-group        [FLEX - column, gap: 15px]
│       │   └── news-card (desktop)  [FLEX - column, flex: 1]
│       ├── mobile-news-card         [FLEX - row, gap: 10px]
│       ├── slider-controls          [FLEX - row, space-between]
│       └── slider-dots              [FLEX - row, gap: 5px]
│
└── SITE-FOOTER
    ├── footer-contact-item          [FLEX - row, items-start, gap: 8px]
    └── social-link                  [INLINE-FLEX - row, items-center, gap: 8px]
```

* **Nested Flexbox:**
  * `body` (`flex-col`) lồng `site-main` (`flex-1`).
  * `header-container` (`flex-row`) lồng `header-actions` (`flex-row`) và `lang-switcher` (`flex-row`).
  * `nav-list` (`flex-row`) lồng `nav-item` (`flex-1`) và `nav-trigger` (`flex-row`).
  * `slider-page-group` (`flex-col`) lồng các `news-card` (`flex-col`, `flex-1`).
* **Nơi KHÔNG cần Flexbox:** Danh sách liên kết dọc trong `dropdown-list` và `footer` (`ul > li`), phần nội dung văn bản trong `featured-news-card`, và dòng bản quyền `footer-copyright` đều dùng `Normal Flow`.

---

# 4. NHẬN DIỆN GRID TRÊN TOÀN TRANG

| Vùng giao diện | Cấu trúc Grid | Lý do chọn Grid thay vì Flexbox |
|---|---|---|
| Khung Section Tin Tức (`news-outer-grid`) | `grid-template-columns: repeat(3, minmax(0, 1fr))` | Chia bố cục tổng thể theo 3 phần cột cố định trên màn hình lớn (`lg:col-span-2`). |
| Hàng Tin Tức chính (`news-split-row`) | `grid-template-columns: 2fr 1fr` | Chia tỷ lệ chiều rộng rõ ràng `2 : 1` giữa bài tiêu điểm và slider tin phụ. |
| Khối liên hệ Footer (`footer-contact-grid`) | `grid-template-columns: 1.35fr 1fr 1fr 1fr` | Kiểm soát đồng thời cột logo rộng hơn (`1.35fr`) và 3 cột thông tin đều nhau, tự động đổi sang 2 cột trên tablet. |
| Khối danh mục & Bản đồ Footer (`footer-links-grid`) | `grid-template-columns: repeat(4, minmax(0, 1fr))` | Sắp xếp 4 cột thẳng hàng theo cả trục ngang và dọc, chuyển đổi 4 → 2 → 1 cột mượt mà qua các breakpoint. |

---

# 5. NHẬN DIỆN RESPONSIVE BEHAVIOR

| Thành phần | Desktop (`lg` $\ge 1024\text{px}$ / $1025\text{px}$) | Tablet (`sm` / `md`: $640\text{px} - 1024\text{px}$) | Mobile ($< 640\text{px}$) | Kỹ thuật xử lý |
|---|---|---|---|---|
| **Header Top Bar** | Logo lớn (`350px`), hiện `search-box` (`500px`), `lang-switcher`, ẩn nút menu mobile | Logo vừa (`300px`), ẩn `search-box`, hiện `mobile-menu-trigger` | Logo gọn (`220px`, chống tràn), ẩn `search-box`, hiện `lang-switcher` + nút menu | Ẩn/hiện theo breakpoint (`hidden` / `block`) + co giãn kích thước |
| **Main Navigation** | Thanh xanh ngang 8 mục + dropdown hover/focus | Ẩn thanh ngang, chuyển sang menu mobile | Ẩn thanh ngang, chuyển sang menu mobile | `hidden min-[1025px]:block` |
| **News Section** | Lưới `2fr : 1fr` (bài lớn trái + slider dọc phải) | Giữ `2fr : 1fr` từ `md` ($\ge 768\text{px}$) trở lên | Chuyển sang 1 cột dọc; tin phụ đổi thành thẻ ngang (`ảnh 90×90` trái + chữ phải) | Chuyển đổi hướng Flex (`flex-col` ↔ `flex-row`) & ẩn/hiện layout theo `md` |
| **Footer Contact** | 4 cột (`1.35fr 1fr 1fr 1fr`), căn giữa dọc | 2 cột (`sm:grid-cols-2`) | 1 cột xếp chồng dọc (`gap-y-8`) | Thay đổi `grid-template-columns` theo breakpoint |
| **Footer Links & Map** | 4 cột bằng nhau (`lg:grid-cols-4`) | 2 cột (`sm:grid-cols-2`) | 1 cột xếp chồng dọc (`gap-y-12`) | Thay đổi `grid-template-columns` theo breakpoint |

---

# 6. CÂY DOM GIẢ LẬP TOÀN TRANG

## Phiên bản 1: DOM chỉ dùng `div` (Dành cho người mới học bố cục)

```text
div.page
├── div.site-header
│   ├── div.header-top
│   │   └── div.header-container
│   │       ├── div.brand-box > div.logo-link > div.logo-img
│   │       └── div.header-actions
│   │           ├── div.search-box > div.search-input + div.search-btn
│   │           ├── div.lang-switcher
│   │           └── div.mobile-menu-trigger
│   └── div.main-nav
│       └── div.nav-container
│           └── div.nav-list
│               └── div.nav-item
│                   ├── div.nav-trigger
│                   └── div.dropdown-panel > div.dropdown-list > div.dropdown-item
├── div.site-main
│   ├── div.hero-section
│   │   └── div.swiper-container
│   │       ├── div.swiper-track > div.swiper-slide > div.hero-media
│   │       └── div.pagination-dots > div.dot
│   └── div.news-section
│       └── div.news-container > div.news-outer-grid > div.news-main-column
│           ├── div.section-heading
│           └── div.news-split-row
│               ├── div.featured-news-card > div.card-thumb + div.card-body
│               └── div.side-news-slider > div.slider-page-group > div.news-card
└── div.site-footer
    └── div.footer-container
        ├── div.footer-contact-grid
        │   ├── div.footer-brand-box > div.logo-img
        │   └── div.footer-contact-item > div.contact-icon + div.contact-text
        ├── div.footer-links-grid
        │   └── div.footer-col-section > div.footer-col-title + div.footer-link-list
        └── div.footer-copyright
```

## Phiên bản 2: DOM HTML Semantic (Chuẩn ngữ nghĩa & trợ năng)

```text
body.page
├── header.site-header
│   ├── div.header-top > div.header-container
│   │   ├── a.brand-box > img
│   │   └── div.header-actions
│   │       ├── form.search-box > label + input + button > svg
│   │       ├── div.lang-switcher > button
│   │       └── button.mobile-menu-trigger > svg
│   └── nav.main-nav > div.nav-container
│       └── ul.nav-list
│           └── li.nav-item
│               ├── a.nav-trigger (hoặc button) > span + svg
│               └── div.dropdown-panel > ul.dropdown-list > li.dropdown-item > a
├── main.site-main
│   ├── section.hero-section
│   │   └── div.swiper-container
│   │       ├── div.swiper-track > div.swiper-slide > (picture > img | video)
│   │       └── div.pagination-dots > button
│   └── section.news-section
│       └── div.news-container > div.news-outer-grid > div.news-main-column
│           ├── h2.section-heading > a
│           └── div.news-split-row
│               ├── article.featured-news-card > a > img + div > (span + h3 > a + p + time)
│               └── div.side-news-slider
│                   ├── div.slider-page-group > article.news-card > a > img + div > (span + h3 > a + time)
│                   └── button (‹ / ›)
└── footer.site-footer
    └── div.footer-container
        ├── div.footer-contact-grid
        │   ├── div.footer-brand-box > img
        │   └── address.footer-contact-item (hoặc div) > span + div > p + p/a
        ├── div.footer-links-grid
        │   ├── section > h3 + ul > li > a
        │   └── section > h3 + div > iframe
        └── p.footer-copyright > a
```

---

# 7. BẢNG TỔNG HỢP TOÀN TRANG

| Component | Layout Box | Layout Technique | Flex Container? | Flex Items | Nội dung bên trong | HTML semantic |
|---|---|---|---|---|---|---|
| **Header Top Bar** | `header-top`, `header-container`, `header-actions` | Flexbox + Position (`relative`/`absolute`) | Có | `brand-box`, `header-actions`, `search-box`, `lang-switcher`, `mobile-menu-trigger` | Logo trường, ô tìm kiếm, nút chuyển ngữ VN/EN, nút menu mobile | `header`, `a`, `img`, `form`, `label`, `input`, `button`, `svg` |
| **Main Navigation** | `main-nav`, `nav-list`, `nav-item`, `dropdown-panel` | Flexbox + Position (`relative`/`absolute`) | Có (`nav-list`, `nav-trigger`) | `nav-item`, text + icon | Danh sách 8 mục điều hướng chính & menu thả xuống | `nav`, `ul`, `li`, `a`, `button`, `span`, `svg` |
| **Hero Carousel** | `hero-section`, `swiper-track`, `swiper-slide` | Flexbox + Position (`relative`/`absolute`) | Có (`swiper-track`, `pagination-dots`) | `swiper-slide`, các chấm điều hướng | Banner ảnh (`srcset`) và video nổi bật đầu trang | `section`, `picture`, `img`, `video`, `button` |
| **Featured News Card** | `featured-news-card`, `card-thumb`, `card-body` | Normal Flow + Position (`img` fill) | Không | - | Ảnh đại diện, chuyên mục, tiêu đề + icon Hot, mô tả ngắn, ngày đăng | `article`, `a`, `img`, `span`, `h3`, `p`, `time` |
| **Side News Slider** | `side-news-slider`, `slider-page-group`, `news-card` | Flexbox (`column` trên desktop, `row` trên mobile) + Position | Có | `news-card`, nút `‹`/`›`, các chấm slide | Các nhóm bản tin phụ lật trang & nút điều khiển | `article`, `a`, `img`, `span`, `h3`, `time`, `button` |
| **Footer Contact Grid** | `footer-contact-grid`, `footer-contact-item` | CSS Grid (`1.35fr 1fr 1fr 1fr`) + Flexbox row | Có (`footer-contact-item`) | Icon, khối nhãn + giá trị | Logo trắng, địa chỉ, email (`mailto:`), điện thoại (`tel:`) | `footer`, `img`, `address`, `span`, `p`, `a` |
| **Footer Links & Map** | `footer-links-grid`, `social-link`, `footer-map-box` | CSS Grid (4 cột) + Inline-flex | Có (`social-link`) | Icon mạng xã hội, tên kênh | 3 cột liên kết điều hướng/MXH & 1 cột Google Maps nhúng | `section`, `h3`, `ul`, `li`, `a`, `span`, `iframe` |
| **Footer Copyright** | `footer-copyright` | Normal Flow (`text-center`) | Không | - | Dòng bản quyền © 2026 & liên kết đơn vị phát triển | `p`, `a` |

---

# 8. CHECKLIST TƯ DUY DÀNH CHO SINH VIÊN

```text
[1] Nhìn thấy một vùng giao diện
        ↓
[2] Khoanh hộp (chia thành các khối chữ nhật từ lớn đến nhỏ)
        ↓
[3] Đặt tên class theo vai trò (header, nav, hero, news-card, footer...)
        ↓
[4] Xác định quan hệ cha – con (ai bọc ai?)
        ↓
[5] Kiểm tra cách sắp xếp các phần tử con trực tiếp:
        ├── Cần xếp trên 1 hàng / căn chỉnh linh hoạt theo 1 trục? ──→ Flexbox
        └── Không
             ↓
        ├── Có cấu trúc hàng × cột / tỷ lệ cột cố định (2fr:1fr, 4 cột)? ──→ CSS Grid
        └── Chỉ xếp chồng từ trên xuống dưới tự nhiên? ──→ Normal Flow (Block)
        ↓
[6] Cần đè lớp (dropdown, nút chuyển slide, ảnh phủ khung)? ──→ Position (relative ở cha + absolute ở con)
        ↓
[7] Xác định kiểu nội dung & chọn HTML semantic chuẩn (article, section, nav, time, button, a, address...)
```

---

# 9. NGUYÊN TẮC ĐẶT TÊN CLASS & CÁC LỖI CẦN TRÁNH

### Nguyên tắc đặt tên class
* **Đặt tên theo vai trò/chức năng:** `header-container`, `brand-box`, `nav-list`, `dropdown-panel`, `featured-news-card`, `side-news-slider`, `footer-contact-item`, `footer-copyright`.
* **Tránh đặt tên theo vị trí hoặc màu sắc:** Không dùng `left-col`, `right-box`, `blue-bar`, `box-1`, `box-2` vì khi thay đổi giao diện responsive hoặc màu chủ đạo sẽ làm tên class mất ý nghĩa.

### 5 lỗi tư duy phổ biến cần tránh
1. **Lạm dụng thẻ `<div>` cho mọi nội dung:** Cần dùng đúng thẻ ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<time>`, `<address>`, `<footer>`) để tối ưu SEO và trình đọc màn hình.
2. **Nhầm lẫn giữa `<a>` và `<button>`:** Dùng `<a>` khi bấm để mở đường dẫn URL; dùng `<button>` khi bấm để kích hoạt hành động giao diện (mở menu, chuyển slide, gửi form tìm kiếm).
3. **Dùng CSS Grid cho mọi thứ hoặc Flexbox cho mọi thứ:** Dùng **Flexbox** cho bố cục 1 chiều (thanh menu, cụm icon + chữ, thẻ tin ngang/dọc đơn giản) và dùng **CSS Grid** cho bố cục lưới nhiều cột có tỷ lệ rõ ràng (`2fr : 1fr`, `1.35fr : 1fr : 1fr : 1fr`, lưới 4 cột).
4. **Dùng `position: absolute` mà quên đặt `position: relative` ở hộp cha:** Khi làm `dropdown-panel` hoặc nút điều hướng trên slider, luôn đặt `position: relative` ở phần tử cha làm mốc.
5. **Bỏ qua thuộc tính ngữ nghĩa hỗ trợ (`alt`, `datetime`, `aria-label`):** Ảnh đại diện bài viết cần `alt` mô tả nội dung, ngày đăng cần `<time datetime="...">`, và các nút chỉ có biểu tượng (`‹`, `›`, nút tìm kiếm) cần `aria-label`.