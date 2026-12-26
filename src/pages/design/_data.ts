// Shared sample content for the three design mockups (temporary — removed after a direction is chosen).
import beach from '../../assets/import/welcome/01.jpg';
import shallow from '../../assets/import/welcome/03.jpg';
import tubCover from '../../assets/import/facilities/hot-tub/02.jpg';

export const images = { beach, shallow, tubCover };

export const journey = [
  {
    key: 'before',
    icon: '🧳',
    title: 'Before you arrive',
    text: 'Directions, parking, EV charging and the packing list people wish they’d read.',
    links: ['Directions & parking', 'Packing list', 'What to expect'],
  },
  {
    key: 'during',
    icon: '🏡',
    title: 'During your stay',
    text: 'Pool, hot tub, sauna, kitchen, trash sorting and all the small tricks.',
    links: ['Swimming pool', 'Hot tub', 'Kitchen', 'Trash'],
  },
  {
    key: 'leave',
    icon: '👋',
    title: 'Before you leave',
    text: 'A short check-out list so the next family gets the same great start.',
    links: ['Check-out checklist', 'Feedback'],
  },
];

export const facts = [
  { label: 'Beach', value: '500 m' },
  { label: 'Guests', value: 'up to 16' },
  { label: 'Pool', value: 'indoor, UV-filtered' },
  { label: 'Odense', value: '20 km' },
];

export const topics = [
  { icon: '🏊', title: 'Swimming pool' },
  { icon: '♨️', title: 'Hot tub' },
  { icon: '🧖', title: 'Sauna' },
  { icon: '🍳', title: 'Kitchen' },
  { icon: '♻️', title: 'Trash & recycling' },
  { icon: '🧺', title: 'Laundry' },
  { icon: '🎱', title: 'Games & toys' },
  { icon: '🔥', title: 'Terrace heaters' },
];

export const hotTub = {
  title: 'Hot tub',
  intro: 'The hot tub is made to stay filled for your whole stay — fill it when you arrive so it’s warm when you want it.',
  steps: [
    'Unhook the 4 rubber bands (2 in front, 2 in back).',
    'Flip the front half of the cover over on top of the back half.',
    'Slide the folded cover off over the back edge, supported by the gas-spring frame.',
  ],
  warning:
    'When emptying: press on/off until you hear a subtle “knock” before pulling the lever — otherwise the tub keeps refilling itself while it drains.',
};

export const welcome =
  'We’re proud to welcome you to our vacation home in Hasmark Strand. This place is a dream come true for us — a place to make memories with children, family and friends for many years to come. We’ve put a lot of thought into every detail, and we hope it makes a difference for you too.';
