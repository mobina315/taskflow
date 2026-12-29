
# TaskFlow

**TaskFlow** is a multi-tenant project and team management platform designed to help organizations manage projects, assign tasks, track progress, and control access through role-based permissions.

> Project Status: Under Development

## معرفی پروژه

TaskFlow یک سامانه مدیریت پروژه و همکاری تیمی است که با هدف ساده‌سازی مدیریت فعالیت‌های سازمانی و افزایش هماهنگی بین اعضای تیم طراحی شده است.

این پلتفرم امکان مدیریت پروژه‌ها، تخصیص وظایف، پیگیری پیشرفت کار و مدیریت اعضای سازمان را در یک محیط یکپارچه فراهم می‌کند.

معماری سیستم بر اساس مدل چندسازمانی (Multi-Tenant) طراحی شده است؛ به این معنی که کاربران می‌توانند عضو چند سازمان باشند و در هر سازمان یا پروژه، نقش و سطح دسترسی متفاوتی داشته باشند.

## قابلیت‌های اصلی

### 1. Task Management
- ایجاد و مدیریت وظایف
- تخصیص وظایف به افراد یا تیم‌ها
- مشاهده وظایف شخصی و تیمی
- پیگیری وضعیت و پیشرفت وظایف
- مدیریت مراحل انجام کار
- کنترل فرایند بررسی و تأیید وظایف

### 2. Project Management
- ایجاد و مدیریت پروژه‌ها
- مدیریت اعضای پروژه
- تخصیص وظایف به پروژه‌ها
- پیگیری پیشرفت پروژه
- مدیریت وضعیت و مراحل پروژه

### 3. Organization Management
- ایجاد سازمان
- مدیریت اعضای سازمان
- دعوت کاربران از طریق ایمیل
- مدیریت نقش‌ها و دسترسی‌ها
- مدیریت عضویت کاربران
- امکان عضویت یک کاربر در چند سازمان

### 4. Authentication
- ورود به حساب کاربری
- ثبت‌نام کارمندان از طریق دعوت‌نامه
- ایجاد سازمان و حساب مدیر سازمان
- فراموشی و بازیابی رمز عبور
- تأیید ایمیل
- مدیریت نشست‌های کاربری

### 5. Administration
سیستم دارای دو سطح مدیریت مستقل است:

- **Organization Admin:** مدیریت اعضا، نقش‌ها و دسترسی‌های سازمان مربوطه.
- **Platform Admin:** مدیریت سراسری پلتفرم، سازمان‌ها و کاربران.

پنل Platform Admin به‌عنوان یک اپلیکیشن مستقل در معماری سیستم در نظر گرفته شده است.

## معماری سیستم

TaskFlow بر اساس معماری Multi-Tenant طراحی شده است.

موجودیت‌های اصلی سیستم:

- User
- Organization
- Organization Membership
- Project
- Project Membership
- Task
- Team
- Role
- Permission

### تفکیک نقش‌ها و دسترسی‌ها

نقش‌های سازمانی از نقش‌های پروژه‌ای مستقل هستند.

نقش‌های اصلی پروژه در نسخه اولیه:

- Developer
- Leader
- Project Manager

همچنین نقش Organization Admin برای مدیریت سازمان و Platform Admin برای مدیریت کل سامانه در نظر گرفته شده است.

هر کاربر می‌تواند در سازمان‌های مختلف، نقش‌های متفاوتی داشته باشد.

## Authentication Flows

### Employee Registration

1. مدیر سازمان از طریق ایمیل برای کارمند دعوت‌نامه ارسال می‌کند.
2. کارمند لینک دعوت را دریافت می‌کند.
3. با باز کردن لینک، وارد صفحه ثبت‌نام می‌شود.
4. ایمیل دعوت‌شده به‌صورت خودکار نمایش داده می‌شود و قابل تغییر نیست.
5. کاربر اطلاعات حساب خود را تکمیل می‌کند.
6. پس از تأیید دعوت‌نامه و تکمیل ثبت‌نام، عضویت سازمانی و نقش تعیین‌شده اعمال می‌شود.

### Organization Creation

1. کاربر وارد بخش ایجاد سازمان می‌شود.
2. اطلاعات سازمان و حساب مدیر را وارد می‌کند.
3. ایمیل خود را تأیید می‌کند.
4. سازمان ایجاد می‌شود.
5. سازنده به‌عنوان Organization Admin شناخته می‌شود.

## ساختار پروژه

پروژه به‌صورت Monorepo و با استفاده از pnpm Workspaces سازمان‌دهی شده است.

```text
TaskFlow/
├── apps/
│   └── web/
│       └── src/
│           ├── app/
│           ├── features/
│           ├── components/
│           ├── hooks/
│           ├── lib/
│           └── styles/
│
├── packages/
│   └── shared packages and Design System
│
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── README.md
```

ساختار فوق نمای کلی معماری است و جزئیات پوشه‌ها باید مطابق ساختار واقعی مخزن نگهداری شوند.

## Main Application Structure

اپلیکیشن اصلی TaskFlow از سه بخش تشکیل شده است:

### Public Landing Page
صفحه معرفی محصول که در مسیر اصلی `/` قرار دارد.

### Authentication
شامل صفحات:
- `/login`
- `/invite/[token]`
- `/register`
- `/create-organization`
- `/forgot-password`
- `/reset-password`

### Protected Workspace
محیط اصلی کاربران و مدیریت سازمان:

- Dashboard
- Tasks
- Projects
- Employees
- Members
- Settings

صفحات Workspace فقط برای کاربران احراز هویت‌شده و مجاز قابل دسترسی هستند.

## Technology Stack

فناوری‌های اصلی پروژه:

- Next.js
- React
- TypeScript
- Tailwind CSS
- pnpm Workspaces
- Storybook
- Zod

نسخه دقیق وابستگی‌ها در فایل‌های package.json نگهداری می‌شود.

## Design System

TaskFlow از یک Design System مشترک برای حفظ یکپارچگی رابط کاربری استفاده می‌کند.

### Color Palette

| Color | Hex |
|---|---|
| Primary Dark Red | #780000 |
| Primary Red | #c1121f |
| Cream | #fdf0d5 |
| Dark Blue | #003049 |
| Light Blue | #669bbc |

### Typography
- Font: Vazirmatn

### UI Principles
- Reusable Components
- Consistent Spacing
- Design Tokens
- Responsive Layout
- Component Composition
- Shared UI Components

کامپوننت‌ها باید مسئولیت مشخص داشته باشند و تا حد امکان از Design System مشترک استفاده کنند.

## Development Principles

اصول مورد استفاده در توسعه پروژه:

1. Separation of Concerns
2. Single Responsibility Principle
3. Reusable Components
4. Feature-Based Architecture
5. Type Safety with TypeScript
6. Separation of UI and Business Logic
7. Backend-Independent Service Architecture
8. Centralized Design Tokens
9. Secure Role-Based Access Control

منطق ارتباط با API نباید مستقیماً در کامپوننت‌های UI قرار بگیرد.

سرویس‌ها باید به شکلی طراحی شوند که پیاده‌سازی Mock در آینده با API واقعی جایگزین شود، بدون اینکه نیاز به بازنویسی کامپوننت‌های رابط کاربری باشد.

## Getting Started

### Prerequisites

- Node.js
- pnpm

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd TaskFlow
```

Install dependencies:

```bash
pnpm install
```

### Development

برای اجرای پروژه، ابتدا اسکریپت‌های تعریف‌شده در package.json را بررسی کنید.

در صورت تعریف اسکریپت dev در ریشه:

```bash
pnpm dev
```

در غیر این صورت، از اسکریپت اپلیکیشن web استفاده کنید.

## Security Considerations

- رمزهای عبور باید در بک‌اند Hash شوند.
- اعتبارسنجی دعوت‌نامه‌ها باید سمت سرور انجام شود.
- مدیریت Session باید با مکانیزم امن انجام شود.
- دسترسی کاربران باید در بک‌اند بررسی شود.
- کاربران نباید بتوانند نقش و مجوز خود را از طریق فرانت‌اند تعیین کنند.
- اطلاعات هر سازمان باید از سازمان‌های دیگر جدا بماند.

## Project Status

TaskFlow is currently under active development.

The project is being developed incrementally, with a focus on modular architecture, reusable UI components, scalable organization management, and backend integration readiness.

---

**TaskFlow — Organize Work. Empower Teams.**
