gsap.registerPlugin(ScrollTrigger);
gsap.set(
	".title, .hero__description, .header__brand, .header__right a, .button-primary, .button-primary .label-wrapper .text, .label__title, .label__count, .label__text, .section-eyebrow, .cinema__header h2, .cinema__header p, .features h2, .feature-item h3, .feature-item p, .feature-item li, .commands h2, .commands__header p, .command-group h3, .command-group li, .tools_section article h2, .tools_section article p, .additional_features_list li, footer .social-links a, footer .big-text, .hero__visual, .cinema-card, #sticker_kaeru_2, #sticker_kaeru_3, .feature-item, .leaf",
	{ opacity: 0 },
);

function animateTextWithWheelEffect() {
	const textElements = document.querySelectorAll(
		".title, .hero__description, .header__brand, .header__right a, .button-primary, .button-primary .label-wrapper .text, .label__title, .label__count, .label__text, .section-eyebrow, .cinema__header h2, .cinema__header p, .features h2, .feature-item h3, .feature-item p, .feature-item li, .commands h2, .commands__header p, .command-group h3, .command-group li, .tools_section article h2, .tools_section article p, .additional_features_list li, footer .social-links a, footer .big-text",
	);

	textElements.forEach((element) => {
		if (
			element.matches(".button-primary") ||
			element.matches(".button-primary .label-wrapper .text")
		) {
			gsap.to(element, {
				opacity: 1,
				rotateX: 0,
				y: 0,
				scale: 1,
				duration: 0.8,
				ease: "power3.out",
				stagger: 0.05,
				delay: 0.3,
			});
		} else {
			gsap.to(element, {
				opacity: 1,
				rotateX: 0,
				y: 0,
				duration: 1,
				ease: "power3.out",
				stagger: 0.1,
				delay: 0.2,
			});
		}
	});
}

function animateElementsWithBlur() {
	const elementsToBlur = document.querySelectorAll(
		".hero__visual, .cinema-card, #sticker_kaeru_2, #sticker_kaeru_3, .feature-item, .command-group, .tools_section article, .additional_features_list li, .leaf",
	);

	elementsToBlur.forEach((element) => {
		if (element.matches(".hero__visual")) {
			gsap.to(element, {
				opacity: 1,
				filter: "blur(0px)",
				duration: 1,
				ease: "power2.out",
				delay: 0.35,
			});
		} else if (element.matches(".tools_section article")) {
			const articleChildren = element.querySelectorAll("h2, p");
			articleChildren.forEach((child) => {
				gsap.to(child, {
					opacity: 1,
					filter: "blur(0px)",
					duration: 1.2,
					ease: "power2.out",
					scrollTrigger: {
						trigger: element,
						start: "top 80%",
						end: "top 20%",
						scrub: 1,
						toggleActions: "play none none reverse",
					},
				});
			});
		} else {
			gsap.to(element, {
				opacity: 1,
				filter: "blur(0px)",
				duration: 1.2,
				ease: "power2.out",
				scrollTrigger: {
					trigger: element,
					start: "top 80%",
					end: "top 20%",
					scrub: 1,
					toggleActions: "play none none reverse",
				},
			});
		}
	});

	const socialLinks = document.querySelectorAll("footer .social-links a");
	socialLinks.forEach((link) => {
		gsap.to(link, {
			opacity: 1,
			filter: "blur(0px)",
			duration: 1,
			ease: "power2.out",
			scrollTrigger: {
				trigger: "footer",
				start: "top 90%",
				end: "top 10%",
				scrub: 1,
				toggleActions: "play none none none",
			},
		});
	});
}

function configureCinematicVideos() {
	const videos = document.querySelectorAll("video");
	const toggle = document.querySelector(".motion-toggle");
	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	let motionPaused = false;

	const setMotionPaused = (paused) => {
		motionPaused = paused;
		videos.forEach((video) => {
			video.autoplay = !paused;
			if (paused) {
				video.pause();
			} else {
				video.play().catch(() => {});
			}
		});
		if (toggle) {
			toggle.setAttribute("aria-pressed", String(paused));
			toggle.textContent = paused ? "Play motion" : "Pause motion";
		}
	};

	setMotionPaused(reducedMotion.matches);
	toggle?.addEventListener("click", () => setMotionPaused(!motionPaused));
	reducedMotion.addEventListener("change", (event) => {
		if (event.matches) setMotionPaused(true);
	});
}

document.addEventListener("DOMContentLoaded", () => {
	animateTextWithWheelEffect();
	animateElementsWithBlur();
	configureCinematicVideos();
});
