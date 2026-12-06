import type { NarrativeSource } from "@/types/narrative";

export function book(id: string, title: string, page: string, note: string): NarrativeSource {
  return { id, title, url: `https://zh.wikisource.org/zh-hans/${page}`, note };
}
