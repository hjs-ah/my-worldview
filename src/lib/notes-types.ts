import type { DomainId } from "@/lib/domains";

export interface Note {
  id: string;
  title: string;
  body: string;
  domain: DomainId;
  tags: string[];
  /** "journal" is a tag like any other — the Journal view just filters on it */
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
  /** Set true if this note was created via voice capture */
  fromVoice?: boolean;
}

export const JOURNAL_TAG = "journal";
