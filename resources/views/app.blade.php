<!doctype html>
<html lang="uk">
<head>
    @include('_head')
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Mini CRM</title>
</head>
<body>
<header class="topbar">
    <button class="icon-btn back hidden" id="backBtn" aria-label="Назад">←</button>
    <h1 id="title">Завдання</h1>
    <button class="icon-btn" id="settingsBtn" aria-label="Налаштування">⚙️</button>
</header>

<main class="view" id="view"><div class="loader">Завантаження…</div></main>

<button class="fab" id="fab" aria-label="Додати">＋</button>

<nav class="tabbar" id="tabbar">
    <button data-tab="home" class="active">
        <svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14 9h2M14 15h2"/></svg>Завдання<i class="dot hidden" id="dotHome"></i>
    </button>
    <button data-tab="planner">
        <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h3M8 17h6"/></svg>Планер
    </button>
    <button data-tab="finance">
        <svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><path d="M16 15h2"/></svg>Фінанси<i class="dot hidden" id="dotFinance"></i>
    </button>
    <button data-tab="projects">
        <svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>Проєкти
    </button>
    <button data-tab="leads">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>Ліди<i class="dot hidden" id="dotLeads"></i>
    </button>
</nav>

<script src="/app/app.js?v={{ $jsVersion }}"></script>
</body>
</html>
