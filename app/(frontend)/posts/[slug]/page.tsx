import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'

export const revalidate = 60

type PostPageProps = {
  params: Promise<{ slug: string }>
}

async function getPost(slug: string) {
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  return docs[0] ?? null
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) return notFound()

  const image = typeof post.featuredImage === 'object' ? post.featuredImage : null

  return (
    <div className="flex flex-1 justify-center bg-surface">
      <main className="w-full max-w-3xl px-6 py-16 sm:px-16">
        <Link href="/" className="text-sm text-muted hover:text-foreground">
          &larr; Back to posts
        </Link>

        {post.tags && post.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-1.5">
            {post.tags.map((tag, i) => (
              <span
                key={i}
                className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
              >
                {tag.tag}
              </span>
            ))}
          </div>
        )}

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">{post.title}</h1>

        {post.publishedAt && (
          <p className="mt-2 text-xs font-medium text-muted">
            {new Date(post.publishedAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        )}

        {image?.url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image.url}
            alt={image.alt ?? ''}
            className="mt-8 w-full rounded-xl border border-border object-cover"
          />
        )}

        <div className="prose mt-8 max-w-none text-foreground dark:prose-invert">
          <RichText data={post.content} />
        </div>
      </main>
    </div>
  )
}
