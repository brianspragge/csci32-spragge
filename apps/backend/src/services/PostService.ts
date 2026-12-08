import type { PrismaClient, Prisma } from 'csci32-database'
import { PostSortField } from '@/resolvers/types/ListPostsInput'
import { SortOrder } from '@/resolvers/types/SortOrder'

export interface ServiceDeps {
  prisma: PrismaClient
}

export type CreatePostInput = {
  title: string
  body: string
  comments?: { body: string }[]
}

export type ListPostsOptions = {
  search?: string | undefined
  skip?: number | undefined
  take?: number | undefined
  sortField?: PostSortField | undefined
  sortDirection?: SortOrder | undefined
}

const postInclude = {
  author: { select: { user_id: true, name: true, email: true } },
  comments: { orderBy: { createdAt: 'asc' as const } },
}

export class PostService {
  constructor(private deps: ServiceDeps) {}

  async createForAuthor(input: CreatePostInput, authorUserId: string) {
    const { prisma } = this.deps
    const { title, body, comments } = input

    if (comments?.length) {
      return prisma.post.create({
        data: {
          title,
          body,
          authorId: authorUserId,
          comments: { create: comments },
        },
        include: postInclude,
      })
    }

    return prisma.post.create({
      data: { title, body, authorId: authorUserId },
      include: postInclude,
    })
  }

  async findOneById(id: string) {
    return this.deps.prisma.post.findUnique({
      where: { id },
      include: postInclude,
    })
  }

  async createCommentForPost(postId: string, body: string) {
    const { prisma } = this.deps
    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { id: true },
    })

    if (!post) throw new Error('Post not found')

    return prisma.comment.create({
      data: { postId, body },
    })
  }

  async findMany(options: ListPostsOptions = {}) {
    const { search, skip = 0, take = 10 } = options

    return this.deps.prisma.post.findMany({
      where: this.getWhereClause(search),
      orderBy: this.getOrderBy(options),
      skip,
      take,
      include: postInclude,
    })
  }

  async countPosts(search?: string) {
    return this.deps.prisma.post.count({ where: this.getWhereClause(search) })
  }

  private getWhereClause(search?: string): Prisma.PostWhereInput {
    if (!search) return {}

    return {
      OR: [{ title: { contains: search, mode: 'insensitive' } }, { body: { contains: search, mode: 'insensitive' } }],
    }
  }

  private getOrderBy(options: ListPostsOptions): Prisma.PostOrderByWithRelationInput {
    const { sortField = PostSortField.CreatedAt, sortDirection = SortOrder.DESC } = options

    return { [sortField]: sortDirection }
  }
}
