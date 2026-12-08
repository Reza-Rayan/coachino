import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

export enum CoachingStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
}

export interface ClientAssessment {
  age?: number;
  gender?: 'MALE' | 'FEMALE';
  heightCm?: number;
  weightKg?: number;
  goal?: string;
  medicalNotes?: string;
  progressPhotoUrls?: string[];
  updatedAt?: string;
}

@Entity('coach_clients')
@Index(['coachId', 'status'])
@Index(['clientId', 'status'])
export class CoachClient extends BaseEntity {
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'coach_id' })
  coach: User;

  @Column({ name: 'coach_id', type: 'uuid' })
  coachId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'client_id' })
  client: User;

  @Column({ name: 'client_id', type: 'uuid' })
  clientId: string;

  @Column({
    type: 'enum',
    enum: CoachingStatus,
    default: CoachingStatus.ACTIVE,
  })
  status: CoachingStatus;

  @Column({ name: 'starts_at', type: 'timestamptz' })
  startsAt: Date;

  @Column({ name: 'expires_at', type: 'timestamptz' })
  expiresAt: Date;

  @Column({ name: 'coach_note', type: 'text', nullable: true })
  coachNote?: string | null;

  @Column({ type: 'jsonb', nullable: true })
  assessment?: ClientAssessment | null;
}
