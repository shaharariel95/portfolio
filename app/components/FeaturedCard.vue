<template>
    <article class="project">
        <div class="media">
            <img v-if="study.thumb" :src="study.thumb" alt="" loading="lazy" decoding="async">
            <div v-else-if="phones.length" class="phones">
                <img v-for="p in phones" :key="p.src" :src="p.src" :width="p.width" :height="p.height" alt=""
                    loading="lazy" decoding="async">
            </div>
            <ol v-else class="flow-panel" aria-hidden="true">
                <li v-for="s in study.flow" :key="s.title">{{ s.title }}</li>
            </ol>
        </div>
        <div>
            <h2 class="project-name">
                <NuxtLink :to="`/projects/${study.slug}`">{{ study.name }}</NuxtLink>
            </h2>
            <p class="project-badge">{{ study.badge }}</p>
            <p class="project-tagline">{{ study.tagline }}</p>
            <p class="project-stack">{{ study.stack.slice(0, 4).join(', ') }}</p>
        </div>
    </article>
</template>

<script setup lang="ts">
import type { CaseStudy } from '~/utils/featured'

const props = defineProps<{ study: CaseStudy }>()

const phones = (props.study.images ?? []).filter(i => i.height > i.width)
</script>

<style scoped>
.project {
    position: relative;
    display: grid;
    grid-template-columns: 5fr 6fr;
    gap: var(--space-xl);
    align-items: center;
}

.media {
    aspect-ratio: 16 / 10;
    border: 1px solid var(--border-primary);
    border-radius: var(--radius-lg);
    background: var(--bg-secondary);
    overflow: hidden;
    transition: border-color var(--transition-fast);
}

.project:hover .media {
    border-color: var(--accent);
}

.media > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
}

.phones {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    align-content: center;
    gap: var(--space-md);
    height: 100%;
    padding-inline: var(--space-md);
}

.phones img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: var(--radius-md);
}

.flow-panel {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--space-xs);
    padding: var(--space-md) var(--space-md) var(--space-md) 3.5rem;
    font-family: var(--font-mono);
    font-size: 1.05rem;
    color: var(--text-primary);
}

.flow-panel li::marker {
    color: var(--accent);
}

.project-name {
    font-size: 1.5rem;
    letter-spacing: -0.02em;
}

.project-name a {
    color: var(--text-heading);
}

/* The whole row is the link's click area */
.project-name a::after {
    content: '';
    position: absolute;
    inset: 0;
}

.project:hover .project-name a {
    text-decoration: underline;
    text-underline-offset: 4px;
}

.project-badge,
.project-stack {
    font-size: 1rem;
    color: var(--text-secondary);
}

.project-tagline {
    margin-block: var(--space-sm);
    line-height: 1.55;
}

@media (max-width: 700px) {
    .project {
        grid-template-columns: 1fr;
        gap: var(--space-md);
    }
}
</style>
