// 첫 화면이에요. Claude에게 "docs를 읽고 첫 화면을 만들어 줘"라고 요청해 보세요.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="text-sm text-soft">허들링 클럽 6회차 · 나만의 MVP 만들고 홍보하기</p>
      <h1 className="text-3xl font-bold sm:text-4xl">여기에 내 서비스를 만들어요</h1>
      <p className="max-w-md text-soft">
        <code className="rounded bg-line px-1.5 py-0.5 text-sm">app/page.tsx</code> 파일을
        고치면 이 화면이 바뀌어요.
      </p>
    </main>
  );
}
