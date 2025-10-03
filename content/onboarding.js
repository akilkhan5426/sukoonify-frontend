import theme from '../theme';

export const onboardingScreens = [
  {
    id: 1,
    backgroundColor: '#F0F5F1', // Light minty green
    image: require("../assets/Icons/intro1.png"), // <-- Add this new illustration
    titlePart1: 'Personalize Your Mental ',
    titleHighlight: 'Health State',
    titlePart2: ' With AI',
    highlightColor: theme.colors.primary, // Main green color
  },
  {
    id: 2,
    backgroundColor: '#FBF2E8', // Light peachy orange
    image: require("../assets/Icons/intro2.png"), // <-- Add this new illustration
    titlePart1: '',
    titleHighlight: 'Intelligent',
    titlePart2: ' Mood Tracking & AI Emotion Insights',
    highlightColor: '#E88C4B', // Orange/accent color
  },
  {
    id: 3,
    backgroundColor: '#F9F5E9', // Light creamy yellow
    image: require("../assets/Icons/intro3.png"), // <-- Add this new illustration
    titlePart1: 'Mindful ',
    titleHighlight: 'Resources',
    titlePart2: ' That Makes You Happy',
    highlightColor: '#E88C4B', // Orange/accent color
  },
];