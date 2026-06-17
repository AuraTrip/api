export interface Destination {
  id: string; name: string; description?: string; country: string;
  region?: string; type?: string; coordinates?: { lat: number; lng: number }; imageUrl?: string
}
export interface ItineraryDay {
  date: string
  activities: { time: string; name: string; description: string; location: string; estimatedCost?: number }[]
  accommodation?: string; transportTips?: string
}
export interface Itinerary {
  id: string; destinationName: string; startDate?: string; endDate?: string; days: ItineraryDay[]
}
export interface Trip {
  id: string; userId: string; destinationName: string; startDate?: string; endDate?: string;
  itineraryId?: string; notes?: string; createdAt: string
}
