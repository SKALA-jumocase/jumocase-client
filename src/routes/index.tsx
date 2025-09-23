import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import UserInfoForm from '../shared/components/UserInfoForm';
import TraditionalDrinkRecommendation from '../shared/components/TraditionalDrinkRecommendation';

export const Route = createFileRoute('/')({
  component: RouteComponent,
});

interface UserInfo {
  age: string;
  gender: string;
  drinkingFrequency: string;
  experienceLevel: string;
}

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

function RouteComponent() {
  const [currentStep, setCurrentStep] = useState<'userInfo' | 'recommendation' | 'complete'>('userInfo');
  const [, setUserInfo] = useState<UserInfo | null>(null);
  const [selectedDrink, setSelectedDrink] = useState<TraditionalDrink | null>(null);

  const handleUserInfoSubmit = (info: UserInfo) => {
    setUserInfo(info);
    setCurrentStep('recommendation');
  };

  const handleRecommendationComplete = (drink: TraditionalDrink) => {
    setSelectedDrink(drink);
    setCurrentStep('complete');
  };

  const handleRestart = () => {
    setUserInfo(null);
    setSelectedDrink(null);
    setCurrentStep('userInfo');
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-12">
      <div className="container mx-auto px-4">
        {currentStep === 'userInfo' && (
          <UserInfoForm onSubmit={handleUserInfoSubmit} />
        )}

        {currentStep === 'recommendation' && (
          <TraditionalDrinkRecommendation onComplete={handleRecommendationComplete} />
        )}

        {currentStep === 'complete' && selectedDrink && (
          <div className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg border border-amber-200">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-amber-900 mb-2">추천 완료!</h2>
              <p className="text-amber-700">맛있는 전통주 시간을 보내세요 🍶</p>
            </div>

            <div className="bg-white rounded-xl p-8 border-2 border-amber-300 text-center mb-8">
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

            <div className="text-center space-y-4">
              <p className="text-amber-700">
                다른 사람들은 어떤 전통주를 좋아할까요?
              </p>
              <div className="flex gap-4">
                <button
                  onClick={handleRestart}
                  className="flex-1 py-3 px-6 border-2 border-amber-600 text-amber-600 font-bold rounded-lg hover:bg-amber-50 transition-all duration-200"
                >
                  다시 추천받기
                </button>
                <a
                  href="/stat"
                  className="flex-1 py-3 px-6 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold rounded-lg transition-all duration-200 hover:from-amber-700 hover:to-orange-700 shadow-lg hover:shadow-xl text-center"
                >
                  통계 보러가기
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
