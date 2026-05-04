import { Module } from '@nestjs/common';
import { StoreModule } from '../../store/store.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({ imports: [StoreModule], controllers: [AuthController], providers: [AuthService] })
export class AuthModule {}
