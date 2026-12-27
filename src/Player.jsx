const cardAccentStyle = {
  background:
    "linear-gradient(145deg, rgba(15, 23, 42, 0.96), rgba(30, 41, 59, 0.92))",
  boxShadow: "0 20px 45px -15px rgba(0, 0, 0, 0.65)",
};

const badgeStyle = {
  background: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
  color: "#04111d",
};

export default function Player({
  name = "Unknown Player",
  team = "Free Agent",
  nationality = "International",
  jerseyNumber = 0,
  age = 21,
  image = "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80",
}) {
  return (
    <article
      style={cardAccentStyle}
      className="group overflow-hidden rounded-3xl border border-white/10 text-white transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50"
    >
      <div className="relative h-56 w-full overflow-hidden bg-slate-900">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          style={badgeStyle}
          className="absolute top-3.5 right-3.5 rounded-full px-3 py-1 text-xs font-extrabold tracking-wide"
        >
          #{jerseyNumber}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">
            {name}
          </h2>
          <p className="mt-0.5 text-sm font-medium text-cyan-300">{team}</p>
        </div>

        <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3.5 text-xs">
          <div>
            <dt className="text-slate-400 uppercase tracking-wider">
              Nationality
            </dt>
            <dd className="mt-1 font-semibold text-slate-100">
              {nationality}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400 uppercase tracking-wider">Age</dt>
            <dd className="mt-1 font-semibold text-slate-100">{age} yrs</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
