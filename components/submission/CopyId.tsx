'use client';

import { useState } from 'react';

/** Shows a code with a copy button, e.g. the IEEE PDF eXpress conference ID. */
export default function CopyId({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };
  return (
    <span className="copy-id">
      <code>{value}</code>
      <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
    </span>
  );
}
