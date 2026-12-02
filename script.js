// FITUR GANTI TEMA
const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {
  if (!themeBtn) return;

  document.body.dataset.theme = theme;
  const isLight = theme === "light";

  themeBtn.innerHTML = isLight
    ? '<i class="fas fa-moon"></i>'
    : '<i class="fas fa-sun"></i>';
  themeBtn.setAttribute(
    "aria-label",
    isLight ? "Ganti ke tema gelap" : "Ganti ke tema terang"
  );
}

if (themeBtn) {
  applyTheme(localStorage.getItem("portfolio-theme") || "dark");

  themeBtn.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}

// MENU NAVBAR MOBILE
const menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

if (!navLinks) {
  const navbar = document.querySelector(".navbar");
  const themeButton = document.getElementById("themeBtn");

  if (navbar) {
    navLinks = document.createElement("div");
    navLinks.id = "navLinks";
    navLinks.className = "nav-links";

    navbar.querySelectorAll("a[href^='#']").forEach(link => {
      if (!link.classList.contains("logo")) {
        navLinks.appendChild(link);
      }
    });

    if (themeButton) {
      navbar.insertBefore(navLinks, themeButton.parentElement);
    } else {
      navbar.appendChild(navLinks);
    }
  }
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");

    menuBtn.innerHTML = isOpen
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
    menuBtn.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      menuBtn.setAttribute("aria-label", "Buka menu");
    });
  });
}

// ANIMASI TYPING
const typingElement = document.getElementById("typing");
let typingWords = ["Junior Developer", "Web Designer", "UI/UX Learner", "Python Programmer"];
let typingTimer = null;

function startTypingAnimation(words) {
  if (!typingElement) return;

  if (typingTimer) clearTimeout(typingTimer);
  typingWords = words;
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typingAnimation() {
    const word = typingWords[wordIndex];
    charIndex += deleting ? -1 : 1;
    typingElement.textContent = word.substring(0, charIndex);
    let speed = deleting ? 55 : 100;

    if (!deleting && charIndex === word.length) {
      deleting = true;
      speed = 1400;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
      speed = 450;
    }

    typingTimer = setTimeout(typingAnimation, speed);
  }

  typingElement.textContent = "";
  typingAnimation();
}

// ANIMASI KONTEN SAAT DI-SCROLL
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("show"));
}

// MENU AKTIF SESUAI BAGIAN YANG TERLIHAT
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(item => {
          item.classList.toggle(
            "active",
            item.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(section => sectionObserver.observe(section));
}


// ANIMASI BINTANG
const canvas = document.getElementById("stars");
const ctx = canvas ? canvas.getContext("2d") : null;
let stars = [];

function resizeCanvas() {
  if (!canvas || !ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  stars = [];
  const total = Math.min(Math.floor(window.innerWidth / 3), 300);

  for (let i = 0; i < total; i++) {
    stars.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.5 + 0.3,
      speed: Math.random() * 0.4 + 0.1,
      opacity: Math.random() * 0.8 + 0.2
    });
  }
}

function animateStars() {
  if (!canvas || !ctx) return;

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  stars.forEach(star => {
    star.y -= star.speed;

    if (star.y < 0) {
      star.y = window.innerHeight;
      star.x = Math.random() * window.innerWidth;
    }

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(140,205,255,${star.opacity})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = "#168bff";
    ctx.fill();
  });

  requestAnimationFrame(animateStars);
}

if (canvas && ctx) {
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  animateStars();
}

// PEMBERITAHUAN UNTUK LINK PROJEK YANG BELUM DIISI
document.querySelectorAll(".project-link").forEach(link => {
  link.addEventListener("click", event => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Silakan tambahkan link projek kamu terlebih dahulu!");
    }
  });
});

// ======================================
// MULTI LANGUAGE PORTFOLIO
// ======================================

const languageBtn = document.getElementById("languageBtn");
const languageOrder = ["id", "en", "ko", "ja"];

const translations = {
  id: {
    home: "Beranda", about: "Tentang", projects: "Projek", contact: "Kontak",
    welcome_message: "Selamat datang di portofolio saya", hello_i_am: "HALLO, SAYA",
    my_profession: "Saya adalah seorang", about_me: "Seorang pelajar yang tertarik dengan dunia teknologi, pemrograman, dan desain digital.",
    view_projects: "Lihat Projek", contact_me: "Hubungi Saya", scroll_down: "Gulir ke bawah",
    get_to_know: "KENALI SAYA", about_heading: "Tentang Saya", about_subtitle: "Kenali lebih dekat siapa saya.",
    profile_info: "👨‍💻 Keterangan Profil", about_bio: "Halo! Saya Muhammad Rifki Hamdani. Saya adalah seorang pelajar SMK yang sedang mempelajari dunia pemrograman, desain UI/UX, dan pengembangan website. Saya senang mencoba hal baru dan membuat berbagai projek digital.",
    website_purpose: "🎯 Tujuan Website Ini", purpose_text: "Website ini dibuat sebagai tempat untuk memperkenalkan diri, menampilkan hasil karya, mendokumentasikan pengalaman belajar, dan menunjukkan perkembangan kemampuan saya di bidang teknologi.",
    my_journey: "PERJALANAN SAYA", story_heading: "Cerita Singkat", story_subtitle: "Perjalanan saya dalam belajar dan berkembang.",
    story_title: "📖 Cerita Singkat Saya", story_text_1: "Perjalanan saya di dunia teknologi dimulai dari rasa penasaran terhadap komputer dan bagaimana sebuah website dibuat. Seiring waktu, saya mulai belajar HTML, CSS, JavaScript, Python, serta desain UI/UX.",
    story_text_2: "Saya menyadari bahwa belajar coding membutuhkan proses, ketekunan, dan kreativitas. Karena itu, saya terus mencoba membuat projek baru untuk meningkatkan kemampuan dan pengalaman.",
    story_text_3: "Saya berharap suatu hari nanti dapat menjadi seorang developer yang mampu menciptakan karya digital bermanfaat.",
    my_work: "KARYA SAYA", projects_heading: "Projek Saya", projects_subtitle: "Beberapa karya yang pernah saya kerjakan.",
    project_portfolio_title: "Website Portofolio", project_portfolio_desc: "Website pribadi untuk memperkenalkan diri dan menampilkan karya.",
    project_calculator_title: "Kalkulator Python", project_calculator_desc: "Aplikasi kalkulator sederhana dengan operasi matematika.",
    project_atm_title: "Program ATM", project_atm_desc: "Program simulasi ATM dengan fitur cek saldo dan transaksi.",
    project_ui_title: "Desain UI/UX", project_ui_desc: "Rancangan tampilan antarmuka aplikasi dengan Figma.",
    view_project_link: "Lihat Projek", my_achievements: "PENCAPAIAN SAYA", achievements_heading: "Prestasi & Sertifikat",
    achievements_subtitle: "Dokumentasi pencapaian dan pengalaman belajar.", end_portfolio: "AKHIR PORTOFOLIO SAYA",
    thanks_heading: "Terima kasih sudah mengunjungi web ini, semoga kalian senang.", get_in_touch: "HUBUNGI SAYA",
    contact_heading: "📞 Kontak Saya", contact_subtitle: "Silakan hubungi saya melalui informasi berikut."
  },
  en: {
    home: "Home", about: "About", projects: "Projects", contact: "Contact",
    welcome_message: "Welcome to my portfolio", hello_i_am: "HELLO, I'M",
    my_profession: "I'm a", about_me: "A student interested in technology, programming, and digital design.",
    view_projects: "View Projects", contact_me: "Contact Me", scroll_down: "Scroll Down",
    get_to_know: "GET TO KNOW ME", about_heading: "About Me", about_subtitle: "Get to know me better.",
    profile_info: "👨‍💻 Profile Information", about_bio: "Hi! I'm Muhammad Rifki Hamdani. I'm a vocational school student learning programming, UI/UX design, and website development. I enjoy trying new things and creating digital projects.",
    website_purpose: "🎯 Purpose of This Website", purpose_text: "This website introduces me, showcases my work, documents my learning journey, and displays my growth in technology.",
    my_journey: "MY JOURNEY", story_heading: "Short Story", story_subtitle: "My journey of learning and growth.",
    story_title: "📖 My Short Story", story_text_1: "My technology journey began with curiosity about computers and how websites are made. Over time, I learned HTML, CSS, JavaScript, Python, and UI/UX design.",
    story_text_2: "I realized that learning to code requires a process, persistence, and creativity. That's why I keep creating projects to improve my skills and experience.",
    story_text_3: "I hope to become a developer who creates useful digital products one day.",
    my_work: "MY WORK", projects_heading: "My Projects", projects_subtitle: "Some projects I have worked on.",
    project_portfolio_title: "Portfolio Website", project_portfolio_desc: "A personal website to introduce myself and showcase my work.",
    project_calculator_title: "Python Calculator", project_calculator_desc: "A simple calculator app for mathematical operations.",
    project_atm_title: "ATM Program", project_atm_desc: "An ATM simulation program with balance and transaction features.",
    project_ui_title: "UI/UX Design", project_ui_desc: "Application interface designs created with Figma.",
    view_project_link: "View Project", my_achievements: "MY ACHIEVEMENTS", achievements_heading: "Achievements & Certificates",
    achievements_subtitle: "Documentation of my achievements and learning experiences.", end_portfolio: "END OF MY PORTFOLIO",
    thanks_heading: "Thank you for visiting this website. I hope you enjoyed it.", get_in_touch: "GET IN TOUCH",
    contact_heading: "📞 Contact Me", contact_subtitle: "Feel free to contact me using the information below."
  },
  ko: {
    home: "홈", about: "소개", projects: "프로젝트", contact: "연락처",
    welcome_message: "저의 포트폴리오에 오신 것을 환영합니다", hello_i_am: "안녕하세요, 저는",
    my_profession: "저는", about_me: "기술, 프로그래밍, 디지털 디자인에 관심이 있는 학생입니다.",
    view_projects: "프로젝트 보기", contact_me: "연락하기", scroll_down: "아래로 스크롤",
    get_to_know: "저를 알아보세요", about_heading: "소개", about_subtitle: "저에 대해 더 자세히 알아보세요.",
    profile_info: "👨‍💻 프로필 정보", about_bio: "안녕하세요! 저는 Muhammad Rifki Hamdani입니다. 프로그래밍, UI/UX 디자인, 웹 개발을 배우는 직업계고 학생입니다.",
    website_purpose: "🎯 이 웹사이트의 목적", purpose_text: "이 웹사이트는 저를 소개하고, 작품을 보여주며, 학습 과정을 기록하고 기술 분야의 성장 모습을 전시하기 위해 만들어졌습니다.",
    my_journey: "저의 여정", story_heading: "짧은 이야기", story_subtitle: "배우고 성장해 온 저의 여정입니다.",
    story_title: "📖 저의 짧은 이야기", story_text_1: "기술에 대한 여정은 컴퓨터와 웹사이트가 만들어지는 방식에 대한 호기심에서 시작되었습니다.",
    story_text_2: "코딩을 배우려면 과정과 끈기, 창의성이 필요하다는 것을 알게 되어 계속 프로젝트를 만들고 있습니다.",
    story_text_3: "언젠가 유용한 디지털 작품을 만드는 개발자가 되고 싶습니다.",
    my_work: "저의 작품", projects_heading: "프로젝트", projects_subtitle: "지금까지 작업한 몇 가지 프로젝트입니다.",
    project_portfolio_title: "포트폴리오 웹사이트", project_portfolio_desc: "저를 소개하고 작품을 전시하는 개인 웹사이트입니다.",
    project_calculator_title: "파이썬 계산기", project_calculator_desc: "간단한 사칙연산 계산기 앱입니다.",
    project_atm_title: "ATM 프로그램", project_atm_desc: "잔액 조회 및 거래 기능을 가진 ATM 시뮬레이션 프로그램입니다.",
    project_ui_title: "UI/UX 디자인", project_ui_desc: "Figma로 만든 애플리케이션 인터페이스 디자인입니다.",
    view_project_link: "프로젝트 보기", my_achievements: "저의 성과", achievements_heading: "성과 및 인증서",
    achievements_subtitle: "성과와 학습 경험을 기록합니다.", end_portfolio: "포트폴리오 끝",
    thanks_heading: "이 웹사이트를 방문해 주셔서 감사합니다.", get_in_touch: "연락하기",
    contact_heading: "📞 연락처", contact_subtitle: "아래 정보를 통해 저에게 연락해 주세요."
  },
  ja: {
    home: "ホーム", about: "自己紹介", projects: "プロジェクト", contact: "お問い合わせ",
    welcome_message: "ポートフォリオへようこそ", hello_i_am: "こんにちは、私は",
    my_profession: "私は", about_me: "テクノロジー、プログラミング、デジタルデザインに興味を持つ学生です。",
    view_projects: "プロジェクトを見る", contact_me: "お問い合わせ", scroll_down: "下へスクロール",
    get_to_know: "自己紹介", about_heading: "私について", about_subtitle: "私について詳しくご覧ください。",
    profile_info: "👨‍💻 プロフィール", about_bio: "こんにちは！Muhammad Rifki Hamdaniです。プログラミング、UI/UXデザイン、ウェブ開発を学ぶ専門高校の学生です。",
    website_purpose: "🎯 このサイトの目的", purpose_text: "このサイトは自己紹介、作品の紹介、学習経験の記録、技術分野での成長を示すために作成しました。",
    my_journey: "私の歩み", story_heading: "短い物語", story_subtitle: "学びと成長の過程です。",
    story_title: "📖 私の物語", story_text_1: "テクノロジーとの関わりは、コンピューターやウェブサイトの仕組みに対する好奇心から始まりました。",
    story_text_2: "コーディングには継続、忍耐、創造性が必要だと感じ、スキル向上のためにプロジェクトを作り続けています。",
    story_text_3: "将来、有益なデジタル作品を作れる開発者になりたいです。",
    my_work: "私の作品", projects_heading: "プロジェクト", projects_subtitle: "これまでに制作した作品の一部です。",
    project_portfolio_title: "ポートフォリオサイト", project_portfolio_desc: "自己紹介と作品を紹介する個人サイトです。",
    project_calculator_title: "Python電卓", project_calculator_desc: "基本的な計算を行うシンプルな電卓アプリです。",
    project_atm_title: "ATMプログラム", project_atm_desc: "残高照会と取引機能を備えたATMシミュレーションです。",
    project_ui_title: "UI/UXデザイン", project_ui_desc: "Figmaで作成したアプリケーションのインターフェースデザインです。",
    view_project_link: "プロジェクトを見る", my_achievements: "私の実績", achievements_heading: "実績と証明書",
    achievements_subtitle: "実績と学習経験の記録です。", end_portfolio: "ポートフォリオの終わり",
    thanks_heading: "このウェブサイトをご覧いただきありがとうございます。", get_in_touch: "お問い合わせ",
    contact_heading: "📞 お問い合わせ", contact_subtitle: "以下の情報からお気軽にご連絡ください。"
  }
};

function changeLanguage(language) {
  const selectedLanguage = translations[language];
  if (!selectedLanguage) return;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    if (selectedLanguage[key] !== undefined) {
      element.textContent = selectedLanguage[key];
    }
  });

  document.documentElement.lang = language;
  localStorage.setItem("portfolio-language", language);

  if (languageBtn) {
    const labels = { id: "ID", en: "EN", ko: "KO", ja: "JA" };
    languageBtn.innerHTML = `${labels[language]} <i class="fas fa-globe"></i>`;
    languageBtn.setAttribute("aria-label", `Ganti bahasa. Bahasa saat ini: ${labels[language]}`);
  }

  const typingWordsByLanguage = {
    id: ["Pengembang Junior", "Desainer Web", "Pembelajar UI/UX", "Programmer Python"],
    en: ["Junior Developer", "Web Designer", "UI/UX Learner", "Python Programmer"],
    ko: ["주니어 개발자", "웹 디자이너", "UI/UX 학습자", "파이썬 프로그래머"],
    ja: ["ジュニア開発者", "ウェブデザイナー", "UI/UX学習者", "Pythonプログラマー"]
  };

  startTypingAnimation(typingWordsByLanguage[language]);
}

if (languageBtn) {
  languageBtn.addEventListener("click", () => {
    const currentLanguage = localStorage.getItem("portfolio-language") || "id";
    const nextIndex = (languageOrder.indexOf(currentLanguage) + 1) % languageOrder.length;
    changeLanguage(languageOrder[nextIndex]);
  });

  const savedLanguage = localStorage.getItem("portfolio-language");
  changeLanguage(languageOrder.includes(savedLanguage) ? savedLanguage : "id");
}

// =====================================
// BLUE NEON ROBOT CURSOR
// =====================================

const customCursor = document.getElementById("customCursor");

if (
    customCursor &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {

    let mouseX = 0;
    let mouseY = 0;

    let cursorX = 0;
    let cursorY = 0;

    // GERAKAN MOUSE
    document.addEventListener("mousemove", function(e) {

        mouseX = e.clientX;
        mouseY = e.clientY;

    });

    // ANIMASI MENGIKUTI MOUSE
    function animateCursor() {

        cursorX += (mouseX - cursorX) * 0.18;
        cursorY += (mouseY - cursorY) * 0.18;

        customCursor.style.transform =
            `translate3d(${cursorX}px, ${cursorY}px, 0)`;

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

    // EFEK KLIK
    document.addEventListener("mousedown", function() {
        customCursor.classList.add("clicked");
    });

    document.addEventListener("mouseup", function() {
        customCursor.classList.remove("clicked");
    });

}