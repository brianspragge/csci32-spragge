'use client'

import { useEffect, useState } from 'react'
import { ClientError } from 'graphql-request'
import { Button } from '@repo/ui/button'
import { Size } from '@repo/ui/size'
import { Variant } from '@repo/ui/variant'
import { SiteHeader } from '@/components/SiteHeader'
import { PostCard } from '@/components/PostCard'
import { PostComposer } from '@/components/PostComposer'
import { PostDetailDialog } from '@/components/PostDetailDialog'
import { useAuth } from '@/hooks/useAuth'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { gqlClient } from '@/services/graphql-client'
import { FIND_MANY_POSTS_QUERY, TOTAL_POSTS_QUERY } from '@/services/post-documents'
import { PostSortField, SortOrder } from '@/generated/graphql'
import type { Post, PostComment } from '@/types/post'

type SortOption = 'newest' | 'oldest' | 'title'

const PAGE_SIZE = 5

const sortInputs: Record<SortOption, { sortField: PostSortField; sortDirection: SortOrder }> = {
  newest: {
    sortField: PostSortField.CreatedAt,
    sortDirection: SortOrder.Desc,
  },
  oldest: {
    sortField: PostSortField.CreatedAt,
    sortDirection: SortOrder.Asc,
  },
  title: {
    sortField: PostSortField.Title,
    sortDirection: SortOrder.Asc,
  },
}

function extractErrorMessage(err: unknown) {
  if (err instanceof ClientError) {
    return err.response.errors?.[0]?.message ?? 'Could not load posts'
  }
  return 'Could not load posts'
}

export default function PostsPage() {
  const { user, isHydrated } = useAuth()
  const [posts, setPosts] = useState<Post[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortOption>('newest')
  const [page, setPage] = useState(1)
  const [reloadToken, setReloadToken] = useState(0)
  const [composerOpen, setComposerOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const debouncedQuery = useDebouncedValue(query)
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const selectedPost = posts.find((post) => post.id === selectedId) ?? null

  useEffect(() => {
    let ignore = false
    const order = sortInputs[sort]
    const input = {
      search: debouncedQuery.trim() || undefined,
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      sortField: order.sortField,
      sortDirection: order.sortDirection,
    }

    async function loadPosts() {
      setIsLoading(true)
      setError(null)

      try {
        const [postsResult, totalResult] = await Promise.all([
          gqlClient.request(FIND_MANY_POSTS_QUERY, { input }),
          gqlClient.request(TOTAL_POSTS_QUERY, { search: input.search }),
        ])

        if (ignore) return
        setPosts(postsResult.findManyPosts)
        setTotal(totalResult.totalPosts)
      } catch (err) {
        if (ignore) return
        setError(extractErrorMessage(err))
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    loadPosts()
    return () => {
      ignore = true
    }
  }, [debouncedQuery, sort, page, reloadToken])

  function handlePostCreated() {
    setComposerOpen(false)
    setQuery('')
    setSort('newest')
    setPage(1)
    setReloadToken((token) => token + 1)
  }

  function handleCommentAdded(comment: PostComment) {
    if (!selectedId) return

    setPosts((current) =>
      current.map((post) => (post.id === selectedId ? { ...post, comments: [...post.comments, comment] } : post)),
    )
  }

  function handleSearchChange(value: string) {
    setQuery(value)
    setPage(1)
  }

  function handleSortChange(value: SortOption) {
    setSort(value)
    setPage(1)
  }

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-4xl px-4 py-12">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-sand-dune-900">The Scratchpad</h1>
              <p className="mt-1 text-sand-dune-700">Notes, snippets, and cat-approved configs.</p>
            </div>
            {isHydrated &&
              (user ? (
                <Button variant={Variant.PRIMARY} size={Size.MEDIUM} onClick={() => setComposerOpen((open) => !open)}>
                  {composerOpen ? 'Close composer' : '+ New Post'}
                </Button>
              ) : (
                <Button href="/welcome" variant={Variant.SECONDARY} size={Size.MEDIUM}>
                  Sign in to post
                </Button>
              ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={query}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search posts, authors, or snippets..."
              aria-label="Search posts"
              className="w-full rounded-md border-2 border-sand-dune-300 bg-white px-4 py-2 text-sm text-sand-dune-900 placeholder:text-sand-dune-500 focus:border-baltic-blue-500 focus:outline-none"
            />
            <select
              value={sort}
              onChange={(event) => handleSortChange(event.target.value as SortOption)}
              aria-label="Sort posts"
              className="w-full rounded-md border-2 border-sand-dune-300 bg-white px-4 py-2 text-sm text-sand-dune-900 focus:border-baltic-blue-500 focus:outline-none sm:w-48"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">Title A-Z</option>
            </select>
          </div>

          <p className="mt-3 text-xs font-medium uppercase tracking-wide text-sand-dune-600">
            {total} {total === 1 ? 'post' : 'posts'}
          </p>

          {composerOpen && user && (
            <PostComposer onCreated={handlePostCreated} onCancel={() => setComposerOpen(false)} />
          )}

          <div className="mt-6 space-y-4">
            {isLoading ? (
              <div className="space-y-4">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="h-32 animate-pulse rounded-lg border border-sand-dune-200 bg-white/70" />
                ))}
              </div>
            ) : error ? (
              <div className="rounded-lg border border-red-400 bg-red-100 p-5 text-sm text-red-700">
                <p>{error}</p>
                <button
                  type="button"
                  onClick={() => setReloadToken((token) => token + 1)}
                  className="mt-2 font-medium underline hover:text-red-900"
                >
                  Try again
                </button>
              </div>
            ) : posts.length === 0 ? (
              <div className="rounded-lg border border-dashed border-sand-dune-300 bg-white/60 p-12 text-center">
                <p className="text-3xl">🐈</p>
                <p className="mt-3 font-semibold text-sand-dune-900">No posts found</p>
                <p className="mt-1 text-sm text-sand-dune-600">
                  {query.trim() ? `No posts match "${query.trim()}".` : 'Be the first to write one.'}
                </p>
              </div>
            ) : (
              posts.map((post) => <PostCard key={post.id} post={post} onOpen={(id) => setSelectedId(id)} />)
            )}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              size={Size.SMALL}
              variant={Variant.SECONDARY}
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
            >
              ← Previous
            </Button>
            <span className="text-sm font-medium text-sand-dune-700">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              size={Size.SMALL}
              variant={Variant.SECONDARY}
              onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
              className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
            >
              Next →
            </Button>
          </div>
        </div>
      </main>

      {selectedPost && (
        <PostDetailDialog
          post={selectedPost}
          canComment={Boolean(user)}
          onClose={() => setSelectedId(null)}
          onCommentAdded={handleCommentAdded}
        />
      )}
    </>
  )
}
