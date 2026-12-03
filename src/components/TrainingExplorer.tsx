"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { courses } from "@/data/training";
import { useApplication } from "./ApplicationProvider";
import ResponsiveImage from "./ResponsiveImage";
import Reveal from "./Reveal";

export default function TrainingExplorer() {
  const [activeCourse, setActiveCourse] = useState(1);
  const { chooseTraining } = useApplication();
  const course = courses[activeCourse];

  return (
    <div className="training-explorer">
      <Reveal className="training-stage">
        <div className="training-stage-image">
          <div className="training-motion-frame" key={course.hours}>
            <ResponsiveImage name={course.image} alt={course.alt} fill sizes="(max-width: 900px) calc(100vw - 10px), 52vw" />
          </div>
        </div>
        <div className="training-stage-caption" aria-live="polite" aria-atomic="true">
          <strong>{course.hours} Hour {course.name}</strong>
          <span className="training-study">Study: {course.study}</span>
          <ul aria-label="Selected course highlights">
            {course.details.slice(1).map((detail) => <li key={detail}><Check size={15} aria-hidden="true" />{detail}</li>)}
          </ul>
        </div>
      </Reveal>
      <div className="course-options" aria-label="Compare teacher trainings">
        {courses.map((item, index) => (
          <article className={activeCourse === index ? "course-option active" : "course-option"} key={item.hours}>
            <button className="course-select" type="button" aria-pressed={activeCourse === index} onClick={() => setActiveCourse(index)}>
              <span className="course-heading">
                <span className="course-title" role="heading" aria-level={3}>{item.hours} Hour</span>
                <span>{item.details[0]}</span>
              </span>
              <span className="course-description">{item.description}</span>
              <span className="course-price">Contact for price</span>
            </button>
            <button className="course-choose" type="button" onClick={() => chooseTraining(`${item.hours} Hour Yoga Teacher Training`)}>
              Apply for {item.hours} hours <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
