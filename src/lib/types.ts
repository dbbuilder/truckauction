export type TruckCategory =
  | "Semi Truck"
  | "Box Truck"
  | "Dump Truck"
  | "Flatbed"
  | "Tanker"
  | "Refrigerated"
  | "Tow Truck"
  | "Utility";

export type TruckCondition = "Excellent" | "Good" | "Fair" | "Needs Repair";

export type AuctionStatus = "active" | "upcoming" | "ended" | "cancelled";

export type BidStatus = "active" | "outbid" | "won" | "lost";

export type UserRole = "admin" | "seller" | "buyer";

export interface Truck {
  id: string;
  title: string;
  make: string;
  model: string;
  year: number;
  category: TruckCategory;
  condition: TruckCondition;
  mileage: number;
  engineType: string;
  horsepower: number;
  transmission: string;
  color: string;
  vin: string;
  description: string;
  images: string[];
  specs: Record<string, string>;
}

export interface Auction {
  id: string;
  truckId: string;
  truck: Truck;
  sellerId: string;
  title: string;
  status: AuctionStatus;
  startingPrice: number;
  currentBid: number;
  reservePrice: number;
  bidCount: number;
  startTime: string;
  endTime: string;
  featured: boolean;
  watchers: number;
}

export interface Bid {
  id: string;
  auctionId: string;
  userId: string;
  userName: string;
  amount: number;
  timestamp: string;
  isAutoBid: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  joinedDate: string;
  totalBids: number;
  totalWins: number;
  totalSpent: number;
}

export interface DashboardStats {
  totalRevenue: number;
  activeAuctions: number;
  totalBids: number;
  registeredUsers: number;
  revenueChange: number;
  auctionChange: number;
  bidChange: number;
  userChange: number;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  auctions: number;
}

export interface CategoryData {
  category: string;
  count: number;
  fill: string;
}

export interface ActivityItem {
  id: string;
  type: "bid" | "auction" | "user" | "sale";
  message: string;
  timestamp: string;
  user: string;
}
