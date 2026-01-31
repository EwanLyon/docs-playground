#!/usr/bin/env zx

import 'zx/globals'
import fs from 'node:fs/promises'
import path from 'node:path'

const projectRoot = path.resolve(import.meta.dirname, '..')
const srcRoot = path.join(projectRoot, 'base-docs')

const targets = [
  'sites/docusaurus/docs',
  'sites/vitepress/docs',
]

const log = {
  info: (msg) => console.log(chalk.blue('ℹ'), msg),
  success: (msg) => console.log(chalk.green('✔'), msg),
  error: (msg) => console.error(chalk.red('✖'), msg),
  step: (msg) => console.log(chalk.dim('  →'), chalk.dim(msg)),
}

async function copyDocs(src, rel) {
  const dest = path.join(projectRoot, rel)
  const start = performance.now()
  await fs.mkdir(dest, { recursive: true })
  await fs.cp(src, dest, { recursive: true, force: true })
  const duration = (performance.now() - start).toFixed(0)
  return { target: rel, duration }
}

async function main() {
  console.log()
  log.info(`Syncing docs from ${chalk.cyan(path.basename(srcRoot))}`)
  console.log()

  try {
    await fs.access(srcRoot)
  } catch {
    log.error(`Source not found: ${srcRoot}`)
    process.exit(1)
  }

  const results = await Promise.all(
    targets.map((rel) => copyDocs(srcRoot, rel))
  )

  for (const { target, duration } of results) {
    log.step(`${target} ${chalk.dim(`(${duration}ms)`)}`)
  }

  console.log()
  log.success(`Copied to ${chalk.bold(results.length)} targets`)
  console.log()
}

await main()
