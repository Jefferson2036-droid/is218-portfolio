import React from "react";
import { CaseStudyView } from "@/components/CaseStudyView";
import { portfolioCaseStudy } from "@/content/case-studies";

export const metadata = {
  title: "This Portfolio – Case Study | Jefferson Rodas",
  description:
    "A portfolio built from real job-posting research, so a reviewer can quickly find evidence that I can do the work.",
};

export default function PortfolioCaseStudyPage() {
  return <CaseStudyView caseStudy={portfolioCaseStudy} />;
}
