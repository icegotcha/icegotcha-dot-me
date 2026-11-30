import { readFile } from 'node:fs/promises'
import path from 'node:path'

export async function readWorkMarkdown(fileName?: string): Promise<string | undefined> {
  if (fileName === undefined) return undefined

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(fileName)) {
    throw new Error('Invalid work Markdown file name')
  }

  return readFile(path.join(process.cwd(), 'src/content/works', fileName), 'utf8')
}
