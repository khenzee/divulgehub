'use client'

import { programs } from "@/data/programs";
import CourseCard from "@/components/global/CourseCard";
import { useState } from "react";

const AcademyCourses = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const filteredPrograms =
    selectedCategory === "all"
      ? programs
      : programs.filter((p) =>
          p.category.toLowerCase().includes(selectedCategory.toLowerCase()),
        );
  return (
    <section id="programs" className="relative bg-background ">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2 block">
              Curriculum & Tracks
            </span>
            <h2 className="text-foreground">
              Explore Our Programs
            </h2>
          </div>
          <p className="text-foreground max-w-md">
            Every course is structured with modern tooling, architectural best
            practices, and real production deployment workflows.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
              selectedCategory === "all"
                ? "bg-foreground text-background"
                : "bg-white text-foreground/75 hover:bg-neutral-100 border border-neutral-200"
            }`}
          >
            All Programs ({programs.length})
          </button>
          <button
            onClick={() => setSelectedCategory("software")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
              selectedCategory === "software"
                ? "bg-foreground text-background"
                : "bg-white text-foreground/75 hover:bg-neutral-100 border border-neutral-200"
            }`}
          >
            Software Development
          </button>
          <button
            onClick={() => setSelectedCategory("engineering")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
              selectedCategory === "engineering"
                ? "bg-foreground text-background"
                : "bg-white text-foreground/75 hover:bg-neutral-100 border border-neutral-200"
            }`}
          >
            Advanced Engineering
          </button>
        </div>

        {/* 2x2 Course Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPrograms.map((program, index) => (
            <CourseCard
              key={program.slug || index}
              program={program}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademyCourses;
