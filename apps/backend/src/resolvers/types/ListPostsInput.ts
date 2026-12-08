import { Field, InputType, Int, registerEnumType } from 'type-graphql'
import { SortOrder } from './SortOrder'

export enum PostSortField {
  CreatedAt = 'createdAt',
  Title = 'title',
  UpdatedAt = 'updatedAt',
}

registerEnumType(PostSortField, {
  name: 'PostSortField',
  description: 'Fields that posts can be sorted by.',
})

@InputType()
export class ListPostsInput {
  @Field(() => String, { nullable: true })
  search?: string

  @Field(() => Int, { nullable: true, description: 'Number of records to skip' })
  skip?: number

  @Field(() => Int, { nullable: true, description: 'Number of records to take' })
  take?: number

  @Field(() => PostSortField, {
    nullable: true,
    description: 'Field to sort by (defaults to createdAt)',
  })
  sortField?: PostSortField

  @Field(() => SortOrder, {
    nullable: true,
    description: 'Sort direction (defaults to DESC)',
  })
  sortDirection?: SortOrder
}
