import { Body, Controller, Delete, Get, Param, Patch, Post,UseGuards } from '@nestjs/common';
import { RadiologistService } from './radiologists.service';
import { Radiologist } from 'src/entities/entities/Radiologist';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { AuthGuard } from '@nestjs/passport';



@Controller('radiologists')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('Radiologist')
export class RadiologistController {
  constructor(private readonly radiologistService: RadiologistService) {}

}
