interface PageBannerProps {
  title: string;
  description: string;
  visual?: React.ReactNode;
  actions?: React.ReactNode;
}

export default function PageBanner({
  title,
  description,
  visual,
  actions,
}: PageBannerProps) {
  return (
    <section className="page-banner">
      <div
        className="site-shell page-banner-inner"
        data-visual={Boolean(visual)}
      >
        <div className="page-banner-copy" data-page-enter>
          <h1>{title}</h1>
          <p>{description}</p>
          {actions && <div className="button-row">{actions}</div>}
        </div>
        {visual && (
          <div className="page-banner-art" aria-hidden="true">
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}
