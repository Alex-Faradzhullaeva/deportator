import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import { HomePage } from "./pages/home-page";
import { LoginPage } from "./pages/login-page";
import { RegisterPage } from "./pages/register-page";
import { MyNotificationsPage } from "./pages/my-notifications-page";
import { SubmitNotificationPage } from "./pages/submit-notification-page";
import { NotificationDetailPage } from "./pages/notification-detail-page";
import { ServicesPage } from "./pages/services-page";
import { HelpPage } from "./pages/help-page";
import { OfficerQueuePage } from "./pages/officer-queue-page";
import { OfficerNotificationPage } from "./pages/officer-notification-page";
import { getSession, homeFor } from "./lib/auth";

const rootRoute = createRootRoute({ component: () => <Outlet /> });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    const session = getSession();
    if (session?.user.role === "officer") {
      throw redirect({ to: "/officer" });
    }
  },
  component: HomePage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  beforeLoad: () => {
    const session = getSession();
    if (session) {
      throw redirect({ to: homeFor(session.user.role) });
    }
  },
  component: LoginPage,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  beforeLoad: () => {
    const session = getSession();
    if (session) {
      throw redirect({ to: homeFor(session.user.role) });
    }
  },
  component: RegisterPage,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  beforeLoad: () => {
    const session = getSession();
    if (session?.user.role === "officer") {
      throw redirect({ to: "/officer" });
    }
  },
  component: ServicesPage,
});

const helpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/help",
  component: HelpPage,
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  beforeLoad: () => {
    const session = getSession();
    if (!session) {
      throw redirect({ to: "/login" });
    }
    if (session.user.role !== "owner") {
      throw redirect({ to: homeFor(session.user.role) });
    }
  },
  component: MyNotificationsPage,
});

const newNotificationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications/new",
  validateSearch: (search: Record<string, unknown>) => {
    const parsed = Number(search.id);
    return Number.isInteger(parsed) && parsed > 0 ? { id: parsed } : {};
  },
  beforeLoad: () => {
    const session = getSession();
    if (!session) {
      throw redirect({ to: "/login" });
    }
    if (session.user.role !== "owner") {
      throw redirect({ to: homeFor(session.user.role) });
    }
  },
  component: function SubmitNotificationComponent() {
    const search = newNotificationRoute.useSearch();
    return <SubmitNotificationPage revisionId={search.id} />;
  },
});

const notificationDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications/$id",
  beforeLoad: () => {
    const session = getSession();
    if (!session) {
      throw redirect({ to: "/login" });
    }
    if (session.user.role !== "owner") {
      throw redirect({ to: homeFor(session.user.role) });
    }
  },
  component: function NotificationDetailComponent() {
    const params = notificationDetailRoute.useParams();
    return <NotificationDetailPage id={Number(params.id)} />;
  },
});

const officerQueueRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/officer",
  beforeLoad: () => {
    const session = getSession();
    if (!session) {
      throw redirect({ to: "/login" });
    }
    if (session.user.role !== "officer") {
      throw redirect({ to: homeFor(session.user.role) });
    }
  },
  component: OfficerQueuePage,
});

const officerNotificationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/officer/notifications/$id",
  beforeLoad: () => {
    const session = getSession();
    if (!session) {
      throw redirect({ to: "/login" });
    }
    if (session.user.role !== "officer") {
      throw redirect({ to: homeFor(session.user.role) });
    }
  },
  component: function OfficerNotificationComponent() {
    const params = officerNotificationRoute.useParams();
    return <OfficerNotificationPage id={Number(params.id)} />;
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  servicesRoute,
  helpRoute,
  notificationsRoute,
  newNotificationRoute,
  notificationDetailRoute,
  officerQueueRoute,
  officerNotificationRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
