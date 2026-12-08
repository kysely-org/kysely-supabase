import { readFile, writeFile } from 'node:fs/promises'
import jsrJson from '../jsr.json' with { type: 'json' }
import pkgJson from '../package.json' with { type: 'json' }

const { version } = pkgJson

const readmeUrl = new URL('../README.md', import.meta.url)

const readme = await readFile(readmeUrl, { encoding: 'utf8' })

await Promise.all([
	writeFile(
		new URL('../jsr.json', import.meta.url),
		`${JSON.stringify({ ...jsrJson, version }, null, '\t')}\n`,
	),
	writeFile(
		readmeUrl,
		readme.replace(
			/(socket\.dev\/npm\/package\/[^)\s]+?\/)\d+\.\d+\.\d+(-(beta|rc)\.\d+)?/g,
			`$1${version}`,
		),
	),
])
