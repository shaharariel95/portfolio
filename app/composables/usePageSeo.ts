import { cvData } from '~/utils/cv'

/** Title, description, canonical and link-preview tags for one page. */
export function usePageSeo(title: string, description: string) {
    // Cloudflare Pages serves every page with a trailing slash
    const path = useRoute().path.replace(/\/*$/, '/')
    const url = cvData.contact.website + path

    useHead({ link: [{ rel: 'canonical', href: url }] })
    useSeoMeta({
        title,
        description,
        ogTitle: title,
        ogDescription: description,
        ogUrl: url
    })
}
