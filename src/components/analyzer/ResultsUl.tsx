const ResultsUl = ({ sentences }: { sentences: string[] }) => {
  return (
    <ul className="space-y-1">
      {sentences.map((sentence, index) => (
        <li
          key={index}
          className="leading-relaxed bg-base-300 rounded-lg p-3 text-base-content/90 font-semibold"
        >
          {sentence}
        </li>
      ))}
    </ul>
  );
};

export default ResultsUl;
