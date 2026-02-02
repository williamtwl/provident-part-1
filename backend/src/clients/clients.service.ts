import { Injectable } from '@nestjs/common';
import { Client } from '../types/entities';
import { clientStore } from '../data/store';

@Injectable()
export class ClientsService {
  findAll(): Client[] {
    return [...clientStore];
  }

  findOne(id: string): Client | undefined {
    return clientStore.find((c) => c.id === id);
  }
}
