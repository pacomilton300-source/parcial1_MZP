import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Persona {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  ci: string;

  @Column()
  nombres: string;

  @Column()
  primer_apellido: string;

  @Column()
  segundo_apellido: string;

  @Column({ type: 'date' })
  fecha_nacimiento: Date;
}