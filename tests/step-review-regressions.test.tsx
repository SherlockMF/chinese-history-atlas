import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { seedData } from "@/data/seed";
import { northernQiZhouSuiConfig } from "@/data/series/northern-qi-zhou-sui/config";
import { HomePageContent } from "@/features/home/home-page-content";
import { SourceMarker } from "@/components/history/source-marker";
import { validateHistoryData } from "@/lib/validation/history-data";

const yang = seedData.people.find((person) => person.id === "yang-jian")!;

describe("multi-series review regressions", () => {
  it.each(["yang-jian", "missing"])("uses a current-series person in the homepage CTA (%s)", (featuredPersonId) => {
    render(<HomePageContent dynasties={[]} events={[]} people={[yang]} regions={[]}
      series={{ ...northernQiZhouSuiConfig, featuredPersonId }} routePrefix="/series/northern-qi-zhou-sui" />);
    expect(screen.getByRole("link", { name: "从杨坚开始" })).toHaveAttribute("href", "/series/northern-qi-zhou-sui/people?year=550&person=yang-jian");
    expect(screen.queryByRole("link", { name: "从石敬瑭开始" })).not.toBeInTheDocument();
  });
  it("omits the person CTA when no people are available", () => {
    render(<HomePageContent dynasties={[]} events={[]} people={[]} regions={[]} series={northernQiZhouSuiConfig} />);
    expect(screen.queryByRole("link", { name: /从.*开始/ })).not.toBeInTheDocument();
  });
  it("audits the complete canonical corpus without legacy count and date limits", () => {
    expect(validateHistoryData(seedData)).toEqual([]);
  });
  it("still rejects broken sources, dates and references in new data", () => {
    const event = seedData.events.find((item) => item.id === "yang-guang-accession")!;
    const errors = validateHistoryData({ ...seedData, events: seedData.events.map((item) => item.id === event.id
      ? { ...item, endYear: 500, sourceRefs: [], personIds: ["missing"] } : item) });
    expect(errors).toContain(`event:${event.id}:missing-sources`);
    expect(errors).toContain(`event:${event.id}:year-out-of-range`);
    expect(errors).toContain(`event:${event.id}:person:missing:missing`);
  });
  it("shows the concise source category on focus without exposing internal references", () => {
    render(<SourceMarker entity={yang} />);
    const marker = screen.getByRole("note", { name: "专题主线、史料扩展" });
    fireEvent.focus(marker);
    const tooltip = screen.getByRole("tooltip", { hidden: true });
    expect(tooltip).toHaveTextContent(marker.getAttribute("aria-label")!);
    expect(tooltip).not.toHaveTextContent(/第.+集|逐字稿|P\d{3}/);
    expect(tooltip).not.toHaveAttribute("tabindex");
  });
});
