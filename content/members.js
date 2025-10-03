export const groupMembers = {
  // Corresponds to groupId: 1 ("Exam Warriors")
  1: [
    { id: '101', name: 'Riya Sharma', avatar: 'https://i.pravatar.cc/100?img=1', reportCount: 0 },
    { id: '102', name: 'Karan Singh', avatar: 'https://i.pravatar.cc/100?img=2', reportCount: 1 },
    { id: '103', name: 'Priya Patel', avatar: 'https://i.pravatar.cc/100?img=3', reportCount: 2 }, // This user is one report away from being banned
    { id: '104', name: 'Amit Kumar', avatar: 'https://i.pravatar.cc/100?img=4', reportCount: 0 },
  ],
  // Corresponds to groupId: 2 ("Night Owls")
  2: [
    { id: '201', name: 'Sneha Reddy', avatar: 'https://i.pravatar.cc/100?img=5', reportCount: 0 },
    { id: '202', name: 'Vikram Verma', avatar: 'https://i.pravatar.cc/100?img=6', reportCount: 0 },
    { id: '203', name: 'Anjali Desai', avatar: 'https://i.pravatar.cc/100?img=7', reportCount: 1 },
  ],
  // Corresponds to groupId: 3 ("Quiet Voices")
  3: [
    { id: '301', name: 'Mohit Chauhan', avatar: 'https://i.pravatar.cc/100?img=8', reportCount: 0 },
    { id: '302', name: 'Deepika Joshi', avatar: 'https://i.pravatar.cc/100?img=9', reportCount: 0 },
  ],
  // Default for any other group
  default: [
    { id: '901', name: 'Siddharth Roy', avatar: 'https://i.pravatar.cc/100?img=10', reportCount: 0 },
  ]
};