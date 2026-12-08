/* eslint-disable */
import * as types from './graphql'
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core'

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
  '\n  mutation CreatePost($input: CreatePostInput!) {\n    createPost(input: $input)\n  }\n': typeof types.CreatePostDocument
  '\n  mutation SignUp($input: SignUpInput!) {\n    signUp(input: $input) {\n      token\n      user {\n        user_id\n        name\n        email\n      }\n    }\n  }\n': typeof types.SignUpDocument
  '\n  mutation SignIn($input: SignInInput!) {\n    signIn(input: $input) {\n      token\n      user {\n        user_id\n        name\n        email\n      }\n    }\n  }\n': typeof types.SignInDocument
  '\n  query FindManyPosts($input: ListPostsInput!) {\n    findManyPosts(input: $input) {\n      id\n      title\n      body\n      authorId\n      author {\n        user_id\n        name\n        email\n      }\n      comments {\n        id\n        body\n        createdAt\n      }\n      createdAt\n      updatedAt\n    }\n  }\n': typeof types.FindManyPostsDocument
  '\n  query TotalPosts($search: String) {\n    totalPosts(search: $search)\n  }\n': typeof types.TotalPostsDocument
  '\n  mutation CreateComment($postId: ID!, $input: CreateCommentForPostInput!) {\n    createComment(postId: $postId, input: $input) {\n      id\n      body\n      postId\n      createdAt\n    }\n  }\n': typeof types.CreateCommentDocument
}
const documents: Documents = {
  '\n  mutation CreatePost($input: CreatePostInput!) {\n    createPost(input: $input)\n  }\n': types.CreatePostDocument,
  '\n  mutation SignUp($input: SignUpInput!) {\n    signUp(input: $input) {\n      token\n      user {\n        user_id\n        name\n        email\n      }\n    }\n  }\n':
    types.SignUpDocument,
  '\n  mutation SignIn($input: SignInInput!) {\n    signIn(input: $input) {\n      token\n      user {\n        user_id\n        name\n        email\n      }\n    }\n  }\n':
    types.SignInDocument,
  '\n  query FindManyPosts($input: ListPostsInput!) {\n    findManyPosts(input: $input) {\n      id\n      title\n      body\n      authorId\n      author {\n        user_id\n        name\n        email\n      }\n      comments {\n        id\n        body\n        createdAt\n      }\n      createdAt\n      updatedAt\n    }\n  }\n':
    types.FindManyPostsDocument,
  '\n  query TotalPosts($search: String) {\n    totalPosts(search: $search)\n  }\n': types.TotalPostsDocument,
  '\n  mutation CreateComment($postId: ID!, $input: CreateCommentForPostInput!) {\n    createComment(postId: $postId, input: $input) {\n      id\n      body\n      postId\n      createdAt\n    }\n  }\n':
    types.CreateCommentDocument,
}

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreatePost($input: CreatePostInput!) {\n    createPost(input: $input)\n  }\n',
): (typeof documents)['\n  mutation CreatePost($input: CreatePostInput!) {\n    createPost(input: $input)\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation SignUp($input: SignUpInput!) {\n    signUp(input: $input) {\n      token\n      user {\n        user_id\n        name\n        email\n      }\n    }\n  }\n',
): (typeof documents)['\n  mutation SignUp($input: SignUpInput!) {\n    signUp(input: $input) {\n      token\n      user {\n        user_id\n        name\n        email\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation SignIn($input: SignInInput!) {\n    signIn(input: $input) {\n      token\n      user {\n        user_id\n        name\n        email\n      }\n    }\n  }\n',
): (typeof documents)['\n  mutation SignIn($input: SignInInput!) {\n    signIn(input: $input) {\n      token\n      user {\n        user_id\n        name\n        email\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query FindManyPosts($input: ListPostsInput!) {\n    findManyPosts(input: $input) {\n      id\n      title\n      body\n      authorId\n      author {\n        user_id\n        name\n        email\n      }\n      comments {\n        id\n        body\n        createdAt\n      }\n      createdAt\n      updatedAt\n    }\n  }\n',
): (typeof documents)['\n  query FindManyPosts($input: ListPostsInput!) {\n    findManyPosts(input: $input) {\n      id\n      title\n      body\n      authorId\n      author {\n        user_id\n        name\n        email\n      }\n      comments {\n        id\n        body\n        createdAt\n      }\n      createdAt\n      updatedAt\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query TotalPosts($search: String) {\n    totalPosts(search: $search)\n  }\n',
): (typeof documents)['\n  query TotalPosts($search: String) {\n    totalPosts(search: $search)\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateComment($postId: ID!, $input: CreateCommentForPostInput!) {\n    createComment(postId: $postId, input: $input) {\n      id\n      body\n      postId\n      createdAt\n    }\n  }\n',
): (typeof documents)['\n  mutation CreateComment($postId: ID!, $input: CreateCommentForPostInput!) {\n    createComment(postId: $postId, input: $input) {\n      id\n      body\n      postId\n      createdAt\n    }\n  }\n']

export function graphql(source: string) {
  return (documents as any)[source] ?? {}
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> =
  TDocumentNode extends DocumentNode<infer TType, any> ? TType : never
