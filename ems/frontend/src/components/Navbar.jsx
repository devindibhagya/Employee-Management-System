const Navbar = ({ title, subtitle, action }) => {
  return (
    <header className="flex items-center justify-between px-8 py-7 border-b border-line">
      <div>
        <h1 className="font-display text-[28px] leading-tight text-ink">{title}</h1>
        {subtitle && <p className="text-slate text-sm mt-1">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
};

export default Navbar;
