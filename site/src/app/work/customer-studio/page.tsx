import React from "react";
import { CaseStudyView } from "@/components/CaseStudyView";
import { customerStudioCaseStudy } from "@/content/case-studies";

export const metadata = {
  title: "Bench & Bolt Service Desk (team) – Case Study | Jefferson Rodas",
  description:
    "A staff tool for a bike repair shop: enter a repair request, find it in one queue, and move it through the agreed steps to handoff.",
};

export default function CustomerStudioPage() {
  return <CaseStudyView caseStudy={customerStudioCaseStudy} />;
}
