import { describe, expect, it } from "vitest";
import type {
  Document,
  KnowledgeBase,
  IngestionJob,
} from "./index.js";

describe("Context Foundry domain contracts", () => {
  it("should create a valid knowledge base", () => {
    const knowledgeBase: KnowledgeBase = {
      id: "kb-001",
      workspaceId: "ws-001",
      name: "Engineering Documents",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    expect(knowledgeBase.name).toBe("Engineering Documents");
  });

  it("should create a valid document", () => {
    const document: Document = {
      id: "doc-001",
      knowledgeBaseId: "kb-001",
      filename: "architecture.pdf",
      mimeType: "application/pdf",
      sizeInBytes: 102400,
      storageKey: "documents/architecture.pdf",
      status: "uploaded",
      version: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    expect(document.status).toBe("uploaded");
  });

  it("should create a valid ingestion job", () => {
    const job: IngestionJob = {
      id: "job-001",
      documentId: "doc-001",
      knowledgeBaseId: "kb-001",
      status: "queued",
      attempts: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    expect(job.status).toBe("queued");
  });
});