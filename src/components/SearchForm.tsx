import React, { useState, useEffect } from "react";

type Props = {
  setQuery: (q: { name: string; status: string; species: string; episode: string }) => void;
};

const SearchForm: React.FC<Props> = ({ setQuery }) => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [species, setSpecies] = useState("");
  const [episode, setEpisode] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const n = params.get("name") || "";
    const s = params.get("status") || "";
    const sp = params.get("species") || "";
    const e = params.get("episode") || "";

    setName(n);
    setStatus(s);
    setSpecies(sp);
    setEpisode(e);

    setQuery({ name: n, status: s, species: sp, episode: e });
  }, []);

  useEffect(() => {
    setQuery({ name, status, species, episode });

    const params = new URLSearchParams();
    if (name) params.set("name", name);
    if (status) params.set("status", status);
    if (species) params.set("species", species);
    if (episode) params.set("episode", episode);

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", newUrl);
  }, [name, status, species, episode]);

  return (
    <div className="bg-black rounded-xl shadow-md space-y-4">
      <div>
        <label className="block text-sm mb-3">Имя персонажа</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 rounded-lg bg-black border border-white focus:outline-none focus:ring focus:ring-gray-500"
          placeholder="rick"
        />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm mb-3">Жив?</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ backgroundPosition: "right 10px center" }}
            className="w-full p-2 pr-8 rounded-lg bg-black border border-white focus:outline-none focus:ring focus:ring-gray-500 cursor-pointer appearance-none bg-[url('/arrow.png')] bg-no-repeat"
          >
            <option value="">Все</option>
            <option value="alive">Жив</option>
            <option value="dead">Мертв</option>
            <option value="unknown">Неизвестно</option>
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-sm mb-3">Раса</label>
          <select
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            style={{ backgroundPosition: "right 10px center" }}
            className="w-full p-2 pr-8 rounded-lg bg-black border border-white focus:outline-none focus:ring focus:ring-gray-500 cursor-pointer appearance-none bg-[url('/arrow.png')] bg-no-repeat"
          >
            <option value="">Все</option>
            <option value="human">Human</option>
            <option value="humanoid">Humanoid</option>
            <option value="alien">Alien</option>
            <option value="robot">Robot</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm mb-3">Эпизод</label>
        <input
          type="text"
          value={episode}
          onChange={(e) => setEpisode(e.target.value)}
          className="w-full p-2 rounded-lg bg-black border border-white focus:outline-none focus:ring focus:ring-gray-500"
          placeholder="1"
        />
      </div>
    </div>
  );
};

export default SearchForm;
