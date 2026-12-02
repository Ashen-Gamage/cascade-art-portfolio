'use client';

import Image from 'next/image';
import { useState } from 'react';

const services = [
  {
    title: 'Portraits',
    tag: 'FOR PEOPLE & FAMILIES',
    description:
      'An easygoing session for the people you love and the person you are right now. Natural direction, honest expressions, and room to just be.',
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=88',
    alt: 'Natural, relaxed portrait in soft outdoor light',
  },
  {
    title: 'Events',
    tag: 'FOR THE DAYS THAT FLY BY',
    description:
      'Thoughtful coverage of the big moments and the little ones happening around them, so you can be present while the story unfolds.',
    src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=88',
    alt: 'Friends gathered together to celebrate an event',
  },
  {
    title: 'Places & stories',
    tag: 'FOR YOUR NEXT CHAPTER',
    description:
      'Images shaped by atmosphere, detail and a sense of discovery, bringing a place or idea into focus with its own point of view.',
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=88',
    alt: 'Mountain landscape framed by dramatic clouds',
  },
];

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const service = services[active];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    setActive((current) => (current + direction + services.length) % services.length);
  };

  return (
    <section className="ca-services" id="services" aria-labelledby="services-title">
      <div className="ca-services-heading">
        <div className="ca-section-marker"><span>03</span> WHAT I PHOTOGRAPH</div>
        <h2 id="services-title">Good stories<br />take <em>many forms.</em></h2>
        <p>Choose a starting point. We’ll shape the rest together.</p>
      </div>
      <div className="ca-service-experience">
        <div className="ca-service-tabs" role="tablist" aria-label="Photography services" onKeyDown={handleKeyDown}>
          {services.map((item, index) => (
            <button
              id={`service-tab-${index}`}
              key={item.title}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls="service-panel"
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <span>0{index + 1}</span>
              <span>{item.title}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <div
          className="ca-service-panel"
          id="service-panel"
          role="tabpanel"
          aria-labelledby={`service-tab-${active}`}
          key={service.title}
        >
          <div className="ca-service-image">
            <Image src={service.src} alt={service.alt} fill sizes="(max-width: 760px) 100vw, 42vw" />
          </div>
          <div className="ca-service-copy">
            <span>{service.tag}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="#contact" aria-label={`Ask about ${service.title}`}>Let’s talk <i>↗</i></a>
          </div>
        </div>
      </div>
    </section>
  );
}
