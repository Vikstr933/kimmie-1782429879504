import { Hero } from '../types/hero';

export const heroes: Hero[] = [
  {
    id: 'jakiro',
    name: 'Jakiro',
    title: 'Twin Head Dragon',
    description: 'A powerful ranged intelligence hero who excels at area control and dealing damage over time with ice and fire.',
    role: ['Support', 'Nuker', 'Pusher', 'Disabler'],
    stats: {
      attackType: 'Ranged',
      primaryAttribute: 'Intelligence',
      baseHealth: 660,
      baseMana: 351,
      baseArmor: 3.5,
      baseDamage: '49-59',
      attackRange: 400,
      moveSpeed: 290
    },
    abilities: [
      {
        name: 'Dual Breath',
        description: 'Jakiro breathes a path of fire and ice, dealing damage over time to enemies caught in the fire, and slowing movement and attack speed of enemies caught in the ice.',
        type: 'Active',
        cooldown: 10,
        manaCost: 135
      },
      {
        name: 'Ice Path',
        description: 'Creates a path of ice that stuns and damages enemies. The path lasts for 1 second and has a 0.5 second formation delay.',
        type: 'Active',
        cooldown: 12,
        manaCost: 110
      },
      {
        name: 'Liquid Fire',
        description: 'Jakiro\'s attack sets enemies aflame, dealing damage over time and slowing their attack speed. Works on buildings.',
        type: 'Passive'
      },
      {
        name: 'Macropyre',
        description: 'Jakiro exhales a wide line of fire that burns enemies standing in it. Lasts 10 seconds and deals massive damage over time.',
        type: 'Ultimate',
        cooldown: 60,
        manaCost: 220
      }
    ],
    lore: 'Born from the frozen wastes of the north and the volcanic fires of the south, Jakiro is a creature of contradictions. Two heads, one of ice and one of fire, share a single body in an eternal struggle for dominance. The ice head seeks to freeze the world in eternal winter, while the fire head desires to burn it all to ash. Yet despite their opposing natures, they have learned to work in terrible harmony, making Jakiro one of the most feared creatures in battle. Legends say that Jakiro was created when a powerful sorcerer attempted to merge the essences of a frost wyrm and a fire drake, but the experiment went catastrophically wrong, creating this dual-natured monstrosity.',
    imageUrl: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/jakiro.png'
  },
  {
    id: 'dazzle',
    name: 'Dazzle',
    title: 'Shadow Priest',
    description: 'A ranged intelligence support hero who specializes in keeping allies alive through healing and preventing death with powerful defensive abilities.',
    role: ['Support', 'Nuker', 'Disabler'],
    stats: {
      attackType: 'Ranged',
      primaryAttribute: 'Intelligence',
      baseHealth: 580,
      baseMana: 339,
      baseArmor: 1.5,
      baseDamage: '47-57',
      attackRange: 500,
      moveSpeed: 305
    },
    abilities: [
      {
        name: 'Poison Touch',
        description: 'Releases a cone of poison that slows, damages over time, and eventually stuns enemy units. The slow and damage increase with each second.',
        type: 'Active',
        cooldown: 15,
        manaCost: 100
      },
      {
        name: 'Shallow Grave',
        description: 'An ally blessed with Shallow Grave cannot die while under its protection. Lasts 5 seconds and can save allies from certain death.',
        type: 'Active',
        cooldown: 15,
        manaCost: 150
      },
      {
        name: 'Shadow Wave',
        description: 'Sends out a bolt of power that arcs between allies, healing them while damaging nearby enemies. Can bounce up to 5 times.',
        type: 'Active',
        cooldown: 12,
        manaCost: 90
      },
      {
        name: 'Bad Juju',
        description: 'Passively reduces armor of nearby enemies. Additionally, whenever Dazzle casts a spell, all of his cooldowns are reduced.',
        type: 'Ultimate',
        cooldown: 0,
        manaCost: 0
      }
    ],
    lore: 'Each young acolyte to the Dezun order must complete a series of rites before being accepted into the priesthood. The final rite, the rite of Shallow Grave, is a harrowing spiritual journey wherein the acolyte experiences the agony of death and learns to master it. Those who survive this ordeal are forever changed, gaining the ability to prevent death itself. Dazzle, born as a prodigy among his people, completed this rite at an unprecedented young age. His mastery over the boundary between life and death is unmatched, and he wields shadow magic with the ease of a seasoned veteran. The Dezun elders speak in hushed tones of his potential, for Dazzle has already surpassed many of his teachers in both skill and understanding of the shadow arts.',
    imageUrl: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dazzle.png'
  },
  {
    id: 'witch-doctor',
    name: 'Witch Doctor',
    title: 'Vol\'jin',
    description: 'A ranged intelligence support hero who combines powerful healing with devastating damage abilities, excelling at both sustaining allies and eliminating enemies.',
    role: ['Support', 'Nuker', 'Disabler'],
    stats: {
      attackType: 'Ranged',
      primaryAttribute: 'Intelligence',
      baseHealth: 600,
      baseMana: 339,
      baseArmor: 1.0,
      baseDamage: '48-58',
      attackRange: 600,
      moveSpeed: 305
    },
    abilities: [
      {
        name: 'Paralyzing Cask',
        description: 'Launches a cask that bounces between enemy units, stunning and damaging them. Can bounce up to 8 times, prioritizing heroes.',
        type: 'Active',
        cooldown: 14,
        manaCost: 110
      },
      {
        name: 'Voodoo Restoration',
        description: 'Witch Doctor channels his magic to heal all nearby allied units. Drains mana while active but provides powerful area healing.',
        type: 'Active',
        cooldown: 0,
        manaCost: 25
      },
      {
        name: 'Maledict',
        description: 'Curses all enemy heroes in an area, causing them to take additional damage based on how much health they have lost during the curse duration.',
        type: 'Active',
        cooldown: 25,
        manaCost: 120
      },
      {
        name: 'Death Ward',
        description: 'Summons a deadly ward that rapidly attacks the target closest to it. Bounces between nearby enemies and deals massive physical damage.',
        type: 'Ultimate',
        cooldown: 80,
        manaCost: 200
      }
    ],
    lore: 'A wiry silhouette against the moon, the Witch Doctor is a terrifying vision of primal power. As a young apprentice to the Dezun Order, he showed an unusual affinity for the darker aspects of their craft. While others focused on healing and protection, he delved deep into the forbidden arts of voodoo and hexcraft. His experiments with death magic and spirit binding eventually led to his exile from the order. Undeterred, he ventured into the deep jungles where he discovered ancient tribal magics far older and more potent than anything taught by the Dezun priests. He emerged from the wilderness transformed, his body adorned with mystical tattoos and his mind filled with terrible knowledge. Now he wanders the world, offering his services to those brave or desperate enough to seek him out, always accompanied by the rhythmic rattle of bones and the acrid smell of burning herbs.',
    imageUrl: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/witch_doctor.png'
  }
];

export const getHeroById = (id: string): Hero | undefined => {
  return heroes.find(hero => hero.id === id)
};

export const getHeroByName = (name: string): Hero | undefined => {
  return heroes.find(hero => hero.name.toLowerCase() === name.toLowerCase())
};
