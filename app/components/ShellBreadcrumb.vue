<template>
    <nav class="breadcrumb" aria-label="Breadcrumb">
        <ol class="breadcrumb-list">
            <li>
                <NuxtLink to="/" class="breadcrumb-segment home" aria-label="Home">~</NuxtLink>
            </li>
            <li v-for="segment in segments" :key="segment.path">
                <span class="breadcrumb-sep" aria-hidden="true">/</span>
                <NuxtLink v-if="segment.to" :to="segment.to" class="breadcrumb-segment">
                    {{ segment.label }}
                </NuxtLink>
                <span v-else class="breadcrumb-segment current" aria-current="page">
                    {{ segment.label }}
                </span>
            </li>
        </ol>
    </nav>
</template>

<script setup lang="ts">
const route = useRoute()

const segments = computed(() => {
    const parts = route.path.split('/').filter(Boolean)
    return parts.map((part, i) => ({
        label: part,
        path: '/' + parts.slice(0, i + 1).join('/'),
        to: i < parts.length - 1 ? '/' + parts.slice(0, i + 1).join('/') : null
    }))
})
</script>

<style scoped>
.breadcrumb-list {
    display: flex;
    align-items: center;
    list-style: none;
    font-family: var(--font-mono);
    font-size: 1rem;
    margin-bottom: calc(-1 * var(--space-md));
}

.breadcrumb-list li {
    display: flex;
    align-items: center;
}

.breadcrumb-segment {
    display: flex;
    align-items: center;
    min-height: 44px;
    color: var(--terminal-path);
    text-decoration: none;
}

.breadcrumb-segment.home {
    margin-inline: calc(-1 * var(--space-sm));
    padding-inline: var(--space-sm);
}

.breadcrumb-segment:hover {
    text-decoration: underline;
}

.breadcrumb-segment.current {
    color: var(--text-heading);
}

.breadcrumb-sep {
    color: var(--text-muted);
    margin: 0 0.15em;
}
</style>
