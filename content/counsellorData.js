// This file contains mock data specifically for the counsellor's experience.

export const counsellorData = {
  name: 'Dr. Evelyn Reed',
  newRequests: [
    { id: 'req1', studentName: 'Rohan K.', date: '2025-10-05', time: '3:00 PM', profilePic: 'https://i.pravatar.cc/100?img=12' },
    { id: 'req2', studentName: 'Meera S.', date: '2025-10-06', time: '10:00 AM', profilePic: 'https://i.pravatar.cc/100?img=33' },
  ],
  upcomingSessions: [
    { id: 'sess1', studentName: 'Akil S.', date: '2025-10-02', time: '2:00 PM', profilePic: 'https://i.pravatar.cc/100?img=52' },
    { id: 'sess2', studentName: 'Priya M.', date: '2025-10-03', time: '4:30 PM', profilePic: 'https://i.pravatar.cc/100?img=25' },
  ],
  clients: [
      { id: 'client1', name: 'Akil S.', lastMessage: 'Thanks, that was really helpful!', profilePic: 'https://i.pravatar.cc/100?img=52' },
      { id: 'client2', name: 'Priya M.', lastMessage: 'See you on Friday!', profilePic: 'https://i.pravatar.cc/100?img=25' },
      { id: 'client3', name: 'Vijay G.', lastMessage: 'Can we reschedule our next session?', profilePic: 'https://i.pravatar.cc/100?img=15' },
  ]
};
