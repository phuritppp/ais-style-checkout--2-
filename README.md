# AIS Style Checkout & Privilege Project

โปรเจคนี้เป็น Web Application ที่พัฒนาด้วย **React 19**, **TypeScript** และ **Tailwind CSS** โดยเน้นโครงสร้างแบบ **Atomic Design** และ **Component-Based** เพื่อให้ง่ายต่อการนำไปเชื่อมต่อกับ **Adobe Experience Manager (AEM)** หรือย้ายไปใช้กับ **Next.js** ในอนาคต

---

## 🏗 Project Structure (โครงสร้างโปรเจค)

```text
/
├── components/           # UI Components
├── pages/                # Views
├── public/               # Static Assets
│   └── mocks/            # ✅ JSON Files สำหรับจำลอง API Response
│       ├── order-summary.json
│       └── products.json
├── services/             # ✅ API Service Layer (fetch)
│   └── api.ts
├── types.ts              # TypeScript Interfaces
└── App.tsx               # Routing
```

---

## 🌐 API Simulation (วิธีจำลอง API)

เราได้เปลี่ยนจากการใช้ Hardcoded Data ในไฟล์ มาเป็นการใช้ `fetch()` เรียกไฟล์ JSON จริงๆ เพื่อให้ใกล้เคียงกับการทำงานของ Frontend ที่ต่อกับ Backend หรือ AEM มากที่สุด

### วิธีการทำงาน:
1.  **ไฟล์ JSON:** ข้อมูลถูกเก็บไว้ในโฟลเดอร์ `public/mocks/` ในรูปแบบโครงสร้างมาตรฐาน `{ status: "success", data: ... }`
2.  **Service Layer:** ไฟล์ `services/api.ts` จะทำหน้าที่:
    *   Simulate Network Delay (หน่วงเวลาสุ่ม 0.5 - 1s) เพื่อทดสอบ Loading State
    *   ใช้ `fetch` ไปยัง path ของไฟล์ JSON
    *   ตรวจสอบ HTTP Status และ Parse Data
3.  **การเปลี่ยนเป็น API จริง:**
    เพียงแค่แก้ URL ใน `fetchClient` จาก `/mocks/...` เป็น `https://api.your-backend.com/...` ก็สามารถใช้งานได้ทันที

---

## 🎨 การปรับแต่ง Theme (Customization)

เนื่องจากโปรเจคนี้ใช้ **Tailwind CSS (CDN Version)** การตั้งค่าทั้งหมดจะอยู่ที่ไฟล์ `index.html` ในส่วน `<script>`

### 1. การเปลี่ยนสีหลัก (Color Palette)
ไปที่ไฟล์ `index.html` ค้นหา `tailwind.config` และแก้ไขค่าสีในส่วน `extend.colors.ais`:

```javascript
// index.html
colors: {
  ais: {
    dark: '#164538',    // สีเขียวเข้ม (Header)
    primary: '#85bd3e', // สีเขียวหลัก (ปุ่ม, ไฮไลท์)
    light: '#eef6e1',   // สีพื้นหลังอ่อนๆ
    bg: '#ffffff',      // สีพื้นหลังหลัก
    text: '#2e2e2e',    // สีตัวหนังสือ
    // ...
  }
}
```

### 2. การเปลี่ยน Font (Typography)

#### วิธี A: ใช้ Google Fonts (ออนไลน์)
1.  เลือกฟอนต์ที่ต้องการจาก [Google Fonts](https://fonts.google.com/)
2.  นำ Link tag มาใส่ใน `<head>` ของ `index.html`
3.  เปลี่ยนชื่อฟอนต์ใน `tailwind.config`

```html
<!-- index.html -->
<head>
    <!-- 1. ใส่ Link Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;700&display=swap" rel="stylesheet">
    
    <script>
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              // 2. เปลี่ยนชื่อฟอนต์ที่นี่
              sans: ['Sarabun', 'sans-serif'], 
            },
          }
        }
      }
    </script>
</head>
```

#### วิธี B: ใช้ Local Fonts (ไฟล์ในเครื่อง)
หากคุณมีไฟล์ฟอนต์ (เช่น `.woff2`, `.ttf`) และต้องการโหลดจากเครื่องเอง:

1.  สร้างโฟลเดอร์ `public/fonts/` และนำไฟล์ฟอนต์ไปวาง
2.  เพิ่ม `@font-face` ในส่วน `<style>` ของ `index.html`
3.  อัปเดต config ของ Tailwind

```html
<!-- index.html -->
<style>
    /* 1. ประกาศ @font-face */
    @font-face {
        font-family: 'MyCustomFont';
        src: url('/fonts/MyFont-Regular.woff2') format('woff2');
        font-weight: 400;
        font-style: normal;
    }
    
    @font-face {
        font-family: 'MyCustomFont';
        src: url('/fonts/MyFont-Bold.woff2') format('woff2');
        font-weight: 700;
        font-style: normal;
    }

    body {
        /* 2. บังคับใช้เป็น Default */
        font-family: 'MyCustomFont', sans-serif;
    }
</style>

<script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
             // 3. ตั้งค่าให้ Tailwind รู้จัก
            sans: ['MyCustomFont', 'sans-serif'], 
          },
        }
      }
    }
</script>
```

---

## 📖 วิธีการใช้งานแต่ละหน้า

### 1. หน้าสรุปรายการ (Summary Page)
*   **Route:** `/`
*   เรียก API: `getOrderSummary` -> `/mocks/order-summary.json`

### 2. หน้าสิทธิพิเศษ (Privilege Page)
*   **Route:** `/#/privilege`
*   เรียก API: `getPrivilegeProducts` -> `/mocks/products.json`

---

## 🛠 การติดตั้งและรันโปรเจค

1.  **ติดตั้ง Dependencies:**
    ```bash
    npm install
    ```

2.  **รันโปรเจค (Development Mode):**
    ```bash
    npm start
    ```

3.  **เข้าใช้งาน:**
    เปิด Browser ไปที่ `http://localhost:3000`
