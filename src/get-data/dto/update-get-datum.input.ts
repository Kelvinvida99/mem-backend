import { CreateGetDatumInput } from './create-get-datum.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateGetDatumInput extends PartialType(CreateGetDatumInput) {
  @Field(() => Int)
  id: number;
}
