import { markRaw } from 'vue'
import UsersPage from '@/pages/dashboard/users/UsersPage.vue'
import IconUsers from '@/components/icons/outline/IconUsers.vue'
import IconOrg from '@/components/icons/outline/IconOrg.vue'
import OrganizationsPage from '@/pages/dashboard/organizations/OrganizationsPage.vue'
import IconCar from '@/components/icons/outline/IconCar.vue'
import DriversPage from '@/pages/dashboard/drivers/DriversPage.vue'
import CarsPage from '@/pages/dashboard/drivers/cars/CarsPage.vue'
import IconUserEdit from '@/components/icons/solid/IconUserEdit.vue'
import OrgCarsPage from '@/pages/dashboard/org-cars/OrgCarsPage.vue'
import FuelControlPage from '@/pages/dashboard/fuel-control/FuelControlPage.vue'
import IconCompass from '@/components/icons/solid/IconCompass.vue'
import TripSheetsPage from '@/pages/dashboard/trip-sheets/TripSheetsPage.vue'
import IconTicket02 from '@/components/icons/solid/IconTicket02.vue'
import IconList from '@/components/icons/outline/IconList.vue'
import FuelRequestsPage from '@/pages/dashboard/fuel-requests/FuelRequestsPage.vue'
import MainPage from '@/pages/dashboard/main/MainPage.vue'
import IconHome03 from '@/components/icons/solid/IconHome03.vue'

const navigations = [
  {
    path: 'main',
    name: 'MainPage',
    component: MainPage,
    title: 'Bosh panel',
    icon: markRaw(IconHome03),
    meta: {
      authorize: ['SUPER_ADMIN', 'ADMIN', 'CHIEF', 'OPERATOR'],
    },
  },
  {
    path: 'users',
    name: 'Users',
    title: 'Foydalanuvchilar',
    icon: markRaw(IconUsers),
    component: UsersPage,
    meta: {
      authorize: ['SUPER_ADMIN', 'ADMIN'],
    },
  },
  {
    path: 'organizations',
    name: 'Organizations',
    title: 'Tashkilotlar',
    icon: markRaw(IconOrg),
    component: OrganizationsPage,
    meta: {
      authorize: ['SUPER_ADMIN'],
    },
  },
  {
    path: 'drivers',
    name: 'DriversPage',
    title: 'Haydovchilar',
    icon: markRaw(IconUserEdit),
    children: [
      {
        path: '',
        name: 'Drivers',
        component: DriversPage,
        meta: {
          authorize: ['SUPER_ADMIN', 'ADMIN'],
        },
      },
      {
        path: 'car-list/:id',
        name: 'CarList',
        title: 'Avtomashinalar',
        component: CarsPage,
        meta: {
          authorize: ['SUPER_ADMIN', 'ADMIN'],
        },
      },
    ],
    meta: {
      authorize: ['SUPER_ADMIN', 'ADMIN'],
    },
  },
  {
    path: 'org-cars',
    name: 'OrgCars',
    title: 'Avtomashinalar',
    icon: markRaw(IconCar),
    component: OrgCarsPage,
    meta: {
      authorize: ['SUPER_ADMIN', 'ADMIN', 'OPERATOR', 'CHIEF'],
    },
  },
  {
    path: 'trip-sheets',
    name: 'TripSheets',
    title: "Yo'l varaqalari",
    component: TripSheetsPage,
    icon: markRaw(IconTicket02),
    meta: {
      authorize: ['SUPER_ADMIN', 'ADMIN', 'OPERATOR', 'CHIEF', 'DRIVER'],
    },
  },
  {
    path: 'fuel-control',
    name: 'FuelControl',
    title: "Yonilg'i nazorati",
    icon: markRaw(IconCompass),
    component: FuelControlPage,
    meta: {
      authorize: ['SUPER_ADMIN', 'ADMIN', 'OPERATOR', 'CHIEF'],
    },
  },
  {
    path: 'fuel-requests',
    name: 'FuelRequests',
    title: 'Raportlar',
    icon: markRaw(IconList),
    component: FuelRequestsPage,
    meta: {
      authorize: ['SUPER_ADMIN', 'ADMIN'],
    },
  },
]

export default navigations
