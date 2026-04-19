import Avatar from '@/components/shared/Avatar';
import { Plus } from 'lucide-react';

interface Trainer {
  name: string;
  role: string;
  initials: string;
  color: string;
}

interface TrainerAvatarGroupProps {
  trainers: Trainer[];
}

export default function TrainerAvatarGroup({ trainers }: TrainerAvatarGroupProps) {
  return (
    <div>
      <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)' }}>
        Trainers
      </h3>
      <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {trainers.map((trainer) => (
          <div key={trainer.name} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', minWidth: '200px' }}>
            <Avatar size={40} initials={trainer.initials} color={trainer.color} />
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {trainer.name}
              </div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)' }}>
                {trainer.role}
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px dashed var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            background: 'transparent',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
          }}
        >
          <Plus size={14} /> Add trainer
        </button>
      </div>
    </div>
  );
}
