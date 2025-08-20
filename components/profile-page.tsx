"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, Mail, Phone, Save, Edit } from "lucide-react"
import { mockUser } from "@/lib/mock-data"

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [userData, setUserData] = useState(mockUser)

  const handleSave = () => {
    setIsEditing(false)
    // In a real app, this would save to backend
  }

  const handleChange = (field: string, value: string) => {
    setUserData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="pt-16 pb-20 px-4 max-w-2xl mx-auto">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Profile</h1>

        {/* Profile Card */}
        <Card>
          <CardHeader className="text-center">
            <Avatar className="w-20 h-20 mx-auto mb-4">
              <AvatarFallback className="text-2xl">
                {userData.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <CardTitle>{userData.name}</CardTitle>
            <p className="text-muted-foreground">Security Administrator</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-end">
              {!isEditing ? (
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                {isEditing ? (
                  <Input id="name" value={userData.name} onChange={(e) => handleChange("name", e.target.value)} />
                ) : (
                  <div className="flex items-center gap-2 p-2 border rounded-md bg-muted">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{userData.name}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                {isEditing ? (
                  <Input
                    id="email"
                    type="email"
                    value={userData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                ) : (
                  <div className="flex items-center gap-2 p-2 border rounded-md bg-muted">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{userData.email}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                {isEditing ? (
                  <Input
                    id="mobile"
                    type="tel"
                    value={userData.mobile}
                    onChange={(e) => handleChange("mobile", e.target.value)}
                  />
                ) : (
                  <div className="flex items-center gap-2 p-2 border rounded-md bg-muted">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{userData.mobile}</span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Account Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <div className="font-medium">Notifications</div>
                <div className="text-sm text-muted-foreground">Receive alerts and updates</div>
              </div>
              <Button variant="outline" size="sm">
                Configure
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <div className="font-medium">Security</div>
                <div className="text-sm text-muted-foreground">Change password and security settings</div>
              </div>
              <Button variant="outline" size="sm">
                Manage
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <div className="font-medium">Preferences</div>
                <div className="text-sm text-muted-foreground">Customize your dashboard experience</div>
              </div>
              <Button variant="outline" size="sm">
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
