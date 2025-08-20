import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { type Character } from "../utilits/types";

type Props = {
  character: Character;
};

const CharacterCard: React.FC<Props> = ({ character }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };
  

 const modal = isModalOpen
  ? createPortal(
      <div
        className="font-handwriting fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80"
        onClick={handleBackdropClick}
      >
        <div className="bg-black rounded-lg border-2 border-gray-700 p-10 w-11/12 max-w-lg md:w-2/3 lg:w-1/2 h-auto relative">
          <button
            className="absolute top-2 right-2 text-2xl text-gray-700 hover:text-white p-2"
            onClick={closeModal}
          >
            ×
          </button>
          <img
            src={character.image}
            alt={character.name}
            className="w-40 h-40 rounded-full mx-auto mb-4"
          />
          <h2 className="text-xl font-bold text-center mb-2">{character.name}</h2>
          <p className="text-center text-gray-600">
            {character.status} — {character.species}
          </p>
          <p className="text-center text-gray-600">Gender: {character.gender}</p>
          <p className="text-center text-gray-600">Type: {character.type || "Unknown"}</p>
          <p className="text-center text-gray-600">Origin: {character.origin.name}</p>
          <p className="text-center text-gray-600">Location: {character.location.name}</p>
          <p className="text-center text-gray-600">Episodes: {character.episode.length}</p>
        </div>
      </div>,
      document.body
    )
  : null;


  return (
  <>
    <div className="flex items-center gap-4 bg-black p-4 rounded-lg border border-white cursor-pointer"
      onClick={openModal}
    >
      <img
        src={character.image}
        alt={character.name}
        className="w-16 h-16 rounded-full border-2 border-gray-700"
      />
      <div>
        <h3 className="font-bold text-lg">{character.name}</h3>
        <p className="text-sm text-gray-400">
          {character.status} — {character.species}
        </p>
      </div>
    </div>

    {modal}
    
  </>
  );
};

export default CharacterCard;