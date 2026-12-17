import type { Metadata } from "next";
import { CASE_STUDY_HTML } from "./content";
import { CaseStudyScroll } from "./CaseStudyScroll";
import "./case-study.css";

export const metadata: Metadata = {
  title: "Ingestion · Document ETL 体验设计",
  description:
    "文档 ETL 的交互体验设计：围绕合同解析、智能分类、信息抽取、运行监控与人工复核，梳理自动化处理和人工判断之间的协作路径。",
};

export default function IngestionDocumentEtlPage() {
  return (
    <div className="etl-case">
      <div dangerouslySetInnerHTML={{ __html: CASE_STUDY_HTML }} />
      <CaseStudyScroll />
    </div>
  );
}
