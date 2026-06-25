import { useState } from 'react';
import { HeroCard } from './components/HeroCard';
import { Navigation } from './components/Navigation';
import { Hero } from './types/hero';

const heroes: Hero[] = [
  {
    id: 'jakiro',
    name: 'Jakiro',
    title: 'Twin Head Dragon',
    description: 'A fearsome dragon with two heads, one breathing ice and the other fire. Jakiro excels at controlling areas with devastating dual-element attacks.',
    role: ['Support', 'Nuker', 'Pusher', 'Disabler'],
    abilities: [
      {
        name: 'Dual Breath',
        description: 'Jakiro breathes fire and ice, dealing damage over time and slowing enemies.',
        type: 'Active'
      },
      {
        name: 'Ice Path',
        description: 'Creates a path of ice that stuns enemies who touch it.',
        type: 'Active'
      },
      {
        name: 'Liquid Fire',
        description: 'Jakiro attacks with liquid fire, dealing damage over time and reducing attack speed.',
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
      attackRange: 400,
      moveSpeed: 290
    }
  },
  {
    id: 'dazzle',
    name: 'Dazzle',
    title: 'Shadow Priest',
    description: 'A mystical priest who manipulates the boundary between life and death. Dazzle keeps allies alive with powerful healing and protective spells.',
    role: ['Support', 'Nuker', 'Disabler'],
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
        description: 'Heals an ally and nearby units while damaging nearby enemies.',
        type: 'Active'
      },
      {
        name: 'Bad Juju',
        description: 'Reduces enemy armor and cooldowns for Dazzle with each spell cast.',
        type: 'Ultimate'
      }
    ],
    stats: {
      strength: 18,
      agility: 21,
      intelligence: 27,
      attackRange: 500,
      moveSpeed: 305
    }
  },
  {
    id: 'witch-doctor',
    name: 'Witch Doctor',
    title: 'Voodoo Master',
    description: 'A master of voodoo magic who curses enemies and heals allies. Witch Doctor brings chaos to teamfights with his unpredictable bouncing attacks.',
    role: ['Support', 'Nuker', 'Disabler'],
    abilities: [
      {
        name: 'Paralyzing Cask',
        description: 'Hurls a cask that bounces between enemies, stunning and damaging them.',
        type: 'Active'
      },
      {
        name: 'Voodoo Restoration',
        description: 'Heals nearby allied units over time while draining mana.',
        type: 'Toggle'
      },
      {
        name: 'Maledict',
        description: 'Curses enemies, dealing damage based on how much health they lose.',
        type: 'Active'
      },
      {
        name: 'Death Ward',
        description: 'Summons a ward that rapidly attacks a single target with devastating damage.',
        type: 'Ultimate'
      }
    ],
    stats: {
      strength: 18,
      agility: 13,
      intelligence: 24,
      attackRange: 600,
      moveSpeed: 305
    }
  }
];

export default function App() {
  const [selectedHeroId, setSelectedHeroId] = useState<string>('jakiro');

  const selectedHero = heroes.find(hero => hero.id === selectedHeroId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <Navigation
        heroes={heroes}
        selectedHeroId={selectedHeroId}
        onSelectHero={setSelectedHeroId}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Dota 2 Hero Database
          </h2>
          <p className="text-xl text-gray-300">
            Explore the abilities and stats of powerful Dota 2 heroes
          </p>
        </div>

        {selectedHero && (
          <div className="animate-fadeIn">
            <HeroCard hero={selectedHero} />
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {heroes.map((hero) => (
            <div
              key={hero.id}
              onClick={() => setSelectedHeroId(hero.id)}
              className={`cursor-pointer transform transition-all duration-200 hover:scale-105 ${
                selectedHeroId === hero.id ? 'ring-4 ring-purple-500' : ''
              }`}
            >
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-6 shadow-xl hover:shadow-2xl">
                <h3 className="text-2xl font-bold text-white mb-2">{hero.name}</h3>
                <p className="text-purple-300 text-sm mb-3">{hero.title}</p>
                <div className="flex flex-wrap gap-2">
                  {hero.role.map((role) => (
                    <span
                      key={role}
                      className="px-3 py-1 bg-purple-600 text-white text-xs font-semibold rounded-full"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-400">
            Dota 2 is a registered trademark of Valve Corporation
          </p>
        </div>
      </footer>
    </div>
  )
}
