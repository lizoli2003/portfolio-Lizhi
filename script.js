const projects = [
    { title: "La symphonie des aurores", year: "2024", img: "Images/symphonie02.png", link: "projet-1.html" },
    { title: "Au gré des saisons", year: "2026", img: "Images/mini moi a.png", link: "projet-2.html" },
    { title: "Usine C", year: "2024", img: "Images/usinec06.jpg", link: "projet-3.html" },
    { title: "En attendant l'été", year: "2026", img: "Images/chaise longue.jpg", link: "projet-6.html" },
    { title: "Magazine Images", year: "2025", img: "Images/magazine02.jpeg", link: "projet-8.html" },
    { title: "Murmures", year: "2026", img: "Images/murmures 00.png", link: "projet-9.html" },
    { title: "Communauté", year: "2023", img: "Images/communauté 07.jpg", link: "projet-10.html" },
    { title: "ARV", year: "2025", img: "Images/arv02.jpg", link: "projet-11.html" },
    { title: "Genèse", year: "2025", img: "Images/genese05.jpg", link: "projet-12.html" },
    { title: "Nyctophobie", year: "2023", img: "Images/nyctophobie01.jpg", link: "projet-13.html" },
    { title: "Jonction", year: "2026", img: "Images/jonction07.jpg", link: "projet-14.html" },
];

class ProximityOrbit {
    constructor(container, options = {}) {
        this.container = container;
        this.items = (options.items || []).filter(item => item && item.img);
        this.count = this.items.length;

        this.radiusPx = (options.orbitRadius ?? 12) * 24;
        this.widthPx = (options.imageScale ?? 9) * 20;
        const ratio = options.imageRatio ?? (552 / 414);
        this.heightPx = this.widthPx / ratio;

        this.dirMult = options.direction === "counterclockwise" ? -1 : 1;
        this.revDurationMs = (20 / (options.speed ?? 2)) * 1000;
        this.hoverType = options.hoverAnimation?.type ?? "speedDown";
        this.hoverMult = options.hoverAnimation?.speedMultiplier ?? 3;

        this.rotation = 0;
        this.liveSpeedMult = 1;
        this.isPaused = false;
        this.lastTime = null;
        this.elements = [];

        if (this.count > 0 && this.container) {
            this.render();
            this.loop();
        }
    }

    render() {
        this.container.innerHTML = "";

        this.elements = this.items.map((item) => {
            const el = document.createElement("div");
            el.className = "orbit-item";
            el.style.width = `${this.widthPx}px`;
            el.style.height = `${this.heightPx}px`;
            el.style.cursor = item.link ? "pointer" : "default";
            el.style.pointerEvents = "auto";

            const img = document.createElement("img");
            img.src = item.img;
            img.alt = item.title || "";
            img.draggable = false;

            el.appendChild(img);
            this.container.appendChild(el);

            el.addEventListener("mouseenter", () => {
                img.style.transform = "scale(1.05)";
                if (this.hoverType === "pause") {
                    this.isPaused = true;
                } else if (this.hoverType === "speedUp") {
                    this.liveSpeedMult = Math.max(this.hoverMult, 1);
                } else if (this.hoverType === "speedDown") {
                    this.liveSpeedMult = 1 / Math.max(this.hoverMult, 1);
                }
            });

            el.addEventListener("mouseleave", () => {
                img.style.transform = "scale(1)";
                this.isPaused = false;
                this.liveSpeedMult = 1;
            });

            if (item.link) {
                el.addEventListener("click", (e) => {
                    e.stopPropagation();
                    window.location.href = item.link;
                });
            }

            return el;
        });

        this.updatePositions();
    }

    updatePositions() {
        for (let i = 0; i < this.count; i++) {
            const baseAngle = (i / this.count) * 360;
            const rad = (baseAngle + this.rotation) * (Math.PI / 180);
            const x = Math.cos(rad) * this.radiusPx;
            const y = Math.sin(rad) * this.radiusPx;

            this.elements[i].style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
        }
    }

    loop() {
        const tick = (ts) => {
            if (!this.isPaused) {
                if (this.lastTime === null) this.lastTime = ts;
                const dt = Math.min(ts - this.lastTime, 100);
                this.lastTime = ts;

                const degsPerMs = (360 / this.revDurationMs) * this.liveSpeedMult * this.dirMult;
                this.rotation += dt * degsPerMs;
                this.updatePositions();
            } else {
                this.lastTime = null;
            }
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const orbitEl = document.getElementById("proximity-orbit");
    if (orbitEl) {
        new ProximityOrbit(orbitEl, {
            items: projects,
            orbitRadius: 17,
            imageScale: 13,
            imageRatio: 552 / 414,
            direction: "clockwise",
            speed: 1,
            hoverAnimation: { type: "speedDown", speedMultiplier: 3 }
        });
    }
});