# 👋 Hi, I'm Alexander Bultynck

🎓 **Student | Aspiring Software Developer**

Welcome to my portfolio repository!

I'm a student passionate about software development and technology. I enjoy exploring new technologies, building projects, and continuously improving my programming skills.

This repository contains the source code of my personal portfolio, where I showcase my work, technical interests, and development journey.

---

## 🚀 Tech Stack

The portfolio is built using the following technologies:

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

### Technologies & Tools

- **Framework:** Next.js
- **Frontend:** React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **API Integration:** Octokit
- **Deployment:** Cloudflare Workers & OpenNext
- **Package Manager:** npm

---

## ✨ Features

- Personal portfolio website
- Modern frontend built with Next.js and React
- Responsive styling with Tailwind CSS
- TypeScript for maintainable and type-safe code
- GitHub API integration using Octokit
- Deployment support through Cloudflare Workers

---

## 💻 Getting Started

Want to run this project locally?

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/alexanderbultynck/Portfolio.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Portfolio
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. (Optional, recommended) Create a `.env.local` file with a GitHub token to avoid the
   unauthenticated API rate limit of 60 requests per hour:

   ```bash
   GITHUB_TOKEN=your_token_here
   ```

   A [fine-grained token](https://github.com/settings/personal-access-tokens) with
   read-only access to public repositories is enough. For production, add it as a
   Cloudflare secret with `npx wrangler secret put GITHUB_TOKEN`.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run build:worker` | Build for Cloudflare Workers |
| `npm run deploy` | Build and deploy to Cloudflare |

---

## 🎯 Goals

I'm continuously working on improving my skills in:

- Frontend and backend development
- Modern web technologies
- Writing clean and maintainable code
- Building practical projects
- Learning new frameworks and tools

---

## 📫 Contact

Feel free to explore my repositories and follow my development journey!

- **GitHub:** [@alexanderbultynck](https://github.com/alexanderbultynck)

---

⭐ *Thanks for visiting my portfolio repository!*
