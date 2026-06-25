import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173'
}));
app.use(express.json());

const heroes = [
  {
    id: 'jakiro',
    name: 'Jakiro',
    title: 'Twin Head Dragon',
    primaryAttribute: 'Intelligence',
    attackType: 'Ranged',
    roles: ['Support', 'Pusher', 'Disabler', 'Nuker'],
    description: 'A dual-headed dragon with the power of ice and fire, Jakiro excels at controlling areas and pushing lanes.',
    abilities: [
      {
        name: 'Dual Breath',
        description: 'Jakiro breathes a cone of fire and ice, dealing damage and slowing enemies.',
        type: 'Active'
      },
      {
        name: 'Ice Path',
        description: 'Creates a path of ice that stuns enemies who touch it after a short delay.',
        type: 'Active'
      },
      {
        name: 'Liquid Fire',
        description: 'Jakiro\'s attacks burn enemies, dealing damage over time and slowing their attack speed.',
        type: 'Passive/Active'
      },
      {
        name: 'Macropyre',
        description: 'Jakiro unleashes a massive line of fire that burns enemies standing in it.',
        type: 'Ultimate'
      }
    ],
    stats: {
      strength: 25,
      agility: 10,
      intelligence: 28,
      baseHealth: 200,
      baseMana: 75,
      baseArmor: 1,
      attackDamage: '49-59'
    },
    lore: 'Jakiro, the Twin Head Dragon, is a creature of contradictions. Born from the fusion of ice and fire, this two-headed dragon embodies the eternal struggle between opposing forces. The ice head seeks to freeze and preserve, while the fire head desires to burn and destroy. Together, they create a formidable force on the battlefield.'
  },
  {
    id: 'dazzle',
    name: 'Dazzle',
    title: 'Shadow Priest',
    primaryAttribute: 'Intelligence',
    attackType: 'Ranged',
    roles: ['Support', 'Nuker', 'Disabler'],
    description: 'A master of healing and damage prevention, Dazzle keeps allies alive while weakening enemies with shadow magic.',
    abilities: [
      {
        name: 'Poison Touch',
        description: 'Releases a cone of poison that slows and damages enemies over time.',
        type: 'Active'
      },
      {
        name: 'Shallow Grave',
        description: 'Prevents an ally from dying for a short duration, no matter how much damage they take.',
        type: 'Active'
      },
      {
        name: 'Shadow Wave',
        description: 'Heals an ally and bounces to nearby allies, damaging nearby enemies with each bounce.',
        type: 'Active'
      },
      {
        name: 'Bad Juju',
        description: 'Reduces armor of nearby enemies and lowers cooldowns when Dazzle casts spells.',
        type: 'Ultimate'
      }
    ],
    stats: {
      strength: 20,
      agility: 21,
      intelligence: 27,
      baseHealth: 200,
      baseMana: 75,
      baseArmor: 1,
      attackDamage: '47-57'
    },
    lore: 'Dazzle, the Shadow Priest, walks the line between life and death. As a practitioner of the forbidden Nothl arts, he has mastered the ability to keep his allies from crossing into the realm of the dead, even when they stand at death\'s door. His shadow magic weakens enemies while his healing powers sustain his teammates in the heat of battle.'
  },
  {
    id: 'witch-doctor',
    name: 'Witch Doctor',
    title: 'Vol\'jin',
    primaryAttribute: 'Intelligence',
    attackType: 'Ranged',
    roles: ['Support', 'Nuker', 'Disabler'],
    description: 'A voodoo master who curses enemies and heals allies with mystical powers and deadly bouncing attacks.',
    abilities: [
      {
        name: 'Paralyzing Cask',
        description: 'Hurls a cask that bounces between enemies, stunning and damaging them.',
        type: 'Active'
      },
      {
        name: 'Voodoo Restoration',
        description: 'Heals nearby allied units over time while active.',
        type: 'Toggle'
      },
      {
        name: 'Maledict',
        description: 'Curses enemies in an area, dealing burst damage based on how much health they\'ve lost.',
        type: 'Active'
      },
      {
        name: 'Death Ward',
        description: 'Summons a deadly ward that rapidly attacks a single target with bouncing attacks.',
        type: 'Ultimate'
      }
    ],
    stats: {
      strength: 18,
      agility: 13,
      intelligence: 24,
      baseHealth: 200,
      baseMana: 75,
      baseArmor: 1,
      attackDamage: '48-58'
    },
    lore: 'Witch Doctor is a master of voodoo magic from the Bleeding Hills. He commands the powers of life and death, able to curse his enemies with debilitating hexes while healing his allies with mystical restoration. His Death Ward is feared across the battlefield, capable of decimating entire teams with its rapid, bouncing attacks.'
  }
];

app.get('/api/heroes', (req, res) => {
  res.json(heroes);
});

app.get('/api/heroes/:id', (req, res) => {
  const hero = heroes.find(h => h.id === req.params.id);
  if (hero) {
    res.json(hero);
  } else {
    res.status(404).json({ error: 'Hero not found' })
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
});

app.listen(PORT, () => {
  console.log(`🚀 Dota Heroes API server running on http://localhost:${PORT}`);
  console.log(`📊 Available endpoints:`);
  console.log(`   GET /api/heroes - Get all heroes`);
  console.log(`   GET /api/heroes/:id - Get hero by ID`);
  console.log(`   GET /api/health - Health check`);
});