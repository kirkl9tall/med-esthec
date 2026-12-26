"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import AppointmentForm from "@/components/AppointmentForm";
import { BookingButton, ButtonLink, Card, Faq, Leaf, PhoneLink, Price, RingPhoto, RoundPhoto, Wrap } from "@/components/ui";
import { EMAIL, type Lang } from "@/lib/site";
import { HOME, PHOTOS } from "./home-content";
import s from "./home.module.css";

export default function Home() {
  const [lang, setLang] = useState<Lang>("de");
  const t = HOME[lang];

  // The FAQ part is built from the same list that visitors see.
  const homepageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": "https://www.med-esthec.ch/#clinic",
        "name": "MedEsthec Zürich — Praxis für Ästhetische Medizin",
        "url": "https://www.med-esthec.ch",
        "telephone": "+41442440990",
        "email": "info@med-esthec.ch",
        "medicalSpecialty": "Aesthetic Medicine",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Seefeldstrasse 187",
          "addressLocality": "Zürich",
          "postalCode": "8008",
          "addressCountry": "CH"
        },
        "founder": {
          "@type": "Physician",
          "name": "Dipl. Arzt Awad Abuawad",
          "jobTitle": "Praxisleitung & Allgemeinmedizin FMH"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.med-esthec.ch/#faq",
        "mainEntity": t.faq.items.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a
          }
        }))
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }}
      />

      <NavBar lang={lang} setLang={setLang} />

      <main className={s.home}>
        <section className={s.hero}>
          <Wrap className={s.heroGrid}>
            <div>
              <h1>{t.hero.title}</h1>
              <p>{t.hero.text}</p>
              <div className={s.actions}>
                <BookingButton>{t.hero.book}</BookingButton>
                <ButtonLink href="/behandlungen" variant="alt">{t.hero.all}</ButtonLink>
              </div>
            </div>
            <RingPhoto className={s.photo} src="/img-1.webp" alt="" width={1100} height={1280} priority
              sizes="(max-width: 900px) 76vw, 482px" />
          </Wrap>
          <dl className={s.stats}>
            {t.stats.map((stat) => (
              <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
            ))}
          </dl>
        </section>

        <section className={s.section} id="behandlungen">
          <Wrap>
            <h2 className={s.center}>{t.treatments.title}</h2>
            <ul className={s.treatments}>
              {t.treatments.items.map((item) => (
                <li key={item.slug}>
                  <Link href={`/behandlungen/${item.slug}`}>
                    {/* sizes: wider than the circle, because the sides of the photo are cropped */}
                    <RoundPhoto {...PHOTOS[item.slug]} alt="" sizes="(max-width: 560px) 164px, 470px" />
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                    <Price>{item.price}</Price>
                  </Link>
                </li>
              ))}
            </ul>
            <div className={s.more}><ButtonLink href="/behandlungen" variant="alt">{t.treatments.more}</ButtonLink></div>
          </Wrap>
        </section>

        <section className={`${s.section} ${s.deepTitle} ${s.about}`} id="ueber-uns">
          <Leaf className={s.aboutLeaf} />
          <Wrap className={s.aboutGrid}>
            <Image src="/doc2.webp" alt={t.about.photoAlt} width={1254} height={1254}
              sizes="(max-width: 900px) 108vw, 660px" />
            <div>
              <h2>{t.about.title}</h2>
              {t.about.text.map((text) => <p key={text}>{text}</p>)}
              <p className={s.sign}>{t.about.name}<small>{t.about.role}</small></p>
            </div>
          </Wrap>
        </section>

        <section className={`${s.section} ${s.deepTitle}`}>
          <Wrap>
            <h2>{t.why.title}</h2>
            <div className={s.columns}>
              <div>
                <p className={s.lead}>{t.why.lead}</p>
                <p>{t.why.left}</p>
              </div>
              <div>{t.why.right.map((text) => <p key={text}>{text}</p>)}</div>
            </div>
            <blockquote className={s.quote}>{t.why.quote}</blockquote>
            <h3 className={s.pillarsTitle}>{t.why.pillarsTitle}</h3>
            <div className={s.pillars}>
              {t.why.pillars.map((pillar) => (
                <Card as="article" key={pillar.href} className={s.pillar}>
                  <p className={s.label}>{pillar.label}</p>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.text}</p>
                  <Link href={pillar.href}>{pillar.link}</Link>
                </Card>
              ))}
            </div>
          </Wrap>
        </section>

        <section className={`${s.section} ${s.stepsSection}`} id="ablauf">
          <Wrap>
            <h2 className={s.center}>{t.steps.title}</h2>
            <ol className={s.steps}>
              {t.steps.items.map((step, i) => (
                <li key={step.title}>
                  <span className={s.number} aria-hidden="true">{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </Wrap>
        </section>

        <section className={`${s.section} ${s.places}`}>
          <Leaf className={s.placesLeaf} />
          <Wrap>
            <h2>{t.places.title}</h2>
            <div className={s.placesGrid}>
              <div className={s.addresses}>
                {t.places.items.map((place) => (
                  <article key={place.street}>
                    <h3>{place.street}</h3>
                    <p className={s.area}>{place.area}</p>
                    <p>{place.text}</p>
                    <a href={place.map} target="_blank" rel="noopener noreferrer"
                      aria-label={`${t.places.route}: ${place.street}`}>{t.places.route}</a>
                  </article>
                ))}
              </div>
              <Card tone="white">
                <h3>{t.places.hoursTitle}</h3>
                <dl className={s.hours}>
                  {t.places.hours.map(({ day, times }) => (
                    <div key={day}><dt>{day}</dt><dd>{times.map((time) => <span key={time}>{time}</span>)}</dd></div>
                  ))}
                  <div><dt>{t.places.phone}</dt><dd><PhoneLink /></dd></div>
                  <div><dt>{t.places.email}</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
                </dl>
                <BookingButton full>{t.places.book}</BookingButton>
              </Card>
            </div>
          </Wrap>
        </section>

        <section className={s.section} id="faq">
          <Wrap className={s.narrow}>
            <h2>{t.faq.title}</h2>
            <Faq items={t.faq.items} className={s.faq} />
          </Wrap>
        </section>

        <section className={`${s.section} ${s.deepTitle} ${s.contact}`} id="kontakt">
          <Wrap className={s.contactGrid}>
            <div>
              <h2>{t.contact.title}</h2>
              <p>{t.contact.text}</p>
              <PhoneLink className={s.phone} />
            </div>
            <AppointmentForm lang={lang} treatments={t.treatments.items.map((item) => item.name)} />
          </Wrap>
        </section>

        <section className={s.section}>
          <Wrap>
            <h2 className={s.center}>{t.reasons.title}</h2>
            <ul className={s.reasons}>
              {t.reasons.items.map((reason) => (
                <li key={reason.title}><h3>{reason.title}</h3><p>{reason.text}</p></li>
              ))}
            </ul>
          </Wrap>
        </section>
      </main>

      <Footer lang={lang} />
    </>
  );
}
