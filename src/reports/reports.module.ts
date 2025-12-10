import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { Report } from 'src/entities/entities/Report';

@Module({
  imports: [TypeOrmModule.forFeature([Report])], // <-- add this
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
