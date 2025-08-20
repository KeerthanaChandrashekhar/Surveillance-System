"use client"

import { CameraCard } from "@/components/camera-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Eye, MapPin, AlertTriangle } from "lucide-react"
import { mockCameras } from "@/lib/mock-data"

interface HomePageProps {
  onViewCamera: (cameraId: string) => void
  onNavigate: (page: string) => void
}

export function HomePage({ onViewCamera, onNavigate }: HomePageProps) {
  const activeCameras = mockCameras.filter((camera) => camera.isLive).length
  const totalPeople = mockCameras.reduce((sum, camera) => sum + camera.peopleCount, 0)

  return (
    <div className="pt-16 pb-20 px-4 max-w-7xl mx-auto">
      <div className="space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Eye className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{activeCameras}</div>
              <div className="text-sm text-muted-foreground">Active Cameras</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Activity className="h-6 w-6 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold">{totalPeople}</div>
              <div className="text-sm text-muted-foreground">Total People</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <MapPin className="h-6 w-6 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl font-bold">4</div>
              <div className="text-sm text-muted-foreground">Locations</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-red-600" />
              <div className="text-2xl font-bold">3</div>
              <div className="text-sm text-muted-foreground">Active Alerts</div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Button variant="outline" onClick={() => onNavigate("dashboard")}>
                <Activity className="h-4 w-4 mr-2" />
                Occupancy
              </Button>
              <Button variant="outline" onClick={() => onNavigate("search")}>
                <MapPin className="h-4 w-4 mr-2" />
                Heat Map
              </Button>
              <Button variant="outline" onClick={() => onNavigate("search")}>
                <Eye className="h-4 w-4 mr-2" />
                Bird's Eye
              </Button>
              <Button variant="outline" onClick={() => onNavigate("dashboard")}>
                <AlertTriangle className="h-4 w-4 mr-2" />
                Anomalies
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Camera List */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Available Cameras</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockCameras.map((camera) => (
              <CameraCard key={camera.id} camera={camera} onViewDetails={onViewCamera} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
