const AuthFormContainer = ({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) => {
  return (
    <div className="w-full h-auto">
      <div className="card w-full h-full bg-base-100">
        <div className="card-body flex flex-col items-center justify-start p-0">
          <h2 className="card-title text-2xl font-bold text-center mb-1">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthFormContainer;
