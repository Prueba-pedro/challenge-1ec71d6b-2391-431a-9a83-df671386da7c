import { Injectable, NestModule, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Injectable()
export class AppConfig {
  // Configuration properties
  get port(): number {
    return process.env.PORT? parseInt(process.env.PORT, 10) : 3000;
  }
}

@Module({
  imports: [ConfigModule.forRoot()],
  providers: [AppConfig],
  exports: [AppConfig],
})
export class AppConfigModule {}