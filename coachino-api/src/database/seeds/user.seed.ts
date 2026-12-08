import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { AppModule } from '../../app.module';
import { User } from '../../users/entities/user.entity';
import { CoachProfile } from '../../users/entities/coach-profile.entity';
import { UserRole } from '../../common/enums';

async function bootstrap() {
  const logger = new Logger('UserSeed');
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const dataSource = app.get(DataSource);
    const userRepo = dataSource.getRepository(User);
    const coachProfileRepo = dataSource.getRepository(CoachProfile);

    // 1. Admin User
    const adminPhone = '09392721608';
    let admin = await userRepo.findOne({ where: { phone: adminPhone } });
    if (!admin) {
      admin = userRepo.create({
        fullName: 'رضا حسین زاده',
        phone: adminPhone,
        role: UserRole.ADMIN,
        isActive: true,
      });
    } else {
      admin.fullName = 'رضا حسین زاده';
      admin.role = UserRole.ADMIN;
      admin.isActive = true;
    }
    await userRepo.save(admin);
    logger.log(`Admin ready: ${admin.fullName} (${admin.phone})`);

    // 2. Coach User & Profile
    const coachPhone = '09373526441';
    let coach = await userRepo.findOne({ where: { phone: coachPhone } });
    if (!coach) {
      coach = userRepo.create({
        fullName: 'رضا (مربی)',
        phone: coachPhone,
        role: UserRole.COACH,
        isActive: true,
      });
    } else {
      coach.fullName = 'رضا (مربی)';
      coach.role = UserRole.COACH;
      coach.isActive = true;
    }
    coach = await userRepo.save(coach);
    logger.log(`Coach ready: ${coach.fullName} (${coach.phone})`);

    let coachProfile = await coachProfileRepo.findOne({
      where: { user: { id: coach.id } },
    });
    if (!coachProfile) {
      coachProfile = new CoachProfile();
      coachProfile.user = coach;
      coachProfile.slug = 'reza-coach';
      coachProfile.bio =
        'مربی تخصصی بدنسازی، فیتنس و طراحی برنامه تمرینی و تغذیه';
      coachProfile.cardNumber = '6037997100000000';
      coachProfile.cardOwnerName = 'رضا حسین زاده';
      await coachProfileRepo.save(coachProfile);
      logger.log(`Coach profile created (slug: ${coachProfile.slug})`);
    } else {
      logger.log(`Coach profile already exists (slug: ${coachProfile.slug})`);
    }

    // 3. Client User
    const clientPhone = '09121111111';
    let client = await userRepo.findOne({ where: { phone: clientPhone } });
    if (!client) {
      client = userRepo.create({
        fullName: 'رض (کلاینت)',
        phone: clientPhone,
        role: UserRole.CLIENT,
        isActive: true,
      });
    } else {
      client.fullName = 'رض (کلاینت)';
      client.role = UserRole.CLIENT;
      client.isActive = true;
    }
    await userRepo.save(client);
    logger.log(`Client ready: ${client.fullName} (${client.phone})`);

    logger.log('Database seeding completed successfully.');
  } catch (error) {
    logger.error('Database seeding failed', error);
    process.exitCode = 1;
  } finally {
    await app.close();
  }
}

bootstrap();
