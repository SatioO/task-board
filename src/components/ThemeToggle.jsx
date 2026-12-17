export default function ThemeToggle({ theme, onToggle }) {
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button type="button" className="theme-toggle" aria-label={`Switch to ${next} theme`} onClick={onToggle}>
      {next === 'dark' ? 'Dark' : 'Light'}
    </button>
  );
}
