import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class GetDatum {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
