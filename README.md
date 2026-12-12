# Aakash A — Developer Portfolio

Personal portfolio website for **Aakash A**, a BCA graduate and Software & Web Developer based in Chennai, India. Built as a lightweight, zero-build static site using semantic HTML5, modern CSS custom properties, and vanilla JavaScript—ready for direct deployment on **GitHub Pages**.

**Live Site (GitHub Pages):** `https://aakash200505.github.io/Portfolio-/`

---

## Features

- **Dark & Light Theme:** Persistent theme switching (`localStorage`) via a custom capsule toggle in the floating pill navbar.
- **Interactive Avatar:** Custom minimalist flat-vector bust avatar (`avatar-dark.jpg` / `avatar-light.jpg`) with cursor-following eyes, natural blinking, hover spring pop, and live Chennai (`IST`) clock.
- **Multilingual Typing Greeting:** Cycles through English (`Hello`), Tamil (`Vanakkam`), and Malayalam (`Namaskaram`), respecting `prefers-reduced-motion`.
- **Experience & Projects:** Highlights the Frontend Web Development internship at Vaishnav Technology alongside live project previews for **Online Exam Management System (Examora)** and **Hotel Booking System (HotelHub)**.
- **Categorized Skills & Certificates:** Structured breakdown across Programming Languages, Web Technologies, Databases, and Data & AI, plus verified coursework cards.
- **Direct Resume & Contact:** In-browser resume viewer (`AakashA-Resume.pdf`), one-click email copy, tap-to-call mobile phone link (`tel:`), and an **EmailJS** contact form.

---

## Tech Stack

- **Markup & Styling:** Semantic HTML5, CSS3 (Custom Properties, CSS Grid/Flexbox, responsive breakpoints)
- **Scripting:** Vanilla JavaScript (ES6+, IntersectionObserver, `requestAnimationFrame`)
- **Email Service:** [EmailJS Browser SDK v4](https://www.emailjs.com/)
- **Typography:** Plus Jakarta Sans & IBM Plex Mono (Google Fonts)
- **Hosting:** GitHub Pages (static root deployment, zero build step)

---

## Project Structure

```text
.
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── index.html              # Main single-page semantic markup
├── css/
│   └── style.css           # Dark/light theme tokens, layout, and responsive rules
├── js/
│   └── script.js           # Theme toggle, typing animation, eye tracking, and EmailJS
├── AakashA-Resume.pdf      # Linked resume PDF
├── avatar-dark.jpg         # Dark-mode illustrated avatar
├── avatar-light.jpg        # Light-mode illustrated avatar
├── project-exam.jpg        # Online Exam Management System preview screenshot
├── project-hotel.jpg       # Hotel Booking System preview screenshot
└── README.md               # Project documentation
```

---

## Run Locally

No build tools or package managers are required. Clone the repository and serve it with any static HTTP server:

```bash
git clone https://github.com/Aakash200505/Portfolio-.git
cd Portfolio-
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Deploy to GitHub Pages

This repository is structured for zero-config static deployment on GitHub Pages:

1. Push all changes to the `master` branch:
   ```bash
   git add .
   git commit -m "Prepare portfolio for GitHub Pages deployment"
   git push origin master
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch **`master`** and folder **`/ (root)`**, then click **Save**.
5. Once the workflow finishes, your site will be live at `https://aakash200505.github.io/Portfolio-/`.

> **Note:** If you test EmailJS from your GitHub Pages URL, ensure `aakash200505.github.io` is allowed under **EmailJS → Account → Security** (if domain restrictions are enabled).

---

## Contact

- **Email:** [aakashajith2020@gmail.com](mailto:aakashajith2020@gmail.com)
- **LinkedIn:** [linkedin.com/in/aakash-a-4545a8301](https://www.linkedin.com/in/aakash-a-4545a8301/)
- **GitHub:** [github.com/Aakash200505](https://github.com/Aakash200505)
