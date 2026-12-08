'use client'

import { type FormEvent, useState } from 'react'
import { ClientError } from 'graphql-request'
import { Button } from '@repo/ui/button'
import { Size } from '@repo/ui/size'
import { Variant } from '@repo/ui/variant'
import { gqlClient } from '@/services/graphql-client'
import { graphql } from '@/generated/gql'

const CREATE_POST_MUTATION = graphql(`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input)
  }
`)

const fieldClasses =
  'mt-1 w-full rounded-md border-2 border-sand-dune-300 bg-white px-4 py-2 text-sm text-sand-dune-900 placeholder:text-sand-dune-500 focus:border-baltic-blue-500 focus:outline-none'

interface PostComposerProps {
  onCreated: () => void
  onCancel: () => void
}

function extractErrorMessage(err: unknown) {
  if (err instanceof ClientError) {
    return err.response.errors?.[0]?.message ?? 'Could not create the post'
  }
  return 'Could not create the post'
}

export function PostComposer({ onCreated, onCancel }: PostComposerProps) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const canSubmit = title.trim().length > 0 && body.trim().length > 0

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSubmit || isSubmitting) return

    setIsSubmitting(true)
    setError(null)

    try {
      await gqlClient.request(CREATE_POST_MUTATION, {
        input: { title: title.trim(), body: body.trim() },
      })
      setTitle('')
      setBody('')
      onCreated()
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 rounded-lg border border-sand-dune-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-sand-dune-900">New post</h2>

      {error && <div className="mt-3 rounded border border-red-400 bg-red-100 p-3 text-sm text-red-700">{error}</div>}

      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="post-title" className="block text-sm font-medium text-sand-dune-800">
            Title
          </label>
          <input
            id="post-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="A short, clear title"
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="post-body" className="block text-sm font-medium text-sand-dune-800">
            Body
          </label>
          <textarea
            id="post-body"
            rows={5}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="What did you change, and why?"
            className={`${fieldClasses} resize-y`}
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end gap-3">
        <Button variant={Variant.SECONDARY} size={Size.MEDIUM} onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant={Variant.PRIMARY} size={Size.MEDIUM} className={canSubmit ? '' : 'opacity-60'}>
          {isSubmitting ? 'Publishing...' : 'Publish'}
        </Button>
      </div>
    </form>
  )
}
