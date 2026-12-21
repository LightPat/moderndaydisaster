import type { NextPage } from 'next';
import Head from 'next/head';

const links = [
  {
    name: 'Booking',
    url: 'mailto:booking@moderndaydisaster.com',
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com/@moderndaydisaster',
  },
  {
    name: 'Spotify',
    url: 'https://open.spotify.com/artist/2ltmo4JejzMy1a6zJZOTeG',
  },
  {
    name: 'Apple Music',
    url: 'https://music.apple.com/us/artist/m%C3%B8dern-day-disaster/6841116652',
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@moderndaydisasterband_oh',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/share/1GHdBCnL9N/',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/moderndaydisaster_oh',
  },
];

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Modern Day Disaster</title>
        <meta name="description" content="Modern Day Disaster — band from Ohio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" sizes="600x600" href="/logo.png" />
      </Head>

      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-md w-full text-center">
          <img
            src="/logo.png"
            alt="Modern Day Disaster logo"
            className="w-full max-w-xs mx-auto mb-8"
          />

          <h1 className="sr-only">Modern Day Disaster</h1>
          <p className="text-zinc-400 mb-12 text-lg">Ohio</p>

          <div className="space-y-4">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="block w-full py-3 px-6 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors text-lg"
              >
                {link.name}
              </a>
            ))}
          </div>

          <p className="mt-16 text-sm text-zinc-500">More coming soon.</p>
        </div>
      </main>
    </>
  );
};

export default Home;
