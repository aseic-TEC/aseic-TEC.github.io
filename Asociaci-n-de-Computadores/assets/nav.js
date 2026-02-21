// ================================================================
//  nav.js — Lógica compartida del sidebar
//  Asociación de Computadores
// ================================================================

(function () {
    const sidebar = document.getElementById('sidebar');
    const wrapper = document.getElementById('content-wrapper');
    const menuBar = document.getElementById('menu-bar');
    const toggleBtn = document.getElementById('sidebar-toggle');
    const overlay = document.getElementById('mobile-overlay');
    const isMobile = () => window.innerWidth <= 700;

    // ── Toggle sidebar ──────────────────────────────
    function openSidebar() {
        if (isMobile()) {
            sidebar.classList.add('mobile-open');
            overlay && overlay.classList.add('active');
        } else {
            sidebar.classList.remove('sidebar-hidden');
            wrapper.classList.remove('sidebar-hidden');
            menuBar.classList.remove('sidebar-hidden');
        }
    }
    function closeSidebar() {
        if (isMobile()) {
            sidebar.classList.remove('mobile-open');
            overlay && overlay.classList.remove('active');
        } else {
            sidebar.classList.add('sidebar-hidden');
            wrapper.classList.add('sidebar-hidden');
            menuBar.classList.add('sidebar-hidden');
        }
    }
    function toggleSidebar() {
        if (isMobile()) {
            sidebar.classList.contains('mobile-open') ? closeSidebar() : openSidebar();
        } else {
            sidebar.classList.contains('sidebar-hidden') ? openSidebar() : closeSidebar();
        }
    }

    toggleBtn && toggleBtn.addEventListener('click', toggleSidebar);
    overlay && overlay.addEventListener('click', closeSidebar);

    // ── Expandable sections ─────────────────────────
    document.querySelectorAll('#sidebar nav li.has-children > a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const li = this.closest('li');
            li.classList.toggle('open');
        });
    });

    // Auto-open parent of active item
    document.querySelectorAll('#sidebar nav li.has-children').forEach(li => {
        if (li.querySelector('a.active')) {
            li.classList.add('open');
        }
    });

    // Close mobile sidebar on nav link click
    document.querySelectorAll('#sidebar nav a:not(.has-children > a)').forEach(link => {
        link.addEventListener('click', () => {
            if (isMobile()) closeSidebar();
        });
    });
})();
