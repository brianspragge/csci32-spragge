'use client'

import type { Post } from '@/types/post'
import { authorAvatarStyle, authorInitials, formatPostDate } from '@/components/post-display'

interface PostCardProps {
  post: Post
  onOpen: (id: string) => void
}

export function PostCard({ post, onOpen }: PostCardProps) {
  const authorName = post.author.name ?? 'Unknown author'
  const commentLabel = post.comments.length === 1 ? 'comment' : 'comments'

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Open post: ${post.title}`}
      onClick={() => onOpen(post.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen(post.id)
        }
      }}
      className="group cursor-pointer rounded-lg border border-sand-dune-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sand-dune-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-baltic-blue-500"
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${authorAvatarStyle(authorName)}`}
        >
          {authorInitials(authorName)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold text-deep-crimson-600 transition-colors group-hover:text-deep-crimson-700">
              {post.title}
            </h2>
            <span className="rounded-full bg-olive-leaf-100 px-2.5 py-0.5 text-xs font-medium text-olive-leaf-700">
              {post.comments.length} {commentLabel}
            </span>
          </div>
          <p className="mt-1 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-sand-dune-800">{post.body}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-sand-dune-600">
            <span className="font-medium">{authorName}</span>
            <span aria-hidden="true">·</span>
            <span>{formatPostDate(post.createdAt)}</span>
            <span className="ml-auto font-medium text-baltic-blue-600">Read more →</span>
          </div>
        </div>
      </div>
    </article>
  )
}
