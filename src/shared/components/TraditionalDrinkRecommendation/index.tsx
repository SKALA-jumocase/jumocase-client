import { useState } from 'react';

interface TraditionalDrink {
  id: string;
  name: string;
  type: string;
  description: string;
  alcoholContent: string;
  taste: string[];
  pairing: string[];
  image?: string;
}

interface RecommendationStepProps {
  onComplete: (selectedDrink: TraditionalDrink) => void;
}

const mockRecommendations: TraditionalDrink[] = [
  {
    id: '1',
    name: '막걸리',
    type: '탁주',
    description: '부드럽고 달콤한 맛이 특징인 우리나라 대표 전통주입니다.',
    alcoholContent: '6-8%',
    taste: ['달콤함', '부드러움', '미세한 탄산'],
    pairing: ['전', '삼겹살', '치킨']
  },
  {
    id: '2',
    name: '안동소주',
    type: '증류주',
    description: '깔끔하고 순한 맛으로 유명한 경북 안동의 전통 소주입니다.',
    alcoholContent: '45%',
    taste: ['깔끔함', '순함', '약간의 단맛'],
    pairing: ['회', '안주류', '찜요리']
  },
  {
    id: '3',
    name: '문배주',
    type: '과실주',
    description: '배의 향이 은은하게 느껴지는 황해도 전통 과실주입니다.',
    alcoholContent: '40%',
    taste: ['배향', '부드러움', '깔끔함'],
    pairing: ['과일', '디저트', '가벼운 안주']
  }
];

export default function TraditionalDrinkRecommendation({ onComplete }: RecommendationStepProps) {
  const [currentStep, setCurrentStep] = useState<'food-input' | 'recommendations' | 'selection'>('food-input');
  const [foodInput, setFoodInput] = useState('');
  const [recommendations] = useState<TraditionalDrink[]>(mockRecommendations);
  const [selectedDrink, setSelectedDrink] = useState<TraditionalDrink | null>(null);

  const handleFoodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (foodInput.trim()) {
      setCurrentStep('recommendations');
    }
  };

  const handleDrinkSelect = (drink: TraditionalDrink) => {
    setSelectedDrink(drink);
    setCurrentStep('selection');
  };

  const handleFinalSelection = () => {
    if (selectedDrink) {
      onComplete(selectedDrink);
    }
  };

  if (currentStep === 'food-input') {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg border border-amber-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-amber-900 mb-2">어떤 음식과 함께 하시나요?</h2>
          <p className="text-amber-700">음식에 어울리는 전통주를 추천해드립니다</p>
        </div>

        <form onSubmit={handleFoodSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-amber-900 mb-3">
              함께 할 음식을 알려주세요
            </label>
            <input
              type="text"
              value={foodInput}
              onChange={(e) => setFoodInput(e.target.value)}
              placeholder="예: 삼겹살, 치킨, 회 등"
              className="w-full py-4 px-6 border-2 border-amber-300 rounded-lg focus:border-amber-600 focus:outline-none bg-white text-amber-900 placeholder-amber-400"
            />
          </div>

          <button
            type="submit"
            disabled={!foodInput.trim()}
            className="w-full py-4 px-6 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold rounded-lg transition-all duration-200 hover:from-amber-700 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            전통주 추천받기
          </button>
        </form>
      </div>
    );
  }

  if (currentStep === 'recommendations') {
    return (
      <div className="max-w-4xl mx-auto p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg border border-amber-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-amber-900 mb-2">
            "{foodInput}"와 어울리는 전통주
          </h2>
          <p className="text-amber-700">마음에 드는 전통주를 선택해보세요</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendations.map((drink) => (
            <div
              key={drink.id}
              className="bg-white rounded-xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-all duration-200 cursor-pointer hover:shadow-lg transform hover:-translate-y-2"
              onClick={() => handleDrinkSelect(drink)}
            >
              <div className="h-40 bg-gradient-to-b from-amber-100 to-amber-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-4xl">🍶</div>
              </div>

              <h3 className="text-xl font-bold text-amber-900 mb-2">{drink.name}</h3>
              <p className="text-sm text-amber-600 mb-2">{drink.type} • {drink.alcoholContent}</p>
              <p className="text-amber-700 text-sm mb-4">{drink.description}</p>

              <div className="mb-3">
                <p className="text-xs font-semibold text-amber-800 mb-1">맛의 특징</p>
                <div className="flex flex-wrap gap-1">
                  {drink.taste.map((t, idx) => (
                    <span key={idx} className="bg-amber-200 text-amber-800 text-xs px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-amber-800 mb-1">추천 안주</p>
                <div className="flex flex-wrap gap-1">
                  {drink.pairing.map((p, idx) => (
                    <span key={idx} className="bg-orange-200 text-orange-800 text-xs px-2 py-1 rounded">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => setCurrentStep('food-input')}
            className="text-amber-600 hover:text-amber-800 font-medium"
          >
            ← 다른 음식으로 다시 추천받기
          </button>
        </div>
      </div>
    );
  }

  if (currentStep === 'selection' && selectedDrink) {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg border border-amber-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-amber-900 mb-2">선택하신 전통주</h2>
          <p className="text-amber-700">좋은 선택이네요!</p>
        </div>

        <div className="bg-white rounded-xl p-8 border-2 border-amber-300 text-center">
          <div className="h-32 bg-gradient-to-b from-amber-100 to-amber-200 rounded-lg mb-6 flex items-center justify-center mx-auto w-32">
            <div className="text-6xl">🍶</div>
          </div>

          <h3 className="text-2xl font-bold text-amber-900 mb-3">{selectedDrink.name}</h3>
          <p className="text-amber-600 mb-4">{selectedDrink.type} • {selectedDrink.alcoholContent}</p>
          <p className="text-amber-700 mb-6">{selectedDrink.description}</p>

          <div className="text-left space-y-4">
            <div>
              <p className="font-semibold text-amber-800 mb-2">맛의 특징</p>
              <div className="flex flex-wrap gap-2">
                {selectedDrink.taste.map((t, idx) => (
                  <span key={idx} className="bg-amber-200 text-amber-800 px-3 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold text-amber-800 mb-2">추천 안주</p>
              <div className="flex flex-wrap gap-2">
                {selectedDrink.pairing.map((p, idx) => (
                  <span key={idx} className="bg-orange-200 text-orange-800 px-3 py-1 rounded-full">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={() => setCurrentStep('recommendations')}
            className="flex-1 py-3 px-6 border-2 border-amber-600 text-amber-600 font-bold rounded-lg hover:bg-amber-50 transition-all duration-200"
          >
            다른 전통주 보기
          </button>
          <button
            onClick={handleFinalSelection}
            className="flex-1 py-3 px-6 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold rounded-lg transition-all duration-200 hover:from-amber-700 hover:to-orange-700 shadow-lg hover:shadow-xl"
          >
            이 전통주로 결정
          </button>
        </div>
      </div>
    );
  }

  return null;
}