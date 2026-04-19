'use client';

import { useState, useEffect } from 'react';
import { Filter, ArrowUpDown, Zap, Users } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import SearchBar from '@/components/shared/SearchBar';
import Modal from '@/components/shared/Modal';
import AssignmentTimeStep from './AssignmentTimeStep';

interface Learner {
  id: string;
  name: string;
  initials: string;
  color: string;
}

interface AssignLearnersStepProps {
  learners: Learner[];
  subStep: 'select' | 'time';
  onSelectedCountChange?: (count: number) => void;
}

export default function AssignLearnersStep({ learners, subStep, onSelectedCountChange }: AssignLearnersStepProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');
  const [autoAssignOpen, setAutoAssignOpen] = useState(false);

  useEffect(() => {
    onSelectedCountChange?.(selected.size);
  }, [selected.size, onSelectedCountChange]);

  const toggleLearner = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const deselectAll = () => setSelected(new Set());

  const filtered = learners.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  // Sub-step: Assignment Time
  if (subStep === 'time') {
    return <AssignmentTimeStep selectedCount={selected.size} />;
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Main area */}
      <div style={{ flex: 1, padding: 'var(--space-6)', overflowY: 'auto' }}>
        <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-1)' }}>
          Select learners
        </h2>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>
          Assign the right learners to this path
        </p>

        {/* Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Learners ({learners.length})
          </span>
          <div style={{ width: '200px' }}>
            <SearchBar placeholder="Search learners..." value={search} onChange={setSearch} />
          </div>
          <div style={{ flex: 1 }} />
          <button type="button" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
            <Filter size={14} /> Add Filter
          </button>
          <button type="button" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
            <ArrowUpDown size={14} /> Sort
          </button>
          <button type="button" onClick={() => setAutoAssignOpen(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-primary)', borderRadius: 'var(--radius-lg)', background: 'var(--color-primary-light)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-primary)', cursor: 'pointer' }}>
            <Zap size={14} /> Auto Assign
          </button>
        </div>

        {/* Learner grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)' }}>
          {filtered.map((learner) => {
            const isSelected = selected.has(learner.id);
            return (
              <button
                key={learner.id}
                type="button"
                onClick={() => toggleLearner(learner.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                  padding: 'var(--space-3) var(--space-4)',
                  background: isSelected ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                  border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <Avatar size={40} initials={learner.initials} color={learner.color} />
                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {learner.name}
                </span>
                {/* Checkbox */}
                <div style={{
                  width: '18px', height: '18px', borderRadius: 'var(--radius-sm)',
                  border: isSelected ? 'none' : '2px solid var(--color-border)',
                  background: isSelected ? 'var(--color-primary)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  {isSelected && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right panel — assigned learners */}
      <div
        style={{
          width: '280px',
          minWidth: '280px',
          borderLeft: '1px solid var(--color-border)',
          background: 'var(--color-bg-primary)',
          padding: 'var(--space-6)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: selected.size === 0 ? 'center' : 'flex-start',
          overflowY: 'auto',
        }}
      >
        {selected.size === 0 ? (
          <div style={{ textAlign: 'center' }}>
            <Users size={48} style={{ color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-3)' }} />
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', margin: 0 }}>
              No Assigned Learner
            </p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 'var(--space-4)' }}>
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                Assigned Learner ({selected.size})
              </span>
              <button
                type="button"
                onClick={deselectAll}
                style={{
                  background: 'none', border: 'none',
                  fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)',
                  cursor: 'pointer', textDecoration: 'underline',
                  padding: 0,
                }}
              >
                Deselect All
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', width: '100%' }}>
              {learners.filter((l) => selected.has(l.id)).map((l) => (
                <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <Avatar size={32} initials={l.initials} color={l.color} />
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>{l.name}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Auto Assign Modal */}
      <Modal open={autoAssignOpen} onClose={() => setAutoAssignOpen(false)} title="Auto Assign" width="480px">
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>
          Assign learners who are in a Division and the working model automatically
        </p>
        <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
          When the learner was added by:
        </div>
        {['Division', 'Department', 'Group'].map((field) => (
          <div key={field} style={{ marginBottom: 'var(--space-3)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
              {field}
            </label>
            <select style={{
              width: '100%', height: '40px', padding: '0 var(--space-3)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)',
            }}>
              <option>Student</option>
            </select>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-4)' }}>
          <button type="button" onClick={() => setAutoAssignOpen(false)} style={{
            height: '40px', padding: '0 var(--space-5)',
            background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', cursor: 'pointer',
          }}>
            Apply
          </button>
        </div>
      </Modal>
    </div>
  );
}
