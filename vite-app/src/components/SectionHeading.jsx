export default function SectionHeading({ tag, title }) {
  return (
    <>
      <p className="section-tag">{tag}</p>
      <h2 className="section-title">{title}</h2>
    </>
  );
}
