import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useRef, useState } from "react";

import consultorio from "@/assets/clinica-consultorio.jpg.asset.json";
import equipa from "@/assets/clinica-equipa.jpg.asset.json";
import ortodontia from "@/assets/clinica-ortodontia.jpg.asset.json";
import recepcao from "@/assets/clinica-recepcao.jpg.asset.json";
import heroImg from "@/assets/hero-patient.jpg";
import smileImg from "@/assets/smile-closeup.jpg";
import teamPortrait1 from "@/assets/team-portrait-1.jpg";
import teamPortrait2 from "@/assets/team-portrait-2.jpg";
import teamPortrait3 from "@/assets/team-portrait-3.jpg";
import teamPortrait4 from "@/assets/team-portrait-4.jpg";
import roomImg from "@/assets/treatment-room.jpg";
import { BookingForm } from "@/components/site/BookingForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CLINIC, SERVICES, whatsappUrl } from "@/lib/clinic";

const TITLE = "Sorriso Bonito — Consultório Dentário Especializado em Tete";
const DESCRIPTION =
  "Dentistas especializados em Tete: ortodontia, implantes e prótese. Marque a sua consulta pelo WhatsApp 86 41 41 111.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#clinica", label: "Clínica" },
  { href: "#equipa", label: "Equipa" },
  { href: "#contacto", label: "Contacto" },
] as const;

const HERO_TAGS = ["Qualidade", "Experiência", "Família", "Tecnologia"] as const;

const HIGHLIGHTS = [
  { title: "Ortodontia", text: "Aparelhos para alinhar os dentes e corrigir a mordida." },
  { title: "Implantes", text: "Reposição de dentes perdidos com resultado natural." },
  { title: "Prótese", text: "Soluções à medida para mastigar e sorrir com conforto." },
] as const;

const GALLERY = [
  { src: recepcao.url, alt: "Sala de espera do consultório Sorriso Bonito", label: "Receção" },
  { src: consultorio.url, alt: "Consultório com cadeira dentária", label: "Consultório" },
  { src: equipa.url, alt: "Equipa do Sorriso Bonito durante um atendimento", label: "Atendimento" },
  { src: ortodontia.url, alt: "Sorriso com aparelho ortodôntico", label: "Ortodontia" },
] as const;

// Demo placeholders: replace with the clinic's real dentists.
const TEAM = [
  { name: "Dr(a). Nome do Dentista", role: "Ortodontia", image: teamPortrait1 },
  { name: "Dr(a). Nome do Dentista", role: "Implantologia", image: teamPortrait2 },
  { name: "Dr(a). Nome do Dentista", role: "Prótese Dentária", image: teamPortrait3 },
  { name: "Dr(a). Nome do Dentista", role: "Medicina Dentária Geral", image: teamPortrait4 },
] as const;

const FAQ = [
  {
    q: "Como posso marcar uma consulta?",
    a: "Pode preencher o formulário desta página ou enviar mensagem pelo WhatsApp +258 86 41 41 111.",
  },
  {
    q: "Que tratamentos oferecem?",
    a: "Ortodontia, implantes dentários, prótese e outros cuidados de medicina dentária. Fale connosco para saber mais sobre o seu caso.",
  },
  {
    q: "Onde fica o consultório?",
    a: "Estamos em Tete, Moçambique. Envie-nos mensagem pelo WhatsApp para receber a localização exacta.",
  },
  {
    q: "Preciso de avaliação antes de colocar aparelho?",
    a: "Sim. Na consulta de avaliação o dentista examina a sua boca e explica o plano de tratamento indicado.",
  },
  {
    q: "Quanto custa um tratamento?",
    a: "O valor depende do tratamento indicado após a avaliação. Contacte-nos pelo WhatsApp para mais informações.",
  },
  {
    q: "Posso tirar dúvidas antes da consulta?",
    a: "Claro. Escreva-nos pelo WhatsApp ou pelo Instagram @sorrisobonito25.",
  },
] as const;

const BOOK_MESSAGE = "Olá! Gostaria de marcar uma consulta no Sorriso Bonito.";

function ToothMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3C6 3 2.5 7.4 2.5 13c0 4.1 1.5 7 2.7 10.6 1.2 3.9 1.6 8.9 3.2 12.2.9 1.9 3.4 1.9 4.2-.2 1.3-3.6 1.3-8.9 5.1-8.900h4.600c3.8 0 3.8 5.3 5.1 8.9.8 2.1 3.3 2.1 4.2.2 1.6-3.3 2-8.3 3.2-12.200C36 20 37.5 17.1 37.5 13 37.5 7.4 34 3 28 3c-3.2 0-5.2 1.9-8 1.900S15.2 3 12 3z"
      />
    </svg>
  );
}

function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <a href="#inicio" className="flex min-w-0 items-center gap-2">
      <ToothMark className="size-7 shrink-0 text-primary" />
      <span
        className={`truncate text-xl font-bold tracking-tight ${onDark ? "text-primary" : "text-foreground"}`}
      >
        {CLINIC.name}
      </span>
    </a>
  );
}

function ArrowDot() {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-forest text-forest-foreground">
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4">
        <Logo />
        <nav
          aria-label="Principal"
          className="hidden items-center gap-1 rounded-full bg-forest p-1.5 pl-6 text-forest-foreground lg:flex"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <a
            href={whatsappUrl(BOOK_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="ml-3 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Marcar consulta
          </a>
        </nav>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movel"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="flex size-11 items-center justify-center rounded-full bg-forest text-forest-foreground lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav
          id="menu-movel"
          aria-label="Menu"
          className="mx-5 mb-4 flex flex-col gap-1 rounded-[28px] bg-forest p-4 text-forest-foreground lg:hidden"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-full px-4 py-3 text-base font-medium"
            >
              {item.label}
            </a>
          ))}
          <a
            href={whatsappUrl(BOOK_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="mt-2 rounded-full bg-primary px-6 py-3 text-center text-base font-semibold text-primary-foreground"
          >
            Marcar consulta
          </a>
        </nav>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="mx-auto grid max-w-6xl gap-10 px-5 pb-10 pt-6 lg:grid-cols-2 lg:items-center lg:pt-10">
      <div>
        <h1 className="text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl">
          O seu melhor sorriso começa{" "}
          <span className="whitespace-nowrap">
            aqui.
            <img
              src={smileImg}
              alt=""
              width={2160}
              height={720}
              className="ml-2 inline-block h-9 w-24 rounded-full object-cover align-middle sm:h-12 sm:w-32"
            />
          </span>
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
          No Sorriso Bonito, dentistas especializados em Tete cuidam do seu sorriso com ortodontia,
          implantes, prótese e muito mais.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 rounded-full bg-primary py-1.5 pl-6 pr-1.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Marcar consulta
            <ArrowDot />
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline underline-offset-4"
          >
            Saber mais
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <a
          href={CLINIC.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-3 text-sm text-foreground"
        >
          Siga-nos no Instagram
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 font-semibold shadow-soft">
            <Instagram className="size-4 text-emerald-deep" aria-hidden="true" />
            {CLINIC.instagramHandle}
          </span>
        </a>
      </div>

      <div className="relative overflow-hidden rounded-[32px] bg-forest">
        <img
          src={heroImg}
          alt="Paciente a sorrir durante uma consulta dentária"
          width={1152}
          height={1440}
          fetchPriority="high"
          className="aspect-[4/5] w-full object-cover sm:aspect-[5/5]"
        />
        <ul className="absolute left-4 top-4 flex max-w-[70%] flex-wrap gap-2">
          {HERO_TAGS.map((tag) => (
            <li
              key={tag}
              className="flex items-center gap-2 rounded-full bg-forest/45 px-3 py-1.5 text-xs font-medium text-forest-foreground backdrop-blur-md"
            >
              <span className="size-1.5 rounded-full bg-primary" />
              {tag}
            </li>
          ))}
        </ul>
        <ToothMark className="absolute right-5 top-5 size-9 text-forest-foreground/80" />
        <div className="absolute inset-x-4 bottom-4 rounded-3xl bg-forest/55 p-5 text-forest-foreground backdrop-blur-md sm:left-auto sm:max-w-xs">
          <p className="text-base font-semibold">O seu conforto, a nossa prioridade.</p>
          <p className="mt-1 text-sm leading-relaxed text-forest-foreground/85">
            Cuidado dentário atento e personalizado, pensado para a sua tranquilidade.
          </p>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section aria-label="Especialidades" className="mx-auto max-w-6xl px-5 py-8">
      <div className="grid gap-8 rounded-[32px] bg-forest p-4 text-forest-foreground lg:grid-cols-[1.1fr_3fr] lg:items-center lg:gap-10 lg:pr-10">
        <div className="rounded-[28px] bg-primary p-7 text-primary-foreground">
          <p className="text-4xl font-bold tracking-tight">Tete</p>
          <p className="mt-2 text-xl font-semibold">Dentistas especializados</p>
          <p className="mt-3 text-sm leading-relaxed">
            Dedicados ao seu conforto e à saúde do seu sorriso.
          </p>
        </div>
        <dl className="grid gap-8 px-4 pb-6 sm:grid-cols-3 lg:px-0 lg:pb-0">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title}>
              <dt className="text-4xl font-semibold tracking-tight">{item.title}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-forest-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicos" className="scroll-mt-24 pt-8">
      <div className="bg-forest px-5 pb-28 pt-16 text-center text-forest-foreground">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Os nossos <span className="text-primary">Serviços</span>
        </h2>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-forest-muted">
          Soluções de medicina dentária para cada necessidade do seu sorriso.
        </p>
      </div>
      <ul className="mx-auto -mt-16 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, index) => (
          <li key={service.title} className="rounded-[28px] bg-card p-7 shadow-soft">
            <div className="flex items-center justify-between">
              <span className="size-2 rounded-full bg-primary" />
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                {String(index + 1).padStart(3, "0")}
              </span>
            </div>
            <h3 className="mt-8 text-xl font-semibold tracking-tight">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Gallery() {
  return (
    <section id="clinica" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
      <h2 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl">
        A nossa <span className="text-emerald-deep">Clínica</span>
      </h2>
      <p className="mx-auto mt-4 max-w-sm text-center text-sm leading-relaxed text-muted-foreground">
        Um espaço moderno e acolhedor, preparado para o receber com conforto.
      </p>
      <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {GALLERY.map((photo) => (
          <li key={photo.label} className="relative overflow-hidden rounded-[28px] bg-muted">
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              width={212}
              height={152}
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-forest/60 px-3 py-1 text-xs font-medium text-forest-foreground backdrop-blur-md">
              {photo.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Team() {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) => {
    track.current?.scrollBy({ left: direction * 280, behavior: "smooth" });
  };
  return (
    <section id="equipa" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            A nossa <span className="text-emerald-deep">Equipa</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Profissionais dedicados a oferecer cuidados dentários de qualidade num ambiente
            confortável.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Dentistas anteriores"
            className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Dentistas seguintes"
            className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none]"
      >
        {TEAM.map((member) => (
          <li
            key={member.role}
            className="w-64 shrink-0 snap-start overflow-hidden rounded-[28px] bg-primary text-primary-foreground lg:w-auto lg:flex-1"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <img
                src={member.image}
                alt={`Retrato fictício de um profissional de ${member.role}`}
                width={1152}
                height={1440}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-forest/75 px-3 py-1 text-xs font-medium text-forest-foreground backdrop-blur-md">
                Retrato fictício
              </span>
            </div>
            <div className="bg-card p-5 text-card-foreground">
              <p className="text-base font-semibold">{member.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
              <p className="mt-3 inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                Perfil de demonstração
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20">
      <h2 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl">
        Perguntas <span className="text-emerald-deep">Frequentes</span>
      </h2>
      <p className="mx-auto mt-4 max-w-sm text-center text-sm leading-relaxed text-muted-foreground">
        Se tiver outras dúvidas, fale connosco pelo WhatsApp.
      </p>
      <Accordion type="single" collapsible className="mt-10 grid gap-3 lg:grid-cols-2 lg:items-start">
        {FAQ.map((item) => (
          <AccordionItem
            key={item.q}
            value={item.q}
            className="rounded-[28px] border-0 bg-card px-5 shadow-soft"
          >
            <AccordionTrigger className="gap-4 py-3 text-base font-medium hover:no-underline [&>svg]:hidden [&[data-state=open]_.faq-dot]:rotate-90">
              {item.q}
              <span className="faq-dot flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </AccordionTrigger>
            <AccordionContent className="pr-12 text-sm leading-relaxed text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function Booking() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20">
      <div className="grid gap-4 rounded-[32px] bg-forest p-4 lg:grid-cols-2">
        <img
          src={roomImg}
          alt="Sala de tratamento dentário"
          loading="lazy"
          width={1024}
          height={1024}
          className="aspect-[4/3] w-full rounded-[28px] object-cover lg:aspect-auto lg:h-full"
        />
        <div className="p-4 sm:p-6">
          <h2 className="text-3xl font-semibold tracking-tight text-forest-foreground sm:text-4xl">
            Vamos começar a jornada do seu sorriso.
          </h2>
          <p className="mb-6 mt-3 text-sm leading-relaxed text-forest-muted">
            Preencha os seus dados e o serviço pretendido para pedir a sua marcação.
          </p>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo onDark={false} />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {CLINIC.tagline}. Dentistas especializados em Tete, dedicados ao seu melhor sorriso.
          </p>
          <a
            href={CLINIC.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram do Sorriso Bonito"
            className="mt-5 flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            <Instagram className="size-5" />
          </a>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Contacto</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a href={CLINIC.phoneHref} className="inline-flex items-center gap-2 hover:text-foreground">
                <Phone className="size-4" aria-hidden="true" />
                {CLINIC.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl(BOOK_MESSAGE)}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-foreground"
              >
                Conversar no WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4" aria-hidden="true" />
              {CLINIC.city}
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Horário</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Confirme o horário de atendimento pelo WhatsApp antes da sua visita.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Serviços</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {SERVICES.map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 {CLINIC.legalName}. Todos os direitos reservados.</p>
          <p>Site de demonstração desenvolvido por Elyraq Technologies.</p>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <p className="bg-forest px-5 py-2 text-center text-xs font-medium text-forest-foreground">
        Site de demonstração — Elyraq Technologies. Alguns conteúdos são ilustrativos.
      </p>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Services />
        <Gallery />
        <Team />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
