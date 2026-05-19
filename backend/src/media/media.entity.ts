import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('media')
export class Media {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  filename!: string;

  @Column()
  mimeType!: string;

  @Column({ type: 'int' })
  size!: number;

  @Column()
  url!: string;

  @Column({ default: '' })
  alt!: string;

  @Column({ default: '' })
  uploadedBy!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
