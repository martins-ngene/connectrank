import React from 'react';
import { Users, Crown, ShieldCheck, Clock } from 'lucide-react';
import { Candidate } from '../types';

interface StatBannerProps {
  candidates: Candidate[];
  totalIndexed: number;
  sessionId: string | null;
  secondsRemaining: number | null;
}

export const StatBanner: React.FC<StatBannerProps> = ({ candidates, totalIndexed, sessionId, secondsRemaining }) => {
  const decisionMakersCount = candidates.filter(
    (c) => c.seniority_tier === 'Direct Decision Maker' || c.seniority_tier === 'Engineering Lead',
  ).length;

  const formatMinutes = (sec: number) => `${Math.floor(sec / 60)}m left`;

  const stats = [
    { icon: Users, label: 'Indexed', value: totalIndexed.toLocaleString(), tone: 'text-flow bg-flow/10' },
    { icon: Crown, label: 'Decision makers', value: String(decisionMakersCount), tone: 'text-[#b07a00] dark:text-butter bg-butter/25' },
    { icon: ShieldCheck, label: 'Storage', value: '0-RAM', tone: 'text-mint bg-mint/12' },
    {
      icon: Clock,
      label: 'Session',
      value: sessionId && secondsRemaining ? formatMinutes(secondsRemaining) : totalIndexed > 0 ? 'Demo' : 'Empty',
      tone: 'text-sky bg-sky/15',
    },
  ];

  return (
    <div className="grid w-full grid-cols-2 gap-2">
      {stats.map(({ icon: Icon, label, value, tone }) => (
        <div key={label} className="rounded-2xl bg-paper-2/70 p-3 ring-1 ring-line">
          <div className="flex items-center gap-2">
            <span className={`grid size-6 place-items-center rounded-full ${tone}`}>
              <Icon className="size-3.5" />
            </span>
            <span className="truncate text-[0.72rem] text-muted">{label}</span>
          </div>
          <div className="mt-2 truncate text-[1.25rem] leading-none font-medium tracking-[-0.03em] text-ink">{value}</div>
        </div>
      ))}
    </div>
  );
};
