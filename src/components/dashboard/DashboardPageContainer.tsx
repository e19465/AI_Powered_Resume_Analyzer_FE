const DashboardPageContainer = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return <div className="min-h-screen p-6">{children}</div>;
};

export default DashboardPageContainer;
