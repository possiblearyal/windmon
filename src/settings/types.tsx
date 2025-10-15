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
    weaknesses: ["flying", "psychic", "fairy"],
    resistances: ["rock", "bug", "dark"],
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
    weaknesses: ["fighting", "water", "rock", "fire", "steel"],
    resistances: ["ice"],
    immunities: []
  },
  poison: {
    color: "ff00ff",
    weaknesses: ["ground", "bug", "psychic"],
    resistances: ["fighting", "poison", "grass"],
    immunities: []
  },
  steel: {
    color: "999999",
    weaknesses: ["fighting", "ground", "fire", "water"],
    resistances: ["normal", "grass", "ice", "flying", "psychic", "bug", "rock", "dragon", "steel", "fairy"],
    immunities: ["poison"]
  },
  ground: {
    color: "ffff00",
    weaknesses: ["water", "grass", "ice"],
    resistances: ["poison", "rock"],
    immunities: ["electric"]
  }, 
  rock: {
    color: "ee3333",
    weaknesses: ["water", "grass", "fighting", "steel"],
    resistances: ["normal", "fire", "poison", "flying"],
    immunities: []
  },
  bug: {
    color: "22dd22",
    weaknesses: ["fire", "flying", "rock"],
    resistances: ["fighting", "grass", "ground", "fairy"],
    immunities: []
  },
  

};
