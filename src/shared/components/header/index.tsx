import { Link } from '@tanstack/react-router';

export default function Header() {
  return (
    <header className="w-full bg-gradient-to-r from-amber-800 via-amber-700 to-orange-700 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="text-3xl">🍶</div>
            <div>
              <h1 className="text-2xl font-bold tracking-wide">전통주 추천</h1>
              <p className="text-xs text-amber-200">한국의 멋과 맛을 담다</p>
            </div>
          </Link>

          <nav className="flex items-center space-x-6">
            <Link
              to="/"
              className="hover:text-amber-200 transition-colors font-medium"
            >
              추천받기
            </Link>
            <Link
              to="/stat"
              className="hover:text-amber-200 transition-colors font-medium"
            >
              통계보기
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
