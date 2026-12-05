import { Route, Routes } from 'react-router'

import AboutUs from '../Pages/AboutUs/About'
import Contact from '../Pages/Contact/Contact'
import DailyMotivation from '../Pages/DailyMotivation/DailyMotivation'
import Events from '../Pages/Events/Events'
import Home from '../Pages/Home/Home'
import Sessions from '../Pages/Sessions/Sessions'
import Services from '../Pages/Services/Services'
import SiteLayout from '../Pages/SiteLayout'
import SpeakersAndProfile from '../Pages/SpeakersAndProfile/SpeakersAndProfile'

import AdminLogin from '../Pages/AdminPortal/Login'
import AdminLayout from '../Pages/Admin/Layout/AdminLayout'
import Dashboard from '../Pages/Admin/AdminPages/Dashboard'
import AdminSessions from '../Pages/Admin/AdminPages/Sessions/admin-sessions'
import AdminEvents from '../Pages/Admin/AdminPages/AdminEvents/AdminEvent'
import DailyQuotes from '../Pages/Admin/AdminPages/DailyMotivationalQuotes'
import AdminSpeakersAndProfiles from '../Pages/Admin/AdminPages/SpeakersAndProfiles/AdminSpeakersAndProfiles'
import AdminEventList from '../Pages/Admin/AdminPages/AdminEvents/AdminEventList'
import SpeakersAndProfilesList from '../Pages/Admin/AdminPages/SpeakersAndProfiles/SpeakersAndProfileList'
import AdminSessionList from '../Pages/Admin/AdminPages/Sessions/AdminSessionList'

function App() {
  return (
    <Routes>
      {/* ADMIN LOGIN */}
      <Route path="/admin-portal" element={<AdminLogin />} />

      {/* PUBLIC WEBSITE */}
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="about" element={<AboutUs />} />
        <Route path="speakers-profiles" element={<SpeakersAndProfile />} />
        <Route path="sessions" element={<Sessions />} />
        <Route path="events" element={<Events />} />
        <Route path="daily-motivational-quotes" element={<DailyMotivation />} />
        <Route path="*" element={<Home />} />
      </Route>

      {/* ADMIN PORTAL */}
      <Route element={<AdminLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin-events" element={<AdminEvents />} />
        <Route path="/events-list" element={<AdminEventList />} />

        <Route path="/admin-sessions" element={<AdminSessions />} />

        <Route path="/admin-sessions-list" element={<AdminSessionList />} />

       
       
     
        <Route path="/admin-daily" element={<DailyQuotes />} />
        
        <Route
          path="/speaker-profiles"
          element={<AdminSpeakersAndProfiles />}
        />


            <Route
          path="/speaker-profiles-list"
          element={<SpeakersAndProfilesList />}
        />
      </Route>
    </Routes>
  )
}

export default App