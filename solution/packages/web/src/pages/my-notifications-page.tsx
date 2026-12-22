import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { NotificationCard } from "@/components/notifications/notification-card";
import { api } from "@/lib/api";
import type { NotificationView } from "@/lib/api-types";
import { clearSession, headerUser, getSession } from "@/lib/auth";
import { regionName } from "@/lib/format";
import { errorMessage } from "@/lib/errors";

export function MyNotificationsPage() {
  const navigate = useNavigate();
  const session = getSession();
  const notifications = useQuery({
    queryKey: ["notifications"],
    queryFn: () => api<NotificationView[]>("/notifications"),
  });

  const logout = () => {
    clearSession();
    void navigate({ to: "/login" });
  };

  return (
    <div className="min-h-screen bg-background">
      {session && <Header user={headerUser(session)} onLogout={logout} />}
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold text-foreground">
            Мои заявления
          </h1>
          <Button onClick={() => void navigate({ to: "/notifications/new" })}>
            Подать уведомление
          </Button>
        </div>
        {notifications.isPending ? (
          <p className="text-sm text-muted-foreground">Загрузка…</p>
        ) : notifications.error ? (
          <p className="text-sm text-danger" role="alert">
            {errorMessage(notifications.error)}
          </p>
        ) : (notifications.data?.length ?? 0) === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <p className="font-semibold text-foreground">
              У вас пока нет заявлений
            </p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Подайте первое уведомление о прибытии иностранного гражданина —
              это можно сделать онлайн.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {notifications.data?.map((notification) => (
              <NotificationCard
                key={notification.id}
                id={notification.id}
                status={notification.status}
                foreignerName={`${notification.foreignerLastName} ${notification.foreignerFirstName}`}
                citizenship={regionName(notification.citizenship)}
                entryDate={notification.entryDate}
                deadlineDate={notification.deadlineDate}
                overdue={notification.overdue}
                onOpen={() =>
                  void navigate({
                    to: "/notifications/$id",
                    params: { id: String(notification.id) },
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
