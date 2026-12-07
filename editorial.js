document.addEventListener("DOMContentLoaded", () => {

    // 1. Dark / Light Mode Toggle
    const htmlRoot = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    const savedTheme = localStorage.getItem("portfolio-theme") || "light";
    applyTheme(savedTheme);

    function applyTheme(theme) {
        htmlRoot.setAttribute("data-theme", theme);
        localStorage.setItem("portfolio-theme", theme);
        themeIcon.className = theme === "dark" ? "ri-sun-line" : "ri-moon-line";
    }

    themeToggle.addEventListener("click", () => {
        const nextTheme = htmlRoot.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(nextTheme);
    });

    // 2. Cursor Spotlight Aura
    const cursorAura = document.getElementById("cursorAura");
    document.addEventListener("mousemove", (e) => {
        if (cursorAura) {
            cursorAura.style.left = `${e.clientX}px`;
            cursorAura.style.top = `${e.clientY}px`;
        }
    });

    // 3. Slide-Down Menu Sheet
    const menuOpenBtn = document.getElementById("menuOpenBtn");
    const menuCloseBtn = document.getElementById("menuCloseBtn");
    const menuSheet = document.getElementById("menuSheet");
    const sheetLinks = document.querySelectorAll(".sheet-link");

    menuOpenBtn.addEventListener("click", () => menuSheet.classList.add("active"));
    menuCloseBtn.addEventListener("click", () => menuSheet.classList.remove("active"));
    sheetLinks.forEach(link => {
        link.addEventListener("click", () => menuSheet.classList.remove("active"));
    });

    // 4. Split-Curtain Hero Animation + Auto-Reset on Scroll
    const aboutOpenBtn = document.getElementById("aboutOpenBtn");
    const aboutCloseBtn = document.getElementById("aboutCloseBtn");
    const heroCurtain = document.getElementById("heroCurtain");
    const aboutRevealPanel = document.getElementById("aboutRevealPanel");

    let isStoryVisible = false;

    function openStoryPanel() {
        isStoryVisible = true;
        heroCurtain.classList.add("split-open");
        setTimeout(() => {
            aboutRevealPanel.classList.add("visible");
        }, 220);
    }

    function closeStoryPanel() {
        if (!isStoryVisible) return;
        isStoryVisible = false;
        aboutRevealPanel.classList.remove("visible");
        setTimeout(() => {
            heroCurtain.classList.remove("split-open");
        }, 200);
    }

    aboutOpenBtn.addEventListener("click", openStoryPanel);
    aboutCloseBtn.addEventListener("click", closeStoryPanel);

    window.addEventListener("scroll", () => {
        if (isStoryVisible && window.scrollY > 180) {
            closeStoryPanel();
        }
    });

    // 5. Education Rail Track (Hover & Tap)
    const railPoints = document.querySelectorAll(".rail-point");
    const railCards = document.querySelectorAll(".rail-card");

    function showEduCard(point) {
        const targetId = point.getAttribute("data-card");
        railPoints.forEach(p => p.classList.remove("active"));
        railCards.forEach(c => c.classList.remove("active"));

        point.classList.add("active");
        const activeCard = document.getElementById(targetId);
        if (activeCard) {
            activeCard.classList.add("active");
        }
    }

    railPoints.forEach(node => {
        node.addEventListener("mouseenter", () => showEduCard(node));
        node.addEventListener("click", () => showEduCard(node));
    });
// Real-Time Global Visitor Counter & Like Button
    const visitCountEl = document.getElementById("visitCount");
    const likeBtn = document.getElementById("likePortfolioBtn");
    const likeIcon = document.getElementById("likeIcon");
    const likeCountEl = document.getElementById("likeCount");

    const NAMESPACE = "shyamsundar-prajapati-2026";

    // 1. Count Every Visit / Link Open
    if (visitCountEl) {
        fetch(`https://api.counterapi.dev/v1/${NAMESPACE}/views/up`)
            .then(res => {
                if (!res.ok) throw new Error("API limit");
                return res.json();
            })
            .then(data => {
                visitCountEl.textContent = data.count;
                localStorage.setItem("cached_views", data.count);
            })
            .catch(() => {
                // Fallback if offline or local file://
                let localViews = parseInt(localStorage.getItem("cached_views") || "120", 10) + 1;
                localStorage.setItem("cached_views", localViews);
                visitCountEl.textContent = localViews;
            });
    }

    // 2. Load Current Likes & Handle Like Click
    if (likeBtn && likeCountEl) {
        const alreadyLiked = localStorage.getItem("shyam_portfolio_liked") === "true";

        if (alreadyLiked) {
            likeBtn.classList.add("liked");
            likeIcon.className = "ri-heart-3-fill";
        }

        // Fetch initial likes count (without incrementing)
        fetch(`https://api.counterapi.dev/v1/${NAMESPACE}/likes`)
            .then(res => {
                if (!res.ok) throw new Error("Not initialized yet");
                return res.json();
            })
            .then(data => {
                likeCountEl.textContent = data.count || 0;
                localStorage.setItem("cached_likes", data.count || 0);
            })
            .catch(() => {
                likeCountEl.textContent = localStorage.getItem("cached_likes") || "24";
            });

    
        // When visitor clicks the Like button
        likeBtn.addEventListener("click", () => {
            if (localStorage.getItem("shyam_portfolio_liked") === "true") return;

            localStorage.setItem("shyam_portfolio_liked", "true");
            likeBtn.classList.add("liked");
            likeIcon.className = "ri-heart-3-fill";

            fetch(`https://api.counterapi.dev/v1/${NAMESPACE}/likes/up`)
                .then(res => res.json())
                .then(data => {
                    if (data && data.count !== undefined) {
                        likeCountEl.textContent = data.count;
                        localStorage.setItem("cached_likes", data.count);
                    }
                })
                .catch(() => {
                    let current = parseInt(likeCountEl.textContent || "24", 10) + 1;
                    likeCountEl.textContent = current;
                    localStorage.setItem("cached_likes", current);
                });
        });
    }

    // 7. Scroll-to-Top Arrow Button
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add("show");
            } else {
                scrollTopBtn.classList.remove("show");
            }
        });

        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 8. Floating Feedback / Complaint Modal & Web3Forms Submission
    const openFeedbackModal = document.getElementById("openFeedbackModal");
    const closeFeedbackModal = document.getElementById("closeFeedbackModal");
    const feedbackModal = document.getElementById("feedbackModal");
    const directMailForm = document.getElementById("directMailForm");
    const formStatus = document.getElementById("formStatus");
    const mailSubmitBtn = document.getElementById("mailSubmitBtn");

    if (openFeedbackModal && feedbackModal) {
        openFeedbackModal.addEventListener("click", () => feedbackModal.classList.add("open"));
        closeFeedbackModal.addEventListener("click", () => feedbackModal.classList.remove("open"));
        feedbackModal.addEventListener("click", (e) => {
            if (e.target === feedbackModal) feedbackModal.classList.remove("open");
        });
    }

    if (directMailForm) {
        directMailForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            mailSubmitBtn.disabled = true;
            mailSubmitBtn.innerHTML = "Sending...";

            const formData = new FormData(directMailForm);
            const json = JSON.stringify(Object.fromEntries(formData));

            try {
                const res = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Accept: "application/json" },
                    body: json
                });
                const data = await res.json();

                if (data.success) {
                    formStatus.style.color = "#22c55e";
                    formStatus.textContent = "Message sent! Shyam will reply soon.";
                    directMailForm.reset();
                    setTimeout(() => {
                        feedbackModal.classList.remove("open");
                        formStatus.textContent = "";
                    }, 1800);
                } else {
                    formStatus.style.color = "#ef4444";
                    formStatus.textContent = "Failed to send. Please try again.";
                }
            } catch (err) {
                formStatus.style.color = "#ef4444";
                formStatus.textContent = "Network error. Please check connection.";
            } finally {
                mailSubmitBtn.disabled = false;
                mailSubmitBtn.innerHTML = '<i class="ri-send-plane-fill"></i> Send Message';
            }
        });
    }

});
