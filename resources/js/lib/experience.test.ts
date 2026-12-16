import { describe, expect, it } from 'vitest'
import { conversationLink, isCurrentPath, relatedSkills, withView } from '@/lib/experience'

describe('portfolio interaction helpers', () => {
    it('adds and removes the view query without dropping other parameters', () => {
        expect(withView('/projects/demo', 'standard')).toBe('/projects/demo?view=standard')
        expect(withView('/projects/demo?view=standard', 'gallery')).toBe('/projects/demo')
        expect(withView('/projects?foo=1', 'standard')).toBe('/projects?foo=1&view=standard')
    })

    it('starts a conversation by email, then LinkedIn', () => {
        const links = [
            { label: 'Website', url: 'https://example.com/' },
            { label: 'LinkedIn', url: 'https://www.linkedin.com/in/demo' },
        ]

        expect(conversationLink({ email: 'me@example.com', links })).toEqual({
            href: 'mailto:me@example.com?subject=Hello%20from%20your%20portfolio',
            newTab: false,
        })
        expect(conversationLink({ email: null, links })).toEqual({ href: 'https://www.linkedin.com/in/demo', newTab: true })
        expect(conversationLink({ email: null, links: [] })).toBeNull()
    })

    it('drops unknown and duplicate skill references', () => {
        const skills = [
            { slug: 'vue', title: 'Vue', category: 'technology', href: '/skills/vue' },
            { slug: 'laravel', title: 'Laravel', category: 'technology', href: '/skills/laravel' },
        ]

        expect(relatedSkills(['missing', 'vue', 'vue', 'laravel'], skills).map((skill) => skill.slug)).toEqual([
            'vue',
            'laravel',
        ])
    })

    it('matches the current path including nested routes', () => {
        expect(isCurrentPath('/projects/demo', '/projects')).toBe(true)
        expect(isCurrentPath('/projects', '/projects')).toBe(true)
        expect(isCurrentPath('/skills', '/projects')).toBe(false)
        expect(isCurrentPath('/', '/')).toBe(true)
        expect(isCurrentPath('/projects', '/')).toBe(false)
    })
})
