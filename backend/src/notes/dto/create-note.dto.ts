export class CreateNoteDto {
  content!: string;
  /** In production: resolved from JWT/session (real auth). */
  authorId!: string;
}
