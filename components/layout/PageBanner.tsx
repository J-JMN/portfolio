interface PageBannerProps {
  title: string;
  description: string;
  backdrop?: React.ReactNode;
  visual?: React.ReactNode;
  actions?: React.ReactNode;
}

export default function PageBanner({
  title,
  description,
  backdrop,
  visual,
  actions,
}: PageBannerProps) {
  return (
    <section className="page-banner" data-backdrop={Boolean(backdrop)}>
      {backdrop}
      <div className="site-shell page-banner-inner">
        <div className="page-banner-copy" data-page-enter>
          <h1>{title}</h1>
          <p>{description}</p>
          {actions && <div className="button-row">{actions}</div>}
        </div>
        {visual}
      </div>
    </section>
  );
}
