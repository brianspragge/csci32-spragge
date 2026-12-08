import { Field, ID, ObjectType, GraphQLISODateTime } from 'type-graphql'
import { UserDTO } from './AuthTypes'
import { Comment } from './Comment'

@ObjectType()
export class Post {
  @Field(() => ID)
  id!: string

  @Field(() => String)
  title!: string

  @Field(() => String)
  body!: string

  @Field(() => String)
  authorId!: string

  @Field(() => UserDTO)
  author!: UserDTO

  @Field(() => [Comment])
  comments!: Comment[]

  @Field(() => GraphQLISODateTime)
  createdAt!: Date

  @Field(() => GraphQLISODateTime)
  updatedAt!: Date
}
