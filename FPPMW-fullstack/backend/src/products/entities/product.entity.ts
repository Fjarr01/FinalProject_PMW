import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ default: 'uncategorized' })
  category: string;

  @Column({ default: 0 })
  stock: number;

  // Kolom tambahan (di luar modul 9) agar Product bisa menyimpan
  // URL gambar menu untuk ditampilkan di frontend tukukopi
  @Column({ type: 'varchar', length: 255, nullable: true })
  image: string;

  @Column({ default: true })
  isAvailable: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
