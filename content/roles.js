// sukoonify/content/roles.js
// FULLY UPDATED FILE

import theme from '../theme';

export const roles = [
  {
    name: 'Student',
    icon: 'account-school',
    color: theme.colors.primary,
    bgColor: '#E1E9DA',
    description: 'Access personalized wellness tools, peer support, and confidential counseling.',
    route: 'SignIn',
  },
  {
    name: 'Counsellor',
    icon: 'account-tie-voice',
    color: theme.colors.counsellor.primary,
    bgColor: '#FFF5E0',
    description: 'Manage appointments, access tools, and support student wellness.',
    route: 'CounsellorLogin',
  },
  {
    name: 'Institution',
    icon: 'bank',
    color: theme.colors.textDark,
    bgColor: '#F0EBE8',
    description: 'Monitor campus wellness trends and manage support programs.',
    route: 'AdminLogin',
  },
  {
    name: 'Peer Supporter',
    icon: 'account-group',
    color: theme.colors.peer.primary,
    bgColor: theme.colors.peer.background,
    description: 'Offer mentorship and non-professional support to your peers.',
    route: 'PeerSignUp', // <-- UPDATED FROM PeerLogin
  }
];