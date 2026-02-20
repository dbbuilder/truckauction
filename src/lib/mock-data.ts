import {
  Truck,
  Auction,
  Bid,
  User,
  DashboardStats,
  RevenueDataPoint,
  CategoryData,
  ActivityItem,
} from "./types";

// ── Users ──────────────────────────────────────────────────
export const users: User[] = [
  { id: "u1", name: "Admin User", email: "admin@truckauction.com", role: "admin", avatar: "AU", joinedDate: "2024-01-15", totalBids: 0, totalWins: 0, totalSpent: 0 },
  { id: "u2", name: "Mike's Fleet Sales", email: "mike@fleetsales.com", role: "seller", avatar: "MF", joinedDate: "2024-02-20", totalBids: 0, totalWins: 0, totalSpent: 0 },
  { id: "u3", name: "Pacific Truck Co", email: "info@pacifictruck.com", role: "seller", avatar: "PT", joinedDate: "2024-03-10", totalBids: 0, totalWins: 0, totalSpent: 0 },
  { id: "u4", name: "Highway Haulers LLC", email: "buy@highwayhaulers.com", role: "seller", avatar: "HH", joinedDate: "2024-04-05", totalBids: 0, totalWins: 0, totalSpent: 0 },
  { id: "u5", name: "John Martinez", email: "john@example.com", role: "buyer", avatar: "JM", joinedDate: "2024-05-12", totalBids: 34, totalWins: 5, totalSpent: 287500 },
  { id: "u6", name: "Sarah Chen", email: "sarah@example.com", role: "buyer", avatar: "SC", joinedDate: "2024-06-01", totalBids: 28, totalWins: 3, totalSpent: 195000 },
  { id: "u7", name: "Bob Williams", email: "bob@example.com", role: "buyer", avatar: "BW", joinedDate: "2024-07-18", totalBids: 22, totalWins: 4, totalSpent: 312000 },
  { id: "u8", name: "Lisa Thompson", email: "lisa@example.com", role: "buyer", avatar: "LT", joinedDate: "2024-08-22", totalBids: 19, totalWins: 2, totalSpent: 145000 },
  { id: "u9", name: "David Park", email: "david@example.com", role: "buyer", avatar: "DP", joinedDate: "2024-09-15", totalBids: 15, totalWins: 3, totalSpent: 228000 },
  { id: "u10", name: "Maria Rodriguez", email: "maria@example.com", role: "buyer", avatar: "MR", joinedDate: "2024-10-01", totalBids: 12, totalWins: 1, totalSpent: 67500 },
  { id: "u11", name: "James Wilson", email: "james@example.com", role: "buyer", avatar: "JW", joinedDate: "2024-11-10", totalBids: 8, totalWins: 2, totalSpent: 158000 },
  { id: "u12", name: "Amy Foster", email: "amy@example.com", role: "buyer", avatar: "AF", joinedDate: "2025-01-05", totalBids: 5, totalWins: 0, totalSpent: 0 },
];

// ── Trucks ──────────────────────────────────────────────────
const truckImages = [
  "/placeholder-truck.jpg",
];

export const trucks: Truck[] = [
  { id: "t1", title: "2023 Peterbilt 579 Ultraloft", make: "Peterbilt", model: "579", year: 2023, category: "Semi Truck", condition: "Excellent", mileage: 42000, engineType: "PACCAR MX-13", horsepower: 510, transmission: "Eaton Fuller 18-speed", color: "White", vin: "1XPBD49X3PD123456", description: "Low-mileage 2023 Peterbilt 579 with Ultraloft sleeper. Full factory warranty remaining. Premium interior package with leather seats and Bluetooth integration.", images: truckImages, specs: { "Sleeper": "80\" Ultraloft", "Axle Config": "6x4", "Wheelbase": "244\"", "GVW": "80,000 lbs", "Fuel Capacity": "150 gal" } },
  { id: "t2", title: "2022 Kenworth T680 Next Gen", make: "Kenworth", model: "T680", year: 2022, category: "Semi Truck", condition: "Excellent", mileage: 68000, engineType: "PACCAR MX-13", horsepower: 510, transmission: "Eaton Fuller 13-speed", color: "Red", vin: "1XKYD49X3ND234567", description: "Kenworth T680 Next Gen with 76\" mid-roof sleeper. Features PACCAR powertrain with excellent fuel economy.", images: truckImages, specs: { "Sleeper": "76\" Mid-Roof", "Axle Config": "6x4", "Wheelbase": "232\"", "GVW": "80,000 lbs", "Fuel Capacity": "120 gal" } },
  { id: "t3", title: "2021 Freightliner Cascadia 126", make: "Freightliner", model: "Cascadia", year: 2021, category: "Semi Truck", condition: "Good", mileage: 125000, engineType: "Detroit DD15", horsepower: 505, transmission: "Detroit DT12", color: "Silver", vin: "3AKJGLDR3MSAB3456", description: "Well-maintained Cascadia with Detroit powertrain. Integrated Detroit Assurance safety suite.", images: truckImages, specs: { "Sleeper": "72\" Raised Roof", "Axle Config": "6x4", "Wheelbase": "228\"", "GVW": "80,000 lbs", "Fuel Capacity": "150 gal" } },
  { id: "t4", title: "2024 Volvo VNL 860", make: "Volvo", model: "VNL 860", year: 2024, category: "Semi Truck", condition: "Excellent", mileage: 12000, engineType: "Volvo D13TC", horsepower: 500, transmission: "Volvo I-Shift", color: "Blue", vin: "4V4NC9EH5RN456789", description: "Nearly new Volvo VNL 860 with turbo compound engine. Top-tier fuel efficiency and comfort.", images: truckImages, specs: { "Sleeper": "77\" Hi-Rise", "Axle Config": "6x4", "Wheelbase": "240\"", "GVW": "80,000 lbs", "Fuel Capacity": "150 gal" } },
  { id: "t5", title: "2020 Mack Anthem 64T", make: "Mack", model: "Anthem", year: 2020, category: "Semi Truck", condition: "Good", mileage: 210000, engineType: "Mack MP8HE+", horsepower: 505, transmission: "mDRIVE HD", color: "Black", vin: "1M1AN07Y3LM567890", description: "Mack Anthem highway tractor with proven reliability. Well-maintained with recent PM service.", images: truckImages, specs: { "Sleeper": "70\" Stand-Up", "Axle Config": "6x4", "Wheelbase": "233\"", "GVW": "80,000 lbs", "Fuel Capacity": "120 gal" } },
  { id: "t6", title: "2023 International LT 625", make: "International", model: "LT 625", year: 2023, category: "Semi Truck", condition: "Excellent", mileage: 55000, engineType: "Cummins X15", horsepower: 565, transmission: "Eaton Fuller 18-speed", color: "White", vin: "3HSDJAPR3PN678901", description: "International LT with Cummins X15 power. Driver-centric cab with excellent visibility.", images: truckImages, specs: { "Sleeper": "73\" Hi-Rise", "Axle Config": "6x4", "Wheelbase": "236\"", "GVW": "80,000 lbs", "Fuel Capacity": "150 gal" } },
  { id: "t7", title: "2022 Peterbilt 389 Pride & Class", make: "Peterbilt", model: "389", year: 2022, category: "Semi Truck", condition: "Excellent", mileage: 89000, engineType: "PACCAR MX-13", horsepower: 510, transmission: "Eaton Fuller 18-speed", color: "Black Cherry", vin: "1XPBD49X3PD789012", description: "Iconic Peterbilt 389 long-nose with Pride & Class package. Show-quality chrome and custom interior.", images: truckImages, specs: { "Sleeper": "72\" Flat Top", "Axle Config": "6x4", "Wheelbase": "280\"", "GVW": "80,000 lbs", "Fuel Capacity": "150 gal" } },
  { id: "t8", title: "2021 Hino 268A Box Truck", make: "Hino", model: "268A", year: 2021, category: "Box Truck", condition: "Good", mileage: 78000, engineType: "Hino J08E", horsepower: 260, transmission: "Allison 2500", color: "White", vin: "5PVNJ8JV3M4890123", description: "26-foot box truck perfect for local delivery. Automatic transmission with liftgate.", images: truckImages, specs: { "Box Length": "26 ft", "Box Height": "102\"", "Liftgate": "3,300 lb", "GVW": "25,500 lbs", "Fuel Capacity": "50 gal" } },
  { id: "t9", title: "2023 Isuzu NPR-HD Box Truck", make: "Isuzu", model: "NPR-HD", year: 2023, category: "Box Truck", condition: "Excellent", mileage: 22000, engineType: "Isuzu 4HK1-TC", horsepower: 215, transmission: "Aisin A465", color: "White", vin: "54DC4W1B3PS901234", description: "Low-mileage NPR-HD with 20-foot box. Ideal for urban delivery and catering.", images: truckImages, specs: { "Box Length": "20 ft", "Box Height": "96\"", "Liftgate": "2,500 lb", "GVW": "14,500 lbs", "Fuel Capacity": "35 gal" } },
  { id: "t10", title: "2020 Kenworth T880 Dump Truck", make: "Kenworth", model: "T880", year: 2020, category: "Dump Truck", condition: "Good", mileage: 95000, engineType: "PACCAR MX-13", horsepower: 510, transmission: "Allison 4500", color: "Yellow", vin: "1NKZL40X3LJ012345", description: "Heavy-duty dump truck with 16-yard body. Perfect for construction and aggregate hauling.", images: truckImages, specs: { "Body": "16 yd³ steel", "Axle Config": "6x4", "Dump Type": "Hydraulic", "GVW": "52,000 lbs", "Fuel Capacity": "80 gal" } },
  { id: "t11", title: "2022 Mack Granite 64FR Dump", make: "Mack", model: "Granite", year: 2022, category: "Dump Truck", condition: "Excellent", mileage: 45000, engineType: "Mack MP7", horsepower: 425, transmission: "mDRIVE HD", color: "Orange", vin: "1M2AX07C3NM123456", description: "Mack Granite dump truck built for the toughest jobs. Proven reliability in construction applications.", images: truckImages, specs: { "Body": "14 yd³ steel", "Axle Config": "6x4", "Dump Type": "Hydraulic", "GVW": "52,000 lbs", "Fuel Capacity": "80 gal" } },
  { id: "t12", title: "2023 Peterbilt 567 Flatbed", make: "Peterbilt", model: "567", year: 2023, category: "Flatbed", condition: "Excellent", mileage: 35000, engineType: "PACCAR MX-13", horsepower: 500, transmission: "Eaton Fuller 10-speed", color: "Red", vin: "1XPCD49X3PD234567", description: "Versatile flatbed configuration ideal for construction materials and oversized loads.", images: truckImages, specs: { "Bed Length": "24 ft", "Bed Width": "102\"", "Stake Pockets": "24", "GVW": "52,000 lbs", "Fuel Capacity": "100 gal" } },
  { id: "t13", title: "2021 Freightliner M2 106 Flatbed", make: "Freightliner", model: "M2 106", year: 2021, category: "Flatbed", condition: "Good", mileage: 112000, engineType: "Cummins B6.7", horsepower: 300, transmission: "Allison 3000", color: "White", vin: "1FVACYFE3MH345678", description: "Medium-duty flatbed with aluminum body. Great for landscape and equipment transport.", images: truckImages, specs: { "Bed Length": "22 ft", "Bed Width": "96\"", "Stake Pockets": "20", "GVW": "33,000 lbs", "Fuel Capacity": "65 gal" } },
  { id: "t14", title: "2022 Kenworth T680 Tanker", make: "Kenworth", model: "T680", year: 2022, category: "Tanker", condition: "Good", mileage: 88000, engineType: "PACCAR MX-13", horsepower: 455, transmission: "Eaton Fuller 10-speed", color: "White", vin: "1XKYD49X3ND456789", description: "DOT-certified tanker truck for fuel and chemical transport. All inspections current.", images: truckImages, specs: { "Tank Capacity": "9,000 gal", "Compartments": "4", "Material": "Aluminum", "GVW": "80,000 lbs", "Fuel Capacity": "120 gal" } },
  { id: "t15", title: "2023 Volvo VNR 300 Tanker", make: "Volvo", model: "VNR 300", year: 2023, category: "Tanker", condition: "Excellent", mileage: 31000, engineType: "Volvo D11", horsepower: 375, transmission: "Volvo I-Shift", color: "Silver", vin: "4V4NC9EH5RN567890", description: "Regional tanker with Volvo safety features. Excellent for dairy and food-grade liquids.", images: truckImages, specs: { "Tank Capacity": "6,500 gal", "Compartments": "3", "Material": "Stainless Steel", "GVW": "60,000 lbs", "Fuel Capacity": "80 gal" } },
  { id: "t16", title: "2024 Freightliner Cascadia Reefer", make: "Freightliner", model: "Cascadia", year: 2024, category: "Refrigerated", condition: "Excellent", mileage: 8000, engineType: "Detroit DD15", horsepower: 505, transmission: "Detroit DT12", color: "White", vin: "3AKJGLDR3MSAB6789", description: "Brand new refrigerated unit with Thermo King unit. Multi-temp capable for frozen and fresh.", images: truckImages, specs: { "Reefer Unit": "Thermo King T-1080R", "Temp Range": "-20°F to 65°F", "Box Length": "53 ft", "GVW": "80,000 lbs", "Fuel Capacity": "150 gal" } },
  { id: "t17", title: "2021 International LT Reefer", make: "International", model: "LT", year: 2021, category: "Refrigerated", condition: "Good", mileage: 156000, engineType: "Cummins X15", horsepower: 450, transmission: "Eaton Fuller 13-speed", color: "White", vin: "3HSDJAPR3PN789012", description: "Refrigerated truck with Carrier unit. Well-maintained reefer in good working condition.", images: truckImages, specs: { "Reefer Unit": "Carrier X4 7300", "Temp Range": "-20°F to 60°F", "Box Length": "48 ft", "GVW": "80,000 lbs", "Fuel Capacity": "120 gal" } },
  { id: "t18", title: "2022 Peterbilt 337 Tow Truck", make: "Peterbilt", model: "337", year: 2022, category: "Tow Truck", condition: "Good", mileage: 67000, engineType: "PACCAR PX-7", horsepower: 325, transmission: "Allison 3000", color: "Black", vin: "2NPNHD7X3NM890123", description: "Medium-duty tow truck with Jerr-Dan carrier body. Ready for work.", images: truckImages, specs: { "Wrecker Type": "Carrier/Rollback", "Capacity": "12 ton", "Bed Length": "21 ft", "GVW": "33,000 lbs", "Winch": "8,000 lb" } },
  { id: "t19", title: "2023 Kenworth T370 Tow Truck", make: "Kenworth", model: "T370", year: 2023, category: "Tow Truck", condition: "Excellent", mileage: 28000, engineType: "PACCAR PX-7", horsepower: 325, transmission: "Allison 3000", color: "White", vin: "1NKZL40X3NJ901234", description: "Heavy wrecker with Century body. Dual winch setup for heavy-duty recovery.", images: truckImages, specs: { "Wrecker Type": "Integrated", "Capacity": "25 ton", "Boom Reach": "108\"", "GVW": "52,000 lbs", "Winch": "25,000 lb dual" } },
  { id: "t20", title: "2021 Ford F-750 Utility", make: "Ford", model: "F-750", year: 2021, category: "Utility", condition: "Good", mileage: 84000, engineType: "Ford 6.7L V8", horsepower: 300, transmission: "Ford TorqShift 6-speed", color: "White", vin: "1FDNF7DC3MDF01234", description: "Utility body truck with Reading service body. Perfect for fleet maintenance and construction.", images: truckImages, specs: { "Body Type": "11 ft service body", "Crane": "3,000 lb knuckle", "Compartments": "14", "GVW": "26,000 lbs", "Fuel Capacity": "65 gal" } },
  { id: "t21", title: "2022 Freightliner M2 Utility", make: "Freightliner", model: "M2 106", year: 2022, category: "Utility", condition: "Good", mileage: 62000, engineType: "Cummins B6.7", horsepower: 260, transmission: "Allison 2500", color: "White", vin: "1FVACYFE3MH567890", description: "Medium-duty utility truck with Knapheide body. Loaded with storage compartments.", images: truckImages, specs: { "Body Type": "14 ft utility body", "Crane": "None", "Compartments": "18", "GVW": "33,000 lbs", "Fuel Capacity": "65 gal" } },
  { id: "t22", title: "2024 Peterbilt 579EV Electric", make: "Peterbilt", model: "579EV", year: 2024, category: "Semi Truck", condition: "Excellent", mileage: 5000, engineType: "Electric - Meritor 14Xe", horsepower: 536, transmission: "Direct Drive", color: "White", vin: "1XPBD49X3PD567890", description: "All-electric Class 8 tractor. Zero emissions with 150-mile range. Perfect for drayage operations.", images: truckImages, specs: { "Range": "150 miles", "Battery": "396 kWh", "Charge Time": "3 hrs (DC Fast)", "GVW": "82,000 lbs", "Regen Braking": "Yes" } },
  { id: "t23", title: "2020 Volvo VHD 300 Dump", make: "Volvo", model: "VHD 300", year: 2020, category: "Dump Truck", condition: "Fair", mileage: 195000, engineType: "Volvo D13", horsepower: 425, transmission: "Volvo I-Shift", color: "Yellow", vin: "4V5KC9UH3LN678901", description: "Workhorse dump truck with high mileage but solid mechanics. Recent transmission rebuild.", images: truckImages, specs: { "Body": "18 yd³ steel", "Axle Config": "6x4", "Dump Type": "Hydraulic", "GVW": "56,000 lbs", "Fuel Capacity": "80 gal" } },
  { id: "t24", title: "2019 Mack Pinnacle CXU613 Flatbed", make: "Mack", model: "Pinnacle", year: 2019, category: "Flatbed", condition: "Fair", mileage: 280000, engineType: "Mack MP8", horsepower: 445, transmission: "mDRIVE 12-speed", color: "Red", vin: "1M1AW07Y3KM789012", description: "High-mileage but well-maintained flatbed. Good candidate for local/regional work.", images: truckImages, specs: { "Bed Length": "26 ft", "Bed Width": "102\"", "Stake Pockets": "26", "GVW": "52,000 lbs", "Fuel Capacity": "100 gal" } },
  { id: "t25", title: "2023 Western Star 49X Dump", make: "Western Star", model: "49X", year: 2023, category: "Dump Truck", condition: "Excellent", mileage: 18000, engineType: "Detroit DD16", horsepower: 600, transmission: "Allison 4700", color: "Black", vin: "5KJJAELD3PPAB0123", description: "Top-of-the-line vocational dump truck with Detroit's most powerful engine. Built for the heaviest loads.", images: truckImages, specs: { "Body": "20 yd³ steel", "Axle Config": "8x6", "Dump Type": "Hydraulic", "GVW": "92,000 lbs", "Fuel Capacity": "100 gal" } },
  { id: "t26", title: "2022 Isuzu FTR Box Truck", make: "Isuzu", model: "FTR", year: 2022, category: "Box Truck", condition: "Good", mileage: 54000, engineType: "Isuzu 4HK1-TC", horsepower: 215, transmission: "Allison 2500", color: "White", vin: "54DC4W1B3NS012345", description: "Class 6 box truck with 24-foot body. Excellent for furniture delivery and moving.", images: truckImages, specs: { "Box Length": "24 ft", "Box Height": "102\"", "Liftgate": "3,000 lb", "GVW": "25,950 lbs", "Fuel Capacity": "40 gal" } },
];

// ── Auction helpers ──────────────────────────────────────────
function makeDate(daysFromNow: number, hours = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  d.setHours(d.getHours() + hours);
  return d.toISOString();
}

// ── Auctions ──────────────────────────────────────────────────
export const auctions: Auction[] = [
  // 12 Active
  { id: "a1", truckId: "t1", truck: trucks[0], sellerId: "u2", title: "2023 Peterbilt 579 - Low Miles!", status: "active", startingPrice: 125000, currentBid: 142500, reservePrice: 155000, bidCount: 14, startTime: makeDate(-3), endTime: makeDate(2, 6), featured: true, watchers: 28 },
  { id: "a2", truckId: "t2", truck: trucks[1], sellerId: "u3", title: "Kenworth T680 Next Gen - Fleet Maintained", status: "active", startingPrice: 95000, currentBid: 108750, reservePrice: 115000, bidCount: 11, startTime: makeDate(-2), endTime: makeDate(3, 4), featured: true, watchers: 22 },
  { id: "a3", truckId: "t4", truck: trucks[3], sellerId: "u2", title: "Nearly New Volvo VNL 860 - 12K Miles", status: "active", startingPrice: 165000, currentBid: 178000, reservePrice: 185000, bidCount: 8, startTime: makeDate(-1), endTime: makeDate(4, 8), featured: true, watchers: 35 },
  { id: "a4", truckId: "t8", truck: trucks[7], sellerId: "u4", title: "Hino 268A Box Truck - Ready to Work", status: "active", startingPrice: 42000, currentBid: 47500, reservePrice: 50000, bidCount: 9, startTime: makeDate(-4), endTime: makeDate(1, 3), featured: false, watchers: 15 },
  { id: "a5", truckId: "t10", truck: trucks[9], sellerId: "u3", title: "Kenworth T880 Heavy Dump Truck", status: "active", startingPrice: 85000, currentBid: 92000, reservePrice: 100000, bidCount: 7, startTime: makeDate(-2), endTime: makeDate(3, 2), featured: false, watchers: 18 },
  { id: "a6", truckId: "t12", truck: trucks[11], sellerId: "u2", title: "Peterbilt 567 Flatbed - Like New", status: "active", startingPrice: 78000, currentBid: 83500, reservePrice: 90000, bidCount: 6, startTime: makeDate(-1), endTime: makeDate(5, 1), featured: false, watchers: 12 },
  { id: "a7", truckId: "t16", truck: trucks[15], sellerId: "u4", title: "2024 Cascadia Reefer - Almost New!", status: "active", startingPrice: 155000, currentBid: 167000, reservePrice: 175000, bidCount: 10, startTime: makeDate(-3), endTime: makeDate(2, 10), featured: true, watchers: 31 },
  { id: "a8", truckId: "t18", truck: trucks[17], sellerId: "u3", title: "Peterbilt 337 Tow Truck - Jerr-Dan Body", status: "active", startingPrice: 65000, currentBid: 71250, reservePrice: 75000, bidCount: 8, startTime: makeDate(-2), endTime: makeDate(4, 5), featured: false, watchers: 14 },
  { id: "a9", truckId: "t22", truck: trucks[21], sellerId: "u2", title: "Peterbilt 579EV Electric - Future of Trucking", status: "active", startingPrice: 200000, currentBid: 215000, reservePrice: 240000, bidCount: 5, startTime: makeDate(-1), endTime: makeDate(6, 2), featured: true, watchers: 42 },
  { id: "a10", truckId: "t25", truck: trucks[24], sellerId: "u4", title: "Western Star 49X - Massive Dump Truck", status: "active", startingPrice: 175000, currentBid: 188500, reservePrice: 200000, bidCount: 6, startTime: makeDate(-2), endTime: makeDate(3, 7), featured: false, watchers: 19 },
  { id: "a11", truckId: "t19", truck: trucks[18], sellerId: "u3", title: "Kenworth T370 Heavy Wrecker", status: "active", startingPrice: 115000, currentBid: 124000, reservePrice: 135000, bidCount: 7, startTime: makeDate(-3), endTime: makeDate(2, 8), featured: false, watchers: 16 },
  { id: "a12", truckId: "t9", truck: trucks[8], sellerId: "u2", title: "Isuzu NPR-HD - Low Mile Box Truck", status: "active", startingPrice: 45000, currentBid: 48500, reservePrice: 52000, bidCount: 5, startTime: makeDate(-1), endTime: makeDate(5, 3), featured: false, watchers: 11 },
  // 5 Upcoming
  { id: "a13", truckId: "t6", truck: trucks[5], sellerId: "u3", title: "International LT 625 - Cummins Power", status: "upcoming", startingPrice: 105000, currentBid: 0, reservePrice: 120000, bidCount: 0, startTime: makeDate(2), endTime: makeDate(7, 6), featured: false, watchers: 8 },
  { id: "a14", truckId: "t7", truck: trucks[6], sellerId: "u4", title: "Peterbilt 389 Pride & Class - SHOWPIECE", status: "upcoming", startingPrice: 135000, currentBid: 0, reservePrice: 160000, bidCount: 0, startTime: makeDate(3), endTime: makeDate(8, 4), featured: true, watchers: 25 },
  { id: "a15", truckId: "t15", truck: trucks[14], sellerId: "u2", title: "Volvo VNR 300 Food Grade Tanker", status: "upcoming", startingPrice: 95000, currentBid: 0, reservePrice: 110000, bidCount: 0, startTime: makeDate(4), endTime: makeDate(9, 8), featured: false, watchers: 6 },
  { id: "a16", truckId: "t20", truck: trucks[19], sellerId: "u3", title: "Ford F-750 Utility with Crane", status: "upcoming", startingPrice: 55000, currentBid: 0, reservePrice: 65000, bidCount: 0, startTime: makeDate(5), endTime: makeDate(10, 2), featured: false, watchers: 4 },
  { id: "a17", truckId: "t26", truck: trucks[25], sellerId: "u4", title: "Isuzu FTR Class 6 Box Truck", status: "upcoming", startingPrice: 48000, currentBid: 0, reservePrice: 55000, bidCount: 0, startTime: makeDate(6), endTime: makeDate(11, 6), featured: false, watchers: 3 },
  // 6 Ended
  { id: "a18", truckId: "t3", truck: trucks[2], sellerId: "u2", title: "Freightliner Cascadia 126 - SOLD", status: "ended", startingPrice: 72000, currentBid: 87500, reservePrice: 80000, bidCount: 18, startTime: makeDate(-14), endTime: makeDate(-7), featured: false, watchers: 32 },
  { id: "a19", truckId: "t5", truck: trucks[4], sellerId: "u3", title: "Mack Anthem 64T - Highway Ready", status: "ended", startingPrice: 65000, currentBid: 78250, reservePrice: 72000, bidCount: 15, startTime: makeDate(-12), endTime: makeDate(-5), featured: false, watchers: 24 },
  { id: "a20", truckId: "t11", truck: trucks[10], sellerId: "u4", title: "Mack Granite Dump - Low Hours", status: "ended", startingPrice: 92000, currentBid: 105000, reservePrice: 98000, bidCount: 12, startTime: makeDate(-10), endTime: makeDate(-3), featured: false, watchers: 20 },
  { id: "a21", truckId: "t13", truck: trucks[12], sellerId: "u2", title: "Freightliner M2 Flatbed", status: "ended", startingPrice: 48000, currentBid: 56750, reservePrice: 52000, bidCount: 10, startTime: makeDate(-16), endTime: makeDate(-9), featured: false, watchers: 15 },
  { id: "a22", truckId: "t17", truck: trucks[16], sellerId: "u3", title: "International LT Reefer - Carrier Unit", status: "ended", startingPrice: 68000, currentBid: 79000, reservePrice: 74000, bidCount: 13, startTime: makeDate(-11), endTime: makeDate(-4), featured: false, watchers: 21 },
  { id: "a23", truckId: "t21", truck: trucks[20], sellerId: "u4", title: "Freightliner M2 Utility Body", status: "ended", startingPrice: 52000, currentBid: 61500, reservePrice: 58000, bidCount: 9, startTime: makeDate(-13), endTime: makeDate(-6), featured: false, watchers: 12 },
  // 2 Cancelled
  { id: "a24", truckId: "t23", truck: trucks[22], sellerId: "u2", title: "Volvo VHD Dump - HIGH MILEAGE", status: "cancelled", startingPrice: 42000, currentBid: 38000, reservePrice: 45000, bidCount: 4, startTime: makeDate(-8), endTime: makeDate(-1), featured: false, watchers: 7 },
  { id: "a25", truckId: "t24", truck: trucks[23], sellerId: "u3", title: "Mack Pinnacle Flatbed - CANCELLED", status: "cancelled", startingPrice: 35000, currentBid: 0, reservePrice: 40000, bidCount: 0, startTime: makeDate(-6), endTime: makeDate(-2), featured: false, watchers: 3 },
];

// ── Bids ──────────────────────────────────────────────────────
function generateBids(): Bid[] {
  const allBids: Bid[] = [];
  const buyerIds = ["u5", "u6", "u7", "u8", "u9", "u10", "u11", "u12"];
  const buyerNames: Record<string, string> = {
    u5: "John Martinez", u6: "Sarah Chen", u7: "Bob Williams", u8: "Lisa Thompson",
    u9: "David Park", u10: "Maria Rodriguez", u11: "James Wilson", u12: "Amy Foster",
  };
  let bidId = 1;

  for (const auction of auctions) {
    if (auction.bidCount === 0) continue;
    const increment = (auction.currentBid - auction.startingPrice) / auction.bidCount;
    const startTs = new Date(auction.startTime).getTime();
    const endTs = auction.status === "active" ? Date.now() : new Date(auction.endTime).getTime();
    const timeStep = (endTs - startTs) / (auction.bidCount + 1);

    for (let i = 0; i < auction.bidCount; i++) {
      const userId = buyerIds[i % buyerIds.length];
      allBids.push({
        id: `b${bidId++}`,
        auctionId: auction.id,
        userId,
        userName: buyerNames[userId],
        amount: Math.round(auction.startingPrice + increment * (i + 1)),
        timestamp: new Date(startTs + timeStep * (i + 1)).toISOString(),
        isAutoBid: Math.random() > 0.7,
      });
    }
  }
  return allBids;
}

export const bids: Bid[] = generateBids();

// ── Dashboard Stats ──────────────────────────────────────────
export const dashboardStats: DashboardStats = {
  totalRevenue: 1842500,
  activeAuctions: 12,
  totalBids: 156,
  registeredUsers: 247,
  revenueChange: 12.5,
  auctionChange: 8.3,
  bidChange: 23.1,
  userChange: 15.7,
};

// ── Revenue Chart Data ──────────────────────────────────────
export const revenueData: RevenueDataPoint[] = [
  { month: "Jul", revenue: 125000, auctions: 8 },
  { month: "Aug", revenue: 198000, auctions: 12 },
  { month: "Sep", revenue: 167000, auctions: 10 },
  { month: "Oct", revenue: 245000, auctions: 15 },
  { month: "Nov", revenue: 289000, auctions: 18 },
  { month: "Dec", revenue: 312000, auctions: 20 },
  { month: "Jan", revenue: 278000, auctions: 16 },
  { month: "Feb", revenue: 228500, auctions: 14 },
];

// ── Category Chart Data ──────────────────────────────────────
export const categoryData: CategoryData[] = [
  { category: "Semi Truck", count: 9, fill: "var(--color-chart-1)" },
  { category: "Box Truck", count: 3, fill: "var(--color-chart-2)" },
  { category: "Dump Truck", count: 4, fill: "var(--color-chart-3)" },
  { category: "Flatbed", count: 3, fill: "var(--color-chart-4)" },
  { category: "Other", count: 7, fill: "var(--color-chart-5)" },
];

// ── Activity Feed ──────────────────────────────────────────
export const activityFeed: ActivityItem[] = [
  { id: "act1", type: "bid", message: "placed a $142,500 bid on 2023 Peterbilt 579", timestamp: makeDate(0, -1), user: "John Martinez" },
  { id: "act2", type: "auction", message: "listed 2024 Cascadia Reefer for auction", timestamp: makeDate(0, -2), user: "Highway Haulers LLC" },
  { id: "act3", type: "bid", message: "placed a $178,000 bid on Volvo VNL 860", timestamp: makeDate(0, -3), user: "Sarah Chen" },
  { id: "act4", type: "sale", message: "won the Freightliner Cascadia 126 for $87,500", timestamp: makeDate(0, -4), user: "Bob Williams" },
  { id: "act5", type: "user", message: "registered as a new buyer", timestamp: makeDate(0, -5), user: "Amy Foster" },
  { id: "act6", type: "bid", message: "placed a $92,000 bid on Kenworth T880 Dump", timestamp: makeDate(0, -6), user: "David Park" },
  { id: "act7", type: "auction", message: "listed Peterbilt 389 Pride & Class", timestamp: makeDate(0, -8), user: "Highway Haulers LLC" },
  { id: "act8", type: "sale", message: "won the Mack Anthem 64T for $78,250", timestamp: makeDate(0, -10), user: "Lisa Thompson" },
  { id: "act9", type: "bid", message: "placed a $71,250 bid on Peterbilt 337 Tow Truck", timestamp: makeDate(0, -12), user: "James Wilson" },
  { id: "act10", type: "user", message: "registered as a new seller", timestamp: makeDate(0, -14), user: "Pacific Truck Co" },
];

// ── Helper functions ──────────────────────────────────────────
export function getAuction(id: string) {
  return auctions.find((a) => a.id === id);
}

export function getAuctionBids(auctionId: string) {
  return bids.filter((b) => b.auctionId === auctionId).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function getUserBids(userId: string) {
  return bids.filter((b) => b.userId === userId);
}

export function getActiveAuctions() {
  return auctions.filter((a) => a.status === "active");
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

export function formatNumber(num: number) {
  return new Intl.NumberFormat("en-US").format(num);
}

export function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function timeRemaining(endTime: string): string {
  const now = new Date();
  const end = new Date(endTime);
  const diff = end.getTime() - now.getTime();
  if (diff <= 0) return "Ended";
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}
