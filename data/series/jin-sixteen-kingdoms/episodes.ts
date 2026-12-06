import type { NarrativeTranscriptRef } from "@/types/narrative";
import { episodeIndex } from "./episode-sources";

export const jinSixteenEpisodes = episodeIndex.map(({ name, serial, ...episode }) => ({
  ...episode,
  file: `逐字稿_五胡十六国_${serial}_融！五胡十六国：${name}.txt`,
}));

function seconds(timestamp: string) {
  const [hours, minutes, seconds] = timestamp.split(":").map(Number);
  return hours * 3600 + minutes * 60 + seconds;
}

export function audioRange(number: number, start: string, end: string): NarrativeTranscriptRef {
  const { file, title } = jinSixteenEpisodes[number - 1];
  return { file, label: title, unit: "seconds", start: seconds(start), end: seconds(end) };
}
