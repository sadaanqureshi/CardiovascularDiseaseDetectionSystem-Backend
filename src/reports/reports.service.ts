import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Report } from 'src/entities/entities/Report';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report)
    private readonly reportsRepository: Repository<Report>,
  ) {}

  async getReportsByRadiologistId(rid: number) {
    const reports = await this.reportsRepository.find({
      where: { radiologist: { radiologistid: rid } },
      relations: ['patient', 'aiResult', 'radiologist'],
      order: { uploadedat: 'DESC' },
    });

    if (reports.length === 0) {
      throw new NotFoundException(
        `No reports found for radiologist with ID ${rid}`,
      );
    }

    return reports;
  }
}
