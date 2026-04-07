import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeEntity } from './entities/type.entity';

@Injectable()
export class TypesService {
  constructor(
    @InjectRepository(TypeEntity)
    private readonly typeRepo: Repository<TypeEntity>,
  ) {}

  findAll(): Promise<TypeEntity[]> {
    return this.typeRepo.find({ order: { name: 'ASC' } });
  }
}
