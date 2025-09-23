import { useState } from "react";

interface UserInfo {
  age: string;
  gender: string;
  drinkingFrequency: string;
  experienceLevel: string;
}

interface UserInfoFormProps {
  onSubmit: (userInfo: UserInfo) => void;
}

export default function UserInfoForm({ onSubmit }: UserInfoFormProps) {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    age: "",
    gender: "",
    drinkingFrequency: "",
    experienceLevel: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInfo.age && userInfo.gender && userInfo.drinkingFrequency && userInfo.experienceLevel) {
      onSubmit(userInfo);
    }
  };

  const handleChange = (field: keyof UserInfo, value: string) => {
    setUserInfo((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-8 shadow-lg">
      <div className="mb-8 text-center">
        <h2 className="mb-2 text-3xl font-bold text-amber-900">전통주 여정을 시작해보세요</h2>
        <p className="text-amber-700">당신에게 맞는 전통주를 추천해드립니다</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="mb-3 block text-sm font-semibold text-amber-900">나이대</label>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {["20대", "30대", "40대", "50대 이상"].map((age) => (
                <button
                  key={age}
                  type="button"
                  onClick={() => handleChange("age", age)}
                  className={`rounded-lg border-2 px-4 py-3 font-medium transition-all duration-200 ${
                    userInfo.age === age
                      ? "border-amber-600 bg-amber-600 text-white shadow-md"
                      : "border-amber-300 bg-white text-amber-700 hover:border-amber-500 hover:bg-amber-50"
                  }`}
                >
                  {age}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-amber-900">성별</label>
            <div className="grid grid-cols-2 gap-3">
              {["남성", "여성"].map((gender) => (
                <button
                  key={gender}
                  type="button"
                  onClick={() => handleChange("gender", gender)}
                  className={`rounded-lg border-2 px-4 py-3 font-medium transition-all duration-200 ${
                    userInfo.gender === gender
                      ? "border-amber-600 bg-amber-600 text-white shadow-md"
                      : "border-amber-300 bg-white text-amber-700 hover:border-amber-500 hover:bg-amber-50"
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-amber-900">음주 빈도</label>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
              {[
                { value: "none", label: "거의 안 마심" },
                { value: "occasionally", label: "가끔 (월 1-2회)" },
                { value: "regularly", label: "자주 (주 1-2회)" },
                { value: "frequently", label: "매우 자주 (주 3회 이상)" },
              ].map((freq) => (
                <button
                  key={freq.value}
                  type="button"
                  onClick={() => handleChange("drinkingFrequency", freq.value)}
                  className={`rounded-lg border-2 px-4 py-3 text-center font-medium transition-all duration-200 ${
                    userInfo.drinkingFrequency === freq.value
                      ? "border-amber-600 bg-amber-600 text-white shadow-md"
                      : "border-amber-300 bg-white text-amber-700 hover:border-amber-500 hover:bg-amber-50"
                  }`}
                >
                  {freq.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-amber-900">전통주 경험</label>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {[
                { value: "beginner", label: "초보", desc: "전통주를 처음 접해요" },
                { value: "intermediate", label: "중수", desc: "몇 번 마셔본 적 있어요" },
                { value: "expert", label: "고수", desc: "전통주를 자주 즐겨요" },
              ].map((level) => (
                <button
                  key={level.value}
                  type="button"
                  onClick={() => handleChange("experienceLevel", level.value)}
                  className={`rounded-lg border-2 px-4 py-4 transition-all duration-200 ${
                    userInfo.experienceLevel === level.value
                      ? "border-amber-600 bg-amber-600 text-white shadow-md"
                      : "border-amber-300 bg-white text-amber-700 hover:border-amber-500 hover:bg-amber-50"
                  }`}
                >
                  <div className="font-semibold">{level.label}</div>
                  <div className="mt-1 text-sm opacity-80">{level.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={
            !userInfo.age ||
            !userInfo.gender ||
            !userInfo.drinkingFrequency ||
            !userInfo.experienceLevel
          }
          className="w-full transform rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-4 font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:from-amber-700 hover:to-orange-700 hover:shadow-xl disabled:cursor-not-allowed disabled:from-gray-400 disabled:to-gray-500"
        >
          나에게 맞는 전통주 추천받기
        </button>
      </form>
    </div>
  );
}
