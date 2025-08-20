"use client"

import { useState } from "react"
import { LoginPage } from "@/components/login-page"
import { HomePage } from "@/components/home-page"
import { DashboardPage } from "@/components/dashboard-page"
import { CameraDetailPage } from "@/components/camera-detail-page"
import { SearchPage } from "@/components/search-page"
import { ProfilePage } from "@/components/profile-page"
import { Navigation } from "@/components/navigation"

export default function App() {
  const [currentPage, setCurrentPage] = useState("login")
  const [selectedCameraId, setSelectedCameraId] = useState<string | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = () => {
    setIsLoggedIn(true)
    setCurrentPage("home")
  }

  const handlePageChange = (page: string) => {
    if (page === "login") {
      setIsLoggedIn(false)
    }
    setCurrentPage(page)
    setSelectedCameraId(null)
  }

  const handleViewCamera = (cameraId: string) => {
    setSelectedCameraId(cameraId)
    setCurrentPage("camera-detail")
  }

  const handleBackFromCamera = () => {
    setCurrentPage("home")
    setSelectedCameraId(null)
  }

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />

      {currentPage === "home" && <HomePage onViewCamera={handleViewCamera} onNavigate={handlePageChange} />}

      {currentPage === "dashboard" && <DashboardPage />}

      {currentPage === "camera-detail" && selectedCameraId && (
        <CameraDetailPage cameraId={selectedCameraId} onBack={handleBackFromCamera} />
      )}

      {currentPage === "search" && <SearchPage />}

      {currentPage === "profile" && <ProfilePage />}
    </div>
  )
}
