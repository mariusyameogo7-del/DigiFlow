// Écrit le texte du site dans dist/index.html : la page s'affiche avant le JavaScript et Google la lit directement.
import { readFileSync, writeFileSync } from 'node:fs'
import { html } from '../.page/page.js'

const page = readFileSync('dist/index.html', 'utf8')
if (!page.includes('<!--site-->')) throw new Error('Repère <!--site--> introuvable dans dist/index.html')
writeFileSync('dist/index.html', page.replace('<!--site-->', () => html()))
