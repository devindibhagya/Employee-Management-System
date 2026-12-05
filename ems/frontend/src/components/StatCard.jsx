const StatCard = ({ label, value, icon: Icon, tint = "teal" }) => {
  const tints = {
    teal: "bg-teal-light text-teal-dark",
    amber: "bg-amber-light text-ink",
    coral: "bg-coral-light text-coral",
    slate: "bg-parchment text-ink",
  };

  return (
    <div className="border border-line rounded-lg p-5 bg-white flex items-start justify-between">
      <div>
        <p className="text-sm text-slate mb-2">{label}</p>
        <p className="font-display text-3xl text-ink">{value}</p>
      </div>
      <div className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${tints[tint]}`}>
        <Icon size={19} strokeWidth={2} />
      </div>
    </div>
  );
};

export default StatCard;
