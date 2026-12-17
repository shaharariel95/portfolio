<template>
    <div class="site-shell">
        <a href="#main" class="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main" class="site-main" tabindex="-1">
            <div class="container">
                <NuxtPage />
            </div>
        </main>
        <SiteFooter />
    </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.site-shell {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.site-main {
    flex: 1;
    padding-top: calc(var(--header-height) + var(--space-xl));
    padding-bottom: var(--space-3xl);
    outline: none;
}
</style>
