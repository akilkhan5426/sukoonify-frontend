// A simple mock database for group chat messages
export const groupMessages = {
  1: [ // Messages for "Exam Warriors"
    { id: 'msg1', text: 'Hey everyone, the final exams are so close! How is everyone coping?', user: { id: '101', name: 'Riya Sharma' } },
    { id: 'msg2', text: 'Feeling the pressure for sure. I am trying to stick to a study schedule.', user: { id: '102', name: 'Karan Singh' } },
    { id: 'msg3', text: 'That is a great strategy, Karan! Breaking it down into small, manageable chunks can make a huge difference.', user: { id: 'peer1', name: 'Peer Supporter' } },
    { id: 'msg4', text: 'I agree! Also, remember to take short breaks. Your brain needs rest too.', user: { id: '103', name: 'Priya Patel' } },
  ],
  2: [ // Messages for "Night Owls"
    { id: 'msg5', text: 'I just cannot seem to get enough sleep lately.', user: { id: '201', name: 'Sneha Reddy' } },
    { id: 'msg6', text: 'I find that putting my phone away an hour before bed really helps me wind down.', user: { id: 'peer2', name: 'Peer Supporter' } },
  ],
  3: [ // Messages for "Quiet Voices"
    { id: 'msg7', text: 'Welcome, everyone. This is a safe space to share.', user: { id: 'peer3', name: 'Peer Supporter' } },
  ],
  // Default messages for any new group
  default: [
    { id: 'msg8', text: 'Welcome to the group! Feel free to introduce yourselves.', user: { id: 'peer4', name: 'Peer Supporter' } },
  ],
};