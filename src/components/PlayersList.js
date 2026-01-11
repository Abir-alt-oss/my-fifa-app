import React from "react";
import Player from "./Player";
import players from "../data/players";

// Component to display all players
const PlayersList = () => {
  return (
    <div
      style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
    >
      {players.map((player, index) => (
        // Spread operator to pass all props to Player
        <Player key={index} {...player} />
      ))}
    </div>
  );
};

export default PlayersList;
