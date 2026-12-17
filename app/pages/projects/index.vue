<template>
    <div class="projects-page">
        <ShellBreadcrumb />

        <header class="page-header">
            <h1 class="page-title">Projects</h1>
            <p class="page-lead">Two products for Tomax, one of my own, and my degree project.</p>
        </header>

        <FeaturedCard v-for="f in featured" :key="f.slug" :study="f" />

        <p>
            Coursework and experiments are on
            <a :href="`https://github.com/${cvData.contact.github}`" target="_blank" rel="noopener">my GitHub</a>.
        </p>
    </div>
</template>

<script setup lang="ts">
import { cvData } from '~/utils/cv'
import { featured } from '~/utils/featured'

usePageSeo(
    `Projects — ${cvData.name}`,
    'VivaGo and Tomax Vix for Tomax, TsuberMango for a mango sorting warehouse, and SignMyName, a degree project that teaches sign language.'
)
</script>

<style scoped>
.projects-page {
    display: flex;
    flex-direction: column;
    gap: var(--space-3xl);
}
</style>
