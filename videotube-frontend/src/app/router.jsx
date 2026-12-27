
import { createBrowserRouter } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import StudioLayout from "../layouts/StudioLayout";

// Common pages
import NotFoundPage from "../pages/NotFoundPage";

// Authentication
import LoginPage from "../features/auth/LoginPage";
import RegisterPage  from "../features/auth/RegisterPage";

// Videos
import HomePage from "../features/videos/HomePage";
import WatchPage from "../features/videos/WatchPage";

// Channel
import ChannelPage from "../features/channel/ChannelPage";

// Playlists
import PlaylistsPage from "../features/playlists/PlaylistsPage";
import PlaylistDetail from "../features/playlists/PlaylistDetail";

// User pages
import HistoryPage from "../features/history/HistoryPage";
import LikedVideosPage from "../features/likes/LikedVideosPage";
import SubscriptionsPage from "../features/subscriptions/SubscriptionsPage";
import SettingsPage from "../features/settings/SettingsPage";

// Studio
import StudioPage from "../features/studio/StudioPage";

// Protected route
import ProtectedRoute from "../components/common/ProtectedRoute";

const router = createBrowserRouter([
  // Public authentication routes
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },

  // Protected application routes
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/",
            element: <HomePage />,
          },
          {
            path: "/watch/:videoId",
            element: <WatchPage />,
          },
          {
            path: "/channel/:username",
            element: <ChannelPage />,
          },
          {
            path: "/subscriptions",
            element: <SubscriptionsPage />,
          },
          {
            path: "/history",
            element: <HistoryPage />,
          },
          {
            path: "/liked-videos",
            element: <LikedVideosPage />,
          },
          {
            path: "/library",
            element: <PlaylistsPage />,
          },
          {
            path: "/playlist/:playlistId",
            element: <PlaylistDetail />,
          },
          {
            path: "/settings",
            element: <SettingsPage />,
          },
        ],
      },

      // Protected Studio routes
      {
        element: <StudioLayout />,
        children: [
          {
            path: "/studio",
            element: <StudioPage />,
          },
          {
            path: "/upload",
            element: <StudioPage />,
          },
        ],
      },
    ],
  },

  // Not found
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default router;
