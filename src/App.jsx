import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";

const Landing = lazy(() => import("./components/Landing"));
const CreateTask = lazy(() => import("./components/tasks/CreateTask"));
const TasksList = lazy(() => import("./components/tasks/TasksList"));
const AuthPage = lazy(() => import("./components/auth/AuthPage"));
const Profile = lazy(() => import("./components/Profile"));

const RouteFallback = () => (
  <div className="app-shell flex min-h-screen items-center justify-center px-4">
    <div className="glass-panel rounded-lg px-5 py-4 text-sm text-muted-foreground">
      Loading workspace...
    </div>
  </div>
);

const App = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/createTask" element={<CreateTask />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/tasks" element={<TasksList />} />
          <Route path="/tasks/edit/:id" element={<CreateTask />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default App;
