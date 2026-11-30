import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";

const CourseCard = ({ program, className = "" }) => {


  return (
    <Link
      href={`/academy/${program.slug}`}
      className={`group p-4 sm:p-6 flex flex-col justify-between transition-colors duration-200 hover:bg-neutral-200 bg-white border ${className}`}
    >
      <div>
        {/* Program Image Cover */}
        <div className="relative w-full h-40 sm:h-44 overflow-hidden mb-5 bg-neutral-100">
          <Image
            src={program.image}
            alt={program.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
          />
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md text-[11px] font-semibold text-foreground tracking-wide shadow-xs">
            {program.category}
          </div>
        </div>

        {/* Program Title */}
        <h3 className="text-xl font-bold font-heading text-foreground mb-2 group-hover:text-orange-600 transition-colors">
          {program.title}
        </h3>

        {/* Program Description */}
        <p className="text-sm text-foreground/70 leading-relaxed line-clamp-2">
          {program.description}
        </p>
      </div>

      {/* Metadata & Conversion Footer */}
      <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-foreground/65">
          <Clock className="w-3.5 h-3.5 text-orange-500" />
          <span className="font-medium">{program.duration}</span>
        </div>
        <div className="flex items-center gap-1 font-semibold text-foreground text-sm group-hover:text-orange-600 transition-colors">
          <span>{program.price}</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
