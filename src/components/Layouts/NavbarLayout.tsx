const NavbarLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <nav className="navbar w-full h-[3.5rem] bg-base-100 fixed top-0 left-0 right-0 z-50 border-b border-primary/20">
      <div className="container flex items-center justify-between mx-auto px-4">
        {children}
      </div>
    </nav>
  );
};

export default NavbarLayout;
