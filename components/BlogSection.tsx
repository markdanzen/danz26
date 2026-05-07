import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { postsQuery, type PostsResult } from '@/sanity/queries'

export default async function BlogSection() {
  const posts = await client.fetch<PostsResult>(postsQuery)

  if (!posts?.length) return null

  return (
    <section className="py-16 border-t border-zinc-100">
      <h2 className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-12">
        Writing
      </h2>
      <div className="flex flex-col gap-8">
        {posts.map((post) => (
          <article key={post._id}>
            <Link href={`/blog/${post.slug?.current}`} className="group">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-medium text-zinc-900 group-hover:text-zinc-600 transition-colors">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="mt-1 text-sm text-zinc-500 line-clamp-2">
                      {post.excerpt}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-3 text-xs text-zinc-400">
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
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
