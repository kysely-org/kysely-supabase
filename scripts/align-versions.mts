import { readFile, writeFile } from 'node:fs/promises'
import pkgJson from '../package.json' with { type: 'json' }

const readmeUrl = new URL('../README.md', import.meta.url)

const readme = await readFile(readmeUrl, { encoding: 'utf8' })

await writeFile(
	readmeUrl,
	readme.replace(
		/(socket\.dev\/npm\/package\/[^)\s]+?\/)\d+\.\d+\.\d+(-(beta|rc)\.\d+)?/g,
		`$1${pkgJson.version}`,
	),
)
