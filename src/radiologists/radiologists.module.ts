import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RadiologistController } from './radiologists.controller';
import { Radiologist } from 'src/entities/entities/Radiologist';
import { RadiologistService } from './radiologists.service';

@Module({
  imports: [TypeOrmModule.forFeature([Radiologist])],
  controllers: [RadiologistController],
  providers: [RadiologistService],
  exports: [RadiologistService], 
})
export class RadiologistModule {}
