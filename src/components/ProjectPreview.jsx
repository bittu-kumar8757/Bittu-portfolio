import {
  GitBranch,
  Terminal,
  Video,
  Mic,
  MessageSquare,
  BookOpen,
  Cloud,
  Check,
} from 'lucide-react';

export default function ProjectPreview({ type }) {
  if (type === 'github-clone') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#0b1120] via-[#0d1117] to-[#0f172a] border-b border-white/10 p-4 flex flex-col justify-between">
        {/* Top bar */}
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <div className="flex items-center gap-1.5 text-cyan-300">
            <GitBranch className="h-3.5 w-3.5" />
            <span>bittu/apna-github</span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-[10px]">
            <Cloud className="h-2.5 w-2.5" />
            AWS S3
          </span>
        </div>

        {/* Mini CLI Window */}
        <div className="rounded-xl bg-[#090d16]/90 border border-white/10 p-3 font-mono text-[11px] space-y-1.5 shadow-inner">
          <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] pb-1 border-b border-white/5">
            <Terminal className="h-3 w-3 text-cyan-400" />
            custom-git-cli
          </div>
          <div className="text-zinc-300">
            <span className="text-emerald-400">$</span> apna init &amp;&amp; add .
          </div>
          <div className="text-zinc-300">
            <span className="text-emerald-400">$</span> apna commit -m &quot;sync s3&quot;
          </div>
          <div className="text-cyan-300 flex items-center gap-1">
            <Check className="h-3 w-3 text-emerald-400" />
            push · pull · revert ready
          </div>
        </div>

        {/* Bottom Socket badge */}
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Socket.IO room connected
          </span>
          <span className="text-indigo-300">JWT · bcrypt</span>
        </div>
      </div>
    );
  }

  if (type === 'video-call') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#0c1222] via-[#111226] to-[#0a0f1d] border-b border-white/10 p-4 flex flex-col justify-between">
        {/* Top bar */}
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-zinc-200">
            <Video className="h-3.5 w-3.5 text-indigo-300" />
            Room #dev-sync
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            LIVE
          </span>
        </div>

        {/* Mock Video Grid + Live Chat */}
        <div className="grid grid-cols-12 gap-2.5 flex-1 my-2.5 min-h-0">
          <div className="col-span-8 grid grid-cols-2 gap-1.5">
            {['BK', 'AR', 'SN', 'RK'].map((initials, idx) => (
              <div
                key={initials}
                className={`rounded-lg border flex items-center justify-center font-display text-xs font-semibold ${
                  idx === 0
                    ? 'bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border-cyan-400/40 text-cyan-200'
                    : 'bg-white/[0.04] border-white/10 text-zinc-300'
                }`}
              >
                {initials}
              </div>
            ))}
          </div>
          <div className="col-span-4 rounded-lg bg-black/40 border border-white/10 p-2 flex flex-col justify-between">
            <div className="flex items-center gap-1 text-[9px] font-mono text-zinc-400">
              <MessageSquare className="h-2.5 w-2.5 text-cyan-300" />
              Chat
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-white/15" />
              <div className="h-1.5 w-3/4 rounded bg-cyan-400/35" />
              <div className="h-1.5 w-5/6 rounded bg-white/10" />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-zinc-200">
            <Mic className="h-3 w-3" />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/25 border border-cyan-400/40 text-cyan-200">
            <Video className="h-3 w-3" />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-zinc-200">
            <MessageSquare className="h-3 w-3" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#0e0f17] via-[#12121f] to-[#0b131d] border-b border-white/10 p-4 flex flex-col justify-between">
      {/* Top Nav */}
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-display font-bold tracking-tight text-white">
          Shree Hansa <span className="text-cyan-300">Library</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-200 text-[10px] font-mono">
            <BookOpen className="h-2.5 w-2.5" />
            Admin Panel
          </span>
        </div>
      </div>

      {/* Library Management Stats Cards */}
      <div className="grid grid-cols-3 gap-2 my-2.5">
        {[
          { label: 'Seats', color: 'from-cyan-500/25 to-sky-500/10', status: 'Active' },
          { label: 'Members', color: 'from-indigo-500/25 to-violet-500/10', status: 'Records' },
          { label: 'Fees', color: 'from-emerald-500/20 to-cyan-500/10', status: 'Tracked' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg bg-white/[0.03] border border-white/10 p-2 flex flex-col gap-1.5"
          >
            <div className={`h-11 rounded-md bg-gradient-to-br ${item.color} border border-white/5 flex items-center justify-center`}>
              <span className="font-mono text-[10px] text-white/90">{item.label}</span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-zinc-300 font-medium">{item.status}</span>
              <Check className="h-3 w-3 text-emerald-400" />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Status */}
      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>MongoDB Atlas</span>
        <span className="text-emerald-300">Management Ready</span>
      </div>
    </div>
  );
}