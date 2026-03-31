import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { GetDataService } from './get-data.service';
import { GetDatum } from './entities/get-datum.entity';

@Resolver(() => GetDatum)
export class GetDataResolver {
  constructor(private readonly getDataService: GetDataService) {}

  createGetDatum(@Args('createGetDatumInput') createGetDatumInput: any) {
    return this.getDataService.create(createGetDatumInput);
  }

  @Query(() => [GetDatum], { name: 'getData' })
  findAll() {
    return this.getDataService.findAll();
  }

  @Query(() => GetDatum, { name: 'getDatum' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.getDataService.findOne(id);
  }

  @Mutation(() => GetDatum)
  updateGetDatum(@Args('updateGetDatumInput') updateGetDatumInput: any) {
    return this.getDataService.update(updateGetDatumInput.id, updateGetDatumInput);
  }

  @Mutation(() => GetDatum)
  removeGetDatum(@Args('id', { type: () => Int }) id: number) {
    return this.getDataService.remove(id);
  }
}
