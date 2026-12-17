import { CLINIC } from "@/config/clinica";

// Hero mobile convertida do index.html de modelo-link-na-bio-aura (seq 13),
// medidas exatas da referência. Só mobile (md:hidden); desktop Aura preservado.
const WHATSAPP_HREF = `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(
  "Olá! Vim pelo Instagram e quero agendar uma avaliação na Clínica Aura.",
)}`;

const btn =
  "flex h-12 items-center justify-center gap-2.5 rounded-[999px] text-sm font-medium transition active:scale-[.985]";

export function HeroMobile() {
  return (
    <header className="relative bg-white font-sans font-light text-[#111] md:hidden">
      <figure className="relative aspect-[4/4.7] overflow-hidden bg-[#f6f6f4]">
        <img
          src="/media/hero-poster.jpg"
          alt="Retrato editorial de mulher com pele luminosa e maquiagem natural"
          className="h-full w-full object-cover object-[center_22%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,.72)_0%,rgba(8,8,8,.18)_42%,transparent_62%)]"
        />
        <div className="absolute top-[18px] right-[18px] z-[2] flex items-center gap-1.5 rounded-[999px] bg-white/[.94] px-[13px] py-2 text-[13px] font-semibold text-[#111]">
          ★ 4,9 <span className="font-normal text-[#767672]">· 327 avaliações</span>
        </div>
        <figcaption className="absolute right-6 bottom-6 left-6 z-[2] text-white">
          <span className="text-[11px] font-semibold tracking-[.2em] uppercase opacity-85">
            Estética Facial · Jardins, São Paulo
          </span>
          <h1 className="mt-2.5 mb-2 text-[clamp(38px,11vw,48px)] leading-[1.05] font-light tracking-[-.01em]">
            Clínica Aura
          </h1>
          <p className="max-w-[30ch] text-[15px] leading-[1.55] opacity-[.92]">
            Harmonização facial e qualidade da pele com resultado natural, sem exageros.
          </p>
        </figcaption>
      </figure>

      <div className="px-6 pt-5 pb-1.5">
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-[#0c0c0c] text-white hover:bg-[#262626]`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="size-[18px] flex-none"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.9-4.45 9.9-9.91C21.94 6.45 17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.4-.12-.56.13-.17.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.38-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
          </svg>
          Agendar avaliação no WhatsApp
        </a>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <a
            href="#localizacao"
            className={`${btn} border border-[#e6e6e1] bg-white text-[#111] hover:border-[#c9c9c3]`}
          >
            Como chegar
          </a>
          <a
            href="#procedimentos"
            className={`${btn} border border-[#e6e6e1] bg-white text-[#111] hover:border-[#c9c9c3]`}
          >
            Ver tratamentos
          </a>
        </div>
        <p className="flex items-center justify-center gap-2 pt-3.5 pb-1 text-[13px] text-[#767672]">
          <span
            aria-hidden="true"
            className="size-[7px] rounded-full bg-[#1f9d55] shadow-[0_0_0_4px_rgba(31,157,85,.15)]"
          />
          Aberto agora · seg a sex, 9h às 19h
        </p>
      </div>

      <div
        aria-label="Números da clínica"
        className="grid grid-cols-3 px-6 pt-[22px] pb-[30px] text-center"
      >
        {[
          ["+8 anos", "de experiência"],
          ["+4.500", "pacientes atendidas"],
          ["4,9 ★", "avaliação no Google"],
        ].map(([strong, span], i) => (
          <div key={strong} className={i > 0 ? "border-l border-[#e6e6e1]" : undefined}>
            <strong className="block text-[22px] leading-normal font-light tracking-[-.01em] text-[#111]">
              {strong}
            </strong>
            <span className="mt-[3px] block text-xs leading-[1.4] text-[#767672]">{span}</span>
          </div>
        ))}
      </div>
    </header>
  );
}
