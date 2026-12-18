import type { Metadata } from "next";
import { CASE_STUDY_HTML } from "./content";
import { VdpDemo } from "./VdpDemo";
import "./case-study.css";

export const metadata: Metadata = {
  title: "Visual Data Prep｜交互设计案例",
  description:
    "Cognitive Database Visual Data Prep 交互设计案例。通过一条订单汇总任务，解读画布、算子配置与结果验证。",
};

export default function VisualDataPrepPage() {
  return (
    <div className="vdp-case">
      <div dangerouslySetInnerHTML={{ __html: CASE_STUDY_HTML }} />
      <VdpDemo />
    </div>
  );
}
