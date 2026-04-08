// ============================================
// 黄梅戏数字艺术馆 - 主脚本文件
// 仅包含首页实际使用的功能
// ============================================

// DOM元素（仅保留首页存在的元素）
const navMenu = document.getElementById('navMenu');
const menuToggle = document.getElementById('menuToggle');
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
const navLinks = document.querySelectorAll('.nav-link');

// ============================================
// 1. 导航菜单切换（移动端）
// ============================================
if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}

// ============================================
// 2. 搜索功能
// ============================================
if (searchBtn && searchOverlay) {
    searchBtn.addEventListener('click', function() {
        searchOverlay.style.display = 'flex';
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.focus();
    });
}

if (searchClose && searchOverlay) {
    searchClose.addEventListener('click', function() {
        searchOverlay.style.display = 'none';
    });
}

if (searchOverlay) {
    searchOverlay.addEventListener('click', function(e) {
        if (e.target === searchOverlay) {
            searchOverlay.style.display = 'none';
        }
    });
}

// ============================================
// 3. 导航链接激活状态
// ============================================
if (navLinks.length) {
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            // 移除所有激活状态
            navLinks.forEach(function(l) {
                l.classList.remove('active');
            });
            // 添加当前激活状态
            this.classList.add('active');
            
            // 移动端：点击后关闭菜单
            if (window.innerWidth <= 768 && navMenu && menuToggle) {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
}

// ============================================
// 4. 平滑滚动（用于锚点链接）
// ============================================
const anchorLinks = document.querySelectorAll('a[href^="#"]');
if (anchorLinks.length) {
    anchorLinks.forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// 5. 滚动时动态效果
// ============================================
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
    }
});

// ============================================
// 6. 页面加载完成后的初始化
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // 设置当前页面导航高亮
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(function(link) {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    console.log('网站已加载完成');
});