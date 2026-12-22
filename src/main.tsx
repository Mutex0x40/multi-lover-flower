import { site } from './shared/config/site'
import { hydrateRoot, createRoot } from 'react-dom/client'
import '@fontsource/oswald/latin-400.css'
import '@fontsource/oswald/cyrillic-400.css'
import '@fontsource/cormorant/latin-400.css'
import '@fontsource/cormorant/cyrillic-400.css'
import './styles.css'
import { App } from './app/App'
import { pages } from './app/routes'
const root = document.getElementById('root')!
const route = location.pathname.replace(/(index\.html|\.html|\/)$/, '') + '/'
const path = Object.hasOwn(pages, route) ? route : '/404/'
const app = <App path={path} />
if (root.hasChildNodes()) hydrateRoot(root, app)
else {
	document.title = pages[path][0] + ' — ' + site.brand + ' · ' + site.demoLabel
	createRoot(root).render(app)
}
