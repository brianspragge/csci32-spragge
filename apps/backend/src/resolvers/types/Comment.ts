import { Field, ID, ObjectType, GraphQLISODateTime } from 'type-graphql'

@ObjectType()
export class Comment {
  @Field(() => ID)
  id!: string

  @Field(() => String)
  body!: string

  @Field(() => String)
  postId!: string

  @Field(() => GraphQLISODateTime)
  createdAt!: Date
}
