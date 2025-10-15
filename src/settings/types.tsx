import { Types } from "@/types/windmon";

const types: Types = {
  water: {
    color: "0000ff",
    weaknesses: ["electric", "grass"],
    resistances: ["fire", "water", "ice", "steel", "fighting", "rock", "ground"],
    immunities: [],
  },
  fire: {
    color: "ff0000",
    weaknesses: ["water", "ground", "rock"],
    resistances: ["fire", "grass", "ice", "bug", "steel", "fairy"],
    immunities: [],
  },
  grass: {
    color: "00ff00",
    weaknesses: ["fire", "ice", "poison", "flying", "bug"],
    resistances: ["water", "electric", "grass", "ground"],
    immunities: [],
  },
  electric: {
    color: "ffff00",
    weaknesses: ["ground"],
    resistances: ["electric", "flying", "steel"],
    immunities: [],
  },
  normal: {
    color: "aaaaaa",
    weaknesses: ["fighting"],
    resistances: [],
    immunities: ["ghost"],
  },
  fighting: {
    color: "aa6666",
    weaknesses: ["flying", "psychic"],
    resistances: ["rock", "bug"],
    immunities: [],
  },
  flying: {
    color: "33eeee",
    weaknesses: ["electric", "rock", "ice"],
    resistances: ["fighting", "bug", "grass"],
    immunities: ["ground"]
  },
  ice: {
    color: "00ffff",
    weaknesses: ["fighting", "water", "rock", "fire"],
    resistances: ["ice"],
    immunities: []
  },
  
};
