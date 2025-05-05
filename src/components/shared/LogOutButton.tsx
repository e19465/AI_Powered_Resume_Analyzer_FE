"use client";

const LogOutButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      className="flex items-center gap-2 text-primary hover:scale-105 transition-transform duration-200 cursor-pointer bg-primary/10 px-4 py-2 rounded-md shadow-md shadow-primary/50 border border-primary/50"
      onClick={onClick}
    >
      <span className="hidden lg:block text-primary">Logout</span>
    </button>
  );
};

export default LogOutButton;
