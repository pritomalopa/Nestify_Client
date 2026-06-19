import { createBrowserRouter } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import PrivateRoute from './PrivateRoute';
import RoleRoute from './RoleRoute';

import Home from '../pages/Home/Home';
import AllProperties from '../pages/AllProperties/AllProperties';
import PropertyDetails from '../pages/PropertyDetails/PropertyDetails';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import Payment from '../pages/Payment/Payment';
import PaymentSuccess from '../pages/Payment/PaymentSuccess';
import ErrorPage from '../pages/ErrorPage/ErrorPage';

import DashboardHome from '../pages/Dashboard/DashboardHome';
import Profile from '../pages/Dashboard/Shared/Profile';

import MyBookings from '../pages/Dashboard/Tenant/MyBookings';
import Favorites from '../pages/Dashboard/Tenant/Favorites';

import OwnerHome from '../pages/Dashboard/Owner/OwnerHome';
import AddProperty from '../pages/Dashboard/Owner/AddProperty';
import MyProperties from '../pages/Dashboard/Owner/MyProperties';
import UpdateProperty from '../pages/Dashboard/Owner/UpdateProperty';
import BookingRequests from '../pages/Dashboard/Owner/BookingRequests';

import AllUsers from '../pages/Dashboard/Admin/AllUsers';
import AllPropertiesAdmin from '../pages/Dashboard/Admin/AllPropertiesAdmin';
import AllBookingsAdmin from '../pages/Dashboard/Admin/AllBookingsAdmin';
import Transactions from '../pages/Dashboard/Admin/Transactions';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'all-properties', element: <AllProperties /> },
      {
        path: 'properties/:id',
        element: (
          <PrivateRoute>
            <PropertyDetails />
          </PrivateRoute>
        ),
      },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      {
        path: 'payment',
        element: (
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        ),
      },
      {
        path: 'payment-success',
        element: (
          <PrivateRoute>
            <PaymentSuccess />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: 'profile', element: <Profile /> },

      // Tenant
      { path: 'my-bookings', element: <MyBookings /> },
      { path: 'favorites', element: <Favorites /> },

      // Owner
      {
        path: 'owner-home',
        element: (
          <RoleRoute allowedRoles={['owner', 'admin']}>
            <OwnerHome />
          </RoleRoute>
        ),
      },
      {
        path: 'add-property',
        element: (
          <RoleRoute allowedRoles={['owner']}>
            <AddProperty />
          </RoleRoute>
        ),
      },
      {
        path: 'my-properties',
        element: (
          <RoleRoute allowedRoles={['owner', 'admin']}>
            <MyProperties />
          </RoleRoute>
        ),
      },
      {
        path: 'update-property/:id',
        element: (
          <RoleRoute allowedRoles={['owner', 'admin']}>
            <UpdateProperty />
          </RoleRoute>
        ),
      },
      {
        path: 'booking-requests',
        element: (
          <RoleRoute allowedRoles={['owner', 'admin']}>
            <BookingRequests />
          </RoleRoute>
        ),
      },

      // Admin
      {
        path: 'all-users',
        element: (
          <RoleRoute allowedRoles={['admin']}>
            <AllUsers />
          </RoleRoute>
        ),
      },
      {
        path: 'all-properties-admin',
        element: (
          <RoleRoute allowedRoles={['admin']}>
            <AllPropertiesAdmin />
          </RoleRoute>
        ),
      },
      {
        path: 'all-bookings-admin',
        element: (
          <RoleRoute allowedRoles={['admin']}>
            <AllBookingsAdmin />
          </RoleRoute>
        ),
      },
      {
        path: 'transactions',
        element: (
          <RoleRoute allowedRoles={['admin']}>
            <Transactions />
          </RoleRoute>
        ),
      },
    ],
  },
  { path: '*', element: <ErrorPage /> },
]);

export default router;
