export interface Windmon {
  winddexNumber: number;
  name: string;
  type: string[];
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
  evolution?: string | string[];
  mega?: string | string[];
  abilities?: string[];
  description?: string;
  sprite: {
    front: string;
    back: string;
  };
  icon: string;
  moves?: string[];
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
