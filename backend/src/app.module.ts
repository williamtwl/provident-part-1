import { Module } from '@nestjs/common';
import { NotesModule } from './notes/notes.module';
import { ClientsModule } from './clients/clients.module';

@Module({
  imports: [ClientsModule, NotesModule],
})
export class AppModule {}
