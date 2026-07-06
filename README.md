# Terminal-Themed Developer Portfolio

A brutalist, terminal-themed personal portfolio designed for Developers, System Administrators, and Software Engineers. Built with Vanilla JavaScript, Tailwind CSS, and Vite, it features a unique "boot sequence" preloader and real-time GitHub telemetry synchronization via Vercel Serverless Functions.

## 🚀 Features

- **Brutalist / Terminal Aesthetic**: High-contrast, monochromatic green/amber text on deep black backgrounds with scanline overlays.
- **Dynamic GitHub Telemetry**: Automatically fetches and displays your GitHub contribution heatmap and pinned repositories in real-time.
- **Boot Sequence Preloader**: A stylish simulated OS boot sequence that masks page loading and API fetch latency.
- **Responsive & Fast**: Lightweight Vanilla JS with utility-first Tailwind CSS, bundled with Vite for lightning-fast HMR and optimized builds.

## 🛠️ Prerequisites

Before you begin, ensure you have met the following requirements:
* [Node.js](https://nodejs.org/en/) (v16 or higher)
* [Vercel CLI](https://vercel.com/cli) (Recommended for local development of serverless functions)
* A GitHub Personal Access Token (Classic) with `repo` and `read:user` scopes.

## 💻 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YourUsername/anrimarp-portfolio.git
   cd anrimarp-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root of your project:
   ```env
   GITHUB_TOKEN=your_github_personal_access_token_here
   ```
   > **Note:** Never commit your `.env` file! It is already ignored in `.gitignore`.

## 🎨 Personalization Guide

To make this portfolio your own, you'll need to modify a few specific files:

1. **HTML & Content (`index.html`)**
   - Update the `<title>` and `<meta name="description">` tags in the `<head>`.
   - Update the logo, names, and contact links (Email, LinkedIn, GitHub, Resume).
   - Modify the "Work History" / Archive entries with your own projects.
   
2. **Typewriter Roles (`src/js/animations.js`)**
   - Open `src/js/animations.js` and locate the `roles` array in the `initTypewriter()` function. Change the strings to reflect your titles (e.g., 'Frontend Developer', 'UI/UX Designer').

3. **GitHub API Query (`api/github.js`)**
   - The serverless function automatically uses the token's owner data (using the `viewer` query). As long as you provide *your* `GITHUB_TOKEN`, your profile data and pinned repos will be automatically fetched!

4. **Colors (Optional - `tailwind.config.cjs`)**
   - The terminal theme colors (green, amber, bg-color) are defined in `tailwind.config.cjs`. Modify the hex codes if you want a different terminal flavor (e.g., cyan/blue for a futuristic look).

## 🏃‍♂️ Running Locally

Since this project relies on a Vercel Serverless Function (`api/github.js`) to securely fetch GitHub data without exposing your token to the frontend, you should use the Vercel CLI to run the development server:

```bash
# Log in to Vercel (if you haven't already)
vercel login

# Link the project
vercel link

# Start the dev server
vercel dev
```
The app will typically be available at `http://localhost:3000`.

*(If you only run `npm run dev`, the Vite server will work, but the `/api/github` endpoint will return a 404 error).*

## 🚀 Deployment

The easiest way to deploy this website is through [Vercel](https://vercel.com/):

1. Push your customized code to your own GitHub repository.
2. Log in to Vercel and click **Add New... > Project**.
3. Import your GitHub repository.
4. **CRITICAL:** In the Vercel deployment settings, go to **Environment Variables** and add `GITHUB_TOKEN` with your GitHub Personal Access Token.
5. Click **Deploy**. Vercel will automatically detect Vite and configure the serverless API routes.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE). Copyright (c) 2026 Anri Anugerah Marpaung. 

Feel free to fork, modify, and use it for your own personal site!
