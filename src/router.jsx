import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import UserLayout from './layouts/UserLayout'
import Home from './pages/Home'
import DistrictFunds from './pages/DistrictFunds'
import Schemes from './pages/Schemes'
import Projects from './pages/Projects'
import Dashboard from './pages/Dashboard'
import Notices from './pages/Notices'
import Complaints from './pages/Complaints'
import TrackComplaint from './pages/TrackComplaint'
import About from './pages/About'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import FundDetails from './pages/FundDetails'
import Funds from './pages/Funds'
import FundReleaseByYear from './pages/FundReleaseByYear'
import FundYearDetails from './pages/FundYearDetails'  // fixed missing import
import SchemeDetails from './pages/SchemeDetails'
import Documents from './pages/Documents'
import Profile from './pages/Profile'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="district-funds" element={<DistrictFunds />} />
        <Route path="schemes" element={<Schemes />} />
        <Route path="schemes/:id" element={<SchemeDetails />} />
        <Route path="projects" element={<Projects />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="funds" element={<Funds />} />
        <Route path="fund-details" element={<FundDetails />} />
        <Route path="fund-release-yearwise" element={<FundReleaseByYear />} />
        <Route path="fund-release-yearwise/:year" element={<FundYearDetails />} />
        <Route path="notices" element={<Notices />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="track-complaint" element={<TrackComplaint />} />
        <Route path="profile" element={<Profile />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="documents" element={<Documents />} />
        {/* Catch all unmatched routes redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
