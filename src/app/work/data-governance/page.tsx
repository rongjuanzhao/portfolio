import type { Metadata } from "next";
import { CASE_STUDY_HTML } from "./content";
import { CaseStudyProgress } from "./CaseStudyProgress";
import "./case-study.css";

export const metadata: Metadata = {
  title: "Data Governance · UX/UI Case Study",
  description:
    "面向企业级数据治理场景的体验设计：围绕平台导航、分类分级、标准落标与设计规范，构建清晰、可执行、可复用的复杂业务体验。",
};

export default function DataGovernancePage() {
  return (
    <div className="dg-case">
      <div dangerouslySetInnerHTML={{ __html: CASE_STUDY_HTML }} />
      <CaseStudyProgress />
    </div>
  );
}
