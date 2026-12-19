import { Button } from "@/components/ui/button";

export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-sm">
        <h1 className="mb-8 text-center text-2xl font-semibold tracking-tight">
          <span className="text-accent">миг</span>
          <span className="text-primary">учёт</span>
        </h1>
        <div className="flex flex-col gap-4">
          <Button>Войти</Button>
          <Button variant="outline">Зарегистрироваться</Button>
          <Button variant="link">Восстановить доступ</Button>
        </div>
      </div>
    </main>
  );
}
