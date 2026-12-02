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

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="speakers-profiles" element={<SpeakersAndProfile />} />
        <Route path="sessions" element={<Sessions />} />
        <Route path="events" element={<Events />} />
        <Route path="daily-motivational-quotes" element={<DailyMotivation />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}

export default App