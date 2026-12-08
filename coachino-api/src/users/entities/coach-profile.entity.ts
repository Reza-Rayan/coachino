import { Column, Entity, Index, JoinColumn, OneToOne } from 'typeorm';
import { User } from './user.entity';
import { BaseEntity } from '../../common/entities/base.entity';
import { CoachSubscriptionTier } from '../../common/enums';

export interface CoachPricingPlan {
  id: string;
  title: string;
  durationDays: number;
  priceToman: number;
  includesDiet: boolean;
  includesWorkout: boolean;
}

@Entity('coach_profiles')
export class CoachProfile extends BaseEntity {
  @OneToOne(() => User, (user) => user.coachProfile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'uuid', unique: true })
  userId: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 50 })
  slug: string;

  @Column({ type: 'text', nullable: true })
  bio: string | null;

  @Column({ type: 'varchar', nullable: true })
  brandLogoUrl: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  cardNumber: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  cardOwnerName: string | null;

  @Column({
    type: 'enum',
    enum: CoachSubscriptionTier,
    default: CoachSubscriptionTier.FREE,
  })
  subscriptionTier: CoachSubscriptionTier;

  @Column({ type: 'timestamptz', nullable: true })
  subscriptionExpiresAt: Date | null;

  @Column({ type: 'jsonb', default: [] })
  pricingPlans: CoachPricingPlan[];
}
