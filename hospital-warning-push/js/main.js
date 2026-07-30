/* ==========================================================================
   医院预警推送平台 — 产品官网共享脚本
   导航高亮 / 移动端菜单 / 滚动渐入 / Lightbox / 回到顶部
   ========================================================================== */
(function () {
    "use strict";

    /* ── 当前页导航高亮 ── */
    var path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(function (a) {
        var href = a.getAttribute("href");
        if (href === path) a.classList.add("active");
    });

    /* ── 移动端菜单 ── */
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (toggle && links) {
        toggle.addEventListener("click", function () {
            links.classList.toggle("open");
        });
        links.addEventListener("click", function (e) {
            if (e.target.tagName === "A") links.classList.remove("open");
        });
    }

    /* ── 滚动渐入 ── */
    if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    en.target.classList.add("visible");
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    } else {
        document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
    }

    /* ── Lightbox（点击产品截图放大） ── */
    var lb = document.getElementById("lightbox");
    var lbImg = document.getElementById("lightboxImg");
    if (lb && lbImg) {
        document.querySelectorAll(".browser-frame img").forEach(function (img) {
            img.addEventListener("click", function () {
                lbImg.src = img.src;
                lbImg.alt = img.alt || "";
                lb.classList.add("open");
                document.body.style.overflow = "hidden";
            });
        });
        function closeLb() {
            lb.classList.remove("open");
            document.body.style.overflow = "";
        }
        lb.addEventListener("click", function (e) {
            if (e.target !== lbImg) closeLb();
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeLb();
        });
    }

    /* ── 截图画廊分类筛选 ── */
    var filterBtns = document.querySelectorAll(".gallery-filter button");
    if (filterBtns.length) {
        filterBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                filterBtns.forEach(function (b) { b.classList.remove("active"); });
                btn.classList.add("active");
                var cat = btn.getAttribute("data-filter");
                document.querySelectorAll(".gallery-grid .shot-card").forEach(function (card) {
                    var show = cat === "all" || card.getAttribute("data-cat") === cat;
                    card.style.display = show ? "" : "none";
                });
            });
        });
    }

    /* ── 回到顶部 ── */
    var backTop = document.getElementById("backTop");
    if (backTop) {
        window.addEventListener("scroll", function () {
            backTop.classList.toggle("show", window.scrollY > 480);
        }, { passive: true });
        backTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
})();
