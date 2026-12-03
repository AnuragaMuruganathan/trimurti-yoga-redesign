"use client";

import { ArrowUpRight, Info, MapPin } from "lucide-react";
import { type KeyboardEvent, useState } from "react";
import { schedules, type ScheduleType } from "@/data/training";
import { useApplication } from "./ApplicationProvider";
import Reveal from "./Reveal";

export default function ScheduleExplorer() {
  const [scheduleType, setScheduleType] = useState<ScheduleType>("200");
  const { chooseTraining } = useApplication();

  function handleScheduleKey(event: KeyboardEvent<HTMLButtonElement>, type: ScheduleType) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? "200" : event.key === "End" ? "300" : type === "200" ? "300" : "200";
    setScheduleType(next);
    document.getElementById(`tab-${next}`)?.focus();
  }

  return (
    <Reveal className="schedule-panel">
      <div className="schedule-tabs" role="tablist" aria-label="Training duration">
        {(["200", "300"] as const).map((type) => (
          <button
            key={type}
            id={`tab-${type}`}
            type="button"
            role="tab"
            tabIndex={scheduleType === type ? 0 : -1}
            aria-selected={scheduleType === type}
            aria-controls="schedule-list"
            className={scheduleType === type ? "active" : ""}
            onClick={() => setScheduleType(type)}
            onKeyDown={(event) => handleScheduleKey(event, type)}
          >
            {type} Hour
          </button>
        ))}
      </div>
      <div id="schedule-list" className="schedule-panel-motion" role="tabpanel" aria-labelledby={`tab-${scheduleType}`} key={scheduleType}>
        <ol className="schedule-list">
          {schedules[scheduleType].map((session) => (
            <li className="schedule-row" key={session.fullDate}>
              <div className="schedule-date"><strong>{session.month}</strong><time dateTime={session.start}>{session.dates}</time></div>
              <div className="schedule-session">
                <strong>{scheduleType} Hour Yoga Teacher Training</strong>
                <span><MapPin size={14} aria-hidden="true" /> Amed, Bali, 2027</span>
              </div>
              <button type="button" onClick={() => chooseTraining(`${scheduleType} Hour Yoga Teacher Training`, session.fullDate)} aria-label={`Apply for ${scheduleType} hour training, ${session.fullDate}`}>
                Apply <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className="schedule-note"><Info size={16} aria-hidden="true" /> Ask about flexible 100-hour modules if these dates do not suit you.</p>
    </Reveal>
  );
}
