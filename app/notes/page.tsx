import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";
import { transcriptEpisodes, transcriptSources } from "@/data/notes";
import { TranscriptNotes } from "@/features/notes/transcript-notes";

export const metadata: Metadata = { title: "资料与校勘" };

export default function NotesPage() {
  return (
    <PageShell
      eyebrow="五代十国"
      title="资料与校勘"
      description="从黄巢起义到北宋统一，分六个主题查阅人物、地名和年代的史料依据。"
    >
      <TranscriptNotes episodes={transcriptEpisodes} sources={transcriptSources} />
    </PageShell>
  );
}

