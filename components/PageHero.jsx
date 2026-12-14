export default function PageHero({ title, text, image }) {
  return (
    <section className="split page-hero">
      <div>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
      <img src={`/images/${image}`} alt="" />
    </section>
  );
}
