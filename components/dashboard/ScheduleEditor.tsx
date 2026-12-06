"use client";
import type { Wedding } from "@/lib/wedding";
import { iconFor, iconUrl, timelineIcons, type ScheduleItem } from "@/lib/timeline";
import { Card, ObjectList } from "./fields";

type Up = (fn: (d: Wedding) => void) => void;

/** Dashboard → Ceremony & Reception → Order of the Day: the moments and the illustration shown beside each. */
export default function ScheduleEditor({ c, up }: { c: Wedding; up: Up }) {
  const setIcon = (i: number, icon: string) => up((d) => { d.schedule = d.schedule.map((s, k) => (k === i ? { ...s, icon } : s)); });

  return (
    <Card title="Order of the Day">
      <p className="db-hint">The moments of the day, in order, each with an illustration. Times are not shown on the site.</p>
      <ObjectList<ScheduleItem> label="Moments" items={c.schedule} onChange={(v) => up((d) => { d.schedule = v; })} addLabel="Add moment"
        make={() => ({ label: "", note: "", icon: "" })} titleOf={(it) => it.label}
        subOf={(it) => (it.icon === "none" ? "no illustration" : timelineIcons.find((x) => x.src === iconFor(it))?.label ?? "")}
        badgeOf={(it) => { const src = iconFor(it); return src ? <span className="db-tlicon db-tlicon-sm" style={{ ["--src" as string]: `url("${iconUrl(src)}")` }} aria-hidden /> : null; }}
        fields={[{ key: "label", label: "Moment" }, { key: "note", label: "Note (optional)", wide: true }]}
        extra={(it, i) => {
          const current = it.icon === "none" ? "none" : timelineIcons.find((x) => x.src === iconFor(it))?.value;
          return (
            <div className="db-field">
              <span className="db-label">Illustration</span>
              <div className="db-tlpick" role="radiogroup" aria-label="Illustration">
                {timelineIcons.map((x) => (
                  <button key={x.value} type="button" role="radio" aria-checked={current === x.value} title={x.label}
                    className={current === x.value ? "on" : ""} onClick={() => setIcon(i, x.value)}>
                    <span className="db-tlicon" style={{ ["--src" as string]: `url("${iconUrl(x.src)}")` }} aria-hidden />
                    <small>{x.label}</small>
                  </button>
                ))}
                <button type="button" role="radio" aria-checked={current === "none"} className={current === "none" ? "on" : ""} onClick={() => setIcon(i, "none")}>
                  <span className="db-tlnone" aria-hidden>—</span>
                  <small>None</small>
                </button>
              </div>
            </div>
          );
        }} />
    </Card>
  );
}
