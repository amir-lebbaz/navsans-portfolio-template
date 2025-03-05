document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('thenav');
    const sidebar = document.getElementById('sidebar');
    let isSidebarOpen = false;
    let animationFrame;

    // فتح/إغلاق الـ Sidebar مع أنيميشن
    toggleButton.addEventListener('click', function() {
        if (isSidebarOpen) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    // إغلاق الـ Sidebar عند النقر خارجها
    document.addEventListener('click', function(event) {
        if (!sidebar.contains(event.target) && !toggleButton.contains(event.target)) {
            closeSidebar();
        }
    });

    // فتح الـ Sidebar مع أنيميشن
    function openSidebar() {
        let start = -300; // بداية الـ Sidebar خارج الشاشة
        let end = 0; // نهاية الـ Sidebar عند الحافة اليمنى
        let duration = 300; // مدة الأنيميشن (بالمللي ثانية)
        let startTime;

        function animate(currentTime) {
            if (!startTime) startTime = currentTime;
            let timeElapsed = currentTime - startTime;
            let progress = Math.min(timeElapsed / duration, 1); // التقدم من 0 إلى 1

            // استخدام دالة easing لجعل الحركة أكثر سلاسة
            let ease = easeOutCubic(progress);

            // تحريك الـ Sidebar
            sidebar.style.right = start + (end - start) * ease + 'px';

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate); // استمرار الأنيميشن
            } else {
                isSidebarOpen = true;
            }
        }

        sidebar.style.display = 'block'; // إظهار الـ Sidebar قبل البدء بالأنيميشن
        animationFrame = requestAnimationFrame(animate);
    }

    // إغلاق الـ Sidebar مع أنيميشن
    function closeSidebar() {
        let start = 0; // بداية الـ Sidebar عند الحافة اليمنى
        let end = -300; // نهاية الـ Sidebar خارج الشاشة
        let duration = 300; // مدة الأنيميشن (بالمللي ثانية)
        let startTime;

        function animate(currentTime) {
            if (!startTime) startTime = currentTime;
            let timeElapsed = currentTime - startTime;
            let progress = Math.min(timeElapsed / duration, 1); // التقدم من 0 إلى 1

            // استخدام دالة easing لجعل الحركة أكثر سلاسة
            let ease = easeOutCubic(progress);

            // تحريك الـ Sidebar
            sidebar.style.right = start + (end - start) * ease + 'px';

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate); // استمرار الأنيميشن
            } else {
                sidebar.style.display = 'none'; // إخفاء الـ Sidebar بعد الانتهاء
                isSidebarOpen = false;
            }
        }

        animationFrame = requestAnimationFrame(animate);
    }

    // دالة Easing لجعل الحركة أكثر سلاسة
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
});






const textElement = document.querySelector('#thetext h2');
const texts = ["Amir Labaz", "Frontend Developer"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentText = texts[textIndex];
    
    if (!isDeleting) {
        textElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(type, 2000); // انتظر لمدة 2 ثواني قبل البدء في الحذف
        } else {
            setTimeout(type, 100); // سرعة الكتابة
        }
    } else {
        textElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        
        if (charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length; // الانتقال إلى النص التالي
            setTimeout(type, 500); // انتظر قليلاً قبل البدء في الكتابة مرة أخرى
        } else {
            setTimeout(type, 50); // سرعة الحذف
        }
    }
}

// بدء التأثير
type();

window.addEventListener('scroll', () => {
    const heroSection = document.querySelector('#theimg');
    const scrollPosition = window.scrollY;
    heroSection.style.backgroundPositionY = `${scrollPosition * 0.5}px`; // تعديل القيمة حسب الحاجة
});





document.addEventListener("DOMContentLoaded", () => {
    document.body.style.overflow = "auto";
    document.documentElement.style.overflow = "auto";

    document.querySelectorAll("*").forEach(el => {
        if (el.id !== "home" && el.tagName !== "NAV") { // لا نلمس home و nav
            el.style.overflow = "auto";
            el.style.maxHeight = "none";
            el.style.height = "auto";
        }
    });

    setInterval(() => {
        document.body.style.overflow = "auto";
        document.documentElement.style.overflow = "auto";
    }, 500);
});

