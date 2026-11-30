import { Suspense } from "react";
import { notFound } from "next/navigation";
import { programs } from "@/data/programs";
import CourseHero from "@/components/academy/CourseHero";
import CourseOverview from "@/components/academy/CourseOverview";
import CourseCurriculum from "@/components/academy/CourseCurriculum";
import CourseProjects from "@/components/academy/CourseProjects";
import CourseCareers from "@/components/academy/CourseCareers";
import CourseCTA from "@/components/academy/CourseCTA";
import CourseFAQ from "@/components/academy/CourseFAQ";
import CourseEnquiry from "@/components/academy/CourseEnquiry";

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);

  if (!program) {
    return { title: "Course Not Found | DivulgeHub" };
  }

  return {
    title: `${program.title} | DivulgeHub Academy`,
    description: program.description,
  };
}

const CourseContent = async ({ params }) => {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);

  if (!program) {
    notFound();
  }

  return (
    <main className="bg-background text-foreground">
      <CourseHero program={program} />
      <CourseOverview program={program} />
      <CourseCurriculum program={program} />
      <CourseProjects program={program} />
      {program.careers && <CourseCareers careers={program.careers} />}
      <CourseCTA program={program} />
      <CourseFAQ faqs={program.faqs} />
      <CourseEnquiry program={program} />
    </main>
  );
};

const CourseFallback = () => (
  <main className="min-h-[70vh] bg-background" aria-label="Loading course" />
);

const CourseDetails = ({ params }) => {
  return (
    <Suspense fallback={<CourseFallback />}>
      <CourseContent params={params} />
    </Suspense>
  );
};

export default CourseDetails;
