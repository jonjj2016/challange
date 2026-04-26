import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import {Box, Spinner} from '../../../../packages/src';
import { Suspense } from 'react';
import type { ComponentProps } from '../types';
import LoginPage from '../pages/login-page';
import { LoaderWithSuspense } from '../components/loader-suspense';
import RequireAuth from '../pages/safe-guard';



const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <LoaderWithSuspense>
        <LoginPage />
      </LoaderWithSuspense>
    ),
  },
  {
    element: (
      <LoaderWithSuspense>
        <RequireAuth />
      </LoaderWithSuspense>
    ),
    children: [
    //   {
    //     element: (
    //       <LoaderWithSuspense>
    //         {/* <AppLayout /> */}
    //       </LoaderWithSuspense>
    //     ),
    //     children: [
    //       {
    //         path: '/content',
    //         element: (
    //           <LoaderWithSuspense>
    //             <ContentListPage />
    //           </LoaderWithSuspense>
    //         ),
    //       },
    //       {
    //         path: '/content/edit/:id',
    //         element: (
    //           <LoaderWithSuspense>
    //             <ContentEditPage />
    //           </LoaderWithSuspense>
    //         ),
    //       },
    //       {
    //         path: '/content/new',
    //         element: (
    //           <LoaderWithSuspense>
    //             <ContentNewPage />
    //           </LoaderWithSuspense>
    //         ),
    //       },
        // ],
    //   },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/content" replace />,
  },
]);


export const AppRouterProvider = () => {
  return <RouterProvider router={router} />;
};



