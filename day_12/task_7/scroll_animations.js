// 1. IntersectionObserver for home page headings and feature cards
const animatedElements = document.querySelectorAll(
    "main section h2, .features-grid article"
);
if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });
    animatedElements.forEach(function (element) {
        observer.observe(element);
    });
}

// 2. Reading progress bar for blog article page
const progressBar = document.getElementById("reading-progress");
if (progressBar) {
    let animationFrame;
    function updateProgress() {
        const scrollTop = window.scrollY;
        const documentHeight = document.body.scrollHeight;
        const progress = (scrollTop / documentHeight) * 100;
        progressBar.style.width = progress + "%";
        animationFrame = null;
    }
    window.addEventListener("scroll", function () {
        if (!animationFrame) {
            animationFrame = requestAnimationFrame(updateProgress);
        }
    });
    updateProgress();
}

// 3. Back-to-top button for blog article page
const backToTopButton = document.getElementById("back-to-top");
if (backToTopButton) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTopButton.classList.add("visible");
        } else {
            backToTopButton.classList.remove("visible");
        }
    });
    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
