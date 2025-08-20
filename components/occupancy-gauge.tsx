interface OccupancyGaugeProps {
  percentage: number
  level: "low" | "normal" | "high"
}

export function OccupancyGauge({ percentage, level }: OccupancyGaugeProps) {
  const getColor = () => {
    switch (level) {
      case "low":
        return "text-green-600"
      case "normal":
        return "text-blue-600"
      case "high":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getBarColor = () => {
    switch (level) {
      case "low":
        return "bg-green-500"
      case "normal":
        return "bg-blue-500"
      case "high":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Occupancy Level</span>
        <span className={`text-lg font-bold ${getColor()}`}>{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className={`h-3 rounded-full transition-all duration-300 ${getBarColor()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-center">
        <span className={`text-sm font-medium capitalize ${getColor()}`}>{level} Occupancy</span>
      </div>
    </div>
  )
}
