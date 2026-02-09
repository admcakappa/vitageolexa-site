"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const serviceBgImages = [
  "/carousel-1-exam.jpg",
  "/carousel-2-industrial.jpg",
  "/carousel-3-consult.jpg",
  "/carousel-4-ambulance.jpg",
  "/carousel-5-lab.jpg",
];

export default function Home() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollDistance, setScrollDistance] = useState(0);

  // Duplicamos (5 + 5) pra loop infinito
  const loopImages = useMemo(
    () => [...serviceBgImages, ...serviceBgImages],
    []
  );

  // Medir em PX a largura EXATA do primeiro bloco (as 5 imagens)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const measure = () => {
      // O track tem 10 slides (5 repetidos). Distância correta = metade do scrollWidth.
      const total = el.scrollWidth;
      const half = Math.floor(total / 2);
      setScrollDistance(half);
    };

    // 1) medir logo
    measure();

    // 2) medir após carregamento de imagens (fallback)
    const t = window.setTimeout(measure, 300);

    // 3) re-medida ao redimensionar
    const onResize = () => measure();
    window.addEventListener("resize", onResize);

    // 4) ResizeObserver pra garantir em qualquer mudança
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#0B1220] text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1220]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#inicio" className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-white/10 bg-white/5">
              <Image
                src="/logo.png"
                alt="VitaGeoLexa"
                fill
                className="object-contain p-1"
                priority
              />
            </div>

            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide text-white">
                VitaGeoLexa S.R.L.
              </div>
              <div className="text-xs text-white/70">
                Medicina Laboral &amp; Salud Ocupacional
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
            <a className="hover:text-white" href="#inicio">Inicio</a>
            <a className="hover:text-white" href="#servicios">Servicios</a>
            <a className="hover:text-white" href="#diferenciales">Diferenciales</a>
            <a className="hover:text-white" href="#equipo-directivo">Equipo Directivo</a>
            <a className="hover:text-white" href="#contacto">Contacto</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/543804201470"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              WhatsApp
            </a>

            <a
              href="#contacto"
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0B1220] hover:bg-white/90"
            >
              Solicitar propuesta
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-sky-300/10 blur-3xl" />
          <div className="absolute -bottom-52 right-[-120px] h-[680px] w-[680px] rounded-full bg-indigo-400/12 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_52%)]" />
        </div>

        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                <span className="h-2 w-2 rounded-full bg-sky-200" />
                Neuquén, Argentina · Cobertura empresarial
              </div>

              <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
                Medicina Laboral <span className="text-sky-200">&amp;</span>{" "}
                Salud Ocupacional con enfoque{" "}
                <span className="text-sky-200">ejecutivo</span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-white/75 md:text-lg">
                Soluciones estratégicas para empresas y estructuras multisectoriales:
                prevención, cumplimiento normativo, reducción de contingencias y control operativo.
              </p>

              <ul className="mt-6 space-y-2 text-sm text-white/80">
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-200" />
                  Exámenes ocupacionales: ingreso, periódicos, cambios, reintegro y egreso
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-200" />
                  Controles toxicológicos y alcoholimetría
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-200" />
                  Servicio de ambulancia disponible para asistencia y cobertura operativa
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#servicios"
                  className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0B1220] hover:bg-white/90"
                >
                  Ver servicios
                </a>

                <a
                  href="https://wa.me/543804201470"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:bg-white/10"
                >
                  WhatsApp: +54 380 4201470
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/6 p-4 shadow-2xl">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src="/hero.jpg"
                  alt="Salud ocupacional"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Alinhamento horizontal (ok) */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-white">24/7</div>
                  <div className="text-xs text-white/70">Disponibilidad operativa</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-white">Normativo</div>
                  <div className="text-xs text-white/70">Enfoque compliance</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-white">Preventivo</div>
                  <div className="text-xs text-white/70">Gestión de riesgos</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm font-semibold text-white">
                Respuesta ágil · Comunicación directa · Rigor técnico
              </div>
              <div className="mt-1 text-xs text-white/70">
                Preparados para requerimientos específicos según pliego / lista de exigencias del contratante.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS (carrossel de fundo) */}
      <section id="servicios" className="relative overflow-hidden border-t border-white/10 bg-[#0E172A]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.28]">
          <div className="services-carousel">
            <div
              ref={trackRef}
              className="services-carousel__track"
              style={
                { ["--scroll-distance" as any]: scrollDistance } as React.CSSProperties
              }
            >
              {loopImages.map((src, i) => (
                <div key={`bg-${i}`} className="services-carousel__slide">
                  <img
                    src={src}
                    alt=""
                    className="services-carousel__img"
                    loading="lazy"
                    onLoad={() => {
                      // re-mede ao carregar imagens
                      const el = trackRef.current;
                      if (!el) return;
                      const half = Math.floor(el.scrollWidth / 2);
                      setScrollDistance(half);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-[#0E172A]/85 via-[#0E172A]/70 to-[#0E172A]/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="text-3xl font-bold">Servicios</h2>
          <p className="mt-2 max-w-3xl text-white/70">
            Cobertura integral en Medicina Laboral y Salud Ocupacional, adaptada a la estructura y exigencias del contratante.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Exámenes ocupacionales", "Ingreso, periódicos, cambio de función, reintegro y egreso."],
              ["Aptitud y criterios médicos", "Evaluación clínica y documentación según requerimientos del cliente."],
              ["Gestión de ausentismo", "Seguimiento y soporte para disminuir impacto operativo."],
              ["Controles toxicológicos", "Implementación de controles según políticas internas del contratante."],
              ["Alcoholimetría", "Procedimientos de control y reportes operativos cuando sea requerido."],
              ["Servicio de ambulancia", "Servicio de ambulancia disponible para asistencia y cobertura operativa."],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="rounded-2xl border border-white/15 bg-white/10 p-6 shadow-xl backdrop-blur-md"
              >
                <div className="text-lg font-semibold">{title}</div>
                <div className="mt-2 text-sm text-white/75">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIALES */}
      <section id="diferenciales" className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="text-3xl font-bold">Diferenciales</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              ["Enfoque ejecutivo y médico-legal", "Prevención y reducción de contingencias con trazabilidad y criterios claros."],
              ["Proximidad institucional", "Comunicación directa con dirección y respuesta ágil para decisiones operativas."],
              ["Adaptabilidad al contratante", "Nos ajustamos a la lista de exigencias y alcance requerido."],
              ["Confidencialidad y cumplimiento", "Procesos orientados a compliance y resguardo de documentación."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="text-base font-semibold">{t}</div>
                <div className="mt-2 text-sm text-white/70">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPO DIRECTIVO */}
      <section id="equipo-directivo" className="border-t border-white/10 bg-[#0E172A]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="text-3xl font-bold">Equipo Directivo</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-lg font-semibold">Dr. Jonath Bueno Carvalho</div>
              <div className="mt-1 text-sm text-sky-200">Director Médico · Responsable Técnico</div>
              <div className="mt-3 text-sm text-white/70">
                Supervisión médica, criterios técnicos y cumplimiento normativo en salud ocupacional.
              </div>
              <div className="mt-4 text-sm">
                <span className="text-white/60">Email:</span>{" "}
                <a className="text-white underline" href="mailto:director.medico@vitageolexa.com">
                  director.medico@vitageolexa.com
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-lg font-semibold">Dr. Celso Verdiani</div>
              <div className="mt-1 text-sm text-sky-200">Director Ejecutivo · Medicina Laboral</div>
              <div className="mt-3 text-sm text-white/70">
                Gestión institucional, coordinación operativa y planificación estratégica de servicios.
              </div>
              <div className="mt-4 text-sm">
                <span className="text-white/60">Email:</span>{" "}
                <a className="text-white underline" href="mailto:director.ejecutivo@vitageolexa.com">
                  director.ejecutivo@vitageolexa.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid items-start gap-10 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="relative h-[120px] w-full">
                <Image
                  src="/logo-full.png"
                  alt="VitaGeoLexa S.R.L."
                  fill
                  className="object-contain"
                />
              </div>

              <div className="mt-4 text-sm text-white/70">
                Medicina Laboral &amp; Salud Ocupacional · Neuquén, Argentina
              </div>
            </div>

            <div className="text-right">
              <h2 className="text-3xl font-bold">Contacto</h2>
              <p className="mt-2 text-white/70">
                Solicite alcance y propuesta. Respondemos con rapidez.
              </p>

              <div className="mt-8 space-y-3 text-sm text-white/80">
                <div>
                  <span className="text-white/60">Dirección:</span>{" "}
                  Calle Antártida Argentina 79, Centro — Neuquén Capital, Provincia del Neuquén
                </div>
                <div>
                  <span className="text-white/60">WhatsApp:</span>{" "}
                  <a
                    className="text-white underline"
                    href="https://wa.me/543804201470"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +54 380 4201470
                  </a>
                </div>
                <div>
                  <span className="text-white/60">Email:</span>{" "}
                  <a className="text-white underline" href="mailto:contacto@vitageolexa.com">
                    contacto@vitageolexa.com
                  </a>
                </div>
                <div>
                  <span className="text-white/60">Web:</span>{" "}
                  <a
                    className="text-white underline"
                    href="https://www.vitageolexa.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.vitageolexa.com
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-end gap-3">
                <a
                  href="https://wa.me/543804201470"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0B1220] hover:bg-white/90"
                >
                  Escribir por WhatsApp
                </a>
                <a
                  href="mailto:contacto@vitageolexa.com"
                  className="rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:bg-white/10"
                >
                  Enviar email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0E172A]">
        <div className="mx-auto max-w-6xl px-6 py-8 text-xs text-white/60">
          © 2026 VitaGeoLexa S.R.L. · Neuquén, Argentina
        </div>
      </footer>
    </main>
  );
}
