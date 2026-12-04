import heroPhoto from '../assets/photos/hero.jpg';
import vipPhoto from '../assets/photos/vip.jpg';
import storyPhoto from '../assets/photos/story.jpg';
import schedulePhoto from '../assets/photos/schedule.jpg';
import faqPhoto from '../assets/photos/faq.jpg';
import giftPhoto from '../assets/photos/gift.jpg';
import travelPhoto from '../assets/photos/travel.jpg';

export const weddingInfo = {
  groom: 'Abhimannue',
  bride: 'Ashly',
  monogram: 'A & A',
  dateDisplay: 'Thursday, 10 December 2026',
  shortDate: '10 • 12 • 2026',
  // 11:45 AM UK time (GMT in December is UTC+0)
  ceremonyIso: '2026-12-10T11:45:00+00:00',
  locationSummary: 'Maidstone & Cranbrook, Kent, UK',
  greeting: 'We’re absolutely thrilled to celebrate our big day with you',
  joyUrl: 'https://withjoy.com/abhimannue-and-ashly',
  giftMessage: 'Your presence is enough of a present to us!',
  heroPhotos: {
    primary: vipPhoto,
    secondary: heroPhoto
  },
  story: {
    heading: 'Our Story',
    subtitle: 'Two hearts, one journey, and a lifetime of memories still to come.',
    photo: storyPhoto,
    paragraphs: [
      'Every beautiful love story begins with a special moment, and ours is a journey we feel blessed to share.',
      'What started as two individuals with their own dreams and journeys slowly became something truly special. Along the way, we discovered friendship, laughter, understanding and a love that brought us closer together.',
      'Through every little moment, every smile, every adventure and every challenge, we learned that love isn’t just about finding the right person – it’s about choosing each other, supporting each other and growing together.',
      'Our journey has taught us that home isn’t always a place; sometimes, it’s a person. And in each other, we found ours.',
      'Now, as we begin this beautiful new chapter, we’re excited to celebrate our love surrounded by the family and friends who mean so much to us.',
      'Two hearts, one journey, and a lifetime of memories still to come.'
    ]
  },
  schedule: {
    intro: 'IT’S WEDDING TIME! The big day is almost here, and we can’t wait to celebrate with you all!',
    photo: schedulePhoto,
    events: [
      {
        id: 'ceremony',
        badge: 'Part One • Morning',
        time: '11:45 AM',
        window: 'Arrival from 11:30 AM – 1:00 PM',
        title: 'The Wedding Ceremony',
        venue: 'Oakwood House',
        address: 'Oakwood Park, Oakwood Rd, Maidstone, ME16 8AE, UK',
        note: 'Parking is available near the ceremony hall. Please arrive on time – we don’t want to start without you!',
        emoji: '💍',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Oakwood+House+Oakwood+Rd+Maidstone+ME16+8AE+UK',
        lat: 51.2713873,
        lng: 0.4966672
      },
      {
        id: 'reception',
        badge: 'Part Two • Afternoon & Evening',
        time: '1:30 PM onwards',
        window: 'The Party Begins!',
        title: 'Reception & Celebration',
        venue: 'Vestry Hall',
        address: 'Vestry Hall, Cranbrook, TN17 3HA, UK',
        note: 'Approximately 30 minutes’ drive from Oakwood House. And then… let the fun begin! Please don’t disappear after the ceremony!',
        emoji: '🥂',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Vestry+Hall+Cranbrook+TN17+3HA+UK',
        lat: 51.0958319,
        lng: 0.5373106
      }
    ],
    routeDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&origin=Oakwood+House,+Oakwood+Rd,+Maidstone+ME16+8AE,+UK&destination=Vestry+Hall,+Cranbrook+TN17+3HA,+UK&travelmode=driving'
  },
  gallery: [
    {
      id: 'emerald-tradition',
      src: vipPhoto,
      title: 'Emerald & Gold Grace',
      caption: 'Hand in hand, dressed in emerald & ivory under sunlit trees.',
      category: 'Portraits'
    },
    {
      id: 'glasshouse-embrace',
      src: heroPhoto,
      title: 'Home Is a Person',
      caption: 'Quiet moments and warm smiles before the big day.',
      category: 'Portraits'
    },
    {
      id: 'durdle-door-joy',
      src: faqPhoto,
      title: 'Kicking Up Joy at Durdle Door',
      caption: 'Dancing barefoot at sunset by the Dorset coast.',
      category: 'Adventures'
    },
    {
      id: 'waves-lift',
      src: giftPhoto,
      title: 'Swept Off Her Feet',
      caption: 'Pure laughter by the waves — our favourite kind of magic.',
      category: 'Adventures'
    },
    {
      id: 'chalk-cliffs',
      src: schedulePhoto,
      title: 'Golden Hour on the Cliffs',
      caption: 'Cozy sweaters, sea breeze, and the chalk cliffs behind us.',
      category: 'Adventures'
    },
    {
      id: 'peeking-through',
      src: storyPhoto,
      title: 'Caught Smiling',
      caption: 'Playful glances that say everything without a word.',
      category: 'Portraits'
    },
    {
      id: 'airport-plaid',
      src: travelPhoto,
      title: 'Matching Plaid & Boarding Passes',
      caption: 'Twin checks, backpacks, and another journey together.',
      category: 'Adventures'
    }
  ],
  faqs: [
    {
      q: 'What time should we arrive for the ceremony?',
      a: 'Please arrive around 11:30 AM so you’re comfortably seated before the ceremony begins at 11:45 AM at Oakwood House, Maidstone (ME16 8AE). We don’t want to start without you!'
    },
    {
      q: 'How do we get from the ceremony to the party?',
      a: 'After the ceremony wraps around 1:00 PM, head to Vestry Hall, Cranbrook (TN17 3HA) for 1:30 PM! It’s roughly a 30-minute scenic drive through Kent from Oakwood House. Please don’t disappear after the ceremony — the real party starts at Vestry Hall!'
    },
    {
      q: 'Where can I park?',
      a: 'There is plenty of parking near the ceremony hall at Oakwood House and near the venue entrance at Vestry Hall.'
    },
    {
      q: 'Can we take photos on our phones and cameras during the wedding?',
      a: 'Absolutely! We’d love you to snap loads of photos and celebrate with us. Just one small favour — please hold off on taking pictures during the ceremony itself so everyone stays present in the moment.'
    },
    {
      q: 'What should we bring as a gift?',
      a: 'Your presence is truly enough of a present to us! Just bring your warmest smiles, your best stories, and your dancing shoes.'
    }
  ]
};
