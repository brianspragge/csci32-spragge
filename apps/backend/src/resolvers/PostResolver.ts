import { Arg, Ctx, ID, Int, Mutation, Query, Resolver } from 'type-graphql'
import type { Context } from '@/utils/graphql'
import { CreateCommentForPostInput, CreatePostInput } from '@/resolvers/types/CreatePostInputs'
import { ListPostsInput, PostSortField } from '@/resolvers/types/ListPostsInput'
import { Comment } from '@/resolvers/types/Comment'
import { Post } from '@/resolvers/types/Post'
import { SortOrder } from '@/resolvers/types/SortOrder'
import { getDecodedToken } from '@/utils/authHelpers'
// import { Authorized } from 'type-graphql'
// import { PermissionName } from 'csci32-database'

@Resolver()
export class PostResolver {
  @Query(() => Post, { nullable: true })
  async findPostById(@Ctx() ctx: Context, @Arg('id', () => ID) id: string) {
    return ctx.postService.findOneById(id)
  }

  @Query(() => [Post])
  async findManyPosts(@Ctx() ctx: Context, @Arg('input', () => ListPostsInput) input: ListPostsInput) {
    return ctx.postService.findMany({
      search: input.search,
      skip: input.skip,
      take: input.take,
      sortField: input.sortField ?? PostSortField.CreatedAt,
      sortDirection: input.sortDirection ?? SortOrder.DESC,
    })
  }

  @Query(() => Int)
  async totalPosts(@Ctx() ctx: Context, @Arg('search', () => String, { nullable: true }) search?: string) {
    return ctx.postService.countPosts(search)
  }

  // @Authorized([PermissionName.PostCreate])
  @Mutation(() => String)
  async createPost(@Ctx() ctx: Context, @Arg('input', () => CreatePostInput) input: CreatePostInput): Promise<string> {
    const authorUserId = getDecodedToken(ctx).sub
    const post = await ctx.postService.createForAuthor(input, authorUserId)
    return post.id
  }

  @Mutation(() => Comment)
  async createComment(
    @Ctx() ctx: Context,
    @Arg('postId', () => ID) postId: string,
    @Arg('input', () => CreateCommentForPostInput) input: CreateCommentForPostInput,
  ) {
    getDecodedToken(ctx)
    return ctx.postService.createCommentForPost(postId, input.body)
  }
}
