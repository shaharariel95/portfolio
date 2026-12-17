<template>
    <div class="home">
        <section class="intro">
            <p class="cmd" aria-hidden="true"><span class="prompt">$</span> whoami</p>
            <h1 class="name">{{ cvData.name }}</h1>
            <p class="lead">
                I'm a full stack and mobile developer from {{ cvData.location }}, working at Tomax. I usually get a
                product when it's still a rough proof of concept, and I'm still there when real people depend on it.
            </p>
            <p>
                Right now that's three products. Two belong to Tomax, whose platform delivers
                <a href="https://www.tomax.io/about" target="_blank" rel="noopener">500K+ exams a year for 150+
                    institutions in 20+ countries</a>. The third runs a mango warehouse. Most days I work in Vue, PHP,
                React Native, Node.js and AWS.
            </p>
            <p>
                The rest of my week is the unglamorous part of a shared codebase: reviewing pull requests, wiring
                integrations, and closing tickets and bugs on the exam platform.
            </p>
            <div class="actions">
                <NuxtLink to="/projects" class="btn btn-primary">See what I shipped</NuxtLink>
                <a href="/cv.pdf" download="Shahar Ariel - CV.pdf" class="btn">Download CV</a>
                <a :href="`mailto:${cvData.contact.email}`" class="btn">Email me</a>
                <a :href="`https://linkedin.com/in/${cvData.contact.linkedin}`" target="_blank" rel="noopener"
                    class="btn">LinkedIn</a>
            </div>
        </section>

        <section aria-labelledby="vivago-h">
            <p class="cmd" aria-hidden="true"><span class="prompt">$</span> cat vivago.md</p>
            <h2 id="vivago-h">VivaGo asks: did you actually write this?</h2>
            <p class="lead">
                A polished essay no longer tells a teacher who did the thinking, and an AI detector only gives them a
                probability. So VivaGo goes to the student: a few questions about their own work, answered on video.
            </p>
            <ol class="flow wide" role="list">
                <li v-for="step in vivago.flow" :key="step.title">
                    <h3>{{ step.title }}</h3>
                    <p>{{ step.detail }}</p>
                </li>
            </ol>
            <p>
                I'm its only developer. I took it from an internal proof of concept to a product Tomax sells: the AI
                pipeline, the database, the student's side and the instructor's report.
            </p>
            <p class="links">
                <NuxtLink to="/projects/vivago">How I built VivaGo</NuxtLink>
                <a href="https://www.tomax.io/products/vivago" target="_blank" rel="noopener">VivaGo on tomax.io</a>
            </p>
        </section>

        <section aria-labelledby="tsubermango-h">
            <p class="cmd" aria-hidden="true"><span class="prompt">$</span> cat tsubermango.md</p>
            <h2 id="tsubermango-h">TsuberMango started in a spreadsheet</h2>
            <p>
                The sorting center already ran on spreadsheets, and the middle of a season is a bad time to take those
                away. So my first version of TsuberMango wrote straight into the farmers' own Google Sheets. If the app
                wasn't for them, their data was still exactly where it had always been.
            </p>
            <figure class="wide">
                <img :src="coldRoom.src" :width="coldRoom.width" :height="coldRoom.height" :alt="coldRoom.alt"
                    loading="lazy" decoding="async">
                <figcaption>
                    The cold room. Drag a pallet into a slot and every tablet on the floor sees it move. Grower names
                    are made up.
                </figcaption>
            </figure>
            <p>
                It stuck. Pallets now go through it from the scale to the shipping certificate, in Hebrew, on tablets.
                The spreadsheets have since been retired to an archive, and the move to a real database didn't need a
                rewrite.
            </p>
            <p class="links">
                <NuxtLink to="/projects/tsubermango">How TsuberMango grew out of a spreadsheet</NuxtLink>
            </p>
        </section>

        <section class="beside" aria-labelledby="vix-h">
            <div>
                <p class="cmd" aria-hidden="true"><span class="prompt">$</span> cat tomax-vix.md</p>
                <h2 id="vix-h">Tomax Vix is the phone on the exam desk</h2>
                <p>
                    A student uses it to scan handwritten pages into an online exam, or props the phone up as a second
                    camera. It has 10,000+ downloads on Google Play alone, and it's on the App Store too.
                </p>
                <p>I'm Tomax's only mobile developer, so every release on both stores goes through me.</p>
                <p class="links">
                    <NuxtLink to="/projects/tomax-vix">What Vix does during an exam</NuxtLink>
                </p>
            </div>
            <div class="phones">
                <img v-for="shot in vixShots" :key="shot.src" :src="shot.src" :width="shot.width" :height="shot.height"
                    :alt="shot.alt" loading="lazy" decoding="async">
            </div>
        </section>

        <section class="beside" aria-labelledby="signmyname-h">
            <div>
                <p class="cmd" aria-hidden="true"><span class="prompt">$</span> cat signmyname.md</p>
                <h2 id="signmyname-h">SignMyName teaches kids to sign</h2>
                <p>
                    For our degree project, three of us built an app that teaches children Israeli Sign Language
                    through a webcam. We collected more than 50,000 images to train it, then tested it with 62
                    people. It got a 95 out of 100 — the top project in the class.
                </p>
                <p class="links">
                    <NuxtLink to="/projects/signmyname">How SignMyName reads a hand</NuxtLink>
                </p>
            </div>
            <figure>
                <video :src="demo.src" :poster="demo.poster" controls muted playsinline preload="none"
                    aria-label="SignMyName demo, no sound" />
                <figcaption>{{ demo.caption }}</figcaption>
            </figure>
        </section>

        <section aria-labelledby="skills-h">
            <p class="cmd" aria-hidden="true"><span class="prompt">$</span> cat skills.md</p>
            <h2 id="skills-h">What I work with</h2>
            <p>
                Mostly Vue, PHP, React Native, Node.js, MySQL and AWS. I've also shipped with Electron, Angular,
                MongoDB, Firestore, Google Cloud, Python and TensorFlow, and I've put LLMs and speech-to-text into
                production.
            </p>
            <p>
                I've worked on production systems since 2023, and I have a B.Sc. in Software Engineering from Shenkar.
            </p>
            <p class="links">
                <NuxtLink to="/experience">My full work history</NuxtLink>
            </p>
        </section>

        <section aria-labelledby="terminal-h">
            <h2 id="terminal-h">Your turn</h2>
            <p class="terminal-hint">This one's real. Type <code>help</code>, or try something you shouldn't.</p>
            <TerminalWindow />
        </section>
    </div>
</template>

<script setup lang="ts">
import { cvData } from '~/utils/cv'
import { featured } from '~/utils/featured'

usePageSeo(
    `${cvData.name} — ${cvData.role}`,
    `Full stack and mobile developer from ${cvData.location}, working at Tomax. Sole developer of VivaGo, an AI oral-defense product, and Tomax's only mobile developer.`
)

useHead({
    script: [{
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: cvData.name,
            jobTitle: cvData.role,
            url: `${cvData.contact.website}/`,
            email: `mailto:${cvData.contact.email}`,
            homeLocation: { '@type': 'Place', name: cvData.location },
            worksFor: { '@type': 'Organization', name: 'Tomax', url: 'https://www.tomax.io' },
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'Shenkar College' },
            knowsLanguage: ['he', 'en'],
            sameAs: [
                `https://github.com/${cvData.contact.github}`,
                `https://linkedin.com/in/${cvData.contact.linkedin}`
            ]
        })
    }]
})

const vivago = featured.find(f => f.slug === 'vivago')!
const coldRoom = featured.find(f => f.slug === 'tsubermango')!.images![1]!
const vixShots = featured.find(f => f.slug === 'tomax-vix')!.images!.slice(1)
const demo = featured.find(f => f.slug === 'signmyname')!.video!
</script>

<style scoped>
.home {
    display: flex;
    flex-direction: column;
    gap: 6rem;
}

.cmd {
    font-family: var(--font-mono);
    font-size: 1rem;
    color: var(--terminal-command);
    margin-bottom: var(--space-md);
}

.prompt {
    color: var(--terminal-prompt);
    font-weight: 700;
}

.name {
    font-size: clamp(2.1rem, 5.4vw, 3.25rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin-bottom: var(--space-lg);
}

h2 {
    font-size: clamp(1.55rem, 3.4vw, 2rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.2;
    margin-bottom: var(--space-md);
    text-wrap: balance;
}

/* em, not ch: ch differs between the fallback and web font, so text re-wraps when the font loads */
p {
    max-width: 41.5em;
    line-height: 1.65;
}

p + p {
    margin-top: var(--space-md);
}

.lead {
    font-size: 1.35rem;
    line-height: 1.55;
    color: var(--text-heading);
}

.home a:not(.btn) {
    text-decoration: underline;
    text-underline-offset: 4px;
}

.actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    margin-top: 1.75rem;
}

.btn {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 0 1.25rem;
    font-family: var(--font-mono);
    font-size: 1rem;
    font-weight: 700;
    border: 1px solid var(--text-muted);
    border-radius: var(--radius-md);
    color: var(--text-heading);
    text-decoration: none;
    transition: border-color var(--transition-fast), background var(--transition-fast);
}

.btn:hover {
    border-color: var(--accent);
    text-decoration: none;
}

.btn-primary,
.btn-primary:hover {
    background: var(--accent);
    border-color: var(--accent);
    color: #06210d;
}

.btn-primary:hover {
    background: #56d364;
}

.links {
    display: flex;
    flex-wrap: wrap;
    column-gap: var(--space-xl);
    font-weight: 700;
}

.links a {
    display: flex;
    align-items: center;
    min-height: 44px;
}

/* Breaks out of the text column, up to 1120px */
.wide {
    width: min(1120px, calc(100vw - 4rem));
    margin-left: 50%;
    transform: translateX(-50%);
}

.flow {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    margin-block: var(--space-xl);
    border: 1px solid var(--border-primary);
    border-radius: var(--radius-lg);
    background: var(--bg-secondary);
}

.flow li {
    padding: 1.25rem;
}

.flow li + li {
    border-left: 1px solid var(--border-primary);
}

.flow h3 {
    font-size: 1.05rem;
    color: var(--accent);
    margin-bottom: var(--space-sm);
}

.flow p {
    font-size: 1rem;
    line-height: 1.5;
}

figure.wide {
    margin-block: var(--space-xl);
}

.phones {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-md);
    max-width: 420px;
}

.phones img,
figure img,
figure video {
    display: block;
    width: 100%;
    height: auto;
    border: 1px solid var(--border-primary);
    border-radius: var(--radius-lg);
}

figure video {
    aspect-ratio: 1502 / 976;
}

figcaption {
    font-size: 1rem;
    line-height: 1.5;
    color: var(--text-secondary);
    margin-top: var(--space-sm);
}

.beside {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-xl);
    align-items: center;
}

.terminal-hint {
    margin-bottom: var(--space-lg);
}

@media (max-width: 860px) {
    .home {
        gap: 4.5rem;
    }

    .wide {
        width: calc(100vw - 2rem);
    }

    .flow,
    .beside {
        grid-template-columns: 1fr;
    }

    .flow li + li {
        border-left: none;
        border-top: 1px solid var(--border-primary);
    }

    .lead {
        font-size: 1.25rem;
    }
}
</style>
