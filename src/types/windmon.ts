export interface Windmon {
  name: string;
  type: string[];
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
  evolution?: string;
  abilities: string[];
  description: string;
  sprite: string;
}

export interface Types {
  [type: string]: {
    color: string;
    weaknesses: string[];
    resistances: string[];
    immunities: string[];
    specialInteractions?: string[];
  };
}
