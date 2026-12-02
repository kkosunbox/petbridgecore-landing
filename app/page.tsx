import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { HeroMotion } from "./hero-motion";
import { ScrollReveal } from "./scroll-reveal";
import { company, services, site } from "./site";
import { StructuredData } from "./structured-data";

const servicePhotos = [
  { area: "dog", service: "kkosunbox", image: "/images/kkosunbox-dog.webp" },
  { area: "snack", service: "kkosunbox", image: "/images/kkosunbox.webp" },
  { area: "box", service: "kkosunbox", image: "/images/kkosunbox-package.webp" },
  { area: "app", service: "woonpick", image: "/images/woonpick.webp" },
  { area: "mascot", service: "woonpick", image: "/images/woonpick-mascot.webp" },
  { area: "widget", service: "woonpick", image: "/images/woonpick-widget.webp" },
] as const;

const principles = [
  {
    title: "사용자에게서 시작합니다",
    description:
      "누가 어떤 상황에서 서비스를 쓰는지 살핍니다. 만들고 싶은 기능보다 먼저, 사용자가 해결하려는 문제를 분명히 합니다.",
  },
  {
    title: "처음부터 쉽게 쓸 수 있게 합니다",
    description:
      "어디서 시작하고 다음에 무엇을 해야 하는지 한눈에 알 수 있게 설계합니다. 필요한 정보는 결정을 내리는 순간에 보여줍니다.",
  },
  {
    title: "쓰이는 모습을 보고 다듬습니다",
    description:
      "출시 후에도 사용 흐름을 살피고 의견을 듣습니다. 반복해서 불편을 만드는 부분부터 고치고, 실제로 나아졌는지 확인합니다.",
  },
] as const;

function SplitWords({ text, offset = 0 }: { text: string; offset?: number }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="w"><span style={{ "--i": index + offset } as CSSProperties}>{word}</span></span>
    </Fragment>
  ));
}

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label={`${site.name} 홈`}>
      {site.name}
    </a>
  );
}

export default function Home() {
  return (
    <div id="top">
      <StructuredData />
      <ScrollReveal />
      <HeroMotion />
      <a className="skip-link" href="#main">본문 바로가기</a>
      <header className="site-header content-shell">
        <Wordmark />
        <nav className="site-nav" aria-label="주 메뉴">
          <a href="#about">회사 소개</a>
          <a href="#services">서비스</a>
        </nav>
        <a className="nav-contact" href="#contact">문의</a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="intro-title">
          <Image
            className="hero-image"
            src="/images/hero-together.webp"
            alt=""
            fill
            preload
            fetchPriority="high"
          />
          <div className="hero-copy">
            <p className="eyebrow">{site.koreanName}</p>
            <h1 id="intro-title" lang="en">
              <span className="line"><SplitWords text="More joy in" /></span>{" "}
              <span className="line"><SplitWords text="the everyday." offset={3} /></span>
            </h1>
            <p className="hero-description">매일 다시 찾고 싶은 경험을 만듭니다.</p>
            <a className="hero-link" href="#services">서비스 둘러보기</a>
          </div>
          <div className="hero-scroll" aria-hidden="true"><span lang="en">Scroll</span></div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-inner content-shell">
            <h2 className="section-title" id="about-title" lang="en" data-reveal>About us</h2>
            <div className="about-text" data-reveal>
              <p className="about-lead">펫브릿지코어는 반려생활과 데일리 콘텐츠 분야에서 서비스를 기획하고 운영합니다.</p>
              <p className="about-copy">반려견에게 어떤 간식을 줄지, 오늘 하루를 어떻게 바라볼지처럼 일상에서 자주 마주치는 질문에서 출발합니다. 각자의 상황에 맞는 답을 쉽게 찾을 수 있도록 서비스를 만듭니다.</p>
            </div>
            <div className="about-image" data-reveal>
              <Image src="/images/about-studio.webp" alt="" fill />
            </div>
          </div>
        </section>

        <section className="services content-shell" id="services" aria-labelledby="services-title">
          <h2 className="section-title" id="services-title" lang="en" data-reveal>Our services</h2>
          <div className="service-gallery">
            {servicePhotos.map((photo) => {
              const service = services[photo.service];

              return (
                <a
                  className={`service-tile service-tile-${photo.area}`}
                  key={photo.area}
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${service.name} 바로가기 (새 탭)`}
                  data-reveal
                >
                  <Image
                    src={photo.image}
                    alt=""
                    fill
                  />
                  <span className="service-visit" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </section>

        <section className="principles" aria-labelledby="principles-title">
          <div className="principles-inner content-shell">
            <h2 className="section-title" id="principles-title" lang="en" data-reveal>How we build</h2>
            <ul className="principle-list" role="list">
              {principles.map((principle) => (
                <li key={principle.title} data-reveal>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-inner content-shell" data-reveal>
            <h2 className="section-title" id="contact-title" lang="en">Get in touch</h2>
            <p>서비스에 궁금한 점이 있거나 협업을 제안하고 싶다면 이메일로 연락해 주세요.</p>
            <a className="contact-link" href={`mailto:${company.email}`}>{company.email}</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner content-shell">
          <div className="footer-top">
            <Wordmark />
            <nav className="footer-social" aria-label="공식 소셜 채널">
              {Object.values(services).map((service) => (
                <div className="footer-social-group" key={service.name}>
                  <p className="footer-social-brand">{service.name}</p>
                  <ul className="footer-social-links" role="list">
                    {service.socialLinks.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          aria-label={`${service.name} ${link.label}`}
                          title={`${service.name} ${link.label}`}
                        >
                          <span
                            className={`social-icon social-icon-${link.platform}`}
                            style={{ maskImage: `url(${link.icon})` }}
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
          <details className="company-details" lang="en">
            <summary>Business information<span className="company-toggle" aria-hidden="true" /></summary>
            <dl className="company-details-body">
              <div><dt>Company</dt><dd>{company.legalName}</dd></div>
              <div><dt>CEO</dt><dd>{company.ceo}</dd></div>
              <div><dt>Business registration number</dt><dd>{company.registrationNumber}</dd></div>
              <div className="company-address">
                <dt>Address</dt>
                <dd><address>{Object.values(company.address).join(", ")}</address></dd>
              </div>
              <div><dt>Phone</dt><dd><a href={company.phoneHref}>{company.phone}</a></dd></div>
            </dl>
          </details>
          <p className="copyright" lang="en">© {company.legalName}</p>
        </div>
      </footer>
    </div>
  );
}
