"use client";

import { useEffect } from "react";

/**
 * Port of the interactive demo script from「Visual Data Prep｜交互设计案例.html」:
 * canvas node selection, operator config panel, filter form and the
 * input/output preview comparison. The markup itself lives in content.ts.
 */
export function VdpDemo() {
  useEffect(() => {
    const root = document.querySelector(".vdp-case");
    if (!root) return;

    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-node]")
    );
    const panels = Array.from(
      root.querySelectorAll<HTMLElement>("[data-panel]")
    );
    const modes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-mode]")
    );
    const preview = root.querySelector<HTMLElement>("#preview");
    const previewNote = root.querySelector<HTMLElement>("#preview-note");
    const filterSummary = root.querySelector<HTMLElement>("#filter-summary");
    const filterForm = root.querySelector<HTMLFormElement>("#filter-form");
    const selectedStatus = root.querySelector<HTMLSelectElement>("#status");
    const navLinks = Array.from(
      root.querySelectorAll<HTMLAnchorElement>(".site-nav a")
    );

    const statuses: Record<string, string> = {
      completed: "已完成",
      pending: "待处理",
    };
    const orders = [
      { region: "华东", status: "completed", amount: 120 },
      { region: "华东", status: "completed", amount: 80 },
      { region: "华南", status: "completed", amount: 120 },
      { region: "华东", status: "pending", amount: 60 },
      { region: "华南", status: "pending", amount: 50 },
    ];
    const currency = new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: "CNY",
      maximumFractionDigits: 0,
    });
    let appliedStatus = "completed";

    function drawPreview() {
      const totals = new Map<string, number>();
      const inputRows = root!.querySelector<HTMLElement>("#input-rows");
      const resultRows = root!.querySelector<HTMLElement>("#result-rows");
      if (!inputRows || !resultRows) return;
      let includedCount = 0;

      inputRows.replaceChildren();
      resultRows.replaceChildren();

      for (const order of orders) {
        const included = order.status === appliedStatus;
        const row = (inputRows as HTMLTableSectionElement).insertRow();
        row.classList.toggle("excluded", !included);
        row.insertCell().textContent = order.region;
        row.insertCell().textContent =
          statuses[order.status] + (included ? " · 计入" : " · 排除");
        row.insertCell().textContent = currency.format(order.amount);
        if (included) {
          totals.set(
            order.region,
            (totals.get(order.region) ?? 0) + order.amount
          );
          includedCount += 1;
        }
      }

      for (const [region, total] of totals) {
        const row = (resultRows as HTMLTableSectionElement).insertRow();
        row.insertCell().textContent = region;
        row.insertCell().textContent = currency.format(total);
      }

      if (previewNote) {
        previewNote.textContent =
          "状态 = " +
          statuses[appliedStatus] +
          "，" +
          includedCount +
          " 笔订单计入，汇总为 " +
          totals.size +
          " 个地区。";
      }
    }

    function showStep(node: string, mode: string) {
      for (const button of nodes) {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.node === node)
        );
      }
      for (const panel of panels) {
        panel.hidden = panel.dataset.panel !== node;
      }
      for (const button of modes) {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.mode === mode)
        );
      }

      if (preview) preview.hidden = mode !== "preview";
      if (preview && !preview.hidden) drawPreview();
    }

    const nodeMode: Record<string, string> = {
      filter: "config",
      output: "preview",
      input: "structure",
      aggregate: "structure",
    };
    const modeNode: Record<string, string> = {
      config: "filter",
      preview: "output",
      structure: "input",
    };

    const nodeHandlers: Array<() => void> = [];
    for (const button of nodes) {
      const handler = () => {
        const node = button.dataset.node;
        if (node) showStep(node, nodeMode[node] ?? "structure");
      };
      button.addEventListener("click", handler);
      nodeHandlers.push(() => button.removeEventListener("click", handler));
    }

    const modeHandlers: Array<() => void> = [];
    for (const button of modes) {
      const handler = () => {
        const mode = button.dataset.mode;
        if (mode) showStep(modeNode[mode] ?? "structure", mode);
      };
      button.addEventListener("click", handler);
      modeHandlers.push(() => button.removeEventListener("click", handler));
    }

    const submitHandler = (event: Event) => {
      event.preventDefault();
      if (!selectedStatus) return;
      appliedStatus = selectedStatus.value;
      if (filterSummary) {
        filterSummary.textContent = "状态 = " + statuses[appliedStatus];
      }
      showStep("filter", "preview");
    };
    filterForm?.addEventListener("submit", submitHandler);

    function markCurrentChapter() {
      for (const link of navLinks) {
        if (link.hash === window.location.hash) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    }
    window.addEventListener("hashchange", markCurrentChapter);
    markCurrentChapter();

    return () => {
      for (const off of [...nodeHandlers, ...modeHandlers]) off();
      filterForm?.removeEventListener("submit", submitHandler);
      window.removeEventListener("hashchange", markCurrentChapter);
    };
  }, []);

  return null;
}
