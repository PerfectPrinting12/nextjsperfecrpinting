import { PricingPlanDT } from "@/types/custom-dt";

export const monthlyPlans: PricingPlanDT[] = [
    {
        name: "Swat & Kalam",
        description: "5 Days & 4 Nights scenic valleys tour.",
        price: "Rs 35,000",
        period: "/Person",
        buttonBorder: false,
        features: [
            "Luxury Transport (AC Saloon)",
            "Standard Hotel Accommodation",
            "Daily Breakfast & Dinner",
            "Malam Jabba & Mahodand Lake",
            "Professional Tour Guide & Tolls",
        ],
    },
    {
        name: "Hunza & Khunjerab",
        description: "7 Days & 6 Nights premier northern tour.",
        price: "Rs 65,000",
        period: "/Person",
        popular: true,
        buttonBorder: true,
        features: [
            "Executive Hiace / Prado Transport",
            "3-Star Deluxe Hotel Stays",
            "Attabad Lake & Passu Cones",
            "China Border (Khunjerab Pass)",
            "Bonfire Night & Sightseeing Entry",
        ],
    },
    {
        name: "Skardu & Deosai",
        description: "10 Days & 9 Nights grand expedition.",
        price: "Rs 110,000",
        period: "/Person",
        buttonBorder: false,
        features: [
            "Dedicated 4x4 Offroad Jeeps",
            "Premium Mountain Resort Stays",
            "Shangrila & Upper Kachura Lake",
            "Deosai National Park Safari",
            "Full Meals, Camp & First Aid",
        ],
    },
];

export const yearlyPlans: PricingPlanDT[] = [
    {
        name: "Naran & Shogran",
        description: "4 Days & 3 Nights weekend getaway.",
        price: "Rs 28,000",
        period: "/Person",
        buttonBorder: false,
        features: [
            "Comfortable AC Coaster / Van",
            "Hotel Stay in Naran Bazaar",
            "Saif-ul-Malook Lake Jeep Ride",
            "Siri Paye Meadows & Balakot",
            "Tour Manager & Photography",
        ],
    },
    {
        name: "All-in-One North",
        description: "12 Days Complete Northern Pakistan Tour.",
        price: "Rs 145,000",
        period: "/Person",
        popular: true,
        buttonBorder: true,
        features: [
            "Hunza, Skardu & Swat Covered",
            "Luxury Hotels & Glamping",
            "All Meals & Refreshments Included",
            "Cultural Nights & Local Music",
            "VIP Dedicated Security & Guide",
        ],
    },
    {
        name: "Private Family VIP",
        description: "Customized private vehicle & itinerary.",
        price: "Custom",
        period: "/Package",
        buttonBorder: false,
        features: [
            "Private Luxury SUV with Driver",
            "5-Star / Top-Tier Suites",
            "Custom Flexible Schedule",
            "Airport Pickup & Drop-off",
            "24/7 Dedicated Concierge Support",
        ],
    },
];
