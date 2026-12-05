      import {
      LayoutDashboard,
      Mic2,
      CalendarDays,
      Quote,
      Settings,
      Mic,
      } from 'lucide-react'

      export const navigationLinks = [
      {
      section: 'DASHBOARD',
      items: [
      { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
      ],
      },

    //   Session Management
      {
      section: 'MANAGEMENT',
      items: [
      {
      label: 'Sessions',
      to: '/admin-sessions',
      icon: Mic2,

      children: [
      { label: 'Create Sessions', to: '/admin-sessions' },

      { label: 'All Session', to: '/admin-sessions-list' },

      ],
      },


// Events

      {
      label: 'Events',
      to: '/admin-events',
      icon: CalendarDays,
      children: [
      { label: 'All Events', to: '/events-list' },
      { label: 'Create Event', to: '/admin-events' },
      ],
      },





      {
      label: 'Daily Quotes',
      to: '/admin-daily',
      icon: Quote,
      },
      ],
      },



    //   Speakers and profiles
      {
      section: 'SPEAKERS',
      items: [
      {
      label: 'Speakers and Profiles',
      to: '/speaker-profiles',
      icon: Mic,
      children: [
      { label: 'All Speakers', to: '/speaker-profiles-list' },
      { label: 'Add Speaker', to: '/speaker-profiles' },
      ],
      },
      ],
      },
      {
      section: 'SYSTEM',
      items: [
      { label: 'Settings', to: '/admin/settings', icon: Settings },
      ],
      },
      ]