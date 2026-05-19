import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

export type FormType = 'contact' | 'demo';

@Entity('form_submissions')
export class FormSubmission {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column({ type: 'varchar' })
  formType!: FormType;

  @Column()
  name!: string;

  @Column()
  email!: string;

  @Column({ default: '' })
  company!: string;

  @Column({ default: '' })
  phone!: string;

  @Column({ type: 'text', default: '' })
  message!: string;

  @Column({ default: false })
  kvkkConsent!: boolean;

  @Column({ default: false })
  marketingConsent!: boolean;

  @Column({ default: 'en' })
  locale!: string;

  @Column({ default: '' })
  ip!: string;

  @Column({ default: 'new' })
  status!: 'new' | 'read' | 'handled';

  @CreateDateColumn()
  createdAt!: Date;
}
