export const homeModules = [
  {
    id: 1,
    name: "Peer Support",
    description: "Connect with peers and share your experiences.",
    image: require("../assets/Icons/peer_support.png"),
    screen: "Support",
    icon: "people-outline", // <-- FIX: Added this icon name
  },
  {
    id: 2,
    name: "Chatbot",
    description: "Get instant AI-powered guidance and support.",
    image: require("../assets/Icons/chatbot.png"),
    screen: "Chatbot", // Corrected screen name for navigation
    icon: "chatbubble-ellipses-outline", // <-- FIX: Added this icon name
  },
  {
    id: 3,
    name: "Resources Hub",
    description: "Access curated mental health resources anytime.",
    image: require("../assets/Icons/resources01.png"),
    screen: "Resources",
    icon: "book-outline", // <-- FIX: Added this icon name
  },
  {
    id: 4,
    name: "Booking Counsellor",
    description: "Book sessions with professional counselors.",
    image: require("../assets/Icons/booking.png"),
    screen: "Booking",
    icon: "calendar-outline", // <-- FIX: Added this icon name
  },
];