"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle, AlertTriangle, Info, XCircle } from "lucide-react";

type ToastType = "success" | "warning" | "danger" | "info";

interface ToastProps {
  title: string;
  message: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
}

const ICONS: Record<ToastType, React.ElementType> = {
  success: CheckCircle,
  warning: AlertTriangle,
  danger: XCircle,
  info: Info,
};

export function ShopifyToast({ title, message, type = "info", duration = 4000, onClose }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  const Icon = ICONS[type];

  return (
    <div className={`shop-toast ${type}`}>
      <div className="icon">
        <Icon size={20} />
      </div>
      <div className="content">
        <div className="title">{title}</div>
        <div className="message">{message}</div>
      </div>
      <button className="close" onClick={() => { setVisible(false); onClose?.(); }}>
        <X size={14} />
      </button>
      <div className="progress" />
    </div>
  );
}
