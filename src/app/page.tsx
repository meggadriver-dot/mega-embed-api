import Link from "next/link";
import { Activity, Clapperboard, Code2, Database, KeyRound, Radio, ShieldCheck, Tv2 } from "lucide-react";

const stats = [
  { label: "Requisições hoje", value: "—", icon: Activity, note: "Aguardando telemetria" },
  { label: "Mídias cadastradas", value: "—", icon: Clapperboard, note: "Banco ainda não conectado" },
  { label: "Fontes ativas", value: "0", icon: Radio, note: "Nenhuma fonte autorizada" },
  { label: "Chaves de API", value: "0", icon: KeyRound, note: "Nenhuma chave emitida" },
];

const modules = [
  { title: "Filmes", desc: "Catálogo, metadados e fontes de reprodução.", icon: Clapperboard },
  { title: "Séries", desc: "Temporadas, episódios e fontes por episódio.", icon: Tv2 },
  { title: "Canais", desc: "Canais ao vivo e categorias licenciadas.", icon: Radio },
  { title: "Fontes", desc: "Provedores autorizados, prioridade e saúde.", icon: Database },
  { title: "Chaves de API", desc: "Credenciais, escopos, domínios e limites.", icon: KeyRound },
  { title: "Documentação", desc: "Referência REST e exemplos de integração.", icon: Code2 },
];

export default function Home() {
  return <main className="min-h-screen">
    <div className="mx-auto flex max-w-7xl gap-8 px-5 py-7 lg:px-8">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-[var(--line)] pr-6 md:flex">
        <div className="mb-10 flex items-center gap-3"><div className="rounded-xl bg-blue-500 p-2"><Tv2 size={22}/></div><div><p className="font-bold tracking-wide">MEGA<span className="text-blue-400">EMBED</span></p><p className="text-xs text-slate-400">API CONTROL CENTER</p></div></div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Workspace</p>
        <nav className="space-y-2 text-sm"><div className="rounded-xl bg-blue-500/15 px-4 py-3 font-semibold text-blue-300">Visão geral</div>{["Filmes","Séries","Canais","Fontes","Chaves de API","Usuários","Logs","Configurações"].map(x=><div key={x} className="rounded-xl px-4 py-3 text-slate-400">{x}</div>)}</nav>
        <div className="mt-auto rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4"><ShieldCheck className="mb-2 text-emerald-400"/><p className="text-sm font-semibold">Ambiente protegido</p><p className="mt-1 text-xs leading-5 text-slate-400">Configure autenticação e fontes autorizadas antes de publicar.</p></div>
      </aside>
      <section className="min-w-0 flex-1">
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm text-blue-300">PAINEL DE CONTROLE</p><h1 className="mt-1 text-3xl font-bold tracking-tight">Visão geral</h1><p className="mt-2 text-sm text-slate-400">Gerencie catálogo, fontes e integrações em um só lugar.</p></div><span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs font-medium text-amber-200">Configuração inicial</span></header>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(({label,value,icon:Icon,note})=><article key={label} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5"><div className="flex items-center justify-between text-sm text-slate-400"><span>{label}</span><Icon size={19} className="text-blue-300"/></div><p className="mt-5 text-3xl font-bold">{value}</p><p className="mt-2 text-xs text-slate-500">{note}</p></article>)}</div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]"><section className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6"><h2 className="text-lg font-semibold">Módulos da plataforma</h2><p className="mt-1 text-sm text-slate-400">Estrutura inicial pronta para configuração.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{modules.map(({title,desc,icon:Icon})=><div key={title} className="rounded-xl border border-[var(--line)] bg-slate-950/30 p-4"><Icon size={20} className="mb-3 text-blue-300"/><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-5 text-slate-400">{desc}</p></div>)}</div></section>
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6"><h2 className="text-lg font-semibold">Próximas etapas</h2><ol className="mt-5 space-y-4 text-sm">{["Conectar PostgreSQL e aplicar migrations","Configurar autenticação de administradores","Cadastrar fontes com autorização comprovada","Emitir chaves e definir limites de uso","Validar endpoints e publicar documentação"].map((s,i)=><li key={s} className="flex gap-3"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-xs text-blue-300">{i+1}</span><span className="text-slate-300">{s}</span></li>)}</ol><Link href="/api/health" className="mt-7 inline-flex rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold hover:bg-blue-500">Verificar API</Link></section></div>
        <footer className="mt-8 border-t border-[var(--line)] pt-5 text-xs text-slate-500">MegaEmbed API · Base de desenvolvimento · Dados reais aparecem após conectar os serviços.</footer>
      </section>
    </div>
  </main>;
}
