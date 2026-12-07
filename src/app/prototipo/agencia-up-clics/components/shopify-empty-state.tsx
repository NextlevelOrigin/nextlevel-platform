"use client";

import { ReactNode } from "react";

interface ShopifyEmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function ShopifyEmptyState({ icon = "📋", title, description, action }: ShopifyEmptyStateProps) {
  return (
    <div className="shop-empty-state">
      <div className="icon">{icon}</div>
      <div className="title">{title}</div>
      <div className="description">{description}</div>
      {action && <div>{action}</div>}
    </div>
  );
}
