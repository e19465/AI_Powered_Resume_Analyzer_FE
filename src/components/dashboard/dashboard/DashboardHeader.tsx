const DashboardHeader = () => {
  const title = "Welcome back!";
  const description = "Here's your resume analysis summary";
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-primary">{title}</h1>
      <p className="mt-2 text-accent">{description}</p>
    </div>
  );
};

export default DashboardHeader;
