const services = [
  { title: "مراقبت و همراهی", description: "همراهی روزمره و کمک در فعالیت‌های معمول زندگی" },
  { title: "بهداشت و آراستگی شخصی", description: "استحمام، شست‌وشوی مو، اصلاح و مراقبت معمول پوست" },
  { title: "خدمات تخصصی", description: "خدمات سلامت و توانبخشی توسط افراد دارای صلاحیت معتبر" },
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="/">همراه‌یار</a>
        <span className="topbar-note">مراقبت مطمئن، زندگی آرام‌تر</span>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">HAMRAHYAR · ELDERLY CARE PLATFORM</span>
          <h1>مراقبت شایسته،<br /><span>با احترام و اطمینان</span></h1>
          <p>
            خدمات مراقبتی و پشتیبانی سالمندان را متناسب با نیاز خانواده برنامه‌ریزی کنید؛
            از انتخاب مراقب تا پیگیری گزارش هر مراجعه.
          </p>
          <a className="primary-link" href="#services">آشنایی با خدمات</a>
        </div>
        <div className="hero-panel" aria-label="پیام همراه‌یار">
          <div className="panel-orbit orbit-one" />
          <div className="panel-orbit orbit-two" />
          <div className="panel-content">
            <span className="panel-kicker">CARE, WITH DIGNITY</span>
            <strong>هر روز،<br />با آرامش بیشتر</strong>
            <span className="panel-caption">طراحی‌شده حول نیاز و کرامت سالمند</span>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-heading">
          <span className="eyebrow">OUR SERVICES</span>
          <h2>خدمات همراه‌یار</h2>
          <p>خدمات متناسب با نیاز سالمند، با شفافیت در فرایند و هزینه</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <span className="service-number">۰{index + ۱}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer>همراه‌یار — نسخه توسعه اولیه · شروع خدمات از مشهد</footer>
    </main>
  );
}
