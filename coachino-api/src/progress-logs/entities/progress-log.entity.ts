import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { Program } from '../../programs/entities/program.entity';

export enum LogCompletionStatus {
  COMPLETED = 'COMPLETED',
  PARTIAL = 'PARTIAL',
  SKIPPED = 'SKIPPED',
}

@Entity('progress_logs')
@Index(['clientId', 'programId', 'logDate'], { unique: true })
@Index(['coachId', 'clientId', 'logDate'])
export class ProgressLog extends BaseEntity {
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'client_id' })
  client: User;

  @Column({ name: 'client_id', type: 'uuid' })
  clientId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'coach_id' })
  coach: User;

  @Column({ name: 'coach_id', type: 'uuid' })
  coachId: string;

  @ManyToOne(() => Program, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'program_id' })
  program: Program;

  @Column({ name: 'program_id', type: 'uuid' })
  programId: string;

  @Column({ name: 'day_number', type: 'int' })
  dayNumber: number;

  @Column({ name: 'log_date', type: 'date' })
  logDate: string; // Format: YYYY-MM-DD

  @Column({
    type: 'enum',
    enum: LogCompletionStatus,
    default: LogCompletionStatus.COMPLETED,
  })
  status: LogCompletionStatus;

  @Column({
    name: 'weight_kg',
    type: 'decimal',
    precision: 5,
    scale: 2,
    nullable: true,
    transformer: {
      to: (value?: number | null) => value ?? null,
      from: (value?: string | null) =>
        value !== null && value !== undefined ? Number(value) : null,
    },
  })
  weightKg?: number | null;

  @Column({ name: 'client_note', type: 'text', nullable: true })
  clientNote?: string | null;

  @Column({ name: 'photo_url', type: 'varchar', nullable: true })
  photoUrl?: string | null;
}
