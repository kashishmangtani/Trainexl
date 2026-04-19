interface GreetingHeaderProps {
  name: string;
  emoji: string;
}

export default function GreetingHeader({ name, emoji }: GreetingHeaderProps) {
  return (
    <h1
      style={{
        fontSize: 'var(--font-size-3xl)',
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-text-primary)',
        lineHeight: 'var(--line-height-tight)',
        margin: 0,
      }}
    >
      Good morning, {name}{emoji}
    </h1>
  );
}
