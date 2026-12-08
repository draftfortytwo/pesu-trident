import type block from './schema';
import { need, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import CopyId from '@/components/submission/CopyId';
import { Arrow } from '@/components/Icons';

export default function Tools({ id, props, globals }: BlockProps<typeof block>) {
  const links = need(globals, 'links');
  const { templates, cmt, pdfExpress, copyright } = props;
  return (
    <section className="band sub-tools" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
        </div>
        <div className="tool-grid" data-stagger>
          <article className="tool-card">
            <p className="tool-when">{templates.when}</p>
            <h3>{templates.title}</h3>
            <p>{templates.text}</p>
            <a className="btn btn--solid btn--sm tool-btn" href={links.ieeeTemplates} target="_blank" rel="noopener noreferrer">{templates.button} <Arrow /></a>
          </article>
          <article className="tool-card">
            <p className="tool-when">{cmt.when}</p>
            <h3>{cmt.title}</h3>
            <p>{cmt.text}</p>
            {links.cmt
              ? <a className="btn btn--solid btn--sm tool-btn" href={links.cmt} target="_blank" rel="noopener noreferrer">{cmt.button} <Arrow /></a>
              : <span className="tool-pending">{cmt.pending}</span>}
          </article>
          <article className="tool-card">
            <p className="tool-when">{pdfExpress.when}</p>
            <h3>{pdfExpress.title}</h3>
            <p>{pdfExpress.text}</p>
            <div className="tool-id">
              <span>{pdfExpress.idLabel}</span>
              {links.pdfExpressId ? <CopyId value={links.pdfExpressId} /> : <b>{pdfExpress.idPending}</b>}
            </div>
            <a className="btn btn--solid btn--sm tool-btn" href={links.pdfExpress} target="_blank" rel="noopener noreferrer">{pdfExpress.button} <Arrow /></a>
          </article>
          <article className="tool-card">
            <p className="tool-when">{copyright.when}</p>
            <h3>{copyright.title}</h3>
            <p>{copyright.text}</p>
            {links.copyrightForm
              ? <a className="btn btn--solid btn--sm tool-btn" href={links.copyrightForm} target="_blank" rel="noopener noreferrer">{copyright.button} <Arrow /></a>
              : <span className="tool-pending">{copyright.pending}</span>}
          </article>
        </div>
      </div>
    </section>
  );
}
