import HeadSection from "./HeadSection";

const SitePageContainer = ({
  children,
  title,
  description,
}: {
  children: React.ReactNode;
  title: string;
  description: string;
}) => {
  return (
    <div className="min-h-screen bg-base-100">
      {/* Hero Section */}
      <HeadSection title={title} description={description} />

      {/* Page Content */}
      <div className="container mx-auto px-4 py-12">{children}</div>
    </div>
  );
};

export default SitePageContainer;
