"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import CourseInscriptionForm from "./CourseInscriptionForm";

export interface CalendarCourse {
  id: string;
  date: string;
  title: string;
  time: string;
  city: string;
  address?: string;
  mapsLink?: string;
  seats: string;
  status?: string;
  description: string;
}

interface Props {
  courses: CalendarCourse[];
  initialYear?: number;
  initialMonth?: number;
}

const monthNames = [
  "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
  "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre",
];

const dayNames = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
const weekDays = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function buildMonth(year: number, month: number) {
  const first = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  const daysInPrev = new Date(year, month - 1, 0).getDate();
  const mondayOffset = (first.getDay() + 6) % 7;

  const cells: { day: number; inMonth: boolean; iso: string }[] = [];
  for (let i = mondayOffset - 1; i >= 0; i--) {
    cells.push({ day: daysInPrev - i, inMonth: false, iso: "" });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, inMonth: true, iso: `${year}-${pad(month)}-${pad(d)}` });
  }
  let next = 1;
  while (cells.length % 7 !== 0) {
    cells.push({ day: next++, inMonth: false, iso: "" });
  }
  return cells;
}

function formatFullDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const dayName = dayNames[(date.getDay() + 6) % 7];
  return `${dayName} ${d} ${monthNames[m - 1]} ${y}`;
}

const statusStyles: Record<string, string> = {
  Aperto: "bg-[#6B0020] text-white",
  "In esaurimento": "bg-[#F4E1B6] text-[#7A5A00]",
  "Sold out": "bg-[#1D1D1F] text-white",
};

export default function CourseCalendar({ courses, initialYear, initialMonth }: Props) {
  const now = new Date();
  const [year, setYear] = useState(initialYear ?? now.getFullYear());
  const [month, setMonth] = useState(initialMonth ?? now.getMonth() + 1);
  const [selected, setSelected] = useState<string | null>(null);
  const [inscriptionCourse, setInscriptionCourse] = useState<string | null>(null);

  const courseMap = useMemo(
    () => new Map(courses.map((c) => [c.date, c])),
    [courses],
  );
  const cells = buildMonth(year, month);
  const selectedCourse = selected ? courseMap.get(selected) : undefined;

  useEffect(() => {
    if (!selectedCourse) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCourse]);

  const goPrev = () => {
    if (month === 1) {
      setMonth(12);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };
  const goNext = () => {
    if (month === 12) {
      setMonth(1);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  return (
    <div>
      <div className="bg-white rounded-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 bg-nero-hero">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Mese precedente"
            className="text-white hover:text-[#6B0020] transition-colors"
          >
            <ChevronLeft size={24} strokeWidth={2} />
          </button>
          <p className="font-barlow font-semibold text-white text-[28px] leading-none">
            {monthNames[month - 1]} {year}
          </p>
          <button
            type="button"
            onClick={goNext}
            aria-label="Mese successivo"
            className="text-white hover:text-[#6B0020] transition-colors"
          >
            <ChevronRight size={24} strokeWidth={2} />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-7 gap-1 mb-3">
            {weekDays.map((d) => (
              <div
                key={d}
                className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73] text-center py-1"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((cell, i) => {
              const course = cell.inMonth ? courseMap.get(cell.iso) : undefined;
              const isSelected = selected === cell.iso;
              return (
                <div key={i} className="h-[48px] flex items-center justify-center">
                  <button
                    type="button"
                    disabled={!course}
                    onClick={() =>
                      course && setSelected(isSelected ? null : cell.iso)
                    }
                    className={`w-full h-full flex items-center justify-center font-barlow text-[14px] rounded-sm transition-all ${
                      !cell.inMonth
                        ? "text-[#D0D0D0]"
                        : course
                        ? `bg-[#6B0020] text-white cursor-pointer hover:bg-[#A50C25] ${
                            isSelected ? "ring-2 ring-white ring-offset-2 ring-offset-white" : ""
                          }`
                        : "text-[#1D1D1F]"
                    }`}
                  >
                    {cell.day}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-6 justify-center">
        <span className="inline-block w-3 h-3 rounded-sm bg-[#6B0020]" />
        <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
          Clicca su una data per i dettagli del corso.
        </p>
      </div>

      {selectedCourse && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center px-6 animate-fade-in"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative bg-white rounded-sm w-full max-w-[500px] p-10 animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Chiudi"
              className="absolute top-4 right-4 text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
            >
              <X size={24} strokeWidth={1.75} />
            </button>
            <div className="flex items-center gap-3 mb-2">
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                {formatFullDate(selectedCourse.date)}
              </p>
              {selectedCourse.status && (
                <span
                  className={`inline-block font-barlow-condensed text-[10px] tracking-[1px] uppercase px-2 py-[2px] ${
                    statusStyles[selectedCourse.status] ?? "bg-[#F5F5F7] text-[#6E6E73]"
                  }`}
                  style={{ borderRadius: "2px" }}
                >
                  {selectedCourse.status}
                </span>
              )}
            </div>
            <h3 className="font-barlow font-semibold text-[24px] text-testo-chiaro leading-tight mb-5">
              {selectedCourse.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              <div>
                <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73] mb-1">
                  Orario
                </p>
                <p className="font-barlow text-[15px] text-testo-chiaro">{selectedCourse.time}</p>
              </div>
              <div>
                <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73] mb-1">
                  Location
                </p>
                {selectedCourse.mapsLink ? (
                  <a
                    href={selectedCourse.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-barlow text-[15px] text-testo-chiaro hover:text-[#6B0020] transition-colors"
                  >
                    {selectedCourse.city}
                    {selectedCourse.address && (
                      <>
                        <br />
                        <span className="font-barlow text-[13px] text-[#6E6E73]">
                          {selectedCourse.address}
                        </span>
                      </>
                    )}
                  </a>
                ) : (
                  <p className="font-barlow text-[15px] text-testo-chiaro">
                    {selectedCourse.city}
                    {selectedCourse.address && (
                      <>
                        <br />
                        <span className="font-barlow text-[13px] text-[#6E6E73]">
                          {selectedCourse.address}
                        </span>
                      </>
                    )}
                  </p>
                )}
              </div>
              <div>
                <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73] mb-1">
                  Disponibilit&agrave;
                </p>
                <p className="font-barlow text-[15px] text-testo-chiaro">{selectedCourse.seats}</p>
              </div>
            </div>
            <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed mb-6">
              {selectedCourse.description}
            </p>
            <button
              type="button"
              onClick={() => {
                setInscriptionCourse(
                  `${selectedCourse.title} — ${formatFullDate(selectedCourse.date)}`
                );
                setSelected(null);
              }}
              className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300 cursor-pointer"
            >
              Richiedi iscrizione
            </button>
          </div>
        </div>
      )}

      {inscriptionCourse && (
        <CourseInscriptionForm
          courseName={inscriptionCourse}
          onClose={() => setInscriptionCourse(null)}
        />
      )}
    </div>
  );
}
