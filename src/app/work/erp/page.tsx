import type { Metadata } from "next";
import { CASE_STUDY_HTML } from "./content";
import { CaseStudyProgress } from "../data-governance/CaseStudyProgress";
import "./case-study.css";

export const metadata: Metadata = {
  title: "ERP 管理系统 · UX/UI Case Study",
  description:
    "公司内部 ERP 管理系统的整体体验改版：梳理 40+ 角色、30+ 子流程的业务与审批链路，优化表单录入与表格检索效率、重构详情页信息层级，并沉淀组件化设计。系统已上线使用并获 2021 年度优秀项目奖。",
};

export default function ErpPage() {
  return (
    <div className="erp-case">
      <div dangerouslySetInnerHTML={{ __html: CASE_STUDY_HTML }} />
      <CaseStudyProgress />
    </div>
  );
}
