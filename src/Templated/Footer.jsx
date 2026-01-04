const Footer = () => {
  return (
    <footer className="h-[40px] bg-white/30 backdrop-blur-md border-t border-slate-200/50 px-6 py-3 pb-safe">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">
        v1.0.0 • {new Date().getFullYear()} developed by swapnanil paul.
      </p>
    </footer>
  );
};

export default Footer;
