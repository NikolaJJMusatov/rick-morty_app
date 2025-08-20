import React, { useEffect, useState } from "react";
import CharacterCard from "./components/CharacterCard";
import SearchForm from "./components/SearchForm";
import { type Character } from "./utilits/types";
import toast, { Toaster }  from "react-hot-toast";

type CharacterQuery = {
  name: string;
  status: string;
  species: string;
  episode: string;
};

const RickMortyApp: React.FC = () => {
  const [query, setQuery] = useState<CharacterQuery>({
    name: "",
    status: "",
    species: "",
    episode: "",
  });

  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery({
      name: params.get("name") || "",
      status: params.get("status") || "",
      species: params.get("species") || "",
      episode: params.get("episode") || "",
    });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.name) params.set("name", query.name);
    if (query.status) params.set("status", query.status);
    if (query.species) params.set("species", query.species);
    if (query.episode) params.set("episode", query.episode);

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", newUrl);
  }, [query]);

  useEffect(() => {
    setCharacters([]);
    setPage(1);
  }, [query]);

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);

      try {
        let charactersData: Character[] = [];

        if (query.episode) {
          const epRes = await fetch(
            `https://rickandmortyapi.com/api/episode/${query.episode}`
          );

          if (epRes.status === 404) {
            charactersData = [];
            setHasMore(false);
          } else if (!epRes.ok) {
            throw new Error("Ошибка загрузки эпизода");
          } else {
            const epData = await epRes.json();
            const charRequests = epData.characters.map((url: string) =>
              fetch(url).then((res) => res.json())
            );
            charactersData = await Promise.all(charRequests);

            if (query.name) {
              charactersData = charactersData.filter((c) =>
                c.name.toLowerCase().includes(query.name.toLowerCase())
              );
            }
            if (query.status) {
              charactersData = charactersData.filter(
                (c) => c.status.toLowerCase() === query.status
              );
            }
            if (query.species) {
              charactersData = charactersData.filter(
                (c) => c.species.toLowerCase() === query.species
              );
            }

            setHasMore(false);
          }
        } else {
          let url = `https://rickandmortyapi.com/api/character/?page=${page}&`;
          if (query.name) url += `name=${query.name}&`;
          if (query.status) url += `status=${query.status}&`;
          if (query.species) url += `species=${query.species}&`;

          const response = await fetch(url);

          if (response.status === 404) {
            charactersData = [];
            setHasMore(false);
          } else if (!response.ok) {
            throw new Error("Ошибка загрузки персонажей");
          } else {
            const data = await response.json();
            charactersData = data.results || [];
            setHasMore(!!data.info.next);
          }
        }

        setCharacters((prev) =>
          page === 1 ? charactersData : [...prev, ...charactersData]
        );
      } catch (err) {
        if (page === 1) setCharacters([]);
        setHasMore(false);

        if (err instanceof Error) {
          toast.error(err.message);
        }
      } finally {
        setLoading(false);
      }

    };

    fetchCharacters();
  }, [query, page]);

  return (
    <>
      <Toaster position="top-right" />
      <div className="font-handwriting min-h-screen bg-black text-white px-[20px] py-[20px] lg:px-[200px] lg:py-[100px]">
        <h1 className="text-3xl mb-6">Вселенная Рик и Морти</h1>

        <SearchForm setQuery={setQuery} />

        <div className="mt-6 space-y-4">
          {characters.length > 0 && (
            <p className="text-white">Найдено</p>
          )}

          {characters.map((char) => (
            <CharacterCard key={char.id} character={char} />
          ))}

          {loading && <p>Загрузка...</p>}

          {!loading && hasMore && (
            <button
              onClick={() => setPage((p) => p + 1)}
              className="mt-4 px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200"
            >
              Загрузить ещё
            </button>
          )}

          {!loading && characters.length === 0 && (
            <p className="text-gray-400">Персонажи не найдены</p>
          )}
        </div>
      </div>
    </>
  );
};

export default RickMortyApp;