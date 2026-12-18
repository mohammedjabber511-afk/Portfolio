// Add or edit your certificates directly here:
const PORTFOLIO_CERTIFICATES = [
    {
        title: "Digital Egypt Cubs Initiative (DECI - Level 2) — Batch (4)",
        issuer: "Ministry of Communications and Information Technology (MCIT)",
        date: "Sep. 2026",
        image: "certificate_DECI4-S-420968.png"
    }
];

document.addEventListener("DOMContentLoaded", function () {
    // 1. Dark / Light Mode Toggle with localStorage
    const themeToggle = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("mj_portfolio_theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Light";
    }

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
        localStorage.setItem("mj_portfolio_theme", isDark ? "dark" : "light");
    });

    // 2. Typing Effect in Hero Section
    const typingElement = document.getElementById("typing-text");
    const phrases = [
        "HTML 5 / CSS 3 / JavaScript 5",
        "Front-End & Back-End Development",
        "Responsive Web Design",
        "Interactive UI & Dashboards"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 45 : 85;

        if (!isDeleting && charIndex === currentPhrase.length) {
            speed = 1600;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 350;
        }

        setTimeout(typeEffect, speed);
    }
    typeEffect();

    // 3. Render Certificates from PORTFOLIO_CERTIFICATES & Update Stat Target
    const certsGrid = document.getElementById("certificates-grid");
    const noCertsMsg = document.getElementById("no-certs-msg");
    const totalCertsStat = document.getElementById("total-certs-stat");
    totalCertsStat.setAttribute("data-target", String(PORTFOLIO_CERTIFICATES.length));

    const certModal = document.getElementById("cert-modal");
    const certModalImg = document.getElementById("cert-modal-img");
    const certModalTitle = document.getElementById("cert-modal-title");
    const certModalMeta = document.getElementById("cert-modal-meta");
    const closeCertModalBtn = document.getElementById("close-cert-modal");

    function openCertModal(cert) {
        certModalImg.src = cert.image;
        certModalTitle.textContent = cert.title;
        certModalMeta.textContent = `${cert.issuer}${cert.date ? ` • ${cert.date}` : ""}`;
        certModal.classList.remove("hidden");
    }

    function closeCertModal() {
        certModal.classList.add("hidden");
        certModalImg.src = "";
    }

    closeCertModalBtn.addEventListener("click", closeCertModal);
    certModal.addEventListener("click", function (e) {
        if (e.target === certModal) {
            closeCertModal();
        }
    });

    function renderCertificates() {
        certsGrid.innerHTML = "";

        if (!Array.isArray(PORTFOLIO_CERTIFICATES) || PORTFOLIO_CERTIFICATES.length === 0) {
            noCertsMsg.classList.remove("hidden");
            return;
        }

        noCertsMsg.classList.add("hidden");

        PORTFOLIO_CERTIFICATES.forEach(cert => {
            const card = document.createElement("article");
            card.className = "cert-card";

            const imgWrap = document.createElement("div");
            imgWrap.className = "cert-img-wrap";
            const img = document.createElement("img");
            img.src = cert.image;
            img.alt = cert.title;
            imgWrap.appendChild(img);
            imgWrap.addEventListener("click", () => openCertModal(cert));

            const body = document.createElement("div");
            body.className = "cert-body";

            const title = document.createElement("h4");
            title.className = "cert-title";
            title.textContent = cert.title;

            const issuer = document.createElement("span");
            issuer.className = "cert-issuer";
            issuer.textContent = cert.issuer;

            const dateEl = document.createElement("span");
            dateEl.className = "cert-date";
            dateEl.textContent = cert.date || "";

            const actions = document.createElement("div");
            actions.className = "cert-actions";

            const viewBtn = document.createElement("button");
            viewBtn.type = "button";
            viewBtn.className = "cert-btn-view";
            viewBtn.textContent = "View Full Size";
            viewBtn.addEventListener("click", () => openCertModal(cert));
            actions.appendChild(viewBtn);

            if (cert.credentialUrl) {
                const link = document.createElement("a");
                link.href = cert.credentialUrl;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.className = "cert-btn-view";
                link.textContent = "Credential";
                actions.appendChild(link);
            }

            body.appendChild(title);
            body.appendChild(issuer);
            if (cert.date) body.appendChild(dateEl);
            body.appendChild(actions);

            card.appendChild(imgWrap);
            card.appendChild(body);
            certsGrid.appendChild(card);
        });
    }

    renderCertificates();

    // 4. Stats Counter Animation
    const statNumbers = document.querySelectorAll(".stat-number");
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute("data-target"), 10) || 0;
        const suffix = stat.getAttribute("data-suffix") || "";
        if (target === 0) {
            stat.textContent = `0${suffix}`;
            return;
        }
        let current = 0;
        const steps = 25;
        const increment = Math.max(1, Math.ceil(target / steps));

        stat.textContent = `0${suffix}`;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = `${target}${suffix}`;
                clearInterval(timer);
            } else {
                stat.textContent = `${current}${suffix}`;
            }
        }, 35);
    });

    // 5. Project Filter & Search
    const filterButtons = document.querySelectorAll(".filter-btn");
    const searchInput = document.getElementById("project-search");
    const projectCards = document.querySelectorAll(".project-card");
    const levelGroups = document.querySelectorAll(".level-group");
    const noResultsMsg = document.getElementById("no-results-msg");

    let currentFilter = "all";

    function filterProjects() {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        projectCards.forEach(card => {
            const category = card.getAttribute("data-category");
            const title = card.querySelector(".project-title").textContent.toLowerCase();
            const desc = card.querySelector("p").textContent.toLowerCase();

            const matchesCategory = currentFilter === "all" || category === currentFilter;
            const matchesSearch = title.includes(query) || desc.includes(query);

            if (matchesCategory && matchesSearch) {
                card.classList.remove("hidden");
                visibleCount++;
            } else {
                card.classList.add("hidden");
            }
        });

        levelGroups.forEach(group => {
            const visibleCardsInGroup = group.querySelectorAll(".project-card:not(.hidden)");
            if (visibleCardsInGroup.length === 0) {
                group.classList.add("hidden");
            } else {
                group.classList.remove("hidden");
            }
        });

        if (visibleCount === 0) {
            noResultsMsg.classList.remove("hidden");
        } else {
            noResultsMsg.classList.add("hidden");
        }
    }

    filterButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            filterButtons.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            currentFilter = this.getAttribute("data-filter");
            filterProjects();
        });
    });

    searchInput.addEventListener("input", filterProjects);

    // 6. Copy Email / Phone to Clipboard
    const copyButtons = document.querySelectorAll(".copy-btn");
    const copyToast = document.getElementById("copy-toast");

    copyButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            const textToCopy = this.getAttribute("data-copy");
            navigator.clipboard.writeText(textToCopy).then(() => {
                copyToast.textContent = `✓ Copied: ${textToCopy}`;
                copyToast.classList.remove("hidden");
                setTimeout(() => {
                    copyToast.classList.add("hidden");
                }, 2500);
            });
        });
    });

    // 7. Back to Top Button & Dynamic Year
    const backToTopBtn = document.getElementById("back-to-top");
    document.getElementById("current-year").textContent = new Date().getFullYear();

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove("hidden");
        } else {
            backToTopBtn.classList.add("hidden");
        }
    });

    backToTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});