import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import UserInfoForm from "../shared/components/UserInfoForm";
import TraditionalDrinkRecommendation from "../shared/components/TraditionalDrinkRecommendation";
import Modal from "../shared/components/modal"; // Import the Modal component

export const Route = createFileRoute("/")({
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
  const [showPrivacyModal, setShowPrivacyModal] = useState(true); // State to control modal visibility
  const [currentStep, setCurrentStep] = useState<"userInfo" | "recommendation" | "complete">(
    "userInfo",
  );
  const [, setUserInfo] = useState<UserInfo | null>(null);
  const [selectedDrink, setSelectedDrink] = useState<TraditionalDrink | null>(null);

  const handleUserInfoSubmit = (info: UserInfo) => {
    setUserInfo(info);
    setCurrentStep("recommendation");
  };

  const handleRecommendationComplete = (drink: TraditionalDrink) => {
    setSelectedDrink(drink);
    setCurrentStep("complete");
  };

  const handleRestart = () => {
    setUserInfo(null);
    setSelectedDrink(null);
    setCurrentStep("userInfo");
  };

  const handleAgreePrivacy = () => {
    setShowPrivacyModal(false);
  };

  if (showPrivacyModal) {
    return <Modal isOpen={showPrivacyModal} onClose={() => {}} onAgree={handleAgreePrivacy} />;
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-12">
      <div className="container mx-auto px-4">
        {currentStep === "userInfo" && <UserInfoForm onSubmit={handleUserInfoSubmit} />}

        {currentStep === "recommendation" && (
          <TraditionalDrinkRecommendation onComplete={handleRecommendationComplete} />
        )}

        {currentStep === "complete" && selectedDrink && (
          <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-8 shadow-lg">
            <div className="mb-8 text-center">
              <h2 className="mb-2 text-3xl font-bold text-amber-900">추천 완료!</h2>
              <p className="text-amber-700">맛있는 전통주 시간을 보내세요 🍶</p>
            </div>

            <div className="mb-8 rounded-xl border-2 border-amber-300 bg-white p-8 text-center">
              <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-lg bg-gradient-to-b from-amber-100 to-amber-200">
                <div className="text-6xl">🍶</div>
              </div>

              <h3 className="mb-3 text-2xl font-bold text-amber-900">{selectedDrink.name}</h3>
              <p className="mb-4 text-amber-600">
                {selectedDrink.type} • {selectedDrink.alcoholContent}
              </p>
              <p className="mb-6 text-amber-700">{selectedDrink.description}</p>

              <div className="space-y-4 text-left">
                <div>
                  <p className="mb-2 font-semibold text-amber-800">맛의 특징</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedDrink.taste.map((t, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-amber-200 px-3 py-1 text-amber-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 font-semibold text-amber-800">추천 안주</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedDrink.pairing.map((p, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-orange-200 px-3 py-1 text-orange-800"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-center">
              <p className="text-amber-700">다른 사람들은 어떤 전통주를 좋아할까요?</p>
              <div className="flex gap-4">
                <button
                  onClick={handleRestart}
                  className="flex-1 rounded-lg border-2 border-amber-600 px-6 py-3 font-bold text-amber-600 transition-all duration-200 hover:bg-amber-50"
                >
                  다시 추천받기
                </button>
                <a
                  href="/stat"
                  className="flex-1 rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3 text-center font-bold text-white shadow-lg transition-all duration-200 hover:from-amber-700 hover:to-orange-700 hover:shadow-xl"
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
