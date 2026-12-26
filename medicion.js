// Google Analytics 4. Solo mide en el sitio publicado, no en pruebas locales.
if (location.hostname === 'grupoopticoempresarialags.com.mx') {
    const id = 'G-S49BEJ89SJ';
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', id, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);

    document.addEventListener('click', event => {
        const link = event.target.closest('a[href]');
        if (!link) return;
        if (link.hostname === 'wa.me') gtag('event', 'contacto_whatsapp');
        else if (link.protocol === 'tel:') gtag('event', 'contacto_llamada');
        else if (link.href.startsWith('https://www.google.com/maps')) gtag('event', 'como_llegar');
    });
}
