import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { client } from '@/sanity/lib/client'
import { postBySlugQuery, postsQuery, type PostBySlugResult, type PostsResult } from '@/sanity/queries'

export async function generateStaticParams() {
  const posts = await client.fetch<PostsResult>(postsQuery)
  return posts
    .filter((p) => p.slug?.current)
    .map((p) => ({ slug: p.slug!.current }))
}

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const post = await client.fetch<PostBySlugResult>(postBySlugQuery, { slug })

  if (!post) notFound()

  return (
    <article className="py-16">
      <header className="mb-10">
        <h1 className="text-2xl font-semibold text-zinc-900 mb-3">{post.title}</h1>
        <div className="flex items-center gap-3 text-xs text-zinc-400">
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          )}
          {post.readTime && <span>{post.readTime} min read</span>}
          {post.category && <span>{post.category}</span>}
        </div>
      </header>
      {post.body && (
        <div className="prose prose-zinc prose-sm max-w-none">
          <PortableText value={post.body as Parameters<typeof PortableText>[0]['value']} />
        </div>
      )}
    </article>
  )
}
