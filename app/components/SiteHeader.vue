<template>
    <header class="site-header">
        <nav class="container header-nav" aria-label="Main navigation">
            <NuxtLink to="/" class="header-logo" aria-label="shahar, home">
                <span class="prompt-symbol" aria-hidden="true">~</span>
                <span class="header-name">shahar</span>
            </NuxtLink>

            <button class="mobile-toggle" :aria-expanded="mobileOpen" aria-controls="nav-links"
                aria-label="Toggle navigation" @click="mobileOpen = !mobileOpen">
                <span class="toggle-bar" :class="{ open: mobileOpen }" />
            </button>

            <ul id="nav-links" class="nav-links" :class="{ open: mobileOpen }" role="list">
                <li v-for="link in links" :key="link.to">
                    <NuxtLink :to="link.to" class="nav-link" @click="mobileOpen = false">
                        {{ link.label }}
                    </NuxtLink>
                </li>
                <li>
                    <a href="/cv.pdf" target="_blank" rel="noopener" class="nav-link nav-cv"
                        @click="mobileOpen = false">CV (PDF)</a>
                </li>
            </ul>
        </nav>
    </header>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)

const links = [
    { to: '/projects', label: 'Projects' },
    { to: '/experience', label: 'Experience' },
    { to: '/contact', label: 'Contact' },
    { to: '/terminal', label: 'Terminal' }
]

// Close on route change
const route = useRoute()
watch(() => route.path, () => {
    mobileOpen.value = false
})
</script>

<style scoped>
.site-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    height: var(--header-height);
    background: rgba(13, 17, 23, 0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border-primary);
}

.header-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
}

.header-logo {
    font-family: var(--font-mono);
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-heading);
    display: flex;
    align-items: center;
    gap: 0.15em;
    min-height: 44px;
    text-decoration: none;
}

.header-logo:hover {
    color: var(--accent);
    text-decoration: none;
}

.prompt-symbol {
    color: var(--accent);
    font-weight: 700;
}

.nav-links {
    display: flex;
    gap: var(--space-sm);
    list-style: none;
}

.nav-link {
    display: flex;
    align-items: center;
    min-height: 44px;
    font-family: var(--font-mono);
    font-size: 0.9rem;
    color: var(--text-secondary);
    padding: 0 0.65rem;
    border-radius: var(--radius-sm);
    transition: color var(--transition-fast), background var(--transition-fast);
    text-decoration: none;
}

.nav-link:hover {
    color: var(--text-heading);
    background: var(--bg-hover);
    text-decoration: none;
}

.nav-link.router-link-active {
    color: var(--accent);
    background: var(--accent-glow);
}

.nav-cv {
    color: var(--accent);
    border: 1px solid var(--accent-dim);
}

.nav-cv:hover {
    color: var(--text-heading);
    background: var(--accent-glow);
}

/* Mobile toggle */
.mobile-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    width: 44px;
    height: 44px;
    margin-right: -12px;
    position: relative;
}

.toggle-bar,
.toggle-bar::before,
.toggle-bar::after {
    display: block;
    width: 20px;
    height: 2px;
    background: var(--text-secondary);
    border-radius: 1px;
    transition: transform var(--transition-base), opacity var(--transition-base);
    position: absolute;
    left: 0;
}

.toggle-bar {
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
}

.toggle-bar::before {
    content: '';
    top: -6px;
}

.toggle-bar::after {
    content: '';
    top: 6px;
}

.toggle-bar.open {
    background: transparent;
}

.toggle-bar.open::before {
    top: 0;
    transform: rotate(45deg);
}

.toggle-bar.open::after {
    top: 0;
    transform: rotate(-45deg);
}

@media (max-width: 640px) {
    .mobile-toggle {
        display: block;
    }

    .nav-links {
        position: fixed;
        top: var(--header-height);
        left: 0;
        right: 0;
        background: var(--bg-secondary);
        border-bottom: 1px solid var(--border-primary);
        flex-direction: column;
        padding: var(--space-md);
        gap: 0;
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: transform var(--transition-slow), opacity var(--transition-slow), visibility 0s linear var(--transition-slow);
    }

    .nav-links.open {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transition: transform var(--transition-slow), opacity var(--transition-slow), visibility 0s;
    }

    .nav-cv {
        border: none;
    }

    .nav-link {
        padding: 0 0.75rem;
        font-size: 1rem;
    }
}
</style>
