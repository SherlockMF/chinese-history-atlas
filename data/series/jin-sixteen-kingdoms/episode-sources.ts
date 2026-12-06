import type { SourceEpisodeRef } from "@/types/series";

const recordings = [
  ["八王之乱与成汉", 4697],
  ["永嘉之乱与两赵纷争", 4525],
  ["冉魏肆虐和燕秦并起", 5747],
  ["慕容前燕的崛起与叹息", 4905],
  ["前秦兴衰与淝水之战", 5662],
  ["夏燕双星陨落，北魏统一北方", 6056],
] as const;

export const episodeIndex = recordings.map(([name, duration], index) => {
  const number = index + 1;
  const serial = String(number).padStart(2, "0");
  return {
    number, duration, episodeId: `sixteen-${serial}`, title: `第${number}集　${name}`,
    name, serial,
  };
});

export function episodeSource(number: number, start: string, end: string): SourceEpisodeRef {
  const { episodeId, title } = episodeIndex[number - 1];
  return { sourceSeriesId: "jin-sixteen-kingdoms", episodeId, title: `《融！五胡十六国》${title}`, locator: `${start}–${end}` };
}
