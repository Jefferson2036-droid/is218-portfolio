import React from "react";
import { AboutView } from "@/components/AboutView";
import fs from "fs";
import path from "path";

export const metadata = {
  title: "About Jefferson Rodas",
  description:
    "About Jefferson Rodas: Associate Banker at TD Bank and Business Information Systems student at NJIT.",
};

export default function AboutPage() {
  const resumeFilePath = path.join(process.cwd(), "public", "resume.pdf");
  const hasResumePdf = fs.existsSync(resumeFilePath);

  return <AboutView hasResumePdf={hasResumePdf} />;
}
