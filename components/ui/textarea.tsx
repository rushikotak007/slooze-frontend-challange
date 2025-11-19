// components/ui/Textarea.tsx
import React from "react";
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className="w-full px-3 py-2 rounded border bg-transparent" />;
}
