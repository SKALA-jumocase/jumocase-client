export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-amber-900 to-orange-900 py-8 text-white">
      <div className="mx-auto w-fit">
        <p className="text-sm text-amber-200">
          &copy; 2025 전통주 추천 서비스. All rights reserved.
        </p>
        <a
          href="https://github.com/SKALA-jumocase"
          className="text-sm text-amber-200 hover:text-red-400"
        >
          Github
        </a>
        <p className="mt-1 text-xs text-amber-300">책임있는 음주 문화를 지향합니다.</p>
      </div>
    </footer>
  );
}
