import { Controller, Get, Param } from '@nestjs/common';
import { ClientsService } from './clients.service';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get()
  list() {
    return this.clientsService.findAll();
  }

  @Get(':id')
  one(@Param('id') id: string) {
    return this.clientsService.findOne(id) ?? null;
  }
}
