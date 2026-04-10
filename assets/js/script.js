
    const items = document.querySelectorAll(".ind-item");
    const img = document.getElementById("indImage");

  items.forEach(btn => {
        btn.addEventListener("click", () => {
            items.forEach(i => i.classList.remove("active"));
            btn.classList.add("active");

            const newSrc = btn.getAttribute("data-img");
            if (img.src.includes(newSrc)) return;

            img.classList.add("fade-out");

            setTimeout(() => {
                img.src = newSrc;
                img.onload = () => {
                    img.classList.remove("fade-out");
                    img.classList.add("fade-in");
                    setTimeout(() => img.classList.remove("fade-in"), 250);
                };
            }, 220);
        });
  });


const slider = document.getElementById("logoSlider");
const track = document.getElementById("logoTrack");

if (slider && track) {
    let isPaused = false;
    let speed = 0.6;
    let x = 0;

    const originalCards = [...track.children];
    originalCards.forEach(card => track.appendChild(card.cloneNode(true)));

    function loop() {
        if (!isPaused) {
            x -= speed;
            track.style.transform = `translateX(${x}px)`;

            const halfWidth = track.scrollWidth / 2;
            if (Math.abs(x) >= halfWidth) x = 0;
        }
        requestAnimationFrame(loop);
    }

    slider.addEventListener("mouseenter", () => isPaused = true);
    slider.addEventListener("mouseleave", () => isPaused = false);

    loop();
}


const video2 = document.getElementById("tstVideo2");
const btn2 = document.getElementById("playBtn2");

if (video2 && btn2) {

    video2.muted = true;
    video2.controls = true;

    btn2.addEventListener("click", () => {
        if (video2.paused) {
            video2.play();
            video2.muted = false;
            btn2.textContent = "❚❚";
            btn2.classList.add("pause");
        } else {
            video2.pause();
            btn2.textContent = "▶";
            btn2.classList.remove("pause");
        }
    });

    video2.addEventListener("play", () => {
        btn2.textContent = "❚❚";
        btn2.classList.add("pause");
    });

    video2.addEventListener("pause", () => {
        btn2.textContent = "▶";
        btn2.classList.remove("pause");
    });

    video2.addEventListener("ended", () => {
        btn2.textContent = "▶";
        btn2.classList.remove("pause");
    });
}





const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}




const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");
const navOverlay = document.getElementById("navOverlay");

function openMenu() {
    mobileNav.classList.add("open");
    navOverlay.classList.add("show");
    hamburger.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    mobileNav.classList.remove("open");
    navOverlay.classList.remove("show");
    hamburger.classList.remove("active");
    document.body.style.overflow = "";
}

hamburger.addEventListener("click", () => {
    if (mobileNav.classList.contains("open")) closeMenu();
    else openMenu();
});

navOverlay.addEventListener("click", closeMenu);

document.querySelectorAll(".mobile-nav a").forEach(link => {
    link.addEventListener("click", closeMenu);
});


const impactSection = document.querySelector(".impact");
const impactHead = document.querySelector(".impact-head");
const impactCards = document.querySelectorAll(".impact-card");
const impactRight = document.querySelector(".impact-right");

if (impactSection && impactHead && impactCards.length && impactRight) {

    impactHead.classList.add("impact-animate");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                impactHead.classList.add("show");

                impactCards.forEach((card, i) => {
                    setTimeout(() => {
                        card.classList.add("show");
                    }, i * 120);
                });

                setTimeout(() => {
                    impactRight.classList.add("show");
                }, 250);

                observer.disconnect();
            }
        });
    }, { threshold: 0.18 });

    observer.observe(impactSection);
}


const mobileClose = document.getElementById("mobileClose");


mobileClose.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    navOverlay.classList.remove("show");
});
