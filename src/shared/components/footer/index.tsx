export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-amber-900 to-orange-900 py-8 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="mb-4 flex items-center space-x-3 md:mb-0">
            <div className="text-2xl">🍶</div>
            <div>
              <p className="text-sm text-amber-200">
                &copy; 2025 전통주 추천 서비스. All rights reserved.
              </p>
              <p className="mt-1 text-xs text-amber-300">책임있는 음주 문화를 지향합니다</p>
            </div>
          </div>

          <div className="text-center"></div>
        </div>
      </div>
    </footer>
  );
}
