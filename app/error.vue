<template>
    <NuxtLayout>
        <div class="error-page">
            <p class="cmd" aria-hidden="true"><span class="prompt">$</span> cd {{ path }}</p>
            <template v-if="error.statusCode === 404">
                <h1 class="page-title">There's no page here</h1>
                <p>The address may be mistyped, or the page may have moved.</p>
            </template>
            <template v-else>
                <h1 class="page-title">This page didn't load</h1>
                <p>Something broke on the site's side. Reloading may fix it.</p>
            </template>
            <ul class="ways-out" role="list">
                <li><NuxtLink to="/">Home</NuxtLink></li>
                <li><NuxtLink to="/projects">Projects</NuxtLink></li>
                <li><NuxtLink to="/contact">Contact</NuxtLink></li>
            </ul>
        </div>
    </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'
import { cvData } from '~/utils/cv'

const props = defineProps<{ error: NuxtError }>()

const path = useRoute().path

useHead({
    title: `${props.error.statusCode === 404 ? 'Page not found' : 'Error'} — ${cvData.name}`,
    meta: [{ name: 'robots', content: 'noindex' }]
})
</script>

<style scoped>
.error-page {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
}

.cmd {
    font-family: var(--font-mono);
    color: var(--terminal-command);
    overflow-wrap: anywhere;
}

.prompt {
    color: var(--terminal-prompt);
    font-weight: 700;
}

.ways-out {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    column-gap: var(--space-xl);
    font-weight: 700;
}

.ways-out a {
    display: flex;
    align-items: center;
    min-height: 44px;
    text-decoration: underline;
    text-underline-offset: 4px;
}
</style>
