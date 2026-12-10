const mobileMenu = document.querySelector('.nav-mobile');
const desktopLinks = [...document.querySelectorAll('.desktop-nav a')];
const topbar = document.querySelector('.topbar');

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.open = false;
    });
});
mobileMenu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !mobileMenu.open) return;
    mobileMenu.open = false;
    mobileMenu.querySelector('summary').focus();
});

const sectionObserver = new IntersectionObserver(entries => {
    const visible = entries.find(entry => entry.isIntersecting);
    if (!visible) return;
    desktopLinks.forEach(link => {
        if (link.hash === '#' + visible.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}, { rootMargin: '-22% 0px -55% 0px' });
desktopLinks.forEach(link => sectionObserver.observe(document.querySelector(link.hash)));

if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.progress', {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
                start: 0,
                end: 'max',
                scrub: 0.2,
            },
        });

        gsap.utils.toArray('.photo').forEach(frame => {
            gsap.fromTo(frame.querySelector('img'),
                { yPercent: -3, scale: 1.09 },
                {
                    yPercent: 3,
                    scale: 1.09,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: frame,
                        start: 'clamp(top bottom)',
                        end: 'bottom top',
                        scrub: 0.55,
                    },
                }
            );
        });

        const smart = document.querySelector('.smart-photo');
        gsap.fromTo(smart, { clipPath: 'inset(5% 0% round 3px)' }, {
            clipPath: 'inset(0% round 3px)', ease: 'none',
            scrollTrigger: { trigger: smart, start: 'top 92%', end: 'top 48%', scrub: .45 },
        });

        gsap.utils.toArray('[data-enter]').forEach(panel => {
            gsap.fromTo(panel, { y: 18, opacity: 0.82 }, {
                y: 0,
                opacity: 1,
                duration: 0.45,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: { trigger: panel, start: 'top 83%', once: true },
            });
        });

        const refreshLayout = () => ScrollTrigger.refresh(true);
        window.addEventListener('load', refreshLayout, { once: true });
        document.body.addEventListener('toggle', refreshLayout, true);
        return () => {
            window.removeEventListener('load', refreshLayout);
            document.body.removeEventListener('toggle', refreshLayout, true);
        };
    });
}

document.addEventListener('click', event => {
    if (mobileMenu.open && !topbar.contains(event.target)) mobileMenu.open = false;
});
