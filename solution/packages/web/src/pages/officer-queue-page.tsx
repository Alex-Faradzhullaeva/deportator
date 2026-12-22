import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/layout/header";
import { FilterChips } from "@/components/ui/filter-chips";
import { QueueCard } from "@/components/officer/queue-card";
import { api } from "@/lib/api";
import type { OfficerNotificationView } from "@/lib/api-types";
import { clearSession, getSession, headerUser } from "@/lib/auth";
import { regionName } from "@/lib/format";
import { errorMessage } from "@/lib/errors";

const statusOptions = [
  { value: "all", label: "Все" },
  { value: "sent", label: "Новые" },
  { value: "under_review", label: "На рассмотрении" },
  { value: "registered", label: "Поставлены" },
  { value: "rejected", label: "Отказы" },
];

export function OfficerQueuePage() {
  const navigate = useNavigate();
  const session = getSession();
  const [filter, setFilter] = useState("all");
  const queue = useQuery({
    queryKey: ["officer-queue"],
    queryFn: () => api<OfficerNotificationView[]>("/officer/notifications"),
  });

  const logout = () => {
    clearSession();
    void navigate({ to: "/login" });
  };

  const visible =
    queue.data?.filter((item) => filter === "all" || item.status === filter) ??
    [];

  return (
    <div className="min-h-screen bg-background">
      {session && (
        <Header
          audienceLabel="Сотрудникам"
          navigation={[{ label: "Очередь заявлений", href: "/officer" }]}
          user={headerUser(session)}
          onLogout={logout}
        />
      )}
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <h1 className="text-2xl font-semibold text-foreground">
          Очередь заявлений
        </h1>
        <FilterChips
          options={statusOptions}
          value={filter}
          onChange={setFilter}
        />
        {queue.isPending ? (
          <p className="text-sm text-muted-foreground">Загрузка…</p>
        ) : queue.error ? (
          <p className="text-sm text-danger" role="alert">
            {errorMessage(queue.error)}
          </p>
        ) : visible.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <p className="font-semibold text-foreground">Заявлений нет</p>
            <p className="mt-1 text-sm text-muted-foreground">
              В выбранной категории пока пусто.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {visible.map((item) => (
              <QueueCard
                key={item.id}
                id={item.id}
                status={item.status}
                foreignerName={`${item.foreignerLastName} ${item.foreignerFirstName}`}
                citizenship={regionName(item.citizenship)}
                ownerName={item.ownerName}
                deadlineDate={item.deadlineDate}
                overdue={item.overdue}
                onOpen={() =>
                  void navigate({
                    to: "/officer/notifications/$id",
                    params: { id: String(item.id) },
                  })
                }
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
