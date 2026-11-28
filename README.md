<div align="center">

# ⚽ Oued Zem Sports Club Portal
### Multilingual Sports & Athletics Club Web Platform (Arabic / Français)

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Smooth_Animations-black?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![i18n](https://img.shields.io/badge/i18n-Arabic_%26_French_RTL-darkgreen?style=for-the-badge)](#-multilingual--rtl-engine)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

<p align="center">
  A sports club and athletics facility portal engineered with React 19, TypeScript, and Tailwind CSS 4. Features bilingual support (Arabic RTL & French LTR), interactive gallery lightboxes, and smooth Framer Motion micro-interactions.
</p>

[Key Features](#-key-features) • [Platform Modules](#-platform-modules) • [Multilingual Engine](#-multilingual--rtl-engine) • [Architecture](#-architecture) • [Getting Started](#-getting-started) • [Author](#-author)

</div>

---

## 📌 Overview

Sports associations and athletic academies require a modern digital presence to showcase facilities, announce training programs, celebrate match victories, and facilitate member registrations.

**Oued Zem Sports Club Portal** is a web portal built for sports fans, athletes, and local youth in Oued Zem, Morocco. Built with modern web standards, it offers native bilingual switching between **Arabic (العربية)** with RTL layout orientation and **French (Français)** with LTR layout orientation, paired with interactive media galleries and instant direct communication channels.

---

## ✨ Key Features

- 🌍 **Dual-Language i18n Architecture:** Seamless dynamic switching between Arabic and French with complete bidirectional RTL/LTR layout mirroring via `LanguageContext`.
- ⚡ **Next-Gen Frontend Stack:** Powered by **React 19**, **TypeScript 5.9**, and **Tailwind CSS 4** for zero-runtime CSS overhead.
- 🎬 **Fluid Micro-Interactions:** Scroll-triggered entry reveals, hover states, and smooth spring physics powered by **Framer Motion**.
- 🖼️ **Interactive Lightbox Gallery:** High-resolution photo showcase with zoom and swipe gestures powered by `react-photo-view`.
- 📞 **Instant Action Floating Triggers:** Persistent quick-access floating contact buttons for WhatsApp inquiries and direct phone dispatch.
- 📱 **Mobile-First Responsive Layout:** Fluid design adapting from mobile displays to desktop monitors.

---

## 🌐 Multilingual & RTL Engine

```mermaid
flowchart LR
    User["Visitor / Club Fan"] --> Toggle{"Language Switcher"}
    
    Toggle -->|Select 'العربية'| AR["Arabic Context (ar.ts)"]
    Toggle -->|Select 'Français'| FR["French Context (fr.ts)"]
    
    AR --> RTL["Apply dir='rtl' + Arabic Typography"]
    FR --> LTR["Apply dir='ltr' + Latin Typography"]
    
    RTL --> UI["Render Club Portal Components"]
    LTR --> UI
```

---

## 🏛️ Platform Modules

```mermaid
flowchart TD
    Shell["App Root (App.tsx)"]

    subgraph Header ["Navigation & Locale"]
        Navbar["Navbar (Logo, NavLinks, Language Toggle)"]
    end

    subgraph Content ["Interactive Sections"]
        Hero["Hero Banner (Call to Action & Highlights)"]
        About["About Us (Club History, Mission & Values)"]
        Services["Programs & Services (Football, Fitness, Training)"]
        WhyChooseUs["Why Choose Us (Certified Coaches & Facilities)"]
        Gallery["Media Showcase (Interactive Photo Lightbox)"]
        Reviews["Community Testimonials & Player Feedback"]
        Contact["Contact & Inquiries (Direct Message Form)"]
    end

    subgraph Persistent ["Persistent Overlays"]
        Floating["Floating Action Triggers (WhatsApp & Phone Call)"]
        Footer["Footer (Social Channels, Sponsor Links, Map)"]
    end

    Shell --> Header
    Shell --> Content
    Shell --> Persistent
```

---

## 📂 Project Structure

```text
ouedzem-sports-club-website/
│
├── index.html              # HTML5 entry with dynamic dir and lang attributes
├── vite.config.ts          # Vite 7 build and plugin configuration
├── tailwind.config.js      # Tailwind CSS 4 theme settings
├── tsconfig.json           # TypeScript configuration
└── src/
    ├── components/         # Modular UI section components
    │   ├── Navbar.tsx      # Responsive header with language toggle
    │   ├── Hero.tsx        # Dynamic landing hero with CTA
    │   ├── About.tsx       # Club background and history
    │   ├── Services.tsx    # Training disciplines and schedules
    │   ├── Gallery.tsx     # Lightbox photo gallery
    │   ├── Contact.tsx     # Location and contact form
    │   └── FloatingButtons.tsx # Persistent communication triggers
    ├── translations/       # Internationalization dictionary
    │   ├── ar.ts           # Arabic translation keys
    │   ├── fr.ts           # French translation keys
    │   └── LanguageContext.tsx # Global locale state provider
    ├── App.tsx             # Main page composer
    └── main.tsx            # React 19 bootstrap entry
```

---

## 🚀 Getting Started

### Prerequisites
* **Node.js 18+** or **Node.js 20+**
* **npm** or **yarn**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Rida1019-taki/ouedzem-sports-club-website.git
   cd ouedzem-sports-club-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

Navigate to [http://localhost:5173](http://localhost:5173).

---

## 👨‍💻 Author

**Rida Taki**  
*Full Stack & Mobile Developer | Java, Spring Boot, React, Flutter*

- 🌐 **Portfolio:** [www.ridataki.dev](https://www.ridataki.dev/)
- 💼 **LinkedIn:** [linkedin.com/in/rida-taki-bb44a8350](https://www.linkedin.com/in/rida-taki-bb44a8350)
- 🐙 **GitHub:** [@Rida1019-taki](https://github.com/Rida1019-taki)
- ✉️ **Email:** [takirida72@gmail.com](mailto:takirida72@gmail.com)

---

<div align="center">
  <sub>Built with ❤️ by Rida Taki. If you found this repository useful, consider giving it a ⭐!</sub>
</div>
