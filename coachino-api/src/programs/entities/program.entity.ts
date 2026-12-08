import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

export enum ProgramType {
  WORKOUT = 'WORKOUT',
  DIET = 'DIET',
}

export enum ProgramStatus {
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export interface ProgramItem {
  name: string;
  sets?: string; // e.g., "4" or "3-4" (for WORKOUT)
  reps?: string; // e.g., "10-12" or "45 seconds" (for WORKOUT)
  restSeconds?: number; // e.g., 90
  calories?: number; // for DIET
  macros?: string; // e.g., "40g پروتیین / 50g کربوهیدرات"
  notes?: string;
  videoUrl?: string;
}

export interface ProgramDay {
  dayNumber: number;
  title: string; // e.g., "روز اول - سینه و جلو بازو" یا "وعده‌های روزانه"
  items: ProgramItem[];
}

@Entity('programs')
@Index(['coachId', 'clientId', 'status'])
@Index(['coachId', 'isTemplate'])
export class Program extends BaseEntity {
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'coach_id' })
  coach: User;

  @Column({ name: 'coach_id', type: 'uuid' })
  coachId: string;

  @ManyToOne(() => User, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'client_id' })
  client?: User | null;

  @Column({ name: 'client_id', type: 'uuid', nullable: true })
  clientId?: string | null;

  @Column({ type: 'varchar', length: 150 })
  title: string;

  @Column({
    type: 'enum',
    enum: ProgramType,
  })
  type: ProgramType;

  @Column({
    type: 'enum',
    enum: ProgramStatus,
    default: ProgramStatus.ACTIVE,
  })
  status: ProgramStatus;

  @Column({ name: 'is_template', type: 'boolean', default: false })
  isTemplate: boolean;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  @Column({ type: 'jsonb', default: [] })
  days: ProgramDay[];
}
