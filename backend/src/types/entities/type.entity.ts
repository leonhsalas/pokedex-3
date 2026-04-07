import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('types')
export class TypeEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column()
  color: string;
}
