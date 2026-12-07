"use client";

import { ReactNode } from "react";

interface ShopifyKpiCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon?: ReactNode;
  iconBg?: string;
  iconColor?: string;
  sparkline?: ReactNode;
}

export function ShopifyKpiCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon,
  iconBg,
  iconColor,
  sparkline,
}: ShopifyKpiCardProps) {
  return (
    <div className="shop-kpi-card">
      <div className="shop-kpi-header">
        <span className="shop-kpi-title">{title}</span>
        {icon && (
          <div className="shop-kpi-icon" style={{ background: iconBg, color: iconColor }}>
            {icon}
          </div>
        )}
      </div>
      <div className="shop-kpi-value">{value}</div>
      {change && (
        <div className={`shop-kpi-change ${changeType}`}>
          {changeType === "up" ? "↑" : changeType === "down" ? "↓" : "→"} {change}
        </div>
      )}
      {sparkline && <div className="shop-kpi-sparkline">{sparkline}</div>}
    </div>
  );
}
