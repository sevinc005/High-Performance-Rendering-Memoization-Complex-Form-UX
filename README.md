# High-Performance-Rendering-Memoization-Complex-Form-UX
## ✨ Əsas Funksiyalar və Optimizasiyalar

### 1. ⏱️ Sorğu Optimizasiyası (Debounce Mexanizmi)
* **Problem:** Hər bir hərf yazıldıqca asinxron olaraq verilənlər bazasına sorğu göndərilməsi həm tətbiqin performansını aşağı salır, həm də lazımsız şəbəkə yükü yaradır.
* **Həlli:** E-poçt və İstifadəçi Adı sahələrində **400ms-lik Debounce** mexanizmi tətbiq edilmişdir. İstifadəçi yazmağı bitirdikdən 400ms sonra `mockDb.js` üzərindən asinxron yoxlama (e-poçt / istifadəçi adı unikal olmalıdır) işə düşür.

### 2. ⚡ Avtomatik Saxlama (Auto-Save to LocalStorage)
* Formanın daxilindəki bütün sahələr uğurla validasiya olunduqdan **1 saniyə sonra** məlumatlar avtomatik olaraq `localStorage`-ə qaralama (draft) kimi yazılır.
* Səhifə yenilənsə belə, istifadəçinin daxil etdiyi məlumatlar və "Keçərlidir" statusları itmir.

### 3. 🛡️ İki Mərhələli Validasiya Sistemi
* **Sinxron Validasiya:** Regex format yoxlamaları (Məsələn: İstifadəçi adında yalnız hərflər, rəqəmlər və `_` işarəsi yoxlanışı).
* **Asinxron Validasiya:** Verilənlər bazasında məlumatın təkrar olub-olmamasının `Promise` mexanizmi ilə simulyasiyası.

### 4. 🧭 Təmiz UX və Modullararası Keçid
* "Qeydiyyatı Tamamla" düyməsinə kliklədikdə, HTML-in təbii `submit` (səhifəni yeniləmə) hadisəsinin qarşısı `e.preventDefault()` vasitəsilə alınır.
* Uğurlu qeydiyyatdan sonra `localStorage`-dəki müvəqqəti qaralamalar təmizlənir və istifadəçi React State idarəetməsi ilə rəvan şəkildə **Canlı Dashboard** moduluna yönləndirilir.

---

## 📂 Qovluq Arxitekturası (Modular & Scalable)

Müəllimin *"App.jsx-in həm marşrut, həm API idarə etməsi səhvdir, kod daha modul olmalıdır"* rəyinə uyğun olaraq layihə Atom dizayn strukturuna yaxın bölünmüşdür:

```text
src/
├── component/
│   └── chart/
│       └── form/
│           ├── FormFields.jsx       # Xanaların birgə toplandığı form layotu
│           ├── InputField.jsx       # Təkrar istifadə edilə bilən atomar input komponenti
│           └── StatusIndicator.jsx  # Avtomatik saxlama vəziyyətini göstərən indikator
├── hooks/
│   └── useFormValidation.js         # Formanın bütün validasiya və biznes məntiqi (Custom Hook)
├── pages/
│   ├── ComplexForm/
│   │   ├── index.jsx                # Mürəkkəb formanın ana səhifəsi
│   │   └── complexForm.css          # Modula məxsus xarici CSS faylı
│   ├── LiveDashboard/
│   │   └── index.jsx                # Canlı Dashboard Modulu (SVG Qrafiklər)
│   └── VirtualList/
│       └── index.jsx                # Böyük verilənləri render edən siyahı modulu
├── helper/
│   └── mock/
│       └── mockDb.js                # Asinxron verilənlər bazası simulyasiyası
└── App.jsx                          # Səhifələrarası tab naviqasiyasını idarə edən ana mərkəz
