// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const langToggle = document.getElementById('langToggle');
const header = document.querySelector('.header');
const contactForm = document.getElementById('contactForm');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const langElements = document.querySelectorAll('[data-key]');
const aboutContent = document.querySelector('.about-content');
const aboutImage = document.querySelector('.about-image');
const contactInfo = document.querySelector('.contact-info');
const contactFormEl = document.querySelector('.contact-form');

// Current language
let currentLang = localStorage.getItem('lang') || 'vi';

// Translation dictionary
const translations = {
    vi: {
        'home': 'Trang Chủ',
        'portfolio': 'Portfolio',
        'about': 'Giới Thiệu',
        'contact': 'Liên Hệ',
        'heroTitle': 'Thiết Kế Nội Thất Từ Tâm',
        'heroSubtitle': 'Mỗi không gian đều có câu chuyện riêng. Tôi tạo ra những không gian sống phục vng son và phong cách của bạn.',
        'projects': 'Dự án hoàn thành',
        'experience': 'Năm kinh nghiệm',
        'satisfied': 'Khách hàng hài lòng',
        'portfolioSection': 'Portfolio Thiết Kế',
        'aboutSection': 'Giới Thiệu',
        'contactSection': 'Liên Hệ Với Tôi',
        'all': 'Tất cả',
        'living': 'Phòng khách',
        'bedroom': 'Phòng ngủ',
        'kitchen': 'Bếp',
        'office': 'Văn phòng',
        'livingRoom': 'Phòng khách hiện đại',
        'livingRoomYear': '2024 | ',
        'livingRoomSize': '45m²',
        'livingRoomDesc': 'Thiết kế phòng khách theo phong cách minimal hiện đại với nội thất tối giản nhưng chức năng.',
        'masterBedroom': 'Phòng ngủ sang trọng',
        'masterBedroomYear': '2023 | ',
        'masterBedroomSize': '28m²',
        'masterBedroomDesc': 'Phòng ngủ với bếp mini và kệ trang giày sang trọng, phù hợp gia đình trẻ.',
        'kitchen': 'Bếp sạch sẽ',
        'kitchenYear': '2024 | ',
        'kitchenSize': '18m²',
        'kitchenDesc': 'Bếp liền khối với vách ngăn bằng gỗ và hệ thống bố trí hợp lý.',
        'office': 'Văn phòng tài chính',
        'officeYear': '2023 | ',
        'officeSize': '60m²',
        'officeDesc': 'Không gian văn phòng với thiết kế chuyên nghiệp, tối ưu không gian và ánh sáng tự nhiên.',
        'studio': 'Studio apartment',
        'studioYear': '2023 | ',
        'studioSize': '35m²',
        'studioDesc': 'Studio gấp đơn với thiết kế hoạt động liền mạch, tối ưu không gian sống phòng.',
        'parentRoom': 'Phòng ngủ bố mẹ',
        'parentRoomYear': '2024 | ',
        'parentRoomSize': '30m²',
        'parentRoomDesc': 'Phòng ngủ bố mẹ thiết kế thông thoáng, với khu vực giày phòng và kệ trang trọng.',
        'aboutText1': 'Xin chào! Tôi là <strong>Kiến Trúc Sư Nội Thất ABC</strong>, chuyên viên về thiết kế nội thất với hơn 10 năm kinh nghiệm. Tôi tin rằng mỗi không gian sống đều có câu chuyện cá nhân mà tôi rất mong muốn khơi dậy.',
        'aboutText2': 'Với phương pháp thiết kế "Từ Tâm - Đến Trải Nghiệm", tôi luôn lắng nghe nhu cầu và phong cách sống của khách hàng. Mỗi dự án đều được phân tích kỹ lưỡng để tạo ra một không gian hoàn hảo, phục vụ nhu cầu thực tế và đem lại vẻ đẹp lâu dài.',
        'analyze': 'Phân tích nhu cầu',
        'analyzeDesc': 'Hiểu rõ phong cách và nhu cầu của khách hàng',
        'design': 'Thiết kế chuyên nghiệp',
        'designDesc': 'Bản thiết kế chi tiết, phác thảo 3D chính xác',
        'supervise': 'Giám sát thi công',
        'superviseDesc': 'Theo dõi chất lượng và tiến độ thi công',
        'support': 'Hỗ trợ bảo trì',
        'supportDesc': 'Hỗ trợ sửa chữa và điều chỉnh sau khi hoàn thành',
        'contactItem1': 'Hotline',
        'contactItem2': 'Email',
        'contactItem3': 'Địa Chỉ',
        'contactItem4': 'Giờ làm việc',
        'searchPlaceholder': 'Tìm kiếm thiết kế yêu thích...',
        'searchBtn': 'Tìm kiếm',
        'sendRequest': 'Gửi yêu cầu thiết kế',
        'footerTitle1': 'Danh mục nhanh',
        'follow': 'Theo dõi chúng tôi',
        'facebook': 'Facebook',
        'zalo': 'Zalo',
        'instagram': 'Instagram',
        'copyright': '© 2024 Nội Thất ABC. Bản quyền thuộc về Kiến Trúc Sư Nội Thất.'
    },
    en: {
        'home': 'Home',
        'portfolio': 'Portfolio',
        'about': 'About',
        'contact': 'Contact',
        'heroTitle': 'Interior Design from the Heart',
        'heroSubtitle': 'Every space has its own story. I create living spaces that serve your style and needs.',
        'projects': 'Projects Completed',
        'experience': 'Years of Experience',
        'satisfied': 'Satisfied Clients',
        'portfolioSection': 'Design Portfolio',
        'aboutSection': 'About Me',
        'contactSection': 'Contact Me',
        'all': 'All',
        'living': 'Living Room',
        'bedroom': 'Bedroom',
        'kitchen': 'Kitchen',
        'office': 'Office',
        'livingRoom': 'Modern Living Room',
        'livingRoomYear': '2024 | ',
        'livingRoomSize': '45m²',
        'livingRoomDesc': 'Living room design with minimalist modern style featuring functional yet simple furniture.',
        'masterBedroom': 'Luxury Bedroom',
        'masterBedroomYear': '2023 | ',
        'masterBedroomSize': '28m²',
        'masterBedroomDesc': 'Bedroom with a mini kitchen and elegant shoe storage, suitable for young families.',
        'kitchen': 'Clean Kitchen',
        'kitchenYear': '2024 | ',
        'kitchenSize': '18m²',
        'kitchenDesc': 'Open-plan kitchen with wooden partitions and efficient layout.',
        'office': 'Financial Office',
        'officeYear': '2023 | ',
        'officeSize': '60m²',
        'officeDesc': 'Professional office space with design optimizing natural light and efficient layout.',
        'studio': 'Studio Apartment',
        'studioYear': '2023 | ',
        'studioSize': '35m²',
        'studioDesc': 'Studio apartment with seamless design flow, optimizing living space.',
        'parentRoom': 'Parent Bedroom',
        'parentRoomYear': '2024 | ',
        'parentRoomSize': '30m²',
        'parentRoomDesc': 'Spacious parent bedroom with walk-in closet and elegant storage.',
        'aboutText1': 'Hello! I am <strong>ABC Interior Designer</strong>, specializing in interior design with over 10 years of experience. I believe every living space has its unique story that I want to bring to life.',
        'aboutText2': 'With my "From Heart to Experience" design approach, I always listen to the needs and lifestyle preferences of my clients. Each project is thoroughly analyzed to create the perfect space that serves practical needs and brings lasting beauty.',
        'analyze': 'Needs Analysis',
        'analyzeDesc': 'Understand client style and requirements',
        'design': 'Professional Design',
        'designDesc': 'Detailed design plans and accurate 3D models',
        'supervise': 'Construction Supervision',
        'superviseDesc': 'Monitor quality and construction progress',
        'support': 'Post-Service Support',
        'supportDesc': 'Help with repairs and adjustments after completion',
        'contactItem1': 'Hotline',
        'contactItem2': 'Email',
        'contactItem3': 'Address',
        'contactItem4': 'Working Hours',
        'searchPlaceholder': 'Search for favorite designs...',
        'searchBtn': 'Search',
        'sendRequest': 'Send Design Request',
        'footerTitle1': 'Quick Links',
        'follow': 'Follow Us',
        'facebook': 'Facebook',
        'zalo': 'Zalo',
        'instagram': 'Instagram',
        'copyright': '© 2024 ABC Interior. All rights reserved by ABC Interior Designer.'
    }
};

// Update language in UI
function updateLanguage() {
    const langTexts = translations[currentLang];
    
    langElements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (key && langTexts[key]) {
            el.textContent = langTexts[key];
        }
    });
    
    // Update placeholder
    const searchInput = document.getElementById('searchInput');
    if (searchInput && langTexts['searchPlaceholder']) {
        searchInput.placeholder = langTexts['searchPlaceholder'];
    }
    
    // Update submit button
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn && langTexts['sendRequest']) {
        submitBtn.textContent = langTexts['sendRequest'];
    }
    
    // Update theme toggle icon
    themeToggle.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
    
    // Update lang toggle display
    langToggle.textContent = currentLang === 'vi' ? 'EN' : 'VI';
    langToggle.setAttribute('data-current', currentLang);
}

// Theme Toggle - Properly applies to entire page
themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
    
    // Re-trigger animations for a nice effect
    document.body.style.opacity = '0.95';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 300);
    
    // Update toggle button
    themeToggle.textContent = isDark ? '🌙' : '☀️';
});

// Load saved theme on page load
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
}

// Initialize dark mode on body level as fallback
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

// Language Toggle - Real language switching
langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'vi' ? 'en' : 'vi';
    localStorage.setItem('lang', currentLang);
    updateLanguage();
});

// Initialize language on load
document.addEventListener('DOMContentLoaded', () => {
    updateLanguage();
    
    // Trigger scroll animations for sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });
});

// Giữ khoảng chừa cho header cố định đúng bằng chiều cao thật (header 1 hàng trên PC, 2 hàng trên điện thoại)
(function syncHeaderHeight() {
    if (!header) return;
    const update = () => document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
    update();
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(header);
})();

// Header Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - header.offsetHeight,
                behavior: 'smooth'
            });
            
            // Update active link
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

// Contact Form Submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        
        if (name && email && phone) {
            const msg = currentLang === 'en' 
                ? `Thank you ${name}! We will contact you soon at ${phone}.`
                : `Cảm ơn ${name}! Chúng tôi sẽ liên hệ với bạn sớm tại ${phone}.`;
            alert(msg);
            contactForm.reset();
        } else {
            const msg = currentLang === 'en' 
                ? 'Please fill in all required fields.'
                : 'Vui lòng điền đầy đủ thông tin bắt buộc.';
            alert(msg);
        }
    });
}

// Search Functionality
const searchBtn = document.querySelector('.search-btn');

// Bỏ dấu tiếng Việt + chữ thường để tìm "phong khach" vẫn ra "Phòng khách"
function normalizeText(str) {
    return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .trim();
}

// Từ khoá theo danh mục (cả tiếng Việt và tiếng Anh)
const categoryKeywords = {
    living: 'phong khach living room studio can ho apartment',
    bedroom: 'phong ngu bedroom',
    kitchen: 'bep kitchen',
    office: 'van phong office tai chinh'
};

function getNoResultsEl() {
    let el = document.getElementById('searchNoResults');
    if (!el) {
        el = document.createElement('p');
        el.id = 'searchNoResults';
        el.className = 'search-no-results';
        el.style.display = 'none';
        const grid = document.querySelector('.portfolio-grid');
        grid.parentNode.insertBefore(el, grid.nextSibling);
    }
    return el;
}

function resetSearchResults() {
    getNoResultsEl().style.display = 'none';
}

function runSearch() {
    const term = normalizeText(searchInput.value);
    const words = term.split(/\s+/).filter(Boolean);
    const noResultsEl = getNoResultsEl();

    let matched = 0;
    const matchedCategories = new Set();

    // Nếu từ khoá trùng đúng 1 loại phòng (vd "bếp", "phòng ngủ") thì lọc theo loại đó
    const keywordCategories = Object.keys(categoryKeywords).filter(cat =>
        words.length && words.every(w => categoryKeywords[cat].includes(w))
    );
    const categoryMatch = keywordCategories.length === 1 ? keywordCategories[0] : null;
    portfolioItems.forEach(item => {
        const haystack = normalizeText([
            item.querySelector('.portfolio-title')?.textContent,
            item.querySelector('.portfolio-desc')?.textContent,
            item.querySelector('img')?.alt,
            categoryKeywords[item.getAttribute('data-category')]
        ].join(' '));

        const isMatch = categoryMatch
            ? item.getAttribute('data-category') === categoryMatch
            : words.every(w => haystack.includes(w));
        item.classList.toggle('hidden', !isMatch);
        if (isMatch) {
            item.classList.add('visible');
            matched++;
            matchedCategories.add(item.getAttribute('data-category'));
        }
    });

    // Đồng bộ mục chọn: nếu mọi kết quả cùng 1 danh mục thì sáng nút danh mục đó, ngược lại về "Tất cả"
    const activeFilter = (words.length && matchedCategories.size === 1)
        ? [...matchedCategories][0]
        : 'all';
    filterButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-filter') === activeFilter);
    });

    if (words.length && matched === 0) {
        noResultsEl.textContent = currentLang === 'en'
            ? `No designs found for "${searchInput.value.trim()}". Try another keyword.`
            : `Không tìm thấy thiết kế nào cho "${searchInput.value.trim()}". Hãy thử từ khoá khác.`;
        noResultsEl.style.display = 'block';
    } else {
        noResultsEl.style.display = 'none';
    }

    // Cuộn xuống phần portfolio để xem kết quả
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
        window.scrollTo({ top: portfolioSection.offsetTop - header.offsetHeight, behavior: 'smooth' });
    }
}

if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            runSearch();
        }
    });
    // Xoá hết chữ -> hiện lại toàn bộ dự án
    searchInput.addEventListener('input', () => {
        if (!searchInput.value.trim()) {
            portfolioItems.forEach(item => item.classList.remove('hidden'));
            filterButtons.forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-filter') === 'all');
            });
            resetSearchResults();
        }
    });
}
if (searchBtn) {
    searchBtn.addEventListener('click', runSearch);
}

// Bấm bộ lọc danh mục thì xoá ô tìm kiếm và thông báo "không tìm thấy"
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        resetSearchResults();
    });
});

// Portfolio Filter
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // First, remove hidden from all items and show them
        portfolioItems.forEach(item => {
            item.classList.remove('hidden');
            item.classList.add('visible');
        });
        
        // Then hide items that don't match
        if (filter !== 'all') {
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (category !== filter) {
                    item.classList.add('hidden');
                }
            });
        }
    });
});

// Initialize all items as visible
document.addEventListener('DOMContentLoaded', () => {
    portfolioItems.forEach(item => {
        item.classList.add('visible');
    });
});

// Portfolio item visibility on scroll
const portfolioObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (!entry.target.classList.contains('visible')) {
                entry.target.classList.add('visible');
            }
        }
    });
}, { threshold: 0.1 });

portfolioItems.forEach(item => {
    portfolioObserver.observe(item);
});

// About section scroll animations
if (aboutContent) {
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                aboutContent.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    aboutObserver.observe(aboutContent);
}

if (aboutImage) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                aboutImage.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    imageObserver.observe(aboutImage);
}

// Contact section scroll animations
if (contactInfo) {
    const contactInfoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                contactInfo.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    contactInfoObserver.observe(contactInfo);
}

if (contactFormEl) {
    const contactFormObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                contactFormEl.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    contactFormObserver.observe(contactFormEl);
}

// Feature items animation
const featureItems = document.querySelectorAll('.feature-item');
const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

featureItems.forEach(item => {
    featureObserver.observe(item);
});

// Project button handlers
document.querySelectorAll('.portfolio-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const item = this.closest('.portfolio-item');
        const titleEl = item.querySelector('.portfolio-title');
        const title = titleEl.textContent;
        const msg = currentLang === 'en'
            ? `You are viewing project: ${title}\n\nPlease contact us for design consultation.`
            : `Bạn đang xem chi tiết dự án: ${title}\n\nVui lòng liên hệ với chúng tôi để được tư vấn thiết kế.`;
        alert(msg);
    });
});

// Lazy Load Images
const lazyImages = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            obs.unobserve(img);
        }
    });
});

lazyImages.forEach(img => {
    imageObserver.observe(img);
});

// Window Resize Handler
window.addEventListener('resize', () => {
    if (window.innerWidth < 768) {
        document.body.classList.remove('no-mobile');
    } else {
        document.body.classList.add('no-mobile');
    }
});

// Stats counter animation (chạy lại mỗi lần tải/làm mới trang)
(function initStatCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    const DURATION = 2000; // ms

    counters.forEach(el => {
        const text = el.textContent.trim();          // vd "50+"
        const target = parseInt(text, 10);
        if (isNaN(target)) return;
        const suffix = text.replace(/[0-9]/g, '');   // vd "+"
        el.dataset.final = text;
        el.textContent = '0' + suffix;

        const run = () => {
            const start = performance.now();
            const tick = (now) => {
                const p = Math.min((now - start) / DURATION, 1);
                const eased = 1 - Math.pow(1 - p, 3);  // easeOutCubic: nhanh rồi chậm dần
                el.textContent = Math.round(target * eased) + suffix;
                if (p < 1) requestAnimationFrame(tick);
                else el.textContent = el.dataset.final;
            };
            requestAnimationFrame(tick);
        };

        // Bắt đầu đếm khi số thực sự hiện trong màn hình
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    run();
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        io.observe(el);
    });
})();

console.log('Website initialized');
console.log('Current language:', currentLang);
console.log('Current theme:', localStorage.getItem('theme') || 'light');