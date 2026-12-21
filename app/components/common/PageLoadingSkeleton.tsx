export default function PageLoadingSkeleton() {
  return (
    <main className="page-loading" aria-busy="true">
      <p className="sr-only" role="status">Loading page content</p>
      <div aria-hidden="true">
        <section className="page-loading__hero">
          <div className="page-loading__hero-inner">
            <span className="page-loading__bar page-loading__bar--eyebrow" />
            <span className="page-loading__bar page-loading__bar--title" />
            <span className="page-loading__bar page-loading__bar--title page-loading__bar--title-short" />
            <span className="page-loading__bar page-loading__bar--description" />
            <span className="page-loading__bar page-loading__bar--button" />
          </div>
        </section>

        <section className="page-loading__content">
          <div className="page-loading__section-heading">
            <span className="page-loading__bar page-loading__bar--eyebrow" />
            <span className="page-loading__bar page-loading__bar--section-title" />
          </div>
          <div className="page-loading__grid">
            {[0, 1, 2].map((item) => (
              <article className="page-loading__card" key={item}>
                <span className="page-loading__bar page-loading__bar--media" />
                <span className="page-loading__bar page-loading__bar--card-title" />
                <span className="page-loading__bar page-loading__bar--card-copy" />
                <span className="page-loading__bar page-loading__bar--card-copy page-loading__bar--card-copy-short" />
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
