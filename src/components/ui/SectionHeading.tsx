type Props = { eyebrow: string; title: string; id?: string; note?: string }
export function SectionHeading({ eyebrow, title, id, note }: Props) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><div className="heading-row"><h2 id={id}>{title}</h2>{note && <span className="heading-note">{note}</span>}</div></div>
}
