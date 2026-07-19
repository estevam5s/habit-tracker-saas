'use client';

import { Bell, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';
import { notifications } from '@/lib/mock-data';

const typeConfig: Record<string, { icon: any; color: string; bg: string }> = {
  warning: { icon: AlertTriangle, color: '#f97316', bg: 'rgba(249,115,22,0.1)' },
  success: { icon: CheckCircle2, color: '#4ade80', bg: 'rgba(74,222,128,0.1)' },
  info: { icon: Info, color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
};

export default function NotificationsPage() {
  return (
    <>
      <PageHeader title="Notificações" subtitle="Fique por dentro de tudo que importa" />

      <div className="space-y-3">
        {notifications.map(n => {
          const cfg = typeConfig[n.type];
          return (
            <Card key={n.id}>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: cfg.bg }}>
                  <cfg.icon className="h-4 w-4" style={{ color: cfg.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[13px] font-semibold text-white">{n.title}</h3>
                    <span className="text-[10px] text-[#666]">{n.time}</span>
                  </div>
                  <p className="text-[12px] text-[#999] mt-0.5">{n.desc}</p>
                </div>
                <button className="p-1.5 rounded-md text-[#555] hover:text-white hover:bg-white/5">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
