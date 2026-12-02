import Image from 'next/image';
import { IntroReveal } from '@/components/IntroReveal';
import { PageMotion } from '@/components/PageMotion';
import { ServicesShowcase } from '@/components/ServicesShowcase';
import { heroImage } from '@/data/hero-image';

const work = [
  {
    title: 'Open country',
    category: 'LANDSCAPE',
    year: '2025',
    src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=88',
    alt: 'Still mountain lake surrounded by alpine peaks',
  },
  {
    title: 'A quieter light',
    category: 'NATURE',
    year: '2025',
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=88',
    alt: 'Sunlit countryside beneath an expansive sky',
  },
  {
    title: 'Between places',
    category: 'TRAVEL',
    year: '2024',
    src: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=88',
    alt: 'Rolling green hills in late afternoon light',
  },
  {
    title: 'Wild refuge',
    category: 'WILDLIFE',
    year: '2024',
    src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1800&q=88',
    alt: 'Deer standing among trees in a quiet woodland',
  },
];

export default function Home() {
  return (
    <>
      <IntroReveal />
      <main className="pt-home ca-home">
        <PageMotion />
        <section className="ca-hero" aria-labelledby="hero-title">
          <div className="ca-hero-top">
            <span>CASCADE ART · PHOTOGRAPHY</span>
            <span>INDEPENDENT PHOTOGRAPHER · 2025</span>
          </div>
          <div className="ca-hero-copy">
            <span className="ca-eyebrow">A LITTLE MORE PRESENCE. A LOT MORE FEELING.</span>
            <h1 id="hero-title">Find your<br />kind of <em>light.</em></h1>
            <div className="ca-hero-note">
              <p>Photographs for the moments, people and places you want to keep close.</p>
              <a className="ca-round-link" href="#work" aria-label="Scroll to selected work">↓</a>
            </div>
          </div>
          <div className="ca-hero-image">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="100vw"
            />
            <span className="ca-image-caption">A MOMENT, HELD STILL <i>↗</i></span>
          </div>
          <div className="ca-hero-foot">
            <span>PEOPLE · PLACES · STORIES</span>
            <span>AVAILABLE FOR SELECT PROJECTS</span>
          </div>
        </section>

        <section className="ca-statement" aria-label="About the photography">
          <div className="ca-section-marker"><span>01</span> THE WAY I SEE IT</div>
          <p>Not just how it <em>looked.</em><br />How it <strong>felt.</strong></p>
          <div className="ca-statement-aside">
            <span>PEOPLE · PLACES · THE IN-BETWEEN</span>
            <p>Honest photographs, made with care and a little room for the unexpected.</p>
          </div>
        </section>

        <div className="ca-marquee" aria-label="Portraits, places, stories and celebrations">
          <div className="ca-marquee-track" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index}>PORTRAITS <i>✳</i> PLACES <i>✳</i> STORIES <i>✳</i> CELEBRATIONS <i>✳</i></span>
            ))}
          </div>
        </div>

        <section className="ca-work" id="work">
          <div className="ca-section-heading">
            <div>
              <div className="ca-section-marker"><span>02</span> A FEW FAVOURITES</div>
              <h2>Frames with<br /><em>feeling.</em></h2>
            </div>
            <a
              href="https://www.facebook.com/cascadeartphotography"
              target="_blank"
              rel="noreferrer"
              className="ca-text-link"
            >
              Follow the latest work <span>↗</span>
            </a>
          </div>
          <div className="ca-work-grid">
            {work.map((item, index) => (
              <article className={`ca-work-card ca-work-card-${index + 1}`} key={item.title}>
                <a
                  href="https://www.facebook.com/cascadeartphotography"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${item.title} on Facebook`}
                >
                  <div className="ca-work-image">
                    <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
                    <span className="ca-work-open" aria-hidden="true">↗</span>
                  </div>
                  <div className="ca-work-meta">
                    <span>{item.category} / {item.year}</span>
                    <h3>{item.title}</h3>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <ServicesShowcase />

        <section className="ca-about" id="about">
          <div className="ca-about-image">
            <Image
              src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=88"
              alt="Golden evening light falling over an open field"
              fill
              sizes="(max-width: 760px) 100vw, 58vw"
            />
            <span>THE QUIET MOMENTS OFTEN SAY THE MOST.</span>
          </div>
          <div className="ca-about-copy">
            <div className="ca-section-marker"><span>04</span> BEHIND THE CAMERA</div>
            <h2>Make room<br />for the <em>moment.</em></h2>
            <p>
              Cascade Art is an independent photography portfolio centered on light, place and
              the little details that stay with you.
            </p>
            <p>Have an idea in mind? Let’s start with a conversation.</p>
            <a className="ca-text-link" href="#contact">A note to Cascade Art <span>↗</span></a>
          </div>
        </section>

        <section className="ca-contact" id="contact">
          <div className="ca-section-marker"><span>05</span> YOUR STORY, NEXT</div>
          <p className="ca-contact-overline">HAVE SOMETHING GOOD IN MIND?</p>
          <h2>Let’s make it<br /><em>mean something.</em></h2>
          <a
            href="https://www.facebook.com/cascadeartphotography"
            target="_blank"
            rel="noreferrer"
            className="ca-contact-button"
          >
            Start a conversation <span>↗</span>
          </a>
          <div className="ca-contact-bottom">
            <span>PORTRAITS · EVENTS · PLACES</span>
            <span>CASCADE ART PHOTOGRAPHY</span>
          </div>
        </section>
      </main>
    </>
  );
}
