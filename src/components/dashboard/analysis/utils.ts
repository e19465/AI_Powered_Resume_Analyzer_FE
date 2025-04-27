export const getScoreColor = (score: number): string => {
  if (score >= 8) return "success";
  if (score >= 6) return "primary";
  if (score >= 4) return "warning";
  return "error";
};

export const getScoreText = (score: number): string => {
  if (score >= 8) return "Excellent Match";
  if (score >= 6) return "Good Match";
  if (score >= 4) return "Fair Match";
  return "Poor Match";
};
