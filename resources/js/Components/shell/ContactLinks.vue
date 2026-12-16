<script setup lang="ts">
import type { ContactLink } from '@/types/portfolio'

defineProps<{
    links: ContactLink[]
}>()

function iconFor(label: string): 'linkedin' | 'github' | 'website' {
    const key = label.toLowerCase()

    return key === 'linkedin' || key === 'github' ? key : 'website'
}
</script>

<template>
    <ul v-if="links.length" class="contact-links" aria-label="Contact links">
        <li v-for="link in links" :key="link.url">
            <a class="contact-links__pill" :href="link.url" target="_blank" rel="noopener noreferrer">
                <svg v-if="iconFor(link.label) === 'linkedin'" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.75" y="1.75" width="12.5" height="12.5" rx="2.5" /><path d="M5 7.25v4M5 4.75v.01M8 11.25v-4M8 9a1.75 1.75 0 0 1 3.5 0v2.25" /></svg>
                <svg v-else-if="iconFor(link.label) === 'github'" width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>
                <svg v-else width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="6.25" /><path d="M1.75 8h12.5M8 1.75c2 1.9 2.75 4 2.75 6.25S10 12.35 8 14.25C6 12.35 5.25 10.25 5.25 8S6 3.65 8 1.75Z" /></svg>
                {{ link.label }}
            </a>
        </li>
    </ul>
</template>
