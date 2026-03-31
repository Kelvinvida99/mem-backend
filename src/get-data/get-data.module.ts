import { Module } from '@nestjs/common';
import { GetDataService } from './get-data.service';
import { GetDataResolver } from './get-data.resolver';

@Module({
  providers: [GetDataResolver, GetDataService],
})
export class GetDataModule {}
