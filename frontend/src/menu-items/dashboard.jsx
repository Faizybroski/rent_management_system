// assets
import { DashboardOutlined } from '@ant-design/icons';
import { Users } from 'lucide-react';
import { MdDashboard } from 'react-icons/md';
import { FaHome, FaBuilding, FaDollarSign, FaCity } from 'react-icons/fa';

// icons
const icons = {
  DashboardOutlined,
  Users
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const dashboard = {
  id: 'group-dashboard',
  title: 'Dashboard',
  type: 'group',
  children: [
    {
      id: 'dashboard',
      title: 'Dashboard',
      type: 'item',
      url: '/dashboard',
      icon: MdDashboard,
      breadcrumbs: false
    },
    // {
    //   id: 'Suites',
    //   title: 'Suites',
    //   type: 'item',
    //   url: '/dashboard/suites',
    //   icon: FaHome,
    //   breadcrumbs: false
    // },
    // {
    //   id: 'Addresses',
    //   title: 'Addresses',
    //   type: 'item',
    //   url: '/dashboard/addresses',
    //   icon: FaBuilding,
    //   breadcrumbs: false
    // },
    // {
    //   id: 'Unit Rent',
    //   title: 'Unit Rent',
    //   type: 'item',
    //   url: '/dashboard/units',
    //   icon: FaDollarSign,
    //   breadcrumbs: false
    // },
    {
      id: 'MLS Data',
      title: 'MLS Data',
      type: 'item',
      url: '/dashboard/realties',
      icon: FaCity,
      breadcrumbs: false
    },
    {
      id: 'Data Availability List',
      title: 'Data Availability List',
      type: 'item',
      url: '/dashboard/buildings',
      icon: FaBuilding,
      breadcrumbs: false
    },
    {
      id: 'Leased Suites',
      title: 'Leased Suites',
      type: 'item',
      url: '/dashboard/leasing',
      icon: FaHome,
      breadcrumbs: false
    },
    // {
    //   id: 'Rented Properties',
    //   title: 'Rented Properties',
    //   type: 'item',
    //   url: '/dashboard/rented',
    //   icon: FaDollarSign,
    //   breadcrumbs: false
    // }
  ]
};

export default dashboard;
