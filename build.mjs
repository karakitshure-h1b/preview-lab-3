import { mkdirSync, writeFileSync } from 'node:fs'

mkdirSync('dist', { recursive: true })
writeFileSync('dist/index.html', '<!doctype html><title>Preview lab</title><h1>Preview lab</h1><p>Note: ' + (process.env.KARA_NOTE || 'none') + '</p>')
