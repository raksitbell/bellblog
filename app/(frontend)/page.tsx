import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { ThemeToggle } from './ThemeToggle'
import type { Post } from '@/payload-types'

export const dynamic = 'force-dynamic'

function estimateReadTime(post: Post): number {
  const text = JSON.stringify(post.content)
  const words = text.split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default async function Home() {
  const payload = await getPayload({ config })

  const { docs: posts } = await payload.find({
    collection: 'posts',
    sort: '-publishedAt',
    limit: 3,
  })

  return (
    <div className="flex flex-1 flex-col bg-background">
      {/* Nav */}
      <nav className="flex items-center justify-between border-b border-border bg-background px-20 py-5">
        <span className="text-lg font-semibold text-foreground">Monochrome</span>
        <div className="flex items-center gap-8">
          <Link href="/" className="text-sm text-muted hover:text-foreground">
            Home
          </Link>
          <Link href="/" className="text-sm text-muted hover:text-foreground">
            Articles
          </Link>
          <Link href="/" className="text-sm text-muted hover:text-foreground">
            About
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center gap-7 bg-background px-20 py-24 text-center">
        <span className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
          WRITING ON DESIGN &amp; CODE
        </span>
        <h1 className="max-w-[610px] text-5xl font-bold leading-tight text-foreground">
          Ideas worth writing down.
        </h1>
        <p className="max-w-[610px] text-base text-muted">
          A minimal blog for essays on design systems, engineering, and the craft of building
          things well — written in plain black, white, and grey.
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-accent-bg px-5 py-2.5 text-sm text-accent-fg hover:opacity-90"
          >
            Start reading
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-border bg-surface px-5 py-2.5 text-sm text-foreground hover:bg-border"
          >
            Subscribe
          </Link>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="flex flex-col gap-10 bg-surface px-20 py-24">
        <div className="flex items-center justify-between">
          <h2 className="text-[1.75rem] leading-[1.2] font-bold text-foreground">Latest posts</h2>
          <Link href="/" className="text-sm text-muted hover:text-foreground">
            View all →
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="text-muted">
            No posts yet. Create one in the{' '}
            <Link href="/admin/collections/posts/create" className="underline">
              admin panel
            </Link>
            .
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const image = typeof post.featuredImage === 'object' ? post.featuredImage : null
              return (
                <Link
                  key={post.id}
                  href={`/posts/${post.slug}`}
                  className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
                >
                  {image?.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={image.url} alt={image.alt ?? ''} className="h-[200px] w-full object-cover" />
                  ) : (
                    <div className="h-[200px] w-full bg-border" />
                  )}
                  <div className="flex flex-col gap-2.5 p-5">
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted"
                          >
                            {tag.tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <h3 className="text-lg font-semibold text-foreground">{post.title}</h3>
                    {post.excerpt && <p className="text-sm text-muted">{post.excerpt}</p>}
                    {post.publishedAt && (
                      <p className="text-xs font-medium text-muted">
                        {formatDate(post.publishedAt)} · {estimateReadTime(post)} min read
                      </p>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      {/* Newsletter CTA */}
      <section className="flex flex-col items-center gap-6 bg-accent-bg px-20 py-18 text-center">
        <h2 className="text-[1.75rem] leading-[1.2] font-bold text-accent-fg">Get new essays in your inbox</h2>
        <p className="text-base text-accent-fg">One email a month. No spam, ever.</p>
        <form className="flex items-center gap-3">
          <input
            type="email"
            placeholder="you@example.com"
            className="rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-muted placeholder:text-muted"
          />
          <button
            type="submit"
            className="rounded-lg bg-accent-fg px-5 py-2.5 text-sm text-accent-bg hover:opacity-90"
          >
            Subscribe
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between border-t border-border bg-background px-20 py-8">
        <p className="text-xs font-medium text-muted">© 2026 Monochrome. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/admin" className="text-xs font-medium text-muted hover:text-foreground">
            Sign in
          </Link>
          <span className="text-xs font-medium text-muted">RSS</span>
          <span className="text-xs font-medium text-muted">Twitter</span>
          <span className="text-xs font-medium text-muted">GitHub</span>
        </div>
      </footer>
    </div>
  )
}
