import React from "react";
type ScoreBadgeProps = {
  score: number;
};

const ScoreBadge: React.FC<ScoreBadgeProps> = ({ score }) => {
  let bgClass = "bg-badge-red";
  let textClass = "text-red-600";
  let label = "Hay que revisar";

  if (score > 70) {
    bgClass = "bg-badge-green";
    textClass = "text-green-600";
    label = "Fuerte";
  } else if (score > 49) {
    bgClass = "bg-badge-yellow";
    textClass = "text-yellow-600";
    label = "Buen inicio";
  }

  return (
    <div className={`inline-flex items-center rounded-full px-3 py-1 ${bgClass}`}>
      <p className={`text-sm font-medium ${textClass}`}>{label}</p>
    </div>
  );
};

export default ScoreBadge;
