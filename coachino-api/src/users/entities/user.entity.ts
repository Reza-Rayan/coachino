import { BaseEntity } from '../../common/entities/base.entity';
import { Column, Entity, Index, OneToOne } from 'typeorm';
import { UserRole } from '../../common/enums';
import { CoachProfile } from './coach-profile.entity';

@Entity('users')
export class User extends BaseEntity {
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 15 })
  phone: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  fullName: string | null;

  @Column({ type: 'varchar', nullable: true })
  avatarUrl: string | null;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.CLIENT,
  })
  role: UserRole;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @OneToOne(() => CoachProfile, (profile) => profile.user)
  coachProfile?: CoachProfile;
}
