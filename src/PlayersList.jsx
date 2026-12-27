import Player from "./Player";
import { players } from "./players";

export default function PlayersList() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Squad Roster
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Featured Football Players
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {players.map((player) => (
          <Player key={player.id ?? player.name} {...player} />
        ))}
      </div>
    </section>
  );
}
