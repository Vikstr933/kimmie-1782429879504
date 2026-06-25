import express from 'express';

const router = express.Router();

const heroes = [
  {
    id: 'jakiro',
    name: 'Jakiro',
    title: 'Twin Head Dragon',
    primaryAttribute: 'Intelligence',
    attackType: 'Ranged',
    roles: ['Support', 'Pusher', 'Disabler', 'Nuker'],
    description: 'A dual-headed dragon with the power of ice and fire, Jakiro excels at controlling areas and pushing lanes with devastating elemental abilities.',
    lore: 'Jakiro, the Twin Head Dragon, is a being of contradictions. Born from the collision of a meteor and a glacier, this creature embodies both fire and ice in perfect harmony. The left head breathes scorching flames while the right exhales freezing frost, making Jakiro a formidable force on the battlefield.',
    stats: {
      strength: 25,
      agility: 10,
      intelligence: 28,
      moveSpeed: 290,
      attackRange: 400
    },
    abilities: [
      {
        name: 'Dual Breath',
        description: 'Jakiro breathes a cone of fire and ice at enemies. The fire burns enemies over time, while the ice slows their movement and attack speed.',
        type: 'Active',
        cooldown: 10,
        manaCost: 125
      },
      {
        name: 'Ice Path',
        description: 'Creates a path of ice that stuns enemies who touch it. The path forms after a short delay, requiring precise timing and prediction.',
        type: 'Active',
        cooldown: 12,
        manaCost: 110
      },
      {
        name: 'Liquid Fire',
        description: 'Jakiro\'s attacks burn enemies, dealing damage over time and reducing their attack speed. Particularly effective against buildings.',
        type: 'Passive/Active',
        cooldown: 4,
        manaCost: 0
      },
      {
        name: 'Macropyre',
        description: 'Jakiro unleashes a massive line of fire that burns all enemies standing on it. The fire persists for several seconds, dealing continuous damage.',
        type: 'Ultimate',
        cooldown: 60,
        manaCost: 220
      }
    ],
    tips: [
      'Use Ice Path to set up kills or escape dangerous situations',
      'Macropyre is excellent for controlling choke points and defending high ground',
      'Liquid Fire makes Jakiro one of the best tower pushers in the game',
      'Position yourself carefully - Jakiro is slow and has no escape mechanism'
    ]
  },
  {
    id: 'dazzle',
    name: 'Dazzle',
    title: 'Shadow Priest',
    primaryAttribute: 'Intelligence',
    attackType: 'Ranged',
    roles: ['Support', 'Nuker', 'Disabler'],
    description: 'A master of light and shadow, Dazzle keeps allies alive while weakening enemies with his powerful healing and armor manipulation.',
    lore: 'Each young acolyte to the Dezun order must complete a series of rites before being accepted into the priesthood. The final rite is the most perilous, requiring the initiate to enter the Nothl Realm and return with a sacred relic. Dazzle, driven by his desire to protect his people, ventured into the darkness and emerged with powers beyond imagination.',
    stats: {
      strength: 18,
      agility: 21,
      intelligence: 27,
      moveSpeed: 305,
      attackRange: 500
    },
    abilities: [
      {
        name: 'Poison Touch',
        description: 'Releases a cone of poison that slows and damages enemies. The slow increases over time, eventually stunning affected targets.',
        type: 'Active',
        cooldown: 15,
        manaCost: 100
      },
      {
        name: 'Shallow Grave',
        description: 'Prevents an ally from dying for a short duration. No matter how much damage they take, they cannot be reduced below 1 health.',
        type: 'Active',
        cooldown: 15,
        manaCost: 140
      },
      {
        name: 'Shadow Wave',
        description: 'Heals a target ally and bounces to nearby allies. Each bounce damages nearby enemies, making it both offensive and defensive.',
        type: 'Active',
        cooldown: 12,
        manaCost: 90
      },
      {
        name: 'Bad Juju',
        description: 'Reduces the armor of nearby enemies and lowers the cooldown of Dazzle\'s abilities. Stacks with each cast, becoming more powerful over time.',
        type: 'Ultimate (Passive)',
        cooldown: 0,
        manaCost: 0
      }
    ],
    tips: [
      'Shallow Grave can turn team fights - save it for critical moments',
      'Shadow Wave can be used offensively to harass enemies in lane',
      'Position yourself to maximize Bad Juju\'s armor reduction on multiple enemies',
      'Poison Touch is excellent for chasing down fleeing enemies'
    ]
  },
  {
    id: 'witch-doctor',
    name: 'Witch Doctor',
    title: 'Vol\'jin',
    primaryAttribute: 'Intelligence',
    attackType: 'Ranged',
    roles: ['Support', 'Nuker', 'Disabler'],
    description: 'A voodoo master who combines powerful healing with devastating damage, Witch Doctor can turn the tide of battle with his ultimate ability.',
    lore: 'A wily trickster and cunning conjurer, Witch Doctor Zharvakko was born to the Dezun tribe. As a young acolyte, he showed great promise in the healing arts, but his true calling lay in the darker aspects of voodoo magic. Now he travels the world, spreading his unique brand of medicine and mayhem.',
    stats: {
      strength: 18,
      agility: 13,
      intelligence: 24,
      moveSpeed: 305,
      attackRange: 600
    },
    abilities: [
      {
        name: 'Paralyzing Cask',
        description: 'Launches a cask that bounces between enemies, stunning and damaging each target it hits. Can bounce multiple times for devastating effect.',
        type: 'Active',
        cooldown: 20,
        manaCost: 110
      },
      {
        name: 'Voodoo Restoration',
        description: 'Toggleable heal that restores health to Witch Doctor and nearby allies over time. Drains mana while active.',
        type: 'Active (Toggle)',
        cooldown: 0,
        manaCost: 20
      },
      {
        name: 'Maledict',
        description: 'Curses enemies in an area, dealing damage based on how much health they\'ve lost. The more damage they take, the more Maledict hurts.',
        type: 'Active',
        cooldown: 25,
        manaCost: 120
      },
      {
        name: 'Death Ward',
        description: 'Summons a deadly ward that rapidly attacks a single target with devastating physical damage. Witch Doctor must channel to maintain it.',
        type: 'Ultimate',
        cooldown: 80,
        manaCost: 200
      }
    ],
    tips: [
      'Death Ward requires good positioning - find a safe spot before channeling',
      'Paralyzing Cask is excellent for initiating fights or disrupting enemy formations',
      'Maledict synergizes well with burst damage - coordinate with your team',
      'Voodoo Restoration can sustain your team during prolonged sieges'
    ]
  }
];

router.get('/heroes', (req, res) => {
  try {
    const heroList = heroes.map(hero => ({
      id: hero.id,
      name: hero.name,
      title: hero.title,
      primaryAttribute: hero.primaryAttribute,
      attackType: hero.attackType,
      roles: hero.roles
    }));
    res.json(heroList);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch heroes' })
  }
});

router.get('/heroes/:id', (req, res) => {
  try {
    const hero = heroes.find(h => h.id === req.params.id);
    if (!hero) {
      return res.status(404).json({ error: 'Hero not found' })
    }
    res.json(hero);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hero details' })
  }
});

router.get('/heroes/:id/abilities', (req, res) => {
  try {
    const hero = heroes.find(h => h.id === req.params.id);
    if (!hero) {
      return res.status(404).json({ error: 'Hero not found' })
    }
    res.json(hero.abilities);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch abilities' })
  }
});

router.get('/stats', (req, res) => {
  try {
    const stats = {
      totalHeroes: heroes.length,
      byAttribute: {
        Intelligence: heroes.filter(h => h.primaryAttribute === 'Intelligence').length,
        Strength: heroes.filter(h => h.primaryAttribute === 'Strength').length,
        Agility: heroes.filter(h => h.primaryAttribute === 'Agility').length
      },
      byAttackType: {
        Ranged: heroes.filter(h => h.attackType === 'Ranged').length,
        Melee: heroes.filter(h => h.attackType === 'Melee').length
      }
    };
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
});

export default router;
