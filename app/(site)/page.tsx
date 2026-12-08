import { RenderBlocks } from '@draft42/convergence-kit/react';
import { content } from '@/lib/content';
import renderers from '@/blocks/renderers';

/** The home page: content/pages/home.json. (Its sections animate themselves, so no PageReveal wrapper.) */
export default function Home() {
  const page = content.page('home');
  const globals = Object.fromEntries(page.blocks.flatMap(b => Object.entries(content.globalsFor(b.type))));
  return <RenderBlocks blocks={page.blocks} renderers={renderers} globals={globals} />;
}
