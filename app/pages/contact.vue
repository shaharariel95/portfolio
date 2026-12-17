<template>
    <div class="contact-page">
        <ShellBreadcrumb />

        <header class="page-header">
            <h1 class="page-title">Contact</h1>
            <p class="page-lead">Email is the fastest way to reach me. Hebrew or English, both are fine.</p>
        </header>

        <p>
            <a :href="`mailto:${cvData.contact.email}`" class="email">{{ cvData.contact.email }}</a>
        </p>

        <ul class="elsewhere" role="list">
            <li>
                <a :href="`https://linkedin.com/in/${cvData.contact.linkedin}`" target="_blank"
                    rel="noopener">LinkedIn</a>
                <span>if you'd rather message me there</span>
            </li>
            <li>
                <a :href="`https://github.com/${cvData.contact.github}`" target="_blank" rel="noopener">GitHub</a>
                <span>for the code I can show in public</span>
            </li>
            <li>
                <a href="/cv.pdf" target="_blank" rel="noopener">CV (PDF)</a>
                <span>to read or pass on</span>
            </li>
        </ul>

        <p class="location">I'm based in {{ cvData.location }}.</p>
    </div>
</template>

<script setup lang="ts">
import { cvData } from '~/utils/cv'

usePageSeo(
    `Contact — ${cvData.name}`,
    `Email, LinkedIn, GitHub and CV for ${cvData.name}, a full stack and mobile developer in ${cvData.location}.`
)
</script>

<style scoped>
.contact-page {
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
}

.email {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-family: var(--font-mono);
    font-size: clamp(1.1rem, 4.6vw, 1.75rem);
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 6px;
    overflow-wrap: anywhere;
}

.elsewhere {
    list-style: none;
}

.elsewhere li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    column-gap: var(--space-md);
}

.elsewhere a {
    display: flex;
    align-items: center;
    min-width: 6.5rem;
    min-height: 44px;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 4px;
}

.elsewhere span,
.location {
    color: var(--text-secondary);
}

@media (max-width: 640px) {
    .elsewhere li {
        flex-direction: column;
        align-items: flex-start;
    }

    .elsewhere li + li {
        margin-top: var(--space-sm);
    }
}
</style>
