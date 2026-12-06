import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { SourceReference } from "@/components/history/source-reference";
import { getSeriesBySlug, getSeriesRepository } from "@/lib/repositories/series-repository";
import type { SeriesPageProps } from "@/features/series/series-page";

export default async function SourcesPage({ params }: SeriesPageProps) {
  const { seriesSlug } = await params;
  const series = await getSeriesBySlug(seriesSlug);
  if (!series) notFound();
  const repo = getSeriesRepository();
  const [events, people, dynasties, locations, relations] = await Promise.all([
    repo.getSeriesEvents(series.id), repo.getSeriesPeople(series.id), repo.getSeriesDynasties(series.id),
    repo.getSeriesLocations(series.id), repo.getSeriesPersonRelations(series.id),
  ]);
  const entities = [...events, ...people, ...dynasties, ...locations, ...relations];
  const sources = [...new Set(entities.flatMap(entity => entity.sourceRefs))];
  return <PageShell eyebrow={`${series.title} · 阅读依据`} title="资料来源与阅读说明" description="每条叙述都有出处，也有材料能够支持的边界。">
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="min-w-0">
        <section aria-labelledby="sources-principles" className="border-y border-ink/15 py-7">
          <h2 id="sources-principles" className="font-serif text-2xl">如何使用这些资料</h2>
          <div className="mt-4 space-y-3 text-sm leading-8 text-muted">
            <p>{series.id === "jin-sixteen-kingdoms" ? "七篇长读所据的史籍包括《晋书》《资治通鉴》《魏书》《宋书》和《高僧传》。每节末尾列出对应卷次，年代有异说时在相关事件中说明。" : "展开下方事件，可查阅人物、年代与地名所据的史籍和研究资料。"}</p>
            <p>¹ 标示专题主线，² 标示史料补充，³ 提醒存在异说。事件页的“史料异说”列出不同记载及本专题采用的说法。</p>
            <p>{series.mapMode === "locations" ? "本专题地图使用现代自然地理底图与历史地点。坐标是区域参照，不是考古测绘；没有依据这些点推绘历史国界或逐年疆域。" : series.mapMode === "snapshot" ? "本专题地图展示若干有资料依据的典型格局，并非逐年疆界复原。每张地图单独列明年代、来源与精度说明。" : "逐年地图是历史地理的概括表达。边界与飞地存在资料精度限制，请结合地图说明阅读。"}</p>
          </div>
        </section>
        <section className="py-8" aria-labelledby="sources-events">
          <h2 id="sources-events" className="font-serif text-2xl">按事件追溯 <span className="text-sm text-muted">{events.length} 条</span></h2>
          <div className="mt-5 divide-y divide-ink/10">{[...events].sort((a, b) => a.startYear - b.startYear).map(event => <details key={event.id} className="py-4">
            <summary className="cursor-pointer font-serif text-lg leading-8 marker:text-cinnabar focus-visible:outline-cinnabar">{event.startYear} · {event.title}</summary>
            <div className="pl-5 pt-3 text-xs leading-7 text-muted">
              <p>{event.verificationStatus === "verified" ? "已核验" : event.verificationStatus === "illustrative" ? "示意资料" : "已校读"}</p>
              <ul className="mt-3 space-y-2">{event.sourceRefs.map(source => <li key={source}><SourceReference source={source} /></li>)}</ul>
              {event.disputedNote ? <p className="mt-3 border-l-2 border-gold pl-3">异说说明：{event.disputedNote}</p> : null}
              <Link href={`/explore/${event.id}?year=${event.startYear}&series=${series.slug}`} className="mt-3 inline-flex min-h-11 items-center text-cinnabar underline underline-offset-4">阅读完整事件 →</Link>
            </div>
          </details>)}</div>
        </section>
      </div>
      <aside className="min-w-0 space-y-8">
        {series.id === "five-dynasties" && <Link href="/notes" className="inline-flex min-h-11 items-center text-sm text-cinnabar underline">五代十国资料笔记 →</Link>}
        <section><h2 className="font-serif text-xl">引用书目与资料</h2><p className="mt-3 text-xs leading-6 text-muted">涵盖事件、人物、关系与地点。外链打开公开资料；古籍在线转录本仍可能存在校勘差异。</p><ul className="mt-4 space-y-4 text-xs leading-6">{sources.map(source => <li key={source}><SourceReference source={source} /></li>)}</ul></section>
      </aside>
    </div>
  </PageShell>;
}
