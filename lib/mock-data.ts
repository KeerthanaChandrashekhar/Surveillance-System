export interface Camera {
  id: string
  name: string
  location: string
  isLive: boolean
  peopleCount: number
  occupancyLevel: "low" | "normal" | "high"
  occupancyPercentage: number
}

export interface Anomaly {
  id: string
  cameraId: string
  type: string
  description: string
  timestamp: string
  severity: "low" | "medium" | "high"
}

export interface User {
  name: string
  email: string
  mobile: string
}

export const mockCameras: Camera[] = [
  {
    id: "1",
    name: "Main Entrance",
    location: "Building A - Floor 1",
    isLive: true,
    peopleCount: 12,
    occupancyLevel: "normal",
    occupancyPercentage: 65,
  },
  {
    id: "2",
    name: "Parking Lot East",
    location: "Outdoor - East Side",
    isLive: true,
    peopleCount: 8,
    occupancyLevel: "low",
    occupancyPercentage: 30,
  },
  {
    id: "3",
    name: "Cafeteria",
    location: "Building B - Floor 2",
    isLive: false,
    peopleCount: 0,
    occupancyLevel: "low",
    occupancyPercentage: 0,
  },
  {
    id: "4",
    name: "Conference Hall",
    location: "Building A - Floor 3",
    isLive: true,
    peopleCount: 45,
    occupancyLevel: "high",
    occupancyPercentage: 90,
  },
]

export const mockAnomalies: Anomaly[] = [
  {
    id: "1",
    cameraId: "1",
    type: "Suspicious Activity",
    description: "Person loitering near entrance for extended period",
    timestamp: "2024-01-20T14:30:00Z",
    severity: "medium",
  },
  {
    id: "2",
    cameraId: "4",
    type: "Overcrowding",
    description: "Conference hall exceeding capacity limits",
    timestamp: "2024-01-20T15:15:00Z",
    severity: "high",
  },
  {
    id: "3",
    cameraId: "2",
    type: "Abandoned Object",
    description: "Unattended bag detected in parking area",
    timestamp: "2024-01-20T13:45:00Z",
    severity: "high",
  },
]

export const mockUser: User = {
  name: "John Smith",
  email: "john.smith@security.com",
  mobile: "+1 (555) 123-4567",
}
