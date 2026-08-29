import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"

componentRegistry.setOptionOverrides("@quartz-community/recent-notes", {
  filter: (file: { slug?: string }) => {
    const slug = file.slug ?? ""
    return slug.startsWith("posts/") && !slug.endsWith("/") && !slug.endsWith("/index")
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
