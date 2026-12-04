// =====================================================================
//  EDIT THIS FILE ONLY — everything on the site comes from here.
//
//  Google Drive: upload each photo/video, set sharing to
//  "Anyone with the link → Viewer", then copy the file ID from the link:
//  https://drive.google.com/file/d/THIS_PART_IS_THE_ID/view
// =====================================================================

export const SITE = {
  name: 'Your Loved One', // her name
  sender: 'Your Name', // "Regards, ..."
  birthDate: '2006-08-14T00:00:00', // used by the live age counter
  title: 'Happy Birthday!',
};

// Hero background (optional). Leave '' for a soft gradient.
export const HERO_BG_PHOTO_ID = '';

export const MESSAGE = [
  'Wish you a very Happy Birthday {name}! May god fulfil all your wishes, you have an endless supply of happy days and your dreams turn into reality, a life surrounded with pets and a life that will become a manga.',
  'Thank you for always being so kind and the reason behind everyone’s smile. Always connected to your roots, a true friend to everyone. Always be yourself, that’s your vibe. We are all very lucky — we are not in the city of gems, still we found a real gem.',
];

export const STORY = [
  { title: 'About You', text: 'I see you grow, like har din. and Im always so proud of you to an extent that I always flex you. Youre so full of love (especially to the beings who are deprived of love) that its fulfilling to see you. As Ive always said youre the closest human-being i have ever been to. Please stay the same, Youre my fav person, will always be.' },
  { title: 'About Us', text: '😹 jaao nahi bolunga yaha bhi, watchu gonn do? cry about it? (im pitne ko taiyyar ayji)' },
];

// Hall of Fame (6 cards, horizontal scroller)
export const HALL_OF_FAME = [

  { id: '1aZlknaWvQujDEoWeADnSQIxa8Br60YhX', caption: 'buwwuing hard with 100rs ka gubbara' },
  { id: '1hKecBTk2GQQ7JOSz02GeiOI7NWg8z4N9', caption: 'ghumi ghumi has no gender💗' },
  { id: '1HQAzHcSRI01RIIY7lzNuEolve82Bv5We', caption: '"bhaiya aapke phone me game nhi hai to gend me daal lo fone"' },
  { id: '1662V8syOoqkbG3rf0OU-SeMbSaounFPq', caption: '"ji mai aasmaan ki jal-pari"' },
  { id: '15H_MYXgJizs-dzx-ixxK-fP_Aq232toA', caption: '"bhaiya bogenvella 80 ka lagao warna jaate hai"' },
  { id: '1qREWOcI4bAkV4-nURUOjcxySMaUiBR0_', caption: 'huddu thakur looks so evil, so does u' },
  { id: '17U2p3L8ReFjaR1WZ1OIAQmOyM_qZLwty', caption: 'nazar na lage sundari ko🤌🏻' },
  { id: '1eaYRHh9XUUhXz6GzlB3FnFqTWqG4O4l3', caption: 'टेलर स्विफ्ट फ्रॉम झारखंड 🙀🥶' },
  { id: '1tu1DXEP3NKlTZcLFuIeNgbAqQRSi-T8S', caption: 'ghani shoni लागे छू' },
  { id: '1YeBxZ5pa6bvkuudgaERLHV3YtXAoxOuR', caption: 'bhaaya chwenchi roopis ke lagaado ye' },
  { id: '1-nHyaAfRgiKPexH19AuI3lAOxmY8-0ue', caption: 'no comments 😿' },
  { id: '1LWs5K-QhLdaPKS-bxm_S_5mkyWEBcrr6', caption: 'my current fav 💋' },
];

// Memories → photo gallery (add as many as you like)
export const MEMORY_PHOTOS = [
  { id: '', alt: 'Memory 1' },
  { id: '', alt: 'Memory 2' },
  { id: '', alt: 'Memory 3' },
  { id: '', alt: 'Memory 4' },
  { id: '', alt: 'Memory 5' },
  { id: '', alt: 'Memory 6' },
];

// Memories → the 3 videos (Drive file IDs)
export const MEMORY_VIDEOS = [
  { id: '1_kJgVtCloWWNzBB-d_U72Gafo-vBZ9Pq', title: 'Mandatory oouuiiaaii Wish', blurb: 'happi 35th' },
  { id: '1pWRbuJDS1KAX1pw7ZQ8GheUH0MCUmz1u', title: 'youre my besht boii', blurb: 'menu aapko naak me ungli karni hai' },
  { id: '1pb5-VbzzqU_EYolyHoKieRLxoZKlhcti', title: 'ummm lovey dovey hnn??🙄', blurb: 'to be cringe is to be free' },
  { id: '1UeHZ1eDg_B4Hl-hKyxmOjmHiEq8tPBQx', title: 'cheers to all our initial kuhad jams', blurb: '🫤🫤🥀🥀🥀' },
];

export const FOOTER = {
  line1: 'Assuring you everything will get tight & alright (saying again in case if you didnt read the cake properly). Hope We get to celebrate all rest of your birthdays together! Hope we stick ... oh no.. oh no..',
  line2: '*farts silently* potty aagyi, byeee',
};

// ---- Drive helpers -------------------------------------------------
export const drivePhoto = (id, width = 1600) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;

export const driveEmbed = (id) => `https://drive.google.com/file/d/${id}/preview`;

export const driveOpen = (id) => `https://drive.google.com/file/d/${id}/view`;

