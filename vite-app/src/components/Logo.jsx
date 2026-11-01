export default function Logo({ href = '#home', className = '' }) {
  return (
    <a href={href} className={`logo ${className}`.trim()}>
      JFC <span>GYM</span>
    </a>
  );
}
