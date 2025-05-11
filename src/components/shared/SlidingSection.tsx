import React from "react";

const SlidingSection = ({
  elementsList,
}: {
  elementsList: React.ReactNode[];
}) => {
  const duplicatedElementsList = [...elementsList, ...elementsList];

  return (
    <div className="relative w-full overflow-hidden group">
      <div className="flex w-max animate-scroll gap-6 group-hover:[animation-play-state:paused]">
        {duplicatedElementsList.map((element, index) => (
          <React.Fragment key={index}>{element}</React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default SlidingSection;
