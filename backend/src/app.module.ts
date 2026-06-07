import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { DeedsModule } from './deeds/deeds.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://mongo:27017/good-deeds'),
    AuthModule,
    UsersModule,
    DeedsModule,
  ],
})
export class AppModule {}