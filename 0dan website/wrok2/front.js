document.addEventListener('DOMContentLoaded', function() {
    
    // ... [setLastUpdateDate ve enableSmoothScrolling fonksiyonları değişmediği için kısaltıldı]
    function setLastUpdateDate() {
        const lastUpdateElement = document.getElementById('last-update');
        if (lastUpdateElement) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            const lastUpdated = new Date().toLocaleDateString('tr-TR', options);
            lastUpdateElement.textContent = `| Son Güncelleme: ${lastUpdated}`;
        }
    }

    function enableSmoothScrolling() {
        document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                    targetElement.setAttribute('tabindex', '-1');
                    targetElement.focus();
                    targetElement.removeAttribute('tabindex');
                }
            });
        });
    }
    // ...

    /**
     * Görünür Olduğunda Elementleri Canlandırır (Intersection Observer Kullanarak)
     * !!! Tekrarlayan Animasyonlar İçin Güncellenmiştir !!!
     * Elementler görünür olduğunda 'visible' eklenir, kaybolduğunda 'visible' kaldırılır.
     */
    function setupScrollAnimations() {
        const animatedItems = document.querySelectorAll('.animated-item');

        const observerOptions = {
            root: null,
            threshold: 0.05, 
            rootMargin: "0px"
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // GÖRÜNÜR OLUNCA: Animasyonu başlat
                    entry.target.classList.add('visible');
                } else {
                    // GÖRÜNMEZ OLUNCA: Animasyonu sıfırla (tekrar etmeye hazırla)
                    entry.target.classList.remove('visible');
                }
                
                // NOT: Tekrarlayan animasyon istendiği için 'observer.unobserve(entry.target);' satırı kaldırılmıştır.
                // Bu, elementlerin sürekli gözlenmesini sağlar.
            });
        }, observerOptions);

        animatedItems.forEach(item => {
            observer.observe(item);
        });
    }

    function logWelcomeMessage() {
        console.log("%c*************************************************", "color: #0077b6; font-weight: bold;");
        console.log("%cMerhaba! Bu portföyün kodunu incelediğiniz için teşekkürler.", "color: #1a1a1a;");
        console.log("%cModern UI/UX, performans ve test edilebilirlik her zaman önceliğimdir. İyi çalışmalar!", "color: #1a1a1a;");
        console.log("%c*************************************************", "color: #0077b6; font-weight: bold;");
    }

    // --- Başlangıç Fonksiyon Çağrıları ---
    setLastUpdateDate();
    enableSmoothScrolling();
    setupScrollAnimations(); // Burası güncellendi
    logWelcomeMessage();
});