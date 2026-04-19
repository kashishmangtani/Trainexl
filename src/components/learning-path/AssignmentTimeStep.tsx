'use client';

import { useState } from 'react';
import CalendarPicker from '@/components/shared/CalendarPicker';

interface AssignmentTimeStepProps {
  selectedCount: number;
}

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5);

export default function AssignmentTimeStep({ selectedCount }: AssignmentTimeStepProps) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [startHour, setStartHour] = useState(10);
  const [startMinute, setStartMinute] = useState(0);
  const [startPeriod, setStartPeriod] = useState<'AM' | 'PM'>('AM');
  const [endHour, setEndHour] = useState(10);
  const [endMinute, setEndMinute] = useState(0);
  const [endPeriod, setEndPeriod] = useState<'AM' | 'PM'>('AM');
  const [useTimezone, setUseTimezone] = useState(true);

  const selectStyle: React.CSSProperties = {
    height: '40px',
    padding: '0 var(--space-3)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-lg)',
    fontSize: 'var(--font-size-sm)',
    color: 'var(--color-text-primary)',
    background: 'var(--color-bg-primary)',
    outline: 'none',
    cursor: 'pointer',
    minWidth: '70px',
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: 'var(--space-6)' }}>
      <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
        Assignment Time
      </h2>
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-6)' }}>
        Configure the start and end time configuration for scheduling tasks.
      </p>

      {/* Dual calendars */}
      <div style={{ display: 'flex', gap: 'var(--space-6)', marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
        {/* Start Date */}
        <div>
          <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>
            Start Date
          </div>
          <CalendarPicker selectedDate={startDate} onSelect={setStartDate} />

          {/* Time picker */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-3)' }}>
            <select value={startHour} onChange={(e) => setStartHour(Number(e.target.value))} style={selectStyle}>
              {HOURS.map((h) => (
                <option key={h} value={h}>{String(h).padStart(2, '0')}</option>
              ))}
            </select>
            <span style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)' }}>:</span>
            <select value={startMinute} onChange={(e) => setStartMinute(Number(e.target.value))} style={selectStyle}>
              {MINUTES.map((m) => (
                <option key={m} value={m}>{String(m).padStart(2, '0')}</option>
              ))}
            </select>
            <select value={startPeriod} onChange={(e) => setStartPeriod(e.target.value as 'AM' | 'PM')} style={selectStyle}>
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
        </div>

        {/* End Date */}
        <div>
          <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>
            End Date
          </div>
          <CalendarPicker selectedDate={endDate} onSelect={setEndDate} />

          {/* Time picker */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-3)' }}>
            <select value={endHour} onChange={(e) => setEndHour(Number(e.target.value))} style={selectStyle}>
              {HOURS.map((h) => (
                <option key={h} value={h}>{String(h).padStart(2, '0')}</option>
              ))}
            </select>
            <span style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)' }}>:</span>
            <select value={endMinute} onChange={(e) => setEndMinute(Number(e.target.value))} style={selectStyle}>
              {MINUTES.map((m) => (
                <option key={m} value={m}>{String(m).padStart(2, '0')}</option>
              ))}
            </select>
            <select value={endPeriod} onChange={(e) => setEndPeriod(e.target.value as 'AM' | 'PM')} style={selectStyle}>
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
        </div>
      </div>

      {/* Timezone checkbox */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3) 0' }}>
        <button
          type="button"
          onClick={() => setUseTimezone(!useTimezone)}
          style={{
            width: '18px', height: '18px', borderRadius: 'var(--radius-sm)',
            border: useTimezone ? 'none' : '2px solid var(--color-border)',
            background: useTimezone ? 'var(--color-primary)' : 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            cursor: 'pointer', padding: 0,
          }}
        >
          {useTimezone && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </button>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
          GMT +5:00 Islamabad Time (Asia/Karachi)
        </span>
      </div>
    </div>
  );
}
