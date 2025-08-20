"use client"

import { Camera, Eye, EyeOff } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Camera as CameraType } from "@/lib/mock-data"

interface CameraCardProps {
  camera: CameraType
  onViewDetails: (cameraId: string) => void
}

export function CameraCard({ camera, onViewDetails }: CameraCardProps) {
  const getOccupancyColor = (level: string) => {
    switch (level) {
      case "low":
        return "bg-green-100 text-green-800"
      case "normal":
        return "bg-blue-100 text-blue-800"
      case "high":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{camera.name}</CardTitle>
          <div className="flex items-center gap-2">
            {camera.isLive ? <Eye className="h-4 w-4 text-green-600" /> : <EyeOff className="h-4 w-4 text-gray-400" />}
            <div className={`w-2 h-2 rounded-full ${camera.isLive ? "bg-green-500" : "bg-gray-400"}`} />
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{camera.location}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">People Count:</span>
          <span className="text-lg font-bold text-primary">{camera.peopleCount}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Occupancy:</span>
          <Badge className={getOccupancyColor(camera.occupancyLevel)}>
            {camera.occupancyLevel} ({camera.occupancyPercentage}%)
          </Badge>
        </div>
        <Button onClick={() => onViewDetails(camera.id)} className="w-full" disabled={!camera.isLive}>
          <Camera className="h-4 w-4 mr-2" />
          View Details
        </Button>
      </CardContent>
    </Card>
  )
}
