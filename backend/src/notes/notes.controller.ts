import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { AssignedClientGuard } from '../guards/assigned-client.guard';

@Controller('clients/:clientId/notes')
@UseGuards(AssignedClientGuard)
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  list(@Param('clientId') clientId: string) {
    return this.notesService.listByClientId(clientId);
  }

  @Post()
  create(
    @Param('clientId') clientId: string,
    @Body() dto: CreateNoteDto,
    @Req() req: Request & { authorId: string },
  ) {
    const authorId = req.authorId;
    return this.notesService.create(clientId, { ...dto, authorId });
  }
}
