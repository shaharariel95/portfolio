<template>
    <div class="terminal-page">
        <ShellBreadcrumb />

        <header class="page-header">
            <h1 class="page-title">Terminal</h1>
            <p class="page-lead">
                Type <code>help</code> to look around. Everything in here is also on the normal pages:
                <NuxtLink to="/projects">projects</NuxtLink>, <NuxtLink to="/experience">experience</NuxtLink> and
                <NuxtLink to="/contact">contact</NuxtLink>.
            </p>
        </header>

        <TerminalWindow autofocus />
    </div>
</template>

<script setup lang="ts">
import { cvData } from '~/utils/cv'

usePageSeo(
    `Terminal — ${cvData.name}`,
    `Browse ${cvData.name}'s projects, experience and contact details by typing commands.`
)
</script>

<style scoped>
.terminal-page {
    display: flex;
    flex-direction: column;
}

.page-header {
    margin-bottom: var(--space-lg);
}

.page-lead a {
    text-decoration: underline;
}
</style>
