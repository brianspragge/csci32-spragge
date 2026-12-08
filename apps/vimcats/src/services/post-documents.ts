import { graphql } from '@/generated/gql'

export const FIND_MANY_POSTS_QUERY = graphql(`
  query FindManyPosts($input: ListPostsInput!) {
    findManyPosts(input: $input) {
      id
      title
      body
      authorId
      author {
        user_id
        name
        email
      }
      comments {
        id
        body
        createdAt
      }
      createdAt
      updatedAt
    }
  }
`)

export const TOTAL_POSTS_QUERY = graphql(`
  query TotalPosts($search: String) {
    totalPosts(search: $search)
  }
`)

export const CREATE_COMMENT_MUTATION = graphql(`
  mutation CreateComment($postId: ID!, $input: CreateCommentForPostInput!) {
    createComment(postId: $postId, input: $input) {
      id
      body
      postId
      createdAt
    }
  }
`)
