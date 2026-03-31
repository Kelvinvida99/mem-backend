import { Injectable } from '@nestjs/common';

@Injectable()
export class GetDataService {
  create(createGetDatumInput: any) {
    return 'This action adds a new getDatum';
  }

  findAll() {
    return `This action returns all getData`;
  }

  findOne(id: number) {
    return `This action returns a #${id} getDatum`;
  }

  update(id: number, updateGetDatumInput: any) {
    return `This action updates a #${id} getDatum`;
  }

  remove(id: number) {
    return `This action removes a #${id} getDatum`;
  }
}
