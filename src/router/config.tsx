
import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';

const TasksPage = lazy(() => import('../pages/tasks/page'));
const TaskDetailPage = lazy(() => import('../pages/tasks/detail/page'));
const NotFound = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <TasksPage />,
  },
  {
    path: '/:taskId',
    element: <TaskDetailPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;
