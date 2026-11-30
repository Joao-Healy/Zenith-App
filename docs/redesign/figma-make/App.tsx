import { useState, useEffect, useRef } from "react"

// ─── Logo ─────────────────────────────────────────────────────────────────────
//
// The mark is 6 line segments radiating from the star:
//   2 steep outer slopes  →  define the wide outer edges of the mountain
//   2 shallower inner slopes, each with ONE kink  →  the kink creates the
//     visible sub-peak gap against the outer slope, producing the 3-peak look
//   2 small foothills (open angle) on the far outside of each outer base
//
// Key geometry (100×100 viewBox):
//   Star bottom : (50, 26)
//   Outer bases : (8, 89) left  /  (92, 89) right      — very wide spread
//   Inner kinks : (41, 53) left / (59, 53) right       — ~10 units inside outer at that y
//   Inner bases : (25, 89) left / (75, 89) right

function ZenithMark({ size = 32, color = "#F5F7FA" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      {/* 4-pointed star — tall vertical spike, wide horizontal arms */}
      <path
        d="M50,4 L52,13 L61,15 L52,17 L50,26 L48,17 L39,15 L48,13 Z"
        fill={color}
      />

      {/* Left outer slope — steep, reaches far left */}
      <path
        d="M50,26 L8,89"
        stroke={color} strokeWidth="3.2" strokeLinecap="round"
      />

      {/* Right outer slope — mirror */}
      <path
        d="M50,26 L92,89"
        stroke={color} strokeWidth="3.2" strokeLinecap="round"
      />

      {/* Left inner ridge — shallower angle, kinks at (41,53) to create sub-peak gap */}
      <path
        d="M50,26 L41,53 L25,89"
        stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"
      />

      {/* Right inner ridge — mirror */}
      <path
        d="M50,26 L59,53 L75,89"
        stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"
      />

      {/* Left foothill — small open-angle outside left base */}
      <path
        d="M8,89 L1,74 L8,84"
        stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      />

      {/* Right foothill — mirror */}
      <path
        d="M92,89 L99,74 L92,84"
        stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}

// Full lockup: mark + wordmark stacked, used on login/splash
function ZenithLockup({ color = "#F5F7FA", tagline = false }: { color?: string; tagline?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <ZenithMark size={64} color={color} />
      <div className="flex flex-col items-center gap-1.5">
        <span
          style={{
            color,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.3em",
            lineHeight: 1,
            fontFamily: "Inter, sans-serif",
          }}
        >
          ZENITH
        </span>
        {tagline && (
          <span
            style={{
              color,
              fontSize: 8.5,
              fontWeight: 400,
              letterSpacing: "0.25em",
              opacity: 0.45,
              fontFamily: "Inter, sans-serif",
            }}
          >
            ALCANCE O SEU ÁPICE
          </span>
        )}
      </div>
    </div>
  )
}

// Sidebar row lockup: mark + wordmark side-by-side
function ZenithSidebarLogo({ color = "#F5F7FA" }: { color?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <ZenithMark size={28} color={color} />
      <span
        style={{
          color,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.25em",
          fontFamily: "Inter, sans-serif",
          lineHeight: 1,
        }}
      >
        ZENITH
      </span>
    </div>
  )
}

// ─── Design Tokens ────────────────────────────────────────────────────────────
const C = {
  bg: "#0F1115",
  bg2: "#171A21",
  border: "#252933",
  text: "#F5F7FA",
  text2: "#9BA3AF",
  accent: "#4F7CFF",
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  purple: "#A78BFA",
  cyan: "#22D3EE",
}

// ─── Types ────────────────────────────────────────────────────────────────────
type Screen = "signup" | "dashboard"
type DemoMode = "vazio" | "preenchido"
type NavId = "dashboard" | "goals" | "habits" | "knowledge" | "projects" | "calendar" | "analytics" | "settings"

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = {
  dashboard: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.25" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="1.5" width="5.5" height="5.5" rx="1.25" stroke="currentColor" strokeWidth="1.4" />
      <rect x="1.5" y="9" width="5.5" height="5.5" rx="1.25" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="9" width="5.5" height="5.5" rx="1.25" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  goals: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="1.1" fill="currentColor" />
    </svg>
  ),
  habits: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  knowledge: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 2.5h7.5a1 1 0 011 1v9a1 1 0 01-1 1H3a1 1 0 01-1-1v-9a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 6h6M5 8.5h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  projects: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="4.5" width="13" height="10" rx="1.25" stroke="currentColor" strokeWidth="1.4" />
      <path d="M1.5 7.5h13" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  calendar: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="2.5" width="13" height="12" rx="1.25" stroke="currentColor" strokeWidth="1.4" />
      <path d="M1.5 6.5h13" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 1.5v2M11 1.5v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  analytics: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 12.5l3.5-4.5 3 2.5L12 5l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  settings: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  plus: () => (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  check: () => (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 6.5l2.5 2.5 5.5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  search: () => (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  chevronRight: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M5.5 3.5L9 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  chevronLeft: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M8.5 3.5L5 7l3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  trash: () => (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 4.5h10M6 4.5V3h4v1.5M5 4.5l.5 8h5l.5-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  edit: () => (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M11 2.5l2.5 2.5L4.5 14H2v-2.5L11 2.5z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  user: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="5.5" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  bell: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2a4 4 0 014 4v3l1.5 2h-11L4 9V6a4 4 0 014-4z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6.5 13a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  lock: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2.5" y="7" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  card: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M1.5 7h13" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
}

// ─── Shared Primitives ────────────────────────────────────────────────────────
function Card({ children, className = "", style = {}, onClick }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties; onClick?: () => void
}) {
  return (
    <div
      className={`rounded-2xl border ${className}`}
      style={{ backgroundColor: C.bg2, borderColor: C.border, ...style }}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

function PageHeader({ title, subtitle, action }: {
  title: string; subtitle?: string; action?: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4 mb-8">
      <div>
        <h1 className="text-[22px] font-bold" style={{ color: C.text }}>{title}</h1>
        {subtitle && <p className="text-[14px] mt-1" style={{ color: C.text2 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

function PrimaryButton({ children, onClick, small }: {
  children: React.ReactNode; onClick?: () => void; small?: boolean
}) {
  const ref = useRef<HTMLButtonElement>(null)
  return (
    <button
      ref={ref}
      onClick={onClick}
      className="flex items-center gap-2 font-medium transition-colors duration-100 rounded-lg"
      style={{
        backgroundColor: C.accent,
        color: "#fff",
        padding: small ? "6px 14px" : "8px 16px",
        fontSize: small ? "12px" : "13px",
      }}
      onMouseEnter={() => { if (ref.current) ref.current.style.backgroundColor = "#3D6AE8" }}
      onMouseLeave={() => { if (ref.current) ref.current.style.backgroundColor = C.accent }}
    >
      {children}
    </button>
  )
}

function GhostButton({ children, onClick, active }: {
  children: React.ReactNode; onClick?: () => void; active?: boolean
}) {
  const ref = useRef<HTMLButtonElement>(null)
  return (
    <button
      ref={ref}
      onClick={onClick}
      className="px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors duration-100 border"
      style={{
        backgroundColor: active ? `${C.accent}18` : "transparent",
        borderColor: active ? `${C.accent}40` : C.border,
        color: active ? C.accent : C.text2,
      }}
      onMouseEnter={() => {
        if (!active && ref.current) {
          ref.current.style.backgroundColor = `${C.border}60`
          ref.current.style.color = C.text
        }
      }}
      onMouseLeave={() => {
        if (!active && ref.current) {
          ref.current.style.backgroundColor = "transparent"
          ref.current.style.color = C.text2
        }
      }}
    >
      {children}
    </button>
  )
}

function EmptyState({ icon, title, description, action }: {
  icon: React.ReactNode; title: string; description: string; action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
      <div className="w-12 h-12 rounded-2xl border flex items-center justify-center" style={{ borderColor: C.border, color: C.text2 }}>
        {icon}
      </div>
      <div>
        <p className="text-[15px] font-semibold" style={{ color: C.text }}>{title}</p>
        <p className="text-[13px] mt-1.5 max-w-xs mx-auto leading-relaxed" style={{ color: C.text2 }}>{description}</p>
      </div>
      {action}
    </div>
  )
}

function LinearProgress({ value, color = C.accent, height = 3 }: { value: number; color?: string; height?: number }) {
  return (
    <div className="rounded-full overflow-hidden" style={{ backgroundColor: C.border, height }}>
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${Math.min(value, 100)}%`, backgroundColor: color }}
      />
    </div>
  )
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="relative flex-shrink-0 rounded-full transition-colors duration-200"
      style={{ width: 36, height: 20, backgroundColor: on ? C.accent : C.border }}
      role="switch"
      aria-checked={on}
    >
      <div
        className="absolute top-[3px] rounded-full transition-all duration-200"
        style={{
          width: 14, height: 14,
          backgroundColor: "#fff",
          left: on ? 19 : 3,
        }}
      />
    </button>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: C.text2 }}>
      {children}
    </p>
  )
}

function CategoryPill({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-md"
      style={{ backgroundColor: `${color}18`, color }}
    >
      {label}
    </span>
  )
}

function StatCard({ label, value, sub, color }: { label: string; value: string; sub?: string; color?: string }) {
  return (
    <Card className="p-5">
      <p className="text-[12px] font-medium mb-2" style={{ color: C.text2 }}>{label}</p>
      <p className="text-[28px] font-bold leading-none mb-1" style={{ color: color || C.text }}>{value}</p>
      {sub && <p className="text-[12px]" style={{ color: C.text2 }}>{sub}</p>}
    </Card>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const GOALS_DATA = [
  { id: 1, name: "Correr 200 km neste trimestre", category: "Saúde", color: C.success, progress: 68, current: 136, target: 200, unit: "km", due: "1º de out.", status: "active" },
  { id: 2, name: "Ler 20 livros neste ano", category: "Aprendizado", color: C.accent, progress: 40, current: 8, target: 20, unit: "livros", due: "31 de dez.", status: "active" },
  { id: 3, name: "Lançar a v1 do projeto paralelo", category: "Trabalho", color: C.warning, progress: 55, current: 55, target: 100, unit: "%", due: "30 de set.", status: "active" },
  { id: 4, name: "Concluir 100 treinos", category: "Saúde", color: C.success, progress: 100, current: 100, target: 100, unit: "sessões", due: "31 de ago.", status: "completed" },
  { id: 5, name: "Montar uma reserva de emergência", category: "Finanças", color: C.purple, progress: 75, current: 7500, target: 10000, unit: "€", due: "30 de nov.", status: "active" },
]

const HABITS_DATA = [
  { id: 1, name: "Treino matinal", category: "Saúde", adherence: 86, trend: 8, week: [true, true, true, true, true, true, false], color: C.success, time: "6h30" },
  { id: 2, name: "Ler por 30 min", category: "Aprendizado", adherence: 71, trend: -4, week: [true, true, false, true, true, true, false], color: C.accent, time: "21h" },
  { id: 3, name: "Meditar por 10 min", category: "Atenção plena", adherence: 86, trend: 5, week: [true, true, true, true, true, true, false], color: C.purple, time: "7h" },
  { id: 4, name: "Sem álcool", category: "Bem-estar", adherence: 86, trend: 2, week: [true, true, true, true, true, true, false], color: C.success, time: "O dia todo" },
  { id: 5, name: "Banho frio", category: "Bem-estar", adherence: 57, trend: -12, week: [true, false, true, true, true, false, false], color: C.cyan, time: "Manhã" },
  { id: 6, name: "Escrever no diário", category: "Atenção plena", adherence: 57, trend: 6, week: [false, true, true, false, true, true, false], color: C.warning, time: "22h" },
]

const NOTES_DATA = [
  { id: 1, title: "Hábitos Atômicos — principais aprendizados", excerpt: "A mudança baseada em identidade é mais duradoura do que a baseada em resultados. Torne-se uma pessoa que lê, não alguém tentando ler 20 livros.", tag: "Notas de livros", pinned: true, updated: "há 2h" },
  { id: 2, title: "Rascunho dos OKRs do 4º tri", excerpt: "Objetivo: chegar aos 10% melhores da turma até dezembro. KR1: concluir a tese com distinção. KR2: lançar o projeto paralelo. KR3: somar 200 km de corrida.", tag: "Planejamento", pinned: true, updated: "Ontem" },
  { id: 3, title: "Agenda de trabalho focado — v2", excerpt: "Bloquear das 6h às 10h todos os dias. Sem reuniões antes do meio-dia. E-mails às 12h e 17h. Revisão semanal toda sexta-feira.", tag: "Sistemas", pinned: false, updated: "há 3 dias" },
  { id: 4, title: "Notas do plano de treino para a maratona", excerpt: "Fase de construção de base: 4 corridas por semana. Longão aos domingos. Zona 2 de frequência cardíaca nos treinos leves. Data da prova a definir.", tag: "Saúde", pinned: false, updated: "há 5 dias" },
  { id: 5, title: "Networking — pessoas para contatar", excerpt: "Carlos da conferência, Sofia do LinkedIn e líder de equipe da Linear. Agendar conversas de 30 min até o fim do mês.", tag: "Trabalho", pinned: false, updated: "há 1 semana" },
]

const PROJECTS_DATA = [
  { id: 1, name: "Tese — Economia Comportamental", description: "Dissertação final sobre teoria do nudge e arquitetura de decisão em políticas públicas.", status: "Em andamento", statusColor: C.accent, progress: 65, tasks: { done: 13, total: 20 }, due: "15 de nov. de 2026", tag: "Acadêmico" },
  { id: 2, name: "App de acompanhamento de hábitos", description: "Aplicativo móvel multiplataforma para acompanhar hábitos e tendências de aderência. Desenvolvido em React Native.", status: "Em andamento", statusColor: C.accent, progress: 42, tasks: { done: 8, total: 19 }, due: "30 de set. de 2026", tag: "Projeto paralelo" },
  { id: 3, name: "Preparação para a maratona", description: "Plano estruturado de 16 semanas até a maratona da cidade.", status: "Ativo", statusColor: C.success, progress: 50, tasks: { done: 8, total: 16 }, due: "1º de dez. de 2026", tag: "Saúde" },
  { id: 4, name: "Aprendizado de idiomas — Espanhol B2", description: "Alcançar o nível B2 em espanhol com estudo estruturado e prática de conversação.", status: "Em pausa", statusColor: C.text2, progress: 30, tasks: { done: 6, total: 20 }, due: "31 de jan. de 2027", tag: "Aprendizado" },
]

const PROJECT_TASKS: Record<number, { id: number; text: string; done: boolean }[]> = {
  1: [
    { id: 1, text: "Revisão bibliográfica — capítulos 1–3", done: true },
    { id: 2, text: "Metodologia da pesquisa primária", done: true },
    { id: 3, text: "Rascunho do capítulo 2 — análise", done: false },
    { id: 4, text: "Preparação para reunião com orientador", done: false },
  ],
  2: [
    { id: 1, text: "Design system e componentes", done: true },
    { id: 2, text: "CRUD de hábitos + armazenamento local", done: true },
    { id: 3, text: "Cálculos de tendência de aderência", done: false },
    { id: 4, text: "Fluxo de integração", done: false },
  ],
}

const CALENDAR_EVENTS_DATA = [
  { id: 1, day: 2, label: "Reunião com orientador", time: "10:00 AM", color: C.accent, tag: "Acadêmico" },
  { id: 2, day: 5, label: "Planejamento da sprint", time: "2:00 PM", color: C.warning, tag: "Trabalho" },
  { id: 3, day: 8, label: "Prova matinal de 5 km", time: "7:30 AM", color: C.success, tag: "Saúde" },
  { id: 4, day: 12, label: "Grupo de estudos — economia", time: "4:00 PM", color: C.accent, tag: "Acadêmico" },
  { id: 5, day: 15, label: "Demonstração da v1 do projeto", time: "3:00 PM", color: C.warning, tag: "Trabalho" },
  { id: 6, day: 19, label: "Longão — 18 km", time: "6:30 AM", color: C.success, tag: "Saúde" },
  { id: 7, day: 22, label: "Consulta no dentista", time: "11h", color: C.text2, tag: "Pessoal" },
  { id: 8, day: 26, label: "Revisão mensal", time: "6:00 PM", color: C.purple, tag: "Sistemas" },
  { id: 9, day: 30, label: "Prazo do projeto paralelo", time: "Fim do dia", color: C.warning, tag: "Trabalho" },
]

const WEEK_LABELS = ["S", "T", "Q", "Q", "S", "S", "D"]

const WEEK = [
  { day: "Seg", value: 6 },
  { day: "Ter", value: 8 },
  { day: "Qua", value: 5 },
  { day: "Qui", value: 9 },
  { day: "Sex", value: 7 },
  { day: "Sáb", value: 10 },
  { day: "Dom", value: 4 },
]

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const NAV_ITEMS: { id: NavId; label: string; icon: keyof typeof Icon }[] = [
  { id: "dashboard", label: "Visão geral", icon: "dashboard" },
  { id: "goals", label: "Metas", icon: "goals" },
  { id: "habits", label: "Hábitos", icon: "habits" },
  { id: "knowledge", label: "Base de conhecimento", icon: "knowledge" },
  { id: "projects", label: "Projetos", icon: "projects" },
  { id: "calendar", label: "Calendário", icon: "calendar" },
  { id: "analytics", label: "Análises", icon: "analytics" },
  { id: "settings", label: "Configurações", icon: "settings" },
]

function NavButton({ item, active, onClick }: { item: typeof NAV_ITEMS[0]; active: boolean; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const Ic = Icon[item.icon]
  return (
    <button
      ref={ref}
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] transition-colors duration-100 text-left"
      style={{
        backgroundColor: active ? `${C.accent}15` : "transparent",
        color: active ? C.accent : C.text2,
        fontWeight: active ? 500 : 400,
      }}
      onMouseEnter={() => { if (!active && ref.current) { ref.current.style.backgroundColor = `${C.border}70`; ref.current.style.color = C.text } }}
      onMouseLeave={() => { if (!active && ref.current) { ref.current.style.backgroundColor = "transparent"; ref.current.style.color = C.text2 } }}
    >
      <span className="flex-shrink-0"><Ic /></span>
      {item.label}
    </button>
  )
}

function Sidebar({ active, setActive }: { active: NavId; setActive: (n: NavId) => void }) {
  return (
    <aside
      className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-[232px] border-r z-30"
      style={{ backgroundColor: C.bg2, borderColor: C.border }}
    >
      <div className="px-5 h-[56px] flex items-center border-b flex-shrink-0" style={{ borderColor: C.border }}>
        <ZenithSidebarLogo color={C.text} />
      </div>

      <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
        {NAV_ITEMS.slice(0, 6).map(item => (
          <NavButton key={item.id} item={item} active={active === item.id} onClick={() => setActive(item.id)} />
        ))}
        <div className="pt-4 mt-2 border-t space-y-0.5" style={{ borderColor: C.border }}>
          {NAV_ITEMS.slice(6).map(item => (
            <NavButton key={item.id} item={item} active={active === item.id} onClick={() => setActive(item.id)} />
          ))}
        </div>
      </nav>

      <div className="px-3 py-3 border-t flex-shrink-0" style={{ borderColor: C.border }}>
        <div
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors duration-100"
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = `${C.border}70`)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
        >
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0" style={{ backgroundColor: C.accent }}>
            LA
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium truncate" style={{ color: C.text }}>Lucas Alves</p>
            <p className="text-[11px] truncate" style={{ color: C.text2 }}>Plano gratuito</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

// ─── Dashboard Tab ─────────────────────────────────────────────────────────────
const DASH_PRIORITIES = [
  { id: 1, text: "Revisar e enviar o rascunho do capítulo 2 da tese", done: true, tag: "Acadêmico" },
  { id: 2, text: "Concluir o planejamento da sprint do aplicativo", done: false, tag: "Trabalho" },
  { id: 3, text: "Corrida matinal — 8 km + treino de força", done: false, tag: "Saúde" },
]
const DASH_ACTIVITIES = [
  { id: 1, icon: "COR", text: "Corrida de 5,2 km registrada", sub: "O volume semanal agora é de 18,4 km", time: "Hoje, 7:30" },
  { id: 2, icon: "HAB", text: "Aderência à meditação atualizada", sub: "86% de conclusão nos últimos 28 dias", time: "Ontem" },
  { id: 3, icon: "LER", text: "Livro concluído", sub: "A meta de leitura avançou para 40%", time: "há 3 dias" },
]

// Small SVG ring for habit circles
function HabitRing({ habit, size = 58 }: { habit: typeof HABITS_DATA[0]; size?: number }) {
  const sw = 4.5
  const r = (size - sw) / 2
  const circ = r * 2 * Math.PI
  const pct = habit.adherence
  const offset = circ - (pct / 100) * circ
  const done = habit.week[0] // index 0 = Monday (today)

  return (
    <div className="flex flex-col items-center gap-1.5 cursor-default">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ position: "absolute", transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.border} strokeWidth={sw} />
          <circle
            cx={size / 2} cy={size / 2} r={r} fill="none"
            stroke={done ? habit.color : `${habit.color}30`}
            strokeWidth={sw} strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {done ? (
            <svg width={13} height={10} viewBox="0 0 13 10" fill="none">
              <path d="M1 5L4.5 8.5L12 1" stroke={habit.color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <span className="text-[11px] font-bold tabular-nums leading-none" style={{ color: C.text2 }}>
              {habit.adherence}%
            </span>
          )}
        </div>
      </div>
      <p className="text-[10px] text-center leading-tight px-0.5" style={{ color: done ? C.text : C.text2, maxWidth: size + 4 }}>
        {habit.name.split(" ").slice(0, 2).join(" ")}
      </p>
    </div>
  )
}

// Mini bar chart for the analytics strip
function MiniWeekBars({ data }: { data: typeof WEEK }) {
  const max = Math.max(...data.map(d => d.value), 1)
  return (
    <div className="flex items-end gap-1 h-10">
      {data.map((d, i) => {
        const isToday = i === 0
        const h = Math.max((d.value / max) * 36, d.value === 0 ? 0 : 3)
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-sm"
              style={{
                height: h || 2,
                backgroundColor: d.value === 0 ? C.border : isToday ? C.accent : `${C.accent}50`,
                minHeight: d.value === 0 ? 2 : 3,
              }}
            />
            <span className="text-[8px]" style={{ color: isToday ? C.accent : C.text2, fontFamily: "Inter, sans-serif" }}>
              {d.day[0]}
            </span>
          </div>
        )
      })}
    </div>
  )
}

const DASH_INSIGHTS = [
  { type: "up",   text: "Hábitos matinais 95% concluídos — sua janela de maior rendimento" },
  { type: "up",   text: "A meta de corrida está 3 semanas adiantada" },
  { type: "up",   text: "A consistência melhorou 8% em relação à semana passada" },
  { type: "info", text: "28 dias registrados oferecem tendências de hábitos com alta confiança" },
  { type: "warn", text: "A meta de leitura está 12% abaixo do ritmo — adicione 15 min por dia" },
  { type: "info", text: "Melhor dia de foco nesta semana: quinta-feira. Reserve-o para trabalho focado" },
  { type: "up",   text: "A aderência ao hábito sem álcool é de 96% nos últimos 30 dias" },
  { type: "warn", text: "O hábito de banho frio não foi cumprido em 2 dos 7 dias desta semana" },
]

function DashboardTab({ filled }: { filled: boolean }) {
  const [checked, setChecked] = useState<number[]>([1])

  const insightMeta = (type: string) => {
    if (type === "up")   return { symbol: "↑", color: C.success }
    if (type === "warn") return { symbol: "⚠", color: C.warning }
    return { symbol: "·", color: C.text2 }
  }

  return (
    <div className="space-y-4">

      {/* ── Greeting ── */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-[18px] font-bold" style={{ color: C.text }}>
            {filled ? "Bom dia, Lucas" : "Boas-vindas ao ZENITH"}
          </h1>
          <p className="text-[13px] mt-0.5" style={{ color: C.text2 }}>
            {filled ? "Segunda-feira, 2 de set. · 2 prioridades em andamento." : "Configure suas metas, hábitos e prioridades para começar."}
          </p>
        </div>
        {filled && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border flex-shrink-0" style={{ borderColor: `${C.success}40`, backgroundColor: `${C.success}10` }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: C.success }} />
            <span className="text-[12px] font-medium tabular-nums" style={{ color: C.success }}>28 dias de dados</span>
          </div>
        )}
      </div>

      {/* ── Snapshot — front and centre ── */}
      {filled && (
        <>
          {/* KPI strip */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Ritmo das metas", value: "1,3×", delta: "vs. ritmo necessário", color: C.accent },
              { label: "Consistência semanal", value: "78%", delta: "+12% vs. semana passada", color: C.success },
              { label: "Tempo de foco", value: "9,5h", delta: "+1,8h vs. semana passada", color: C.purple },
            ].map(s => (
              <div key={s.label} className="p-3.5 rounded-2xl border flex items-center gap-3" style={{ backgroundColor: C.bg2, borderColor: C.border }}>
                <p className="text-[22px] font-bold leading-none flex-shrink-0" style={{ color: s.color }}>{s.value}</p>
                <div className="min-w-0">
                  <p className="text-[10px] truncate" style={{ color: C.text2 }}>{s.label}</p>
                  <p className="text-[10px] font-medium" style={{ color: s.color }}>{s.delta}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Analytics panel: chart · perf · insights */}
          <div className="grid grid-cols-1 lg:grid-cols-[156px_1fr_1fr] gap-3">

            {/* Weekly chart */}
            <Card className="p-4">
              <div className="flex items-center justify-between mb-1">
                <SectionLabel>Nesta semana</SectionLabel>
                <span className="text-[10px] font-medium" style={{ color: C.success }}>+18%</span>
              </div>
              <MiniWeekBars data={WEEK} />
              <div className="mt-3 space-y-1.5">
                {[
                  { label: "Sessões", value: "12" },
                  { label: "Taxa de conclusão", value: "84%" },
                ].map(m => (
                  <div key={m.label} className="flex items-center justify-between">
                    <span className="text-[10px]" style={{ color: C.text2 }}>{m.label}</span>
                    <span className="text-[11px] font-semibold tabular-nums" style={{ color: C.text }}>{m.value}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Performance metrics */}
            <Card className="p-4">
              <SectionLabel>Desempenho</SectionLabel>
              <div className="space-y-3 mt-1">
                {[
                  { label: "Taxa de consistência", value: "94%", color: C.success, bar: 94 },
                  { label: "Aderência aos hábitos", value: "84%", color: C.accent, bar: 84 },
                  { label: "Progresso médio das metas", value: "54%", color: C.warning, bar: 54 },
                  { label: "Sessões de foco / sem.", value: "12", color: C.purple, bar: 80 },
                ].map(m => (
                  <div key={m.label} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px]" style={{ color: C.text2 }}>{m.label}</span>
                      <span className="text-[12px] font-semibold tabular-nums" style={{ color: m.color }}>{m.value}</span>
                    </div>
                    <LinearProgress value={m.bar} color={m.color} height={2} />
                  </div>
                ))}
              </div>
            </Card>

            {/* Insights list */}
            <Card className="p-4">
              <SectionLabel>Insights</SectionLabel>
              <div className="space-y-2 mt-1">
                {DASH_INSIGHTS.map((ins, i) => {
                  const { symbol, color } = insightMeta(ins.type)
                  return (
                    <div key={i} className="flex items-start gap-2 py-1.5 border-b last:border-0" style={{ borderColor: C.border }}>
                      <span className="text-[11px] font-bold flex-shrink-0 w-3.5 mt-px leading-snug" style={{ color }}>{symbol}</span>
                      <p className="text-[11px] leading-snug" style={{ color: C.text2 }}>{ins.text}</p>
                    </div>
                  )
                })}
              </div>
            </Card>

          </div>
        </>
      )}

      {/* ── Main 2-col grid ── */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_272px] gap-4 items-stretch">

        {/* Left column */}
        <div className="space-y-4">

          {/* Priorities */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <SectionLabel>Prioridades de hoje</SectionLabel>
              {filled && <span className="text-[11px]" style={{ color: C.text2 }}>{checked.length}/{DASH_PRIORITIES.length} concluídas</span>}
            </div>
            {!filled ? (
              <EmptyState icon={<Icon.check />} title="Nenhuma prioridade definida" description="Adicione até 3 coisas que mais importam hoje." action={<PrimaryButton small><Icon.plus />Adicionar prioridade</PrimaryButton>} />
            ) : (
              <div className="space-y-0.5">
                {DASH_PRIORITIES.map(p => {
                  const isDone = checked.includes(p.id)
                  return (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 px-2.5 py-2 rounded-lg cursor-pointer"
                      style={{ backgroundColor: isDone ? `${C.success}08` : "transparent" }}
                      onClick={() => setChecked(prev => prev.includes(p.id) ? prev.filter(x => x !== p.id) : [...prev, p.id])}
                      onMouseEnter={e => { if (!isDone) e.currentTarget.style.backgroundColor = `${C.border}50` }}
                      onMouseLeave={e => { e.currentTarget.style.backgroundColor = isDone ? `${C.success}08` : "transparent" }}
                    >
                      <div className="w-4 h-4 rounded border flex items-center justify-center flex-shrink-0" style={{ backgroundColor: isDone ? C.success : "transparent", borderColor: isDone ? C.success : C.border }}>
                        {isDone && <Icon.check />}
                      </div>
                      <p className="flex-1 text-[13px]" style={{ color: isDone ? C.text2 : C.text, textDecoration: isDone ? "line-through" : "none" }}>{p.text}</p>
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded flex-shrink-0" style={{ backgroundColor: `${C.border}80`, color: C.text2 }}>{p.tag}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </Card>

          {/* Goals */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <SectionLabel>Metas ativas</SectionLabel>
              {filled && (
                <button className="text-[12px]" style={{ color: C.text2 }}
                  onMouseEnter={e => (e.currentTarget.style.color = C.accent)}
                  onMouseLeave={e => (e.currentTarget.style.color = C.text2)}>
                  View all →
                </button>
              )}
            </div>
            {!filled ? (
              <EmptyState icon={<Icon.goals />} title="Nenhuma meta ativa" description="Defina metas e acompanhe o progresso aqui." action={<PrimaryButton small><Icon.plus />Criar meta</PrimaryButton>} />
            ) : (
              <div className="space-y-3">
                {GOALS_DATA.filter(g => g.status === "active").slice(0, 3).map(g => (
                  <div key={g.id} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium truncate" style={{ color: C.text }}>{g.name}</p>
                        <p className="text-[11px]" style={{ color: C.text2 }}>{g.current} / {g.target} {g.unit} · Prazo: {g.due}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <CategoryPill label={g.category} color={g.color} />
                        <span className="text-[13px] font-bold tabular-nums w-9 text-right" style={{ color: g.color }}>{g.progress}%</span>
                      </div>
                    </div>
                    <LinearProgress value={g.progress} color={g.color} height={3} />
                  </div>
                ))}
              </div>
            )}
          </Card>

        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">

          {/* Habits — circle rings */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <SectionLabel>Hábitos</SectionLabel>
              {filled && (
                <span className="text-[11px]" style={{ color: C.text2 }}>
                  {HABITS_DATA.filter(h => h.week[0]).length}/{HABITS_DATA.length} today
                </span>
              )}
            </div>
            {!filled ? (
              <EmptyState icon={<Icon.habits />} title="Nenhum hábito" description="Adicione hábitos para medir a aderência ao longo do tempo." action={<PrimaryButton small><Icon.plus />Adicionar hábito</PrimaryButton>} />
            ) : (
              <div className="grid grid-cols-3 gap-y-3 gap-x-1">
                {HABITS_DATA.map(h => <HabitRing key={h.id} habit={h} size={62} />)}
              </div>
            )}
          </Card>

          {/* Activity feed */}
          <Card className="p-4 flex-1">
            <SectionLabel>Atividade recente</SectionLabel>
            {!filled ? (
              <p className="text-[13px] py-4 text-center" style={{ color: C.text2 }}>Nenhuma atividade ainda.</p>
            ) : (
              <div>
                {DASH_ACTIVITIES.map(a => (
                  <div key={a.id} className="flex items-start gap-2.5 py-2.5 border-b last:border-0" style={{ borderColor: C.border }}>
                    <div className="w-8 h-6 rounded-lg flex items-center justify-center text-[8px] font-bold tracking-wide flex-shrink-0" style={{ backgroundColor: `${C.accent}12`, color: C.accent }}>{a.icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-medium leading-tight" style={{ color: C.text }}>{a.text}</p>
                      <p className="text-[10px] mt-0.5 truncate" style={{ color: C.text2 }}>{a.sub}</p>
                      <p className="text-[11px] mt-0.5" style={{ color: C.text2 }}>{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

        </div>
      </div>

    </div>
  )
}

// ─── Goals Tab ────────────────────────────────────────────────────────────────
function GoalsTab({ filled }: { filled: boolean }) {
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all")
  const filterLabels = { all: "Todas", active: "Ativas", completed: "Concluídas" }

  const filtered = GOALS_DATA.filter(g => filter === "all" ? true : g.status === filter)

  return (
    <div>
      <PageHeader
        title="Metas"
        subtitle={filled ? `${GOALS_DATA.filter(g => g.status === "active").length} ativas · ${GOALS_DATA.filter(g => g.status === "completed").length} concluída` : "Defina e acompanhe seus objetivos de longo prazo"}
        action={<PrimaryButton small><Icon.plus />Nova meta</PrimaryButton>}
      />

      {!filled ? (
        <EmptyState
          icon={<Icon.goals />}
          title="Nenhuma meta ainda"
          description="As metas direcionam suas ações diárias. Defina uma meta e comece a avançar."
          action={<PrimaryButton><Icon.plus />Criar sua primeira meta</PrimaryButton>}
        />
      ) : (
        <>
          <div className="flex items-center gap-1.5 mb-6">
            {(["all", "active", "completed"] as const).map(f => (
              <GhostButton key={f} active={filter === f} onClick={() => setFilter(f)}>
                {filterLabels[f]}
              </GhostButton>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filtered.map(g => (
              <Card key={g.id} className="p-5 cursor-pointer" style={{}}>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <CategoryPill label={g.category} color={g.color} />
                      {g.status === "completed" && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-md" style={{ backgroundColor: `${C.success}18`, color: C.success }}>Concluída</span>
                      )}
                    </div>
                    <p className="text-[14px] font-semibold" style={{ color: C.text }}>{g.name}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[22px] font-bold" style={{ color: g.status === "completed" ? C.success : C.text }}>{g.progress}%</p>
                  </div>
                </div>

                <div className="mb-3">
                  <LinearProgress value={g.progress} color={g.color} height={4} />
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-[12px] tabular-nums" style={{ color: C.text2 }}>
                    {g.current} / {g.target} {g.unit}
                  </p>
                  <p className="text-[11px]" style={{ color: C.text2 }}>Prazo: {g.due}</p>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-3 border-t" style={{ borderColor: C.border }}>
                  <GhostButton>Registrar progresso</GhostButton>
                  <GhostButton><Icon.edit /></GhostButton>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

// ─── Habits Tab ───────────────────────────────────────────────────────────────
function HabitsTab({ filled }: { filled: boolean }) {
  const [todayDone, setTodayDone] = useState<number[]>([1, 3, 4])

  const totalToday = todayDone.length
  const totalHabits = HABITS_DATA.length

  const heatValues = [3, 3, 2, 3, 3, 1, 0, 3, 2, 3, 3, 3, 0, 0, 2, 3, 3, 2, 3, 3, 1, 0, 3, 3, 3, 2, 3, 3, 0, 0]

  return (
    <div>
      <PageHeader
        title="Hábitos"
        subtitle={filled ? `${totalToday} de ${totalHabits} concluídos hoje` : "Meça suas rotinas e entenda o que impulsiona a consistência"}
        action={<PrimaryButton small><Icon.plus />Novo hábito</PrimaryButton>}
      />

      {!filled ? (
        <EmptyState
          icon={<Icon.habits />}
          title="Nenhum hábito acompanhado"
          description="Pequenas ações diárias se acumulam e geram grandes resultados. Comece com um hábito."
          action={<PrimaryButton><Icon.plus />Adicionar seu primeiro hábito</PrimaryButton>}
        />
      ) : (
        <>
          {/* Stat row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            <StatCard label="Hoje" value={`${totalToday}/${totalHabits}`} sub="concluídos" color={totalToday === totalHabits ? C.success : C.text} />
            <StatCard label="Aderência em 28 dias" value="81%" sub="+6% vs. período anterior" color={C.success} />
            <StatCard label="Taxa semanal" value="84%" sub="32 de 38 hábitos" color={C.success} />
            <StatCard label="Média mensal" value="79%" sub="Taxa de consistência" />
          </div>

          {/* Habit list with today toggle */}
          <Card className="p-6 mb-5">
            <div className="flex items-center justify-between mb-5">
              <SectionLabel>Hoje — 2 de set.</SectionLabel>
              <div className="flex items-center gap-1">
                {WEEK_LABELS.map((l, i) => (
                  <div key={i} className="w-8 text-center text-[10px] font-medium" style={{ color: i === 0 ? C.accent : C.text2 }}>{l}</div>
                ))}
                <div className="w-14 text-right text-[10px] font-medium" style={{ color: C.text2 }}>Taxa de 28d</div>
              </div>
            </div>

            <div className="space-y-2">
              {HABITS_DATA.map(h => {
                const done = todayDone.includes(h.id)
                return (
                  <div
                    key={h.id}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors duration-100 cursor-pointer"
                    style={{ backgroundColor: done ? `${h.color}08` : "transparent" }}
                    onClick={() => setTodayDone(prev => prev.includes(h.id) ? prev.filter(x => x !== h.id) : [...prev, h.id])}
                    onMouseEnter={e => { if (!done) e.currentTarget.style.backgroundColor = `${C.border}50` }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = done ? `${h.color}08` : "transparent" }}
                  >
                    <div className="w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors duration-100" style={{ backgroundColor: done ? h.color : "transparent", borderColor: done ? h.color : C.border }}>
                      {done && <Icon.check />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px]" style={{ color: C.text }}>{h.name}</p>
                      <p className="text-[11px]" style={{ color: C.text2 }}>{h.time}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {h.week.map((dayDone, i) => (
                        <div key={i} className="w-8 flex justify-center">
                          <div className="w-5 h-5 rounded-md border flex items-center justify-center" style={{ backgroundColor: dayDone ? `${h.color}22` : "transparent", borderColor: dayDone ? h.color : C.border }}>
                            {dayDone && <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: h.color }} />}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="w-14 text-right flex-shrink-0">
                      <span className="text-[12px] font-medium tabular-nums" style={{ color: h.adherence >= 80 ? C.success : C.text2 }}>{h.adherence}%</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Monthly heatmap */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-5">
              <SectionLabel>Setembro — Consistência</SectionLabel>
              <span className="text-[12px]" style={{ color: C.text2 }}>Mais escuro = mais hábitos concluídos</span>
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {heatValues.map((v, i) => {
                const opacity = v === 0 ? 0.08 : v === 1 ? 0.3 : v === 2 ? 0.6 : 1
                return (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-lg flex items-center justify-center cursor-default"
                    title={`${i + 1} de set.: ${v} / ${HABITS_DATA.length} hábitos`}
                    style={{ backgroundColor: `${C.accent}`, opacity: i >= 28 ? 0.08 : opacity }}
                  >
                    <span className="text-[10px] font-medium" style={{ color: i < 28 && v > 0 ? "#fff" : C.text2, opacity: 1 }}>
                      {i + 1}
                    </span>
                  </div>
                )
              })}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}

// ─── Knowledge Base Tab ───────────────────────────────────────────────────────
const NOTE_TAGS = ["Todas", "Notas de livros", "Planejamento", "Sistemas", "Saúde", "Trabalho"]

function KnowledgeTab({ filled }: { filled: boolean }) {
  const [search, setSearch] = useState("")
  const [activeTag, setActiveTag] = useState("Todas")

  const filtered = NOTES_DATA.filter(n => {
    const matchTag = activeTag === "Todas" || n.tag === activeTag
    const matchSearch = search === "" || n.title.toLowerCase().includes(search.toLowerCase()) || n.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchTag && matchSearch
  })
  const pinned = filtered.filter(n => n.pinned)
  const rest = filtered.filter(n => !n.pinned)

  return (
    <div>
      <PageHeader
        title="Base de conhecimento"
        subtitle={filled ? `${NOTES_DATA.length} registros em ${NOTE_TAGS.length - 1} categorias` : "Suas notas, reflexões e aprendizados"}
        action={<PrimaryButton small><Icon.plus />Nova nota</PrimaryButton>}
      />

      {!filled ? (
        <EmptyState
          icon={<Icon.knowledge />}
          title="A base de conhecimento está vazia"
          description="Registre ideias, notas de livros, reflexões e aprendizados. Seu segundo cérebro começa aqui."
          action={<PrimaryButton><Icon.plus />Escrever sua primeira nota</PrimaryButton>}
        />
      ) : (
        <>
          {/* Search + filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="flex items-center gap-2.5 flex-1 px-3.5 py-2.5 rounded-xl border" style={{ backgroundColor: C.bg2, borderColor: C.border }}>
              <span style={{ color: C.text2 }}><Icon.search /></span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Buscar notas..."
                className="flex-1 bg-transparent text-[13px] outline-none"
                style={{ color: C.text }}
              />
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {NOTE_TAGS.map(t => (
                <GhostButton key={t} active={activeTag === t} onClick={() => setActiveTag(t)}>{t}</GhostButton>
              ))}
            </div>
          </div>

          {pinned.length > 0 && (
            <>
              <p className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: C.text2 }}>Fixadas</p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-6">
                {pinned.map(n => <NoteCard key={n.id} note={n} />)}
              </div>
            </>
          )}

          {rest.length > 0 && (
            <>
              <p className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: C.text2 }}>Notas</p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {rest.map(n => <NoteCard key={n.id} note={n} />)}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}

function NoteCard({ note }: { note: typeof NOTES_DATA[0] }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      className="p-5 rounded-2xl border cursor-pointer transition-colors duration-100"
      style={{ backgroundColor: C.bg2, borderColor: C.border }}
      onMouseEnter={() => { if (ref.current) ref.current.style.borderColor = `${C.accent}50` }}
      onMouseLeave={() => { if (ref.current) ref.current.style.borderColor = C.border }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-[14px] font-semibold leading-snug" style={{ color: C.text }}>{note.title}</p>
        {note.pinned && <span className="text-[10px] px-1.5 py-0.5 rounded-md flex-shrink-0" style={{ backgroundColor: `${C.accent}18`, color: C.accent }}>Fixada</span>}
      </div>
      <p className="text-[13px] leading-relaxed line-clamp-2 mb-3" style={{ color: C.text2 }}>{note.excerpt}</p>
      <div className="flex items-center justify-between">
        <CategoryPill label={note.tag} color={C.text2} />
        <span className="text-[11px]" style={{ color: `${C.text2}70` }}>{note.updated}</span>
      </div>
    </div>
  )
}

// ─── Projects Tab ─────────────────────────────────────────────────────────────
function ProjectsTab({ filled }: { filled: boolean }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [tasksDone, setTasksDone] = useState<number[]>([1, 2])

  const project = selected !== null ? PROJECTS_DATA.find(p => p.id === selected) : null
  const tasks = selected !== null ? (PROJECT_TASKS[selected] || []) : []

  return (
    <div>
      <PageHeader
        title="Projetos"
        subtitle={filled ? `${PROJECTS_DATA.filter(p => p.status === "Em andamento").length} em andamento` : "Organize trabalhos com várias etapas em projetos"}
        action={<PrimaryButton small><Icon.plus />Novo projeto</PrimaryButton>}
      />

      {!filled ? (
        <EmptyState
          icon={<Icon.projects />}
          title="Nenhum projeto ainda"
          description="Divida metas complexas em projetos com tarefas e prazos."
          action={<PrimaryButton><Icon.plus />Criar primeiro projeto</PrimaryButton>}
        />
      ) : selected !== null && project ? (
        /* Project detail */
        <div>
          <button
            className="flex items-center gap-2 text-[13px] mb-6 transition-colors duration-100"
            style={{ color: C.text2 }}
            onClick={() => setSelected(null)}
            onMouseEnter={e => (e.currentTarget.style.color = C.text)}
            onMouseLeave={e => (e.currentTarget.style.color = C.text2)}
          >
            <Icon.chevronLeft />
            Voltar aos projetos
          </button>

          <Card className="p-6 mb-5">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-md" style={{ backgroundColor: `${project.statusColor}18`, color: project.statusColor }}>{project.status}</span>
                  <CategoryPill label={project.tag} color={C.text2} />
                </div>
                <h2 className="text-[18px] font-bold" style={{ color: C.text }}>{project.name}</h2>
                <p className="text-[13px] mt-1.5" style={{ color: C.text2 }}>{project.description}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-[28px] font-bold" style={{ color: C.text }}>{project.progress}%</p>
                <p className="text-[11px]" style={{ color: C.text2 }}>concluído</p>
              </div>
            </div>
            <LinearProgress value={project.progress} color={project.statusColor} height={4} />
            <div className="flex items-center justify-between mt-3">
              <span className="text-[12px]" style={{ color: C.text2 }}>{project.tasks.done} / {project.tasks.total} tarefas</span>
              <span className="text-[12px]" style={{ color: C.text2 }}>Prazo: {project.due}</span>
            </div>
          </Card>

          <Card className="p-6">
            <SectionLabel>Tarefas</SectionLabel>
            {tasks.length > 0 ? (
              <div className="space-y-1">
                {tasks.map(t => {
                  const done = tasksDone.includes(t.id)
                  return (
                    <div
                      key={t.id}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors duration-100"
                      onClick={() => setTasksDone(prev => prev.includes(t.id) ? prev.filter(x => x !== t.id) : [...prev, t.id])}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = `${C.border}50`}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                    >
                      <div className="w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors duration-100" style={{ backgroundColor: done ? C.success : "transparent", borderColor: done ? C.success : C.border }}>
                        {done && <Icon.check />}
                      </div>
                      <p className="text-[13px]" style={{ color: done ? C.text2 : C.text, textDecoration: done ? "line-through" : "none" }}>{t.text}</p>
                    </div>
                  )
                })}
                <div className="px-3 pt-2">
                  <button className="flex items-center gap-2 text-[13px] transition-colors duration-100" style={{ color: C.text2 }}
                    onMouseEnter={e => (e.currentTarget.style.color = C.text)} onMouseLeave={e => (e.currentTarget.style.color = C.text2)}>
                    <Icon.plus />Adicionar tarefa
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-[13px] py-4" style={{ color: C.text2 }}>Nenhuma tarefa ainda. Adicione tarefas para acompanhar o progresso.</p>
            )}
          </Card>
        </div>
      ) : (
        /* Project list */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {PROJECTS_DATA.map(p => (
            <Card
              key={p.id}
              className="p-5 cursor-pointer"
              onClick={() => { setSelected(p.id); setTasksDone([1, 2]) }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-md" style={{ backgroundColor: `${p.statusColor}18`, color: p.statusColor }}>{p.status}</span>
                    <CategoryPill label={p.tag} color={C.text2} />
                  </div>
                  <p className="text-[14px] font-semibold" style={{ color: C.text }}>{p.name}</p>
                </div>
                <span className="flex-shrink-0 text-[11px]" style={{ color: C.text2 }}><Icon.chevronRight /></span>
              </div>
              <p className="text-[12px] leading-relaxed mb-4 line-clamp-2" style={{ color: C.text2 }}>{p.description}</p>
              <LinearProgress value={p.progress} color={p.statusColor} height={3} />
              <div className="flex items-center justify-between mt-2.5">
                <span className="text-[11px]" style={{ color: C.text2 }}>{p.tasks.done}/{p.tasks.total} tarefas · {p.progress}%</span>
                <span className="text-[11px]" style={{ color: C.text2 }}>Prazo: {p.due.split(",")[0]}</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Calendar Tab ─────────────────────────────────────────────────────────────
function CalendarTab({ filled }: { filled: boolean }) {
  const [selectedDay, setSelectedDay] = useState<number | null>(2)

  const daysInMonth = 30
  const startOffset = 1 // Sep 2026 starts on Tuesday (index 1 in Mon-first week)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const blanks = Array.from({ length: startOffset })

  const getEvents = (day: number) => filled ? CALENDAR_EVENTS_DATA.filter(e => e.day === day) : []
  const dayEvents = selectedDay ? getEvents(selectedDay) : []

  return (
    <div>
      <PageHeader
        title="Calendário"
        subtitle="Setembro de 2026"
        action={<PrimaryButton small><Icon.plus />Novo evento</PrimaryButton>}
      />

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-5">
        {/* Calendar grid */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <button className="w-8 h-8 rounded-lg border flex items-center justify-center transition-colors duration-100" style={{ borderColor: C.border, color: C.text2 }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = C.accent; (e.currentTarget as HTMLElement).style.color = C.accent }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = C.border; (e.currentTarget as HTMLElement).style.color = C.text2 }}>
              <Icon.chevronLeft />
            </button>
            <p className="text-[15px] font-semibold" style={{ color: C.text }}>Setembro de 2026</p>
            <button className="w-8 h-8 rounded-lg border flex items-center justify-center transition-colors duration-100" style={{ borderColor: C.border, color: C.text2 }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = C.accent; (e.currentTarget as HTMLElement).style.color = C.accent }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = C.border; (e.currentTarget as HTMLElement).style.color = C.text2 }}>
              <Icon.chevronRight />
            </button>
          </div>

          <div className="grid grid-cols-7 mb-2">
            {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map(l => (
              <div key={l} className="text-center text-[11px] font-medium py-2" style={{ color: C.text2 }}>{l}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {blanks.map((_, i) => <div key={`b${i}`} />)}
            {days.map(d => {
              const evs = getEvents(d)
              const isToday = d === 2
              const isSelected = d === selectedDay
              return (
                <div
                  key={d}
                  onClick={() => setSelectedDay(d)}
                  className="flex flex-col items-center py-1.5 rounded-xl cursor-pointer transition-colors duration-100"
                  style={{ backgroundColor: isSelected ? `${C.accent}18` : "transparent" }}
                  onMouseEnter={e => { if (!isSelected) e.currentTarget.style.backgroundColor = `${C.border}60` }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = isSelected ? `${C.accent}18` : "transparent" }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-medium mb-1"
                    style={{
                      backgroundColor: isToday ? C.accent : "transparent",
                      color: isToday ? "#fff" : d < 2 ? `${C.text2}60` : C.text,
                    }}
                  >
                    {d}
                  </div>
                  <div className="flex gap-0.5">
                    {evs.slice(0, 3).map((ev, i) => (
                      <div key={i} className="w-1 h-1 rounded-full" style={{ backgroundColor: ev.color }} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Day detail */}
        <div className="space-y-4">
          <Card className="p-5">
            <p className="text-[14px] font-semibold mb-4" style={{ color: C.text }}>
              {selectedDay ? `${selectedDay} de set.` : "Selecione um dia"}
            </p>
            {!filled ? (
              <p className="text-[13px]" style={{ color: C.text2 }}>Nenhum evento.</p>
            ) : dayEvents.length > 0 ? (
              <div className="space-y-3">
                {dayEvents.map(ev => (
                  <div key={ev.id} className="flex items-start gap-3 p-3 rounded-xl border" style={{ borderColor: `${ev.color}30`, backgroundColor: `${ev.color}08` }}>
                    <div className="w-1 h-full min-h-[40px] rounded-full flex-shrink-0" style={{ backgroundColor: ev.color }} />
                    <div>
                      <p className="text-[13px] font-medium" style={{ color: C.text }}>{ev.label}</p>
                      <p className="text-[11px] mt-0.5" style={{ color: C.text2 }}>{ev.time}</p>
                      <CategoryPill label={ev.tag} color={ev.color} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-4 text-center">
                <p className="text-[13px]" style={{ color: C.text2 }}>Nenhum evento neste dia.</p>
                <button className="mt-2 text-[12px]" style={{ color: C.accent }}><Icon.plus /> Adicionar evento</button>
              </div>
            )}
          </Card>

          {filled && (
            <Card className="p-5">
              <SectionLabel>Próximos eventos</SectionLabel>
              <div className="space-y-3">
                {CALENDAR_EVENTS_DATA.filter(e => e.day >= 2).slice(0, 5).map(ev => (
                  <div key={ev.id} className="flex items-center gap-3 cursor-pointer" onClick={() => setSelectedDay(ev.day)}>
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-[11px] font-bold" style={{ backgroundColor: `${ev.color}18`, color: ev.color }}>{ev.day}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium truncate" style={{ color: C.text }}>{ev.label}</p>
                      <p className="text-[11px]" style={{ color: C.text2 }}>{ev.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Analytics Tab ────────────────────────────────────────────────────────────
const WEEKLY_ADHERENCE = [72, 85, 60, 91, 78, 88, 94]
const WEEKLY_LABELS = ["Aug 5", "Aug 12", "Aug 19", "Aug 26", "Sep 1", "Sep 8", "Sep 15"]

function AnalyticsTab({ filled }: { filled: boolean }) {
  const maxAdherence = Math.max(...WEEKLY_ADHERENCE)
  const [period, setPeriod] = useState<"4w" | "12w" | "6m">("12w")

  return (
    <div>
      <PageHeader
        title="Análises"
        subtitle={filled ? "Visão de desempenho baseada em dados · Atualizada hoje" : "Acompanhe padrões e meça sua evolução ao longo do tempo"}
        action={
          <div className="flex items-center gap-1 p-1 rounded-xl border" style={{ borderColor: C.border, backgroundColor: C.bg2 }}>
            {(["4w", "12w", "6m"] as const).map(option => (
              <button
                key={option}
                onClick={() => setPeriod(option)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium"
                style={{ backgroundColor: period === option ? C.border : "transparent", color: period === option ? C.text : C.text2 }}
              >
                {option}
              </button>
            ))}
          </div>
        }
      />

      {!filled ? (
        <EmptyState
          icon={<Icon.analytics />}
          title="Nenhum dado ainda"
          description="As análises aparecem após 7 dias de acompanhamento consistente. Comece registrando hábitos e metas."
        />
      ) : (
        <>
          {/* Top metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            <StatCard label="Taxa de consistência" value="94%" sub="Nesta semana" color={C.success} />
            <StatCard label="Progresso médio das metas" value="54%" sub="Em 5 metas" />
            <StatCard label="Aderência aos hábitos" value="84%" sub="32 / 38 hábitos" color={C.success} />
            <StatCard label="Tempo de foco" value="9.5h" sub="+23% vs. período anterior" color={C.purple} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
            {/* Weekly consistency chart */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <SectionLabel>Consistência semanal</SectionLabel>
                  <p className="text-[22px] font-bold" style={{ color: C.success }}>+18%</p>
                  <p className="text-[12px]" style={{ color: C.text2 }}>vs. período anterior</p>
                </div>
              </div>

              <div className="flex items-end gap-2 h-[100px] mb-3">
                {WEEKLY_ADHERENCE.map((v, i) => {
                  const isLast = i === WEEKLY_ADHERENCE.length - 1
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                      <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity tabular-nums" style={{ color: C.text2 }}>{v}%</span>
                      <div
                        className="w-full rounded-t-lg transition-all duration-300"
                        style={{
                          height: `${(v / maxAdherence) * 80}px`,
                          backgroundColor: isLast ? C.accent : `${C.accent}40`,
                          minHeight: 4,
                        }}
                      />
                    </div>
                  )
                })}
              </div>

              <div className="flex gap-2">
                {WEEKLY_LABELS.map((l, i) => (
                  <div key={i} className="flex-1 text-center text-[9px]" style={{ color: C.text2 }}>{l.split(" ")[1]}</div>
                ))}
              </div>
            </Card>

            {/* Habit breakdown */}
            <Card className="p-6">
              <SectionLabel>Aderência aos hábitos</SectionLabel>
              <div className="space-y-4">
                {HABITS_DATA.map(h => {
                  const rate = Math.round((h.week.filter(Boolean).length / 7) * 100)
                  return (
                    <div key={h.id} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: h.color }} />
                          <p className="text-[13px]" style={{ color: C.text }}>{h.name}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] tabular-nums" style={{ color: h.trend >= 0 ? C.success : C.warning }}>{h.trend >= 0 ? "+" : ""}{h.trend}%</span>
                          <span className="text-[12px] font-semibold tabular-nums" style={{ color: h.color }}>{rate}%</span>
                        </div>
                      </div>
                      <LinearProgress value={rate} color={h.color} />
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Goal completion */}
            <Card className="p-6">
              <SectionLabel>Progresso das metas</SectionLabel>
              <div className="space-y-4">
                {GOALS_DATA.map(g => (
                  <div key={g.id} className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[13px] font-medium" style={{ color: C.text }}>{g.name}</p>
                        <p className="text-[11px]" style={{ color: C.text2 }}>{g.current} / {g.target} {g.unit}</p>
                      </div>
                      <span className="text-[13px] font-semibold flex-shrink-0" style={{ color: g.status === "concluídos" ? C.success : g.color }}>{g.progress}%</span>
                    </div>
                    <LinearProgress value={g.progress} color={g.status === "concluídos" ? C.success : g.color} />
                  </div>
                ))}
              </div>
            </Card>

            {/* Performance drivers */}
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <SectionLabel>Fatores de desempenho</SectionLabel>
                <span className="text-[10px]" style={{ color: C.text2 }}>Amostra de 28 dias</span>
              </div>
              <div className="space-y-1">
                {[
                  { icon: "+.72", text: "A conclusão da rotina matinal está correlacionada a um maior rendimento diário", color: C.success },
                  { icon: "+.58", text: "As sessões de foco ajudam a prever o progresso semanal das metas", color: C.accent },
                  { icon: "−.41", text: "Uma agenda carregada à noite está associada a uma menor aderência à leitura", color: C.warning },
                ].map((ins, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 border-b last:border-0" style={{ borderColor: C.border }}>
                    <span className="text-[11px] font-bold flex-shrink-0 w-8 tabular-nums" style={{ color: ins.color }}>{ins.icon}</span>
                    <p className="text-[13px] leading-relaxed" style={{ color: C.text2 }}>{ins.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t" style={{ borderColor: C.border }}>
                <p className="text-[11px] font-semibold mb-2" style={{ color: C.text }}>Previsões e riscos</p>
                <div className="space-y-2">
                  <p className="text-[11px] leading-relaxed" style={{ color: C.success }}>No ritmo atual, a meta de corrida deve ser concluída 3 semanas antes.</p>
                  <p className="text-[11px] leading-relaxed" style={{ color: C.warning }}>A meta de leitura tem 62% de chance de ser concluída no prazo; adicione 2 sessões por semana.</p>
                </div>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

// ─── Settings Tab ─────────────────────────────────────────────────────────────
function SettingsTab({ filled }: { filled: boolean }) {
  const [notifs, setNotifs] = useState({ dailyDigest: true, habitReminders: true, goalForecasts: true, weeklyReport: false })
  const [privacy, setPrivacy] = useState({ shareWithCoach: false, publicProfile: false, dataExport: true })

  return (
    <div>
      <PageHeader title="Configurações" subtitle="Gerencie sua conta, preferências e privacidade" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">
        <div className="space-y-5">
          {/* Profile */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <span style={{ color: C.text2 }}><Icon.user /></span>
              <SectionLabel>Perfil</SectionLabel>
            </div>
            <div className="flex items-center gap-4 mb-6 pb-5 border-b" style={{ borderColor: C.border }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0" style={{ backgroundColor: C.accent }}>
                LA
              </div>
              <div>
                <p className="text-[15px] font-semibold" style={{ color: C.text }}>{filled ? "Lucas Alves" : "Seu nome"}</p>
                <p className="text-[13px]" style={{ color: C.text2 }}>{filled ? "lucas@email.com" : "seu@email.com"}</p>
              </div>
              <GhostButton>Editar foto</GhostButton>
            </div>

            <div className="space-y-4">
              {[
                { label: "Nome completo", value: filled ? "Lucas Alves" : "" },
                { label: "Endereço de e-mail", value: filled ? "lucas@email.com" : "" },
                { label: "Bio", value: filled ? "Estudante, corredor e criador. Mestrado em Economia na UCL." : "" },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-[12px] font-medium mb-1.5" style={{ color: C.text2 }}>{f.label}</label>
                  <input
                    defaultValue={f.value}
                    placeholder={f.label}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[13px] outline-none transition-colors duration-100"
                    style={{ backgroundColor: C.bg, borderColor: C.border, color: C.text }}
                    onFocus={e => (e.target.style.borderColor = C.accent)}
                    onBlur={e => (e.target.style.borderColor = C.border)}
                  />
                </div>
              ))}
              <div className="pt-2">
                <PrimaryButton small>Salvar alterações</PrimaryButton>
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <span style={{ color: C.text2 }}><Icon.bell /></span>
              <SectionLabel>Notificações</SectionLabel>
            </div>
            <div className="space-y-4">
              {[
                { key: "dailyDigest" as const, label: "Resumo diário", sub: "Resumo matinal das suas metas e hábitos" },
                { key: "habitReminders" as const, label: "Lembretes de hábitos", sub: "Lembretes nos horários programados dos hábitos" },
                { key: "goalForecasts" as const, label: "Previsões das metas", sub: "Notificar quando o ritmo ou a chance de conclusão no prazo mudar significativamente" },
                { key: "weeklyReport" as const, label: "Relatório semanal", sub: "Todo domingo — consistência e insights" },
              ].map(item => (
                <div key={item.key} className="flex items-start justify-between gap-4 py-3 border-b last:border-0" style={{ borderColor: C.border }}>
                  <div>
                    <p className="text-[13px] font-medium" style={{ color: C.text }}>{item.label}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: C.text2 }}>{item.sub}</p>
                  </div>
                  <Toggle on={notifs[item.key]} onToggle={() => setNotifs(p => ({ ...p, [item.key]: !p[item.key] }))} />
                </div>
              ))}
            </div>
          </Card>

          {/* Privacy */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <span style={{ color: C.text2 }}><Icon.lock /></span>
              <SectionLabel>Privacidade e dados</SectionLabel>
            </div>
            <div className="space-y-4">
              {[
                { key: "shareWithCoach" as const, label: "Compartilhar progresso com mentor", sub: "O mentor pode ver suas metas, hábitos e tendências semanais" },
                { key: "publicProfile" as const, label: "Perfil público", sub: "Outras pessoas podem ver seu nome de usuário e métricas selecionadas" },
                { key: "dataExport" as const, label: "Permitir exportação de dados", sub: "Baixe todos os seus dados em CSV a qualquer momento" },
              ].map(item => (
                <div key={item.key} className="flex items-start justify-between gap-4 py-3 border-b last:border-0" style={{ borderColor: C.border }}>
                  <div>
                    <p className="text-[13px] font-medium" style={{ color: C.text }}>{item.label}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: C.text2 }}>{item.sub}</p>
                  </div>
                  <Toggle on={privacy[item.key]} onToggle={() => setPrivacy(p => ({ ...p, [item.key]: !p[item.key] }))} />
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: C.border }}>
              <button className="text-[13px] transition-colors duration-100" style={{ color: C.error }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.7")} onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
                Excluir conta e todos os dados
              </button>
            </div>
          </Card>
        </div>

        {/* Right: Plan */}
        <div className="space-y-5">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <span style={{ color: C.text2 }}><Icon.card /></span>
              <SectionLabel>Plano atual</SectionLabel>
            </div>

            <div className="p-4 rounded-xl border mb-4" style={{ borderColor: C.border, backgroundColor: C.bg }}>
              <div className="flex items-start justify-between mb-1">
                <p className="text-[15px] font-semibold" style={{ color: C.text }}>Grátis</p>
                <span className="text-[11px] px-2 py-0.5 rounded-md" style={{ backgroundColor: `${C.border}80`, color: C.text2 }}>Atual</span>
              </div>
              <p className="text-[13px]" style={{ color: C.text2 }}>Até 5 metas · 6 hábitos · 10 notas</p>
            </div>

            <div className="space-y-2 mb-5">
              {[
                { label: "Metas", used: 5, max: 5 },
                { label: "Hábitos", used: 6, max: 6 },
                { label: "Notas", used: 5, max: 10 },
              ].map(r => (
                <div key={r.label} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[12px]" style={{ color: C.text2 }}>{r.label}</span>
                    <span className="text-[12px] tabular-nums" style={{ color: r.used >= r.max ? C.warning : C.text2 }}>{r.used}/{r.max}</span>
                  </div>
                  <LinearProgress value={(r.used / r.max) * 100} color={r.used >= r.max ? C.warning : C.accent} />
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl border mb-4" style={{ borderColor: `${C.accent}30`, backgroundColor: `${C.accent}08` }}>
              <p className="text-[14px] font-semibold mb-1" style={{ color: C.text }}>ZENITH Pro</p>
              <p className="text-[12px] mb-3" style={{ color: C.text2 }}>Tudo ilimitado · Integrações com mentores · Análises avançadas · Suporte prioritário</p>
              <p className="text-[20px] font-bold" style={{ color: C.text }}>€9<span className="text-[13px] font-normal" style={{ color: C.text2 }}>/mês</span></p>
            </div>

            <PrimaryButton>Migrar para o Pro</PrimaryButton>
          </Card>

          <Card className="p-5">
            <SectionLabel>Preferências</SectionLabel>
            <div className="space-y-3">
              {[
                { label: "Início da semana", value: "Segunda-feira" },
                { label: "Fuso horário", value: "Europe/Lisbon" },
                { label: "Formato de data", value: "DD/MM/YYYY" },
                { label: "Aparência", value: "Escuro" },
              ].map(p => (
                <div key={p.label} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: C.border }}>
                  <p className="text-[13px]" style={{ color: C.text2 }}>{p.label}</p>
                  <button className="text-[13px] font-medium transition-colors duration-100" style={{ color: C.text }}
                    onMouseEnter={e => (e.currentTarget.style.color = C.accent)} onMouseLeave={e => (e.currentTarget.style.color = C.text)}>
                    {p.value}
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ─── Dashboard Screen (shell) ─────────────────────────────────────────────────
function DashboardScreen({ demoMode }: { demoMode: DemoMode }) {
  const [activeNav, setActiveNav] = useState<NavId>("dashboard")
  const filled = demoMode === "preenchido"

  const NAV_LABELS: Record<NavId, string> = {
    dashboard: "Dashboard", goals: "Metas", habits: "Hábitos",
    knowledge: "Base de conhecimento", projects: "Projects",
    calendar: "Calendário", analytics: "Análises", settings: "Configurações",
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: C.bg }}>
      <Sidebar active={activeNav} setActive={setActiveNav} />

      <div className="lg:ml-[232px] pb-20 lg:pb-10">
        {/* Top bar */}
        <header
          className="sticky top-0 z-20 h-[56px] flex items-center justify-between px-6 lg:px-8 border-b"
          style={{ backgroundColor: C.bg, borderColor: C.border }}
        >
          <p className="text-[14px] font-semibold hidden lg:block" style={{ color: C.text2 }}>
            {NAV_LABELS[activeNav]}
          </p>
          <div className="lg:hidden"><ZenithSidebarLogo color={C.text} /></div>
          <div className="flex items-center gap-2 ml-auto">
            <PrimaryButton small onClick={undefined}>
              <Icon.plus />
              New
            </PrimaryButton>
          </div>
        </header>

        <main className="px-6 lg:px-8 py-5 max-w-[1280px]">
          {activeNav === "dashboard" && <DashboardTab filled={filled} />}
          {activeNav === "goals" && <GoalsTab filled={filled} />}
          {activeNav === "habits" && <HabitsTab filled={filled} />}
          {activeNav === "knowledge" && <KnowledgeTab filled={filled} />}
          {activeNav === "projects" && <ProjectsTab filled={filled} />}
          {activeNav === "calendar" && <CalendarTab filled={filled} />}
          {activeNav === "analytics" && <AnalyticsTab filled={filled} />}
          {activeNav === "settings" && <SettingsTab filled={filled} />}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 h-14 border-t flex items-center z-30"
        style={{ backgroundColor: C.bg2, borderColor: C.border }}
      >
        {NAV_ITEMS.slice(0, 5).map(item => {
          const Ic = Icon[item.icon]
          const isActive = activeNav === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className="flex-1 flex flex-col items-center gap-1 py-2 transition-colors duration-100"
              style={{ color: isActive ? C.accent : C.text2 }}
            >
              <Ic />
              <span className="text-[9px] font-medium">{item.label.split(" ")[0]}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

// ─── Signup Screen ────────────────────────────────────────────────────────────
function SignupScreen({ demoMode, setScreen }: { demoMode: DemoMode; setScreen: (s: Screen) => void }) {
  const filled = demoMode === "preenchido"

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [touched, setTouched] = useState(false)
  const [success, setSuccess] = useState(false)

  // Sync fields when demoMode toggles
  useEffect(() => {
    setName(filled ? "Lucas Alves" : "")
    setEmail(filled ? "lucas@email.com" : "")
    setPassword(filled ? "securepassword1" : "")
    setTouched(false)
    setSuccess(false)
  }, [filled])

  const errors = {
    name: touched && !name.trim() ? "Obrigatório" : "",
    email: touched && !/\S+@\S+\.\S+/.test(email) ? "Digite um e-mail válido" : "",
    password: touched && password.length < 8 ? "Pelo menos 8 caracteres" : "",
  }
  const hasErrors = Object.values(errors).some(Boolean)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (name.trim() && /\S+@\S+\.\S+/.test(email) && password.length >= 8) {
      setSuccess(true)
      setTimeout(() => setScreen("dashboard"), 800)
    }
  }

  const inputCls = "w-full px-3.5 py-2.5 rounded-xl border text-[13px] outline-none transition-colors duration-100"
  const inputStyle = (err: string): React.CSSProperties => ({
    backgroundColor: C.bg2,
    borderColor: err ? C.error : C.border,
    color: C.text,
  })

  const features = [
    "Metas, hábitos e projetos em um só lugar",
    "Análise diária de consistência, aderência e tendências",
    "Análises semanais e insights de evolução pessoal",
    "Base de conhecimento para notas e reflexões",
  ]

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: C.bg }}>
      {/* Left panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-[400px] flex-shrink-0 p-12 border-r"
        style={{ backgroundColor: C.bg2, borderColor: C.border }}
      >
        <ZenithLockup color={C.text} tagline />

        <div className="space-y-8">
          <div>
            <h1 className="text-[30px] font-bold leading-tight mb-4" style={{ color: C.text }}>
              Seu sistema de<br />evolução pessoal.
            </h1>
            <p className="text-[14px] leading-relaxed" style={{ color: C.text2 }}>
              Metas, hábitos, projetos e conhecimento — reunidos em um espaço preciso, criado para execução e evolução de longo prazo.
            </p>
          </div>
          <div className="space-y-3.5">
            {features.map(f => (
              <div key={f} className="flex items-start gap-3">
                <div className="mt-0.5 w-4 h-4 rounded flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: `${C.success}18`, border: `1px solid ${C.success}40` }}>
                  <Icon.check />
                </div>
                <p className="text-[13px] leading-snug" style={{ color: C.text2 }}>{f}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[11px]" style={{ color: `${C.text2}50` }}>© 2026 ZENITH · Feito para pessoas ambiciosas</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div style={{ width: "100%", maxWidth: "380px" }}>
          <div className="lg:hidden mb-10">
            <ZenithLockup color={C.text} tagline />
          </div>

          <div className="mb-8">
            <h2 className="text-[22px] font-bold mb-1.5" style={{ color: C.text }}>Crie sua conta</h2>
            <p className="text-[14px]" style={{ color: C.text2 }}>Grátis para sempre · Sem necessidade de cartão</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label className="block text-[12px] font-medium mb-1.5" style={{ color: C.text2 }}>Nome completo</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Seu nome"
                className={inputCls}
                style={inputStyle(errors.name)}
                onFocus={e => (e.target.style.borderColor = errors.name ? C.error : C.accent)}
                onBlur={e => (e.target.style.borderColor = errors.name ? C.error : C.border)}
              />
              {errors.name && <p className="text-[12px] mt-1.5" style={{ color: C.error }}>{errors.name}</p>}
            </div>

            <div>
              <label className="block text-[12px] font-medium mb-1.5" style={{ color: C.text2 }}>Endereço de e-mail</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="voce@email.com"
                className={inputCls}
                style={inputStyle(errors.email)}
                onFocus={e => (e.target.style.borderColor = errors.email ? C.error : C.accent)}
                onBlur={e => (e.target.style.borderColor = errors.email ? C.error : C.border)}
              />
              {errors.email && <p className="text-[12px] mt-1.5" style={{ color: C.error }}>{errors.email}</p>}
            </div>

            <div>
              <label className="block text-[12px] font-medium mb-1.5" style={{ color: C.text2 }}>Senha</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Mín. de 8 caracteres"
                className={inputCls}
                style={inputStyle(errors.password)}
                onFocus={e => (e.target.style.borderColor = errors.password ? C.error : C.accent)}
                onBlur={e => (e.target.style.borderColor = errors.password ? C.error : C.border)}
              />
              {errors.password && <p className="text-[12px] mt-1.5" style={{ color: C.error }}>{errors.password}</p>}
              {password.length > 0 && !errors.password && (
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="h-[2px] flex-1 rounded-full" style={{ backgroundColor: password.length < 12 ? C.warning : C.success }} />
                  <div className="h-[2px] flex-1 rounded-full" style={{ backgroundColor: password.length >= 12 ? C.success : C.border }} />
                  <span className="text-[11px]" style={{ color: password.length < 12 ? C.warning : C.success }}>
                    {password.length < 12 ? "Moderada" : "Forte"}
                  </span>
                </div>
              )}
            </div>

            {touched && hasErrors && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl border" style={{ backgroundColor: `${C.error}0D`, borderColor: `${C.error}30`, color: C.error }}>
                <span className="flex-shrink-0 text-[12px]">⚠</span>
                <p className="text-[12px]">Corrija os erros acima para continuar.</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-[11px] rounded-xl text-[14px] font-semibold transition-colors duration-100"
              style={{ backgroundColor: success ? C.success : C.accent, color: "#fff" }}
              onMouseEnter={e => { if (!success) (e.currentTarget as HTMLElement).style.backgroundColor = "#3D6AE8" }}
              onMouseLeave={e => { if (!success) (e.currentTarget as HTMLElement).style.backgroundColor = C.accent }}
            >
              {success ? "Conta criada — entrando..." : "Criar conta"}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
            <span className="text-[12px]" style={{ color: C.text2 }}>ou</span>
            <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
          </div>

          <button
            className="w-full py-[11px] rounded-xl text-[14px] font-medium border transition-colors duration-100"
            style={{ borderColor: C.border, color: C.text2, backgroundColor: "transparent" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${C.accent}50`; (e.currentTarget as HTMLElement).style.color = C.text }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = C.border; (e.currentTarget as HTMLElement).style.color = C.text2 }}
          >
            Continuar com o Google
          </button>

          <p className="text-center text-[13px] mt-6" style={{ color: C.text2 }}>
            Já tem uma conta?{" "}
            <button
              className="font-medium transition-colors duration-100"
              style={{ color: C.accent }}
              onClick={() => setScreen("dashboard")}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
            >
              Entrar
            </button>
          </p>

          <p className="text-center text-[11px] mt-4 leading-relaxed" style={{ color: `${C.text2}55` }}>
            Ao continuar, você concorda com nossos <button className="underline">Termos</button> e com a <button className="underline">Política de Privacidade</button>.
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<Screen>("signup")
  const [demoMode, setDemoMode] = useState<DemoMode>("vazio")

  return (
    <div style={{ fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {/* Demo toggle */}
      <div
        className="fixed bottom-5 right-5 z-50 flex items-center gap-1 p-1 rounded-xl border shadow-lg"
        style={{ backgroundColor: C.bg2, borderColor: C.border }}
      >
        {(["vazio", "preenchido"] as DemoMode[]).map(m => (
          <button
            key={m}
            onClick={() => setDemoMode(m)}
            className="px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors duration-100 capitalize"
            style={{
              backgroundColor: demoMode === m ? C.accent : "transparent",
              color: demoMode === m ? "#fff" : C.text2,
            }}
          >
            {m}
          </button>
        ))}
        <div className="w-px h-4 mx-1" style={{ backgroundColor: C.border }} />
        <button
          onClick={() => setScreen(s => s === "signup" ? "dashboard" : "signup")}
          className="px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors duration-100"
          style={{ color: C.text2 }}
          onMouseEnter={e => (e.currentTarget.style.color = C.text)}
          onMouseLeave={e => (e.currentTarget.style.color = C.text2)}
        >
          {screen === "signup" ? "Visão geral →" : "← Cadastro"}
        </button>
      </div>

      {screen === "signup" && <SignupScreen demoMode={demoMode} setScreen={setScreen} />}
      {screen === "dashboard" && <DashboardScreen demoMode={demoMode} />}
    </div>
  )
}
