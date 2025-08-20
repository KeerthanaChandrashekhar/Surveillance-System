"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { OccupancyGauge } from "@/components/occupancy-gauge"
import { ArrowLeft, MapPin, Eye, AlertTriangle, Clock } from "lucide-react"
import { mockCameras, mockAnomalies } from "@/lib/mock-data"

interface CameraDetailPageProps {
  cameraId: string
  onBack: () => void
}

export function CameraDetailPage({ cameraId, onBack }: CameraDetailPageProps) {
  const [showHeatMap, setShowHeatMap] = useState(false)
  const [showBirdEye, setShowBirdEye] = useState(false)

  const camera = mockCameras.find((c) => c.id === cameraId)
  const cameraAnomalies = mockAnomalies.filter((a) => a.cameraId === cameraId)

  if (!camera) {
    return <div>Camera not found</div>
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-yellow-100 text-yellow-800"
      case "medium":
        return "bg-orange-100 text-orange-800"
      case "high":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="pt-16 pb-20 px-4 max-w-4xl mx-auto">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{camera.name}</h1>
            <p className="text-muted-foreground">{camera.location}</p>
          </div>
        </div>

        {/* Current Status */}
        <Card>
          <CardHeader>
            <CardTitle>Current Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">{camera.peopleCount}</div>
              <div className="text-muted-foreground">People Currently Detected</div>
              <div className="text-sm text-muted-foreground mt-1">Last updated: {new Date().toLocaleTimeString()}</div>
            </div>
            <OccupancyGauge percentage={camera.occupancyPercentage} level={camera.occupancyLevel} />
          </CardContent>
        </Card>

        {/* Visualization Controls */}
        <Card>
          <CardHeader>
            <CardTitle>Visualizations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-transparent"
                onClick={() => setShowHeatMap(!showHeatMap)}
              >
                <MapPin className="h-6 w-6" />
                <span>Heat Map</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-transparent"
                onClick={() => setShowBirdEye(!showBirdEye)}
              >
                <Eye className="h-6 w-6" />
                <span>Bird's Eye View</span>
              </Button>
            </div>

            {/* Placeholder visualizations */}
            {showHeatMap && (
              <Card className="mt-4">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-blue-100 to-red-100 h-48 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-muted-foreground">Heat Map Visualization</p>
                      <p className="text-sm text-muted-foreground">Shows activity patterns over time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {showBirdEye && (
              <Card className="mt-4">
                <CardContent className="p-6">
                  <div className="bg-gray-100 h-48 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Eye className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-muted-foreground">Bird's Eye View</p>
                      <p className="text-sm text-muted-foreground">Top-down perspective of current positions</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>

        {/* Anomalies */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Recent Anomalies
            </CardTitle>
          </CardHeader>
          <CardContent>
            {cameraAnomalies.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No anomalies detected</p>
            ) : (
              <div className="space-y-3">
                {cameraAnomalies.map((anomaly) => (
                  <div key={anomaly.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{anomaly.type}</span>
                        <Badge className={getSeverityColor(anomaly.severity)}>{anomaly.severity}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{anomaly.description}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {new Date(anomaly.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
