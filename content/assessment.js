import theme from '../theme';

export const assessmentQuestions = [
  {
    id: 'goal',
    type: 'single-choice-card',
    questionText: "What's your health goal?",
    options: [
      { id: 'stress', text: 'I wanna reduce stress', icon: 'heart-outline' },
      { id: 'therapy', text: 'I wanna try Sukoonify AI Therapy', icon: 'chatbubble-ellipses-outline' },
      { id: 'trauma', text: 'I want to cope with trauma', icon: 'flag-outline' },
      { id: 'better_person', text: 'I want to be a better person', icon: 'person-outline' },
      { id: 'testing', text: 'Just trying out the app, mate!', icon: 'flask-outline' },
    ],
  },
  {
    id: 'age', // Added the age question
    type: 'horizontal-scroller',
    questionText: "What's your age?",
  },
  {
    id: 'gender',
    type: 'single-choice-image',
    questionText: "What's your official gender?",
    layout: 'hybrid',
    options: [
      { id: 'male', text: 'I am Male', image: require('../assets/Icons/gender_male.png') },
      { id: 'female', text: 'I am Female', image: require('../assets/Icons/gender_female.png') },
      { id: 'other', text: 'Prefer not to say', icon: 'help-circle-outline' },
    ],
  },
  {
    id: 'sleep',
    type: 'vertical-slider',
    questionText: 'How would you rate your sleep quality?',
    options: [
      { id: 'excellent', text: 'Excellent', subtext: '7-9 HOURS', icon: require('../assets/Icons/mood_overjoyed.png') },
      { id: 'good', text: 'Good', subtext: '6-7 HOURS', icon: require('../assets/Icons/mood_happy.png') },
      { id: 'fair', text: 'Fair', subtext: '5 HOURS', icon: require('../assets/Icons/mood_neutral.png') },
      { id: 'poor', text: 'Poor', subtext: '3-4 HOURS', icon: require('../assets/Icons/mood_sad.png') },
      { id: 'worst', text: '<3 HOURS', subtext: '', icon: require('../assets/Icons/mood_depressed.png') },
    ],
  },
  {
    id: 'distress',
    type: 'single-choice-card-icon',
    questionText: 'Are you experiencing any physical distress?',
    options: [
        { id: 'yes', text: 'Yes, one or multiple', subtext: "I'm experiencing physical pain in different place over my body.", icon: 'checkmark-outline' },
        { id: 'no', text: 'No Physical Pain At All', subtext: "I'm not experiencing any physical pain in my body at all :)", icon: 'close-outline' },
    ]
  }
];