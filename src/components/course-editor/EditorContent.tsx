'use client';

interface EditorContentProps {
  title: string;
  subtitle: string;
  paragraphs: string[];
  editable?: boolean;
  onTitleChange?: (title: string) => void;
  onSubtitleChange?: (subtitle: string) => void;
  onParagraphsChange?: (paragraphs: string[]) => void;
}

export default function EditorContent({ title, subtitle, paragraphs, editable, onTitleChange, onSubtitleChange, onParagraphsChange }: EditorContentProps) {
  const handleParagraphChange = (index: number, text: string) => {
    if (!onParagraphsChange) return;
    const updated = [...paragraphs];
    updated[index] = text;
    onParagraphsChange(updated);
  };

  const addParagraph = () => {
    if (!onParagraphsChange) return;
    onParagraphsChange([...paragraphs, '']);
  };

  if (editable) {
    return (
      <div style={{ padding: 'var(--space-6) var(--space-8)', maxWidth: '720px' }}>
        <div
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => onTitleChange?.(e.currentTarget.textContent || '')}
          style={{
            fontSize: 'var(--font-size-3xl)',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-text-primary)',
            lineHeight: 'var(--line-height-tight)',
            margin: '0 0 var(--space-4)',
            outline: 'none',
            minHeight: '40px',
          }}
        >
          {title}
        </div>

        <div
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => onSubtitleChange?.(e.currentTarget.textContent || '')}
          style={{
            fontSize: 'var(--font-size-lg)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-primary)',
            lineHeight: 'var(--line-height-snug)',
            margin: '0 0 var(--space-4)',
            outline: 'none',
            minHeight: '24px',
          }}
          data-placeholder="Add a subtitle..."
        >
          {subtitle}
        </div>

        {paragraphs.map((p, i) => (
          <div
            key={i}
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => handleParagraphChange(i, e.currentTarget.textContent || '')}
            style={{
              fontSize: 'var(--font-size-base)',
              color: 'var(--color-text-primary)',
              lineHeight: 'var(--line-height-relaxed)',
              margin: '0 0 var(--space-4)',
              outline: 'none',
              minHeight: '20px',
              borderLeft: '2px solid transparent',
              paddingLeft: 'var(--space-2)',
              transition: 'border-color var(--transition-fast)',
            }}
            onFocus={(e) => { e.currentTarget.style.borderLeftColor = 'var(--color-primary)'; }}
            onBlurCapture={(e) => { e.currentTarget.style.borderLeftColor = 'transparent'; }}
          >
            {p}
          </div>
        ))}

        {/* Add paragraph button */}
        <button
          type="button"
          onClick={addParagraph}
          style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-2) 0', background: 'none', border: 'none',
            cursor: 'pointer', color: 'var(--color-text-tertiary)',
            fontSize: 'var(--font-size-sm)',
          }}
        >
          + Add paragraph
        </button>
      </div>
    );
  }

  // Read-only mode (backward compatible)
  return (
    <div style={{ padding: 'var(--space-6) var(--space-8)', maxWidth: '720px' }}>
      <h1 style={{
        fontSize: 'var(--font-size-3xl)',
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-text-primary)',
        lineHeight: 'var(--line-height-tight)',
        margin: '0 0 var(--space-4)',
      }}>
        {title}
      </h1>

      <h2 style={{
        fontSize: 'var(--font-size-lg)',
        fontWeight: 'var(--font-weight-semibold)',
        color: 'var(--color-text-primary)',
        lineHeight: 'var(--line-height-snug)',
        margin: '0 0 var(--space-4)',
      }}>
        {subtitle}
      </h2>

      {paragraphs.map((p, i) => (
        <p
          key={i}
          style={{
            fontSize: 'var(--font-size-base)',
            color: 'var(--color-text-primary)',
            lineHeight: 'var(--line-height-relaxed)',
            margin: '0 0 var(--space-4)',
          }}
        >
          {p}
        </p>
      ))}
    </div>
  );
}
