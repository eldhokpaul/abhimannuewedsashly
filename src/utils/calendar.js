export function getGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Abhimannue & Ashly — Wedding Celebration',
    dates: '20261210T113000Z/20261210T220000Z',
    location:
      'Oakwood House (ME16 8AE) & Vestry Hall, Cranbrook (TN17 3HA), UK',
    details:
      '11:45 AM: Wedding Ceremony at Oakwood House, Oakwood Park, Maidstone ME16 8AE (Arrive from 11:30 AM). 1:30 PM: Reception & Party at Vestry Hall, Cranbrook TN17 3HA (~30 min drive).'
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile() {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Abhimannue and Ashly Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:abhimannue-ashly-wedding-20261210@abhimannuewedsashly',
    'DTSTAMP:20261204T120000Z',
    'DTSTART:20261210T113000Z',
    'DTEND:20261210T220000Z',
    'SUMMARY:Abhimannue & Ashly — Wedding Ceremony & Celebration',
    'LOCATION:Oakwood House, Maidstone ME16 8AE & Vestry Hall, Cranbrook TN17 3HA, UK',
    'DESCRIPTION:11:45 AM Wedding Ceremony at Oakwood House (arrive from 11:30 AM)\\n1:30 PM The Party Begins at Vestry Hall, Cranbrook (30 mins drive from Oakwood House).',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ];

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8'
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Abhimannue-and-Ashly-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
