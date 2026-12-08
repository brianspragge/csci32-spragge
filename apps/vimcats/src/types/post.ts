export type PostAuthor = {
  user_id: string
  name?: string | null
  email?: string | null
}

export type PostComment = {
  id: string
  body: string
  createdAt: string
}

export type Post = {
  id: string
  title: string
  body: string
  authorId: string
  author: PostAuthor
  comments: PostComment[]
  createdAt: string
  updatedAt: string
}
