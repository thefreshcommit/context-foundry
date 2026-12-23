export type ID = string;

export type DocumentStatus =
  | "uploaded"
  | "pending"
  | "processing"
  | "completed"
  | "failed";

export type IngestionJobStatus =
  | "queued"
  | "processing"
  | "completed"
  | "failed";

export interface KnowledgeBase {
  id: ID;
  workspaceId: ID;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Document {
  id: ID;
  knowledgeBaseId: ID;
  filename: string;
  mimeType: string;
  sizeInBytes: number;
  storageKey: string;
  status: DocumentStatus;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IngestionJob {
  id: ID;
  documentId: ID;
  knowledgeBaseId: ID;
  status: IngestionJobStatus;
  attempts: number;
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}
