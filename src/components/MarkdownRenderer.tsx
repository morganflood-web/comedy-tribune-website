'use client'

import ReactMarkdown from 'react-markdown'

interface MarkdownRendererProps {
  content: string
  skipSrc?: string | null
  authorName?: string | null
}

function fileKey(url?: string | null) {
  if (!url) return ''
  const noQuery = url.trim().split(/[?#]/)[0].replace(/\/+$/, '')
  let seg = noQuery.substring(noQuery.lastIndexOf('/') + 1)
  for (let i = 0; i < 3; i++) {
    try {
      const decoded = decodeURIComponent(seg)
      if (decoded === seg) break
      seg = decoded
    } catch {
      break
    }
  }
  return seg.replace(/\+/g, ' ').trim().toLowerCase()
}

function sameImageFile(a?: string | null, b?: string | null) {
  const left = fileKey(a)
  const right = fileKey(b)
  return Boolean(left && right && left === right)
}

function imageSrc(line: string) {
  const match = line.trim().match(/^!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/)
  return match?.[1] ?? null
}

function visibleText(line: string) {
  return line
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/[*_~`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function isBlank(line: string) {
  return !line.trim()
}

function isStarJunk(line: string) {
  const trimmed = line.trim()
  if (!trimmed) return false
  if (/^[-*+]$/.test(trimmed)) return true
  if (/^\*+$/.test(trimmed)) return true
  return visibleText(line) === '' && /^[-*+\s]+$/.test(trimmed)
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function isCreditLine(line: string, authorName?: string | null) {
  const vis = visibleText(line)
  if (!vis) return false
  const hasHandle = /@[\w.]+/.test(vis)
  const hasName = Boolean(authorName && vis.toLowerCase().includes(authorName.toLowerCase()))
  const hasLink = /\[[^\]]+\]\([^)]+\)/.test(line)
  if (!hasHandle && !hasName && !hasLink) return false

  let rest = vis
  if (authorName) {
    rest = rest.replace(new RegExp(escapeRegExp(authorName), 'ig'), ' ')
  }
  rest = rest.replace(/@[\w.]+/g, ' ')
  rest = rest.replace(/\b(instagram|facebook|twitter|tiktok|youtube|website|ig|x)\b/gi, ' ')
  rest = rest.replace(/https?:\/\/\S+/g, ' ')
  rest = rest.replace(/[-–—|:·•,/]/g, ' ')
  rest = rest.replace(/\s+/g, '')
  return rest.length === 0 && (hasHandle || hasName)
}

function isJunkLine(line: string, authorName?: string | null) {
  return isStarJunk(line) || isCreditLine(line, authorName)
}

function nextNonBlank(lines: string[], start: number) {
  for (let i = start; i < lines.length; i++) {
    if (!isBlank(lines[i])) return lines[i]
  }
  return null
}

function cleanArticleMarkdown(content: string, skipSrc?: string | null, authorName?: string | null) {
  const lines = content.replace(/\r\n/g, '\n').split('\n')
  const out: string[] = []
  let skippedHero = false
  let i = 0

  while (i < lines.length) {
    const src = imageSrc(lines[i])
    if (!src) {
      out.push(lines[i])
      i++
      continue
    }

    const skipThis = !skippedHero && sameImageFile(src, skipSrc)
    if (skipThis) skippedHero = true
    else out.push(lines[i])
    i++

    while (i < lines.length) {
      if (isBlank(lines[i])) {
        out.push(lines[i])
        i++
        continue
      }
      if (isJunkLine(lines[i], authorName)) {
        i++
        continue
      }

      const following = nextNonBlank(lines, i + 1)
      if (following && isJunkLine(following, authorName)) {
        out.push(lines[i])
        i++
        continue
      }
      break
    }
  }

  return out.join('\n')
}

export default function MarkdownRenderer({ content, skipSrc, authorName }: MarkdownRendererProps) {
  const cleaned = cleanArticleMarkdown(content, skipSrc, authorName)

  return (
    <ReactMarkdown
      components={{
        h2: ({ children }) => (
          <h2 className="font-barlow text-3xl font-extrabold italic text-[#1A1A1A] mt-10 mb-4 leading-tight">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="font-barlow text-2xl font-bold italic text-[#1A1A1A] mt-8 mb-3">
            {children}
          </h3>
        ),
        p: ({ children }) => (
          <p className="font-serif-body text-lg text-[#1A1A1A] leading-[1.8] mb-6">
            {children}
          </p>
        ),
        blockquote: ({ children }) => (
          <blockquote
            className="font-serif-body text-[22px] italic text-[#1A1A1A] my-8 py-2"
            style={{
              borderLeft: '4px solid #5B9BD5',
              paddingLeft: '1.5rem',
              color: '#2D2D2D',
            }}
          >
            {children}
          </blockquote>
        ),
        strong: ({ children }) => (
          <strong className="font-semibold text-[#1A1A1A]">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic">{children}</em>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5B9BD5] underline hover:text-[#4a89c3] transition-colors"
          >
            {children}
          </a>
        ),
        ul: ({ children }) => (
          <ul className="font-serif-body text-lg text-[#1A1A1A] leading-[1.8] mb-6 list-disc pl-6 space-y-2">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="font-serif-body text-lg text-[#1A1A1A] leading-[1.8] mb-6 list-decimal pl-6 space-y-2">
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li className="font-serif-body text-lg text-[#1A1A1A]">{children}</li>
        ),
        hr: () => (
          <hr className="my-10 border-[#E5E5E5]" />
        ),
        img: ({ src, alt }) => {
          const href = typeof src === 'string' ? src : undefined
          return (
            <img
              src={href}
              alt={alt || ''}
              className="w-full h-auto my-8"
            />
          )
        },
      }}
    >
      {cleaned}
    </ReactMarkdown>
  )
}
