import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Activity, AlertTriangle, TrendingUp, Users } from "lucide-react"
import { mockCameras, mockAnomalies } from "@/lib/mock-data"

export function DashboardPage() {
  const totalPeople = mockCameras.reduce((sum, camera) => sum + camera.peopleCount, 0)
  const activeCameras = mockCameras.filter((camera) => camera.isLive).length
  const highOccupancyCameras = mockCameras.filter((camera) => camera.occupancyLevel === "high").length

  // Mock hourly data for the chart
  const hourlyData = [
    { hour: "00:00", people: 5 },
    { hour: "04:00", people: 2 },
    { hour: "08:00", people: 25 },
    { hour: "12:00", people: 45 },
    { hour: "16:00", people: 38 },
    { hour: "20:00", people: 22 },
  ]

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
    <div className="pt-16 pb-20 px-4 max-w-7xl mx-auto">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Users className="h-8 w-8 text-primary" />
                <div>
                  <div className="text-2xl font-bold">{totalPeople}</div>
                  <div className="text-sm text-muted-foreground">Total People</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Activity className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold">{activeCameras}</div>
                  <div className="text-sm text-muted-foreground">Active Cameras</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold">{highOccupancyCameras}</div>
                  <div className="text-sm text-muted-foreground">High Occupancy</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <AlertTriangle className="h-8 w-8 text-red-600" />
                <div>
                  <div className="text-2xl font-bold">{mockAnomalies.length}</div>
                  <div className="text-sm text-muted-foreground">Active Alerts</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* People Count Chart */}
        <Card>
          <CardHeader>
            <CardTitle>People Count Over Time (Last 24 Hours)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="people" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Camera Status */}
        <Card>
          <CardHeader>
            <CardTitle>Camera Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockCameras.map((camera) => (
                <div key={camera.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{camera.name}</div>
                    <div className="text-sm text-muted-foreground">{camera.location}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">{camera.peopleCount}</span>
                    <Badge
                      className={
                        camera.occupancyLevel === "low"
                          ? "bg-green-100 text-green-800"
                          : camera.occupancyLevel === "normal"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-red-100 text-red-800"
                      }
                    >
                      {camera.occupancyLevel}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Anomalies */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Anomalies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockAnomalies.map((anomaly) => {
                const camera = mockCameras.find((c) => c.id === anomaly.cameraId)
                return (
                  <div key={anomaly.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{anomaly.type}</span>
                        <Badge className={getSeverityColor(anomaly.severity)}>{anomaly.severity}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{anomaly.description}</p>
                      <div className="text-xs text-muted-foreground">
                        {camera?.name} • {new Date(anomaly.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
