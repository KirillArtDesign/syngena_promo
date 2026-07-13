import Logo from './Logo';

export default function Header() {
  return (
    <header className="site-header" id="site-header">
      <p className="site-header__meta">20 августа 2026</p>
      <Logo />
      <p className="site-header__meta site-header__meta--right">Институт защиты семян Syngenta (г. Воронеж)</p>
      <p className="site-header__mobile-meta">20 августа 2026 <span>•</span> Институт защиты семян Syngenta<br />(г. Воронеж)</p>
    </header>
  );
}
