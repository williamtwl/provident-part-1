import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Request } from 'express';
import { advisorClientAssignments } from '../data/store';
import { clientStore } from '../data/store';

/**
 * Simple authorization: only allow actions if the current user (authorId) is
 * "assigned" to the client. In production: replace with real auth (JWT/session),
 * load assignments from DB or IAM, and use a proper permission model.
 */
@Injectable()
export class AssignedClientGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const clientId = request.params['clientId'] as string;
    const authorId =
      (request.headers['x-author-id'] as string) ??
      (request.body?.authorId as string);

    if (!clientId || !authorId) {
      throw new ForbiddenException('clientId and author identity (x-author-id or authorId) required');
    }

    const client = clientStore.find((c) => c.id === clientId);
    if (!client) {
      throw new ForbiddenException('Client not found');
    }

    const assigned = advisorClientAssignments[authorId];
    if (!assigned || !assigned.includes(clientId)) {
      throw new ForbiddenException('You are not assigned to this client');
    }

    (request as Request & { authorId: string }).authorId = authorId;
    return true;
  }
}
