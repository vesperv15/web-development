// =========================================================================
        //                           JAVASCRIPT KODLARI BAŞLANGIÇ
        // =========================================================================

        document.addEventListener('DOMContentLoaded', function() {
            // Scroll animasyonu için öğeleri seçme
            const elementsToAnimate = document.querySelectorAll('.fade-in-on-scroll');

            // Gözlemci (Observer) oluşturma fonksiyonu
            const observerOptions = {
                root: null, // Görüntü alanı (viewport)
                rootMargin: '0px',
                threshold: 0.1 // %10'u görünürse
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        // Öğe görünüme girdi
                        entry.target.classList.add('is-visible');
                        // Tekrar tetiklenmesini engellemek için gözlemlemeyi bırak
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Tüm animasyonlu öğeleri gözlemlemeye başla
            elementsToAnimate.forEach(el => {
                observer.observe(el);
            });

            // Navigasyon tıklamalarında yumuşak kaydırma
            document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();

                    document.querySelector(this.getAttribute('href')).scrollIntoView({
                        behavior: 'smooth'
                    });
                });
            });
        });

        // =========================================================================
        //                            JAVASCRIPT KODLARI BİTİŞ
        // =========================================================================