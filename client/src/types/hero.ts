export interface Ability {
  name: string;
  description: string;
  type: 'Active' | 'Passive' | 'Ultimate';
  cooldown?: number;
  manaCost?: number;
}

export interface HeroStats {
  attackType: 'Melee' | 'Ranged';
  primaryAttribute: 'Strength' | 'Agility' | 'Intelligence';
  baseHealth: number;
  baseMana: number;
  baseArmor: number;
  baseDamage: string;
  attackRange: number;
  moveSpeed: number
}

export interface Hero {
  id: string;
  name: string;
  title: string;
  description: string;
  role: string[];
  stats: HeroStats;
  abilities: Ability[];
  lore: string;
  imageUrl?: string;
}

export type HeroId = 'jakiro' | 'dazzle' | 'witch-doctor';
