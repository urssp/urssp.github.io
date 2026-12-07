document.addEventListener("DOMContentLoaded", () => {

    // 1. Dark / Light Mode Toggle 
    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    const currentSavedTheme = localStorage.getItem("portfolio-3d-theme") || "dark";
    setTheme(currentSavedTheme);

    function setTheme(theme) {
        htmlEl.setAttribute("data-theme", theme);
        localStorage.setItem("portfolio-3d-theme", theme);
        themeIcon.className = theme === "dark" ? "ri-sun-line" : "ri-moon-line";
    }

    themeToggle.addEventListener("click", () => {
        const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
        setTheme(next);
    });

    // 2. Interactive 3D Particle Constellation Canvas
    const canvas = document.getElementById("bg3dCanvas");
    const ctx = canvas.getContext("2d");
    let width, height, particles = [];
    let mouse = { x: 0, y: 0 };

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    class Particle3D {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = (Math.random() - 0.5) * width * 1.5;
            this.y = (Math.random() - 0.5) * height * 1.5;
            this.z = Math.random() * 1000 + 100;
            this.vz = Math.random() * 1.2 + 0.4;
        }
        update() {
            this.z -= this.vz;
            if (this.z <= 1) this.reset();
        }
        draw() {
            const fov = 450;
            const scale = fov / this.z;
            const x2d = (this.x + (mouse.x - width / 2) * 0.15) * scale + width / 2;
            const y2d = (this.y + (mouse.y - height / 2) * 0.15) * scale + height / 2;
            const radius = Math.max(0.6, 2.5 * scale);

            const isDark = htmlEl.getAttribute("data-theme") === "dark";
            ctx.fillStyle = isDark
                ? `rgba(0, 240, 255, ${Math.min(0.8, scale)})`
                : `rgba(37, 99, 235, ${Math.min(0.65, scale)})`;
            ctx.beginPath();
            ctx.arc(x2d, y2d, radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 90; i++) {
        particles.push(new Particle3D());
    }

    function animateCanvas() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateCanvas);
    }
    animateCanvas();

    // 3. Spatial Cursor Spotlight & 3D Floating Portrait Rig (Desktop only)
    const spatialGlow = document.getElementById("spatialGlow");
    const floatingRig = document.getElementById("floatingRig");

    document.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        if (spatialGlow) {
            spatialGlow.style.left = `${e.clientX}px`;
            spatialGlow.style.top = `${e.clientY}px`;
        }

        if (floatingRig && window.innerWidth > 860) {
            const rotY = (e.clientX - window.innerWidth / 2) / 30;
            const rotX = (window.innerHeight / 2 - e.clientY) / 30;
            floatingRig.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;
        }
    });

    // 4. 3D Spatial Menu
    const menuBtn = document.getElementById("menuBtn");
    const closeMenuBtn = document.getElementById("closeMenuBtn");
    const spatialMenu = document.getElementById("spatialMenu");
    const spLinks = document.querySelectorAll(".sp-link");

    menuBtn.addEventListener("click", () => spatialMenu.classList.add("open"));
    closeMenuBtn.addEventListener("click", () => spatialMenu.classList.remove("open"));
    spLinks.forEach(link => link.addEventListener("click", () => spatialMenu.classList.remove("open")));

    // 5. 3D Vortex Flip About Me + Scroll Auto-Reset
    const openAbout3D = document.getElementById("openAbout3D");
    const closeAbout3D = document.getElementById("closeAbout3D");
    const hero3dStage = document.getElementById("hero3dStage");
    const about3dCard = document.getElementById("about3dCard");

    let is3dAboutOpen = false;

    function triggerAbout3D() {
        is3dAboutOpen = true;
        hero3dStage.classList.add("flipped-out");
        setTimeout(() => {
            about3dCard.classList.add("flipped-in");
        }, 250);
    }

    function resetAbout3D() {
        if (!is3dAboutOpen) return;
        is3dAboutOpen = false;
        about3dCard.classList.remove("flipped-in");
        setTimeout(() => {
            hero3dStage.classList.remove("flipped-out");
        }, 250);
    }

    openAbout3D.addEventListener("click", triggerAbout3D);
    closeAbout3D.addEventListener("click", resetAbout3D);

    window.addEventListener("scroll", () => {
        if (is3dAboutOpen && window.scrollY > 180) {
            resetAbout3D();
        }
    });

    // 6. 3D Gyroscopic Tilt on Cards (Desktop only for clean mobile touch)
    const tiltItems = document.querySelectorAll(".tilt-item");
    tiltItems.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            if (window.innerWidth <= 860) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -9;
            const rotateY = ((x - centerX) / centerX) * 9;

            card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

            const glare = card.querySelector(".glare");
            if (glare) {
                glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.18), transparent 65%)`;
            }
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        });
    });

    // 7. Education Track 3D Swing
    const nodes3d = document.querySelectorAll(".node-3d");
    const panels3d = document.querySelectorAll(".edu-3d-panel");

    function activateEdu3D(node) {
        const target = node.getAttribute("data-edu");
        nodes3d.forEach(n => n.classList.remove("active"));
        panels3d.forEach(p => p.classList.remove("active"));

        node.classList.add("active");
        const activePanel = document.getElementById(target);
        if (activePanel) activePanel.classList.add("active");
    }

    nodes3d.forEach(node => {
        node.addEventListener("mouseenter", () => activateEdu3D(node));
        node.addEventListener("click", () => activateEdu3D(node));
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

    // 9. Scroll-to-Top Arrow Button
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

    // 10. Floating Feedback / Complaint Modal & Web3Forms Submission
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
