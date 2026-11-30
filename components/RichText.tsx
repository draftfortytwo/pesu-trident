import Link from 'next/link';
import { Rich } from '@draft42/convergence-kit/react';

/** Renders a rich-text field (**bold**, *italic*, [links](/path)), with site links through next/link. */
export default function RichText({ text }: { text: string }) {
  return <Rich text={text} link={(href, children, key) =>
    href.startsWith('/') ? <Link key={key} href={href}>{children}</Link> : <a key={key} href={href}>{children}</a>} />;
}
