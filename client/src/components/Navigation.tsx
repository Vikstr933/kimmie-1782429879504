import { Hero } from '../types/hero';

interface NavigationProps {
  heroes: Hero[];
  selectedHeroId: string;
  onSelectHero: (heroId: string) => void
}

export function Navigation({ heroes, selectedHeroId, onSelectHero }: NavigationProps) {
  return (
    <nav className="bg-gray-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-white">Dota 2 Heroes</h1>
          </div>
          <div className="flex space-x-4">
            {heroes.map((hero) => (
              <button
                key={hero.id}
                onClick={() => onSelectHero(hero.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  selectedHeroId === hero.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
                aria-label={`View ${hero.name} information`}
              >
                {hero.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}