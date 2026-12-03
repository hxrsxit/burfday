import AgeCounter from '@/components/AgeCounter';
import SakuraCanvas from '@/components/SakuraCanvas';
import AosInit from '@/components/AosInit';
import HallOfFame from '@/components/HallOfFame';
import PhotoGallery from '@/components/PhotoGallery';
import DriveVideo from '@/components/DriveVideo';

import {
  SITE,
  HERO_BG_PHOTO_ID,
  MESSAGE,
  STORY,
  HALL_OF_FAME,
  MEMORY_PHOTOS,
  MEMORY_VIDEOS,
  FOOTER,
  drivePhoto,
} from '@/lib/config';

const fill = (s) => s.replaceAll('{name}', SITE.name);

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <AosInit />
      <SakuraCanvas />

      {/* ---------- Hero ---------- */}
      <section
        className="relative flex min-h-screen items-center justify-center bg-navy text-white"
        style={
          HERO_BG_PHOTO_ID
            ? {
              backgroundImage: `linear-gradient(rgba(44,62,80,.65), rgba(44,62,80,.65)), url(${drivePhoto(
                HERO_BG_PHOTO_ID,
                2000
              )})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
            : {
              backgroundImage:
                'linear-gradient(135deg, #2c3e50 0%, #4a6fa5 60%, #ffb7c5 140%)',
            }
        }
      >
        <div
          className="relative z-10 px-6 text-center"
          data-aos="zoom-in"
        >
          <h1 className="font-anime text-4xl md:text-7xl leading-tight">
            Happy Birthday,{' '}
            <span className="text-sakura">Smriti</span>!
          </h1>

          <p className="mt-6 text-lg md:text-2xl">
            The hazaribaagi Mumbaiker
          </p>

          {/*
          <div className="mt-4">
            <AgeCounter birthDate={SITE.birthDate} />
          </div>
          */}
        </div>
      </section>

      {/* ---------- Special message ---------- */}
      <section className="mx-auto max-w-3xl px-6 py-24">
        <h2
          className="font-anime text-3xl md:text-4xl text-center mb-10"
          data-aos="fade-up"
        >
          A Special Message For You
        </h2>

        <div
          className="rounded-3xl bg-white p-8 md:p-12 shadow-xl"
          data-aos="fade-up"
        >
          <p className="font-semibold text-lg mb-10">
            Dearest Smriti
          </p>

          <div className="space-y-8 text-base md:text-lg leading-9 text-navy/90">
            <p>
              Disgustingly funny they say when I&apos;m not able to express
              <br />
              how I feel about anything at all,
              <br />
              But you, you make me try.
            </p>

            <p>
              Throughout life I have been all alone,
              <br />
              thinking it has to be like this.
              <br />
              But you make me want to live alone,
              <br />
              but with you.
            </p>

            <p>
              arfraid of affection,
              <br />
              afraid of hate,
              <br />
              afraid of being afraid
              <br />
              You make me a bit less to be, somehow.
            </p>

            <p>
              you remind me how gentle we can be,
              <br />
              in this cruel cruel world,
              <br />
              you remind me how fierce one has to be
              <br />
              to protect who we love,
              <br />
              You make me want to fight for the good.
            </p>

            <p>
              And how many times I can sit with you,
              <br />
              for hours,
              <br />
              just looking at a local drainage water
              <br />
              thinking it&apos;s a river,
              <br />
              when there are people confirming it&apos;s a drain
              <br />
              but we choose to refuse,
            </p>

            <p>
              You make me believe in stupidity
              <br />
              and surrealism everyday.
            </p>

            <p>
              through your eyes ,
              <br />
              I have seen your eyes,
              <br />
              made of love,
              <br />
              for someone so little.
            </p>

            <p>
              You make me believe in love,
              <br />
              ever & again.
            </p>

            <p>
              Thank you for existing,
              <br />
              Happy Birthday!
            </p>
          </div>

          <div className="mt-12 border-t border-sakura/20 pt-6">
            <p className="text-navy/70">
              yours & yours,
            </p>

            <p className="mt-2 font-anime text-2xl text-sakura">
              Harshit!🌻
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Story arc ---------- */}
      <section className="mx-auto max-w-4xl px-6 py-24">
        <h2
          className="font-anime text-3xl md:text-4xl text-center mb-14"
          data-aos="fade-up"
        >
          "Kuchh accha accha bolo to buwwu mere baare me"
        </h2>

        <ol className="relative border-l-4 border-sakura pl-8 space-y-12">
          {STORY.map((s, i) => (
            <li key={i} data-aos="fade-right">
              <span className="absolute -left-[14px] mt-1 h-6 w-6 rounded-full bg-sakura ring-4 ring-white" />
              <h3 className="font-anime text-xl md:text-2xl">
                {s.title}
              </h3>
              <p className="mt-2 text-navy/80">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Hall of fame ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2
          className="font-anime text-3xl md:text-4xl text-center mb-10"
          data-aos="fade-up"
        >
          Goofy Ass pictures of you I adore the most
        </h2>

        <HallOfFame items={HALL_OF_FAME} />
      </section>

      {/* ---------- Memories */}
      {/*
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2
          className="font-anime text-3xl md:text-4xl text-center"
          data-aos="fade-up"
        >
          The Y.V.A. Collection
        </h2>

        <p className="mt-2 mb-12 text-center text-navy/70">
          (Your Very-own Adventures)
        </p>

        <div data-aos="fade-up">
          <PhotoGallery photos={MEMORY_PHOTOS} />
        </div>
      </section>
      */}

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-10 lg:grid-cols-2">
          {MEMORY_VIDEOS.map((v, i) => (
            <div
              key={i}
              data-aos="fade-up"
              className={
                i === 2
                  ? 'lg:col-span-2 lg:mx-auto lg:w-3/4'
                  : ''
              }
            >
              <DriveVideo {...v} />
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="bg-navy py-16 text-center text-white">
        <h2 className="font-anime text-3xl md:text-4xl">
          Happy Birthday{' '}
          <span className="text-sakura">
            Smriti
          </span>
        </h2>

        <p className="mt-4">{FOOTER.line1}</p>

        <p className="mt-1 text-white/70">
          {FOOTER.line2}
        </p>
      </footer>
    </main>
  );
}