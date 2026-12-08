'use client'

import { type FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import { ClientError } from 'graphql-request'
import { Button } from '@repo/ui/button'
import { Size } from '@repo/ui/size'
import { Variant } from '@repo/ui/variant'
import type { Post, PostComment } from '@/types/post'
import { authorAvatarStyle, authorInitials, formatPostDate } from '@/components/post-display'
import { gqlClient } from '@/services/graphql-client'
import { CREATE_COMMENT_MUTATION } from '@/services/post-documents'

const fieldClasses =
  'mt-1 w-full rounded-md border-2 border-sand-dune-300 bg-white px-4 py-2 text-sm text-sand-dune-900 placeholder:text-sand-dune-500 focus:border-baltic-blue-500 focus:outline-none'

interface PostDetailDialogProps {
  post: Post
  canComment: boolean
  onClose: () => void
  onCommentAdded: (comment: PostComment) => void
}

function extractCommentError(err: unknown) {
  if (err instanceof ClientError) {
    return err.response.errors?.[0]?.message ?? 'Could not add the comment'
  }
  return 'Could not add the comment'
}

export function PostDetailDialog({ post, canComment, onClose, onCommentAdded }: PostDetailDialogProps) {
  const [commentDraft, setCommentDraft] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [commentError, setCommentError] = useState<string | null>(null)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const authorName = post.author.name ?? 'Unknown author'

  async function handleCommentSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = commentDraft.trim()
    if (!trimmed || isSubmitting) return

    setIsSubmitting(true)
    setCommentError(null)

    try {
      const result = await gqlClient.request(CREATE_COMMENT_MUTATION, {
        postId: post.id,
        input: { body: trimmed },
      })
      onCommentAdded(result.createComment)
      setCommentDraft('')
    } catch (err) {
      setCommentError(extractCommentError(err))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-sand-dune-950/50 p-0 sm:items-center sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-xl bg-white p-6 shadow-xl sm:rounded-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${authorAvatarStyle(authorName)}`}
            >
              {authorInitials(authorName)}
            </span>
            <div>
              <h2 className="text-2xl font-bold text-sand-dune-900">{post.title}</h2>
              <p className="mt-1 text-sm text-sand-dune-600">
                {authorName} · {formatPostDate(post.createdAt)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close post"
            className="rounded-md p-1 text-sand-dune-500 transition hover:bg-eggshell-100 hover:text-sand-dune-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-baltic-blue-500"
          >
            ✕
          </button>
        </div>

        <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-sand-dune-800">{post.body}</p>

        <section className="mt-8 border-t border-sand-dune-200 pt-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-sand-dune-600">
            Comments ({post.comments.length})
          </h3>

          {post.comments.length === 0 ? (
            <p className="mt-3 text-sm text-sand-dune-600">No comments yet.</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {post.comments.map((comment) => (
                <li key={comment.id} className="rounded-md bg-eggshell-100 p-3">
                  <p className="text-sm text-sand-dune-900">{comment.body}</p>
                  <p className="mt-1 text-xs text-sand-dune-600">{formatPostDate(comment.createdAt)}</p>
                </li>
              ))}
            </ul>
          )}

          {canComment ? (
            <form onSubmit={handleCommentSubmit} className="mt-4">
              {commentError && <p className="mb-2 text-sm text-red-600">{commentError}</p>}
              <label htmlFor="comment-body" className="sr-only">
                Comment
              </label>
              <textarea
                id="comment-body"
                rows={3}
                value={commentDraft}
                onChange={(event) => setCommentDraft(event.target.value)}
                placeholder="Add a comment..."
                className={`${fieldClasses} resize-y`}
              />
              <div className="mt-3 flex justify-end">
                <Button
                  type="submit"
                  variant={Variant.TERTIARY}
                  size={Size.MEDIUM}
                  className={commentDraft.trim() ? '' : 'opacity-60'}
                >
                  {isSubmitting ? 'Adding...' : 'Add comment'}
                </Button>
              </div>
            </form>
          ) : (
            <p className="mt-4 text-sm text-sand-dune-600">
              <Link href="/welcome" className="font-medium text-baltic-blue-600 hover:text-baltic-blue-700">
                Sign in
              </Link>{' '}
              to join the conversation.
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
