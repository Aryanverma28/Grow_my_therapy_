# Grow My Therapy - Internship Assignment

A therapy website built as part of the Grow My Therapy Stage 2 Internship Selection Process. This project demonstrates frontend development skills by cloning and redesigning a professional therapy website using modern web technologies.

## 🎯 Project Overview

This assignment consists of three parts:

- **Part 1**: Homepage clone of the Lilac Squarespace template
- **Part 2**: Redesigned version with custom branding for Dr. Maya Reynolds
- **Part 3**: Custom "Our Office" section showcasing therapy space

## 🚀 Live Routes

### `/` - Lilac Template Clone (Part 1)

A pixel-perfect recreation of the [Lilac Squarespace Template](https://lilac-template.squarespace.com/) featuring:

- Hero section with elegant imagery
- Specialty services showcase
- Professional background
- FAQ section
- Contact information

### `/part2_3` - Dr. Maya Reynolds (Parts 2 & 3)

A complete redesign with custom branding:

- **Therapist**: Dr. Maya Reynolds, PsyD
- **Location**: Santa Monica, California
- **Specialties**: Anxiety & Panic, Trauma (EMDR), Burnout & Perfectionism
- **Custom Section**: "A Calm Space for Healing" - showcasing office interiors

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Images**: Next.js Image optimization with Unsplash
- **TypeScript**: Full type safety

## 📦 Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the homepage clone.

Open [http://localhost:3000/part2_3](http://localhost:3000/part2_3) to view the redesigned version.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
assignment/
├── app/
│   ├── page.tsx           # Part 1: Lilac Template Clone
│   ├── part2_3/
│   │   └── page.tsx       # Parts 2 & 3: Dr. Maya Reynolds
│   ├── layout.tsx
│   └── globals.css
├── public/
│   ├── Dr. Maya Reynolds.png
│   ├── office1.jpeg
│   └── office2.jpeg
└── ASSIGNMENT_README.md   # Detailed assignment documentation
```

## ✨ Key Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Smooth Scrolling**: Enhanced navigation experience
- **Optimized Images**: Next.js Image component for performance
- **Custom Typography**: Professional serif and sans-serif combinations
- **Accessibility**: Semantic HTML and ARIA labels
- **SEO Ready**: Proper meta tags and structure

## 🎨 Design Highlights

### Lilac Template (/)

- Beige and green color palette (#f5f3f0, #2d3e2d)
- Rounded-t-full image containers
- Light font weights and generous spacing
- Minimal, elegant aesthetic

### Dr. Maya Reynolds (/part2_3)

- Warm amber and orange theme (#amber-600, #amber-50)
- Professional therapist profile
- Custom office showcase section
- Santa Monica location branding

## 📄 Documentation

For detailed assignment requirements and implementation notes, see [ASSIGNMENT_README.md](./ASSIGNMENT_README.md)

## 👤 Author

Created as part of the Grow My Therapy internship application process.

---

Built with ❤️ using Next.js and Tailwind CSS
