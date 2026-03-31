import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateGetDatumInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
