import { createElement } from "react";
import RiyalSymbol from "@/components/RiyalSymbol";

export function formatCurrencyWithSymbol(amount: number, size: "sm" | "md" | "lg" = "sm") {
  const formattedAmount = new Intl.NumberFormat('ar-SA', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  return createElement("span", { className: "flex items-center gap-1" }, 
    createElement(RiyalSymbol, { size }),
    " ",
    formattedAmount
  );
}