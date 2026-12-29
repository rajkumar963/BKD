const paths = {
  bag:'<path d="M4 7h16l-1 14H5L4 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
  store:'<path d="M3 10l2-6h14l2 6M4 11v9h16v-9M3 10c0 4 5 4 6 0 1 4 5 4 6 0 1 4 6 4 6 0M9 20v-6h6v6"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/>',
  down:'<path d="m5 9 7 7 7-7"/>', arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  tag:'<path d="m3 4 9-1 9 9-9 9-9-9V4Z"/><circle cx="8" cy="8" r="1"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  leaf:'<path d="M4 17C0 7 10 3 21 3c0 12-5 19-14 15M3 21 15 9"/>',
  phone:'<path d="m5 3 4 1 1 5-3 2a15 15 0 0 0 6 6l2-3 5 1 1 4c-1 6-11 0-15-5C2 9 1 5 5 3Z"/>',
  heart:'<path d="M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 14.500 12 20 12 20Z"/>',
  book:'<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4V4ZM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6V4Z"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>'
};

export default function Icon({name}) {
  return <svg className="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html: paths[name]}} />;
}
