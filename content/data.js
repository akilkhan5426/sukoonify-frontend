// This file acts as a temporary, shared database for the frontend prototype.
// Admin actions will modify these arrays, and student screens will read from them.

import { Alert } from 'react-native';

// Initial Data
let counsellors = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    specialization: 'Anxiety & Stress Management',
    rating: 4.9,
    reviews: 128,
    bio: 'Dr. Reed specializes in cognitive behavioral therapy...',
    profilePic: 'https://i.pravatar.cc/100?img=1'
  },
  {
    id: '2',
    name: 'Dr. Samuel Jones',
    specialization: 'Relationship Counseling',
    rating: 4.8,
    reviews: 94,
    bio: 'Dr. Jones helps couples and individuals navigate relationships.',
    profilePic: 'https://i.pravatar.cc/100?img=2'
  },
];

let resourceCategories = [
  {
    title: "Guided Meditations",
    data: [
      { id: 101, title: "5-Minute Focus", type: 'Meditation', duration: '5 min', icon: "leaf-outline" },
    ]
  },
  {
    title: "Popular Videos",
    data: [
       { id: 401, title: "Quick Morning Motivation", type: 'Video', duration: '1 min', icon: "videocam-outline" },
    ]
  }
];

let notifications = [
     {
        id: '1',
        icon: 'calendar',
        iconColor: '#D8A783',
        title: 'Appointment Reminder',
        body: 'You have an upcoming session with Dr. Evelyn Reed in 2 hours.',
        time: '1m ago',
        isRead: false,
    },
];

// Functions to modify the data
export const addCounselor = (counselor) => {
  const newCounselor = {
    id: Date.now().toString(),
    ...counselor,
    rating: 0, // New counsellors start with 0 rating
    reviews: 0,
    profilePic: `https://i.pravatar.cc/100?img=${Math.floor(Math.random() * 70)}` // Random avatar
  };
  counsellors.unshift(newCounselor); // Add to the beginning of the list
  Alert.alert("Success", "Counsellor has been added.");
};

export const addResource = (resource, categoryTitle) => {
    const newResource = {
        id: Date.now().toString(),
        ...resource
    };
    const category = resourceCategories.find(c => c.title === categoryTitle);
    if (category) {
        category.data.unshift(newResource);
    } else {
        // If category doesn't exist, create it
        resourceCategories.unshift({ title: categoryTitle, data: [newResource] });
    }
    Alert.alert("Success", "Resource has been added.");
};

export const addNotification = (notification) => {
    const newNotification = {
        id: Date.now().toString(),
        ...notification,
        time: 'Just now',
        isRead: false,
    };
    notifications.unshift(newNotification);
    Alert.alert("Success", "Notification has been sent.");
};


// Functions to get the data
export const getCounselors = () => counsellors;
export const getResources = () => resourceCategories;
export const getNotifications = () => notifications;
