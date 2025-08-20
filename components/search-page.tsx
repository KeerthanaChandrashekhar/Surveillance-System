"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Calendar, Users, TrendingUp, BarChart3 } from "lucide-react"
import { mockCameras } from "@/lib/mock-data"

export function SearchPage() {
  const [searchParams, setSearchParams] = useState({
    location: "",
    date: "",
    startTime: "",
    endTime: "",
  })
  const [searchResults, setSearchResults] = useState<any>(null)

  const locations = [...new Set(mockCameras.map((camera) => camera.location))]

  const handleSearch = () => {
    // Mock search results
    setSearchResults({
      totalPeople: 156,
      averagePeople: 26,
      maxPeople: 45,
      minPeople: 8,
      peakTime: "14:30",
      quietTime: "03:15",
    })
  }

  const handleParamChange = (field: string, value: string) => {
    setSearchParams((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="pt-16 pb-20 px-4 max-w-4xl mx-auto">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Search & Analytics</h1>

        {/* Search Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Select onValueChange={(value) => handleParamChange("location", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={searchParams.date}
                  onChange={(e) => handleParamChange("date", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={searchParams.startTime}
                  onChange={(e) => handleParamChange("startTime", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime">End Time</Label>
                <Input
                  id="endTime"
                  type="time"
                  value={searchParams.endTime}
                  onChange={(e) => handleParamChange("endTime", e.target.value)}
                />
              </div>
            </div>
            <Button onClick={handleSearch} className="w-full">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchResults && (
          <Card>
            <CardHeader>
              <CardTitle>Search Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold">{searchResults.totalPeople}</div>
                  <div className="text-sm text-muted-foreground">Total People</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <BarChart3 className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                  <div className="text-2xl font-bold">{searchResults.averagePeople}</div>
                  <div className="text-sm text-muted-foreground">Average</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <TrendingUp className="h-6 w-6 mx-auto mb-2 text-green-600" />
                  <div className="text-2xl font-bold">{searchResults.maxPeople}</div>
                  <div className="text-sm text-muted-foreground">Maximum</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold">{searchResults.minPeople}</div>
                  <div className="text-sm text-muted-foreground">Minimum</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Calendar className="h-6 w-6 mx-auto mb-2 text-orange-600" />
                  <div className="text-lg font-bold">{searchResults.peakTime}</div>
                  <div className="text-sm text-muted-foreground">Peak Time</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-lg font-bold">{searchResults.quietTime}</div>
                  <div className="text-sm text-muted-foreground">Quietest Time</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Button variant="outline" onClick={handleSearch}>
                Today
              </Button>
              <Button variant="outline" onClick={handleSearch}>
                Yesterday
              </Button>
              <Button variant="outline" onClick={handleSearch}>
                Last 7 Days
              </Button>
              <Button variant="outline" onClick={handleSearch}>
                Last 30 Days
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
