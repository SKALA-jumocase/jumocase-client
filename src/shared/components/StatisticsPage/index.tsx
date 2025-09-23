import { useState } from 'react';

interface StatData {
  ageGroup: {
    '20대': number;
    '30대': number;
    '40대': number;
    '50대 이상': number;
  };
  popularDrinks: {
    name: string;
    percentage: number;
    count: number;
  }[];
  preferredKeywords: {
    keyword: string;
    count: number;
    ageGroup?: string;
  }[];
  genderPreference: {
    male: { drink: string; percentage: number }[];
    female: { drink: string; percentage: number }[];
  };
}

const mockStatData: StatData = {
  ageGroup: {
    '20대': 45,
    '30대': 32,
    '40대': 18,
    '50대 이상': 5
  },
  popularDrinks: [
    { name: '막걸리', percentage: 42, count: 1847 },
    { name: '안동소주', percentage: 28, count: 1232 },
    { name: '문배주', percentage: 18, count: 792 },
    { name: '진도홍주', percentage: 12, count: 528 }
  ],
  preferredKeywords: [
    { keyword: '부드러움', count: 1456, ageGroup: '20대' },
    { keyword: '깔끔함', count: 1203, ageGroup: '30대' },
    { keyword: '달콤함', count: 987, ageGroup: '20대' },
    { keyword: '향긋함', count: 742, ageGroup: '40대' },
    { keyword: '진한맛', count: 634, ageGroup: '50대 이상' }
  ],
  genderPreference: {
    male: [
      { drink: '안동소주', percentage: 38 },
      { drink: '막걸리', percentage: 35 },
      { drink: '문배주', percentage: 27 }
    ],
    female: [
      { drink: '막걸리', percentage: 48 },
      { drink: '문배주', percentage: 32 },
      { drink: '안동소주', percentage: 20 }
    ]
  }
};

export default function StatisticsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'age' | 'drinks' | 'keywords' | 'gender'>('age');
  const [statData] = useState<StatData>(mockStatData);

  const categories = [
    { key: 'age' as const, label: '연령대별 분포', icon: '👥' },
    { key: 'drinks' as const, label: '인기 전통주', icon: '🍶' },
    { key: 'keywords' as const, label: '선호 키워드', icon: '🏷️' },
    { key: 'gender' as const, label: '성별 선호도', icon: '⚖️' }
  ];

  const renderAgeStats = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-amber-900 mb-4">연령대별 사용자 분포</h3>
      <div className="space-y-4">
        {Object.entries(statData.ageGroup).map(([age, percentage]) => (
          <div key={age} className="flex items-center space-x-4">
            <div className="w-20 text-amber-800 font-medium">{age}</div>
            <div className="flex-1 bg-amber-200 rounded-full h-8 relative overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-1000 flex items-center justify-end pr-3"
                style={{ width: `${percentage}%` }}
              >
                <span className="text-white font-bold text-sm">{percentage}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDrinkStats = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-amber-900 mb-4">인기 전통주 순위</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {statData.popularDrinks.map((drink, index) => (
          <div key={drink.name} className="bg-white rounded-xl p-6 border-2 border-amber-200 shadow-lg">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {index + 1}
              </div>
              <div>
                <h4 className="text-xl font-bold text-amber-900">{drink.name}</h4>
                <p className="text-amber-600">선택 횟수: {drink.count.toLocaleString()}회</p>
              </div>
            </div>
            <div className="bg-amber-100 rounded-full h-6 relative overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-1000 flex items-center justify-end pr-3"
                style={{ width: `${drink.percentage}%` }}
              >
                <span className="text-white font-bold text-sm">{drink.percentage}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderKeywordStats = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-amber-900 mb-4">선호 키워드 Top 5</h3>
      <div className="space-y-4">
        {statData.preferredKeywords.map((item, index) => (
          <div key={item.keyword} className="bg-white rounded-xl p-6 border-2 border-amber-200 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-amber-900">{item.keyword}</h4>
                  <p className="text-sm text-amber-600">주요 연령대: {item.ageGroup}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-amber-800">{item.count.toLocaleString()}</div>
                <div className="text-sm text-amber-600">선택 횟수</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderGenderStats = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-amber-900 mb-4">성별 선호도</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200 shadow-lg">
          <h4 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
            <span className="mr-2">👨</span>남성 선호 전통주
          </h4>
          <div className="space-y-3">
            {statData.genderPreference.male.map((item, index) => (
              <div key={item.drink} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {index + 1}
                  </div>
                  <span className="font-medium text-blue-900">{item.drink}</span>
                </div>
                <span className="text-blue-700 font-bold">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-pink-200 shadow-lg">
          <h4 className="text-xl font-bold text-pink-900 mb-4 flex items-center">
            <span className="mr-2">👩</span>여성 선호 전통주
          </h4>
          <div className="space-y-3">
            {statData.genderPreference.female.map((item, index) => (
              <div key={item.drink} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {index + 1}
                  </div>
                  <span className="font-medium text-pink-900">{item.drink}</span>
                </div>
                <span className="text-pink-700 font-bold">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (selectedCategory) {
      case 'age':
        return renderAgeStats();
      case 'drinks':
        return renderDrinkStats();
      case 'keywords':
        return renderKeywordStats();
      case 'gender':
        return renderGenderStats();
      default:
        return renderAgeStats();
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-amber-900 mb-2">전통주 선호도 통계</h1>
        <p className="text-amber-700">사용자들의 전통주 선택 패턴을 분석한 데이터입니다</p>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap gap-4 justify-center">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(category.key)}
              className={`flex items-center space-x-2 py-3 px-6 rounded-lg border-2 transition-all duration-200 font-medium ${
                selectedCategory === category.key
                  ? 'border-amber-600 bg-amber-600 text-white shadow-lg'
                  : 'border-amber-300 bg-white text-amber-700 hover:border-amber-500 hover:bg-amber-50'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-200 shadow-lg">
        {renderContent()}
      </div>

      <div className="mt-8 text-center">
        <div className="bg-white rounded-xl p-6 border-2 border-amber-200 shadow-lg inline-block">
          <h3 className="text-lg font-bold text-amber-900 mb-2">💡 데이터 수집 현황</h3>
          <p className="text-amber-700">
            총 <span className="font-bold text-amber-800">4,399명</span>의 사용자가 참여했습니다
          </p>
          <p className="text-sm text-amber-600 mt-1">
            * 통계는 실시간으로 업데이트됩니다
          </p>
        </div>
      </div>
    </div>
  );
}