import { Hero } from '../types/hero';

interface HeroCardProps {
  hero: Hero
}

export function HeroCard({ hero }: HeroCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
        <h2 className="text-3xl font-bold text-white">{hero.name}</h2>
        <p className="text-blue-100 text-lg mt-1">{hero.title}</p>
      </div>
      
      <div className="p-6">
        <p className="text-gray-700 mb-4">{hero.description}</p>
        
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Roles</h3>
          <div className="flex flex-wrap gap-2">
            {hero.role.map((role) => (
              <span
                key={role}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Stats</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 p-3 rounded">
              <p className="text-xs text-gray-500">Attack Type</p>
              <p className="text-sm font-medium text-gray-900">{hero.stats.attackType}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="text-xs text-gray-500">Primary Attribute</p>
              <p className="text-sm font-medium text-gray-900">{hero.stats.primaryAttribute}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="text-xs text-gray-500">Base Health</p>
              <p className="text-sm font-medium text-gray-900">{hero.stats.baseHealth}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="text-xs text-gray-500">Base Mana</p>
              <p className="text-sm font-medium text-gray-900">{hero.stats.baseMana}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="text-xs text-gray-500">Base Armor</p>
              <p className="text-sm font-medium text-gray-900">{hero.stats.baseArmor}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="text-xs text-gray-500">Base Damage</p>
              <p className="text-sm font-medium text-gray-900">{hero.stats.baseDamage}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="text-xs text-gray-500">Attack Range</p>
              <p className="text-sm font-medium text-gray-900">{hero.stats.attackRange}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="text-xs text-gray-500">Move Speed</p>
              <p className="text-sm font-medium text-gray-900">{hero.stats.moveSpeed}</p>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Abilities</h3>
          <div className="space-y-3">
            {hero.abilities.map((ability) => (
              <div
                key={ability.name}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors duration-200"
              >
                <h4 className="font-semibold text-gray-900 mb-1">{ability.name}</h4>
                <p className="text-sm text-gray-600">{ability.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}