import { ArrowRight, Info, School as SchoolIcon, Users } from 'lucide-react'

function RoleCard({ icon: Icon, title, text, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="press flex w-full items-center gap-4 rounded-2xl border-[1.5px] border-ink bg-card p-4 text-left"
    >
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-ink text-paper">
        <Icon size={26} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[20px] font-extrabold leading-tight">{title}</span>
        <span className="mt-1 block text-[14px] leading-snug text-dim">{text}</span>
      </span>
      <ArrowRight size={22} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
    </button>
  )
}

export default function Home({ go }) {
  return (
    <main className="flex min-h-dvh flex-col">
      <section className="bg-ink px-6 pb-9 pt-6 text-paper">
        <div className="flex items-center justify-between">
          <span className="font-display text-[20px] uppercase tracking-wide">BookBridge</span>
          <span className="eyebrow text-mute">Team ImpactX</span>
        </div>
        <h1 className="display mt-10 text-[84px]">
          Find
          <br />
          before
          <br />
          <span className="text-accent">you buy.</span>
        </h1>
        <p className="mt-5 max-w-[19rem] text-[18px] font-semibold leading-snug">
          BookBridge passes used school books on to the next child.
        </p>
      </section>

      <section className="flex flex-1 flex-col px-4 pb-6 pt-5">
        <h2 className="eyebrow px-1 text-dim">Who are you?</h2>
        <div className="mt-3 space-y-3">
          <RoleCard
            icon={Users}
            title="I'm a parent"
            text="Find books before you buy"
            onClick={() => go('parent')}
          />
          <RoleCard
            icon={SchoolIcon}
            title="I'm a school"
            text="Pass books on safely"
            onClick={() => go('school')}
          />
        </div>
        <p className="mt-auto flex items-center gap-2 px-1 pt-6 text-[13px] text-dim">
          <Info size={16} strokeWidth={2.25} className="shrink-0" aria-hidden="true" />
          Demo data: all schools and families are made up.
        </p>
      </section>
    </main>
  )
}
