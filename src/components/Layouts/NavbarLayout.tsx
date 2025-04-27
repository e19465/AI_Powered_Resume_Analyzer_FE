const NavbarLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <nav className="navbar w-full h-[3rem] bg-base-100 shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="container flex items-center justify-between mx-auto px-4">
        {children}
      </div>
    </nav>
  );
};

export default NavbarLayout;
