import AosInit from '@/components/AosInit';
import SakuraCanvas from '@/components/SakuraCanvas';
import HallOfFame from '@/components/HallOfFame';
import DriveVideo from '@/components/DriveVideo';

import {
  HERO_BG_PHOTO_ID,
  STORY,
  HALL_OF_FAME,
  MEMORY_VIDEOS,
  FOOTER,
  drivePhoto,
} from '@/lib/config';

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
              backgroundImage: `linear-gradient(
                  rgba(44, 62, 80, 0.65),
                  rgba(44, 62, 80, 0.65)
                ), url(${drivePhoto(HERO_BG_PHOTO_ID, 2000)})`,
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
          <h1 className="font-anime text-4xl leading-tight md:text-7xl">
            Happy Birthday,{' '}
            <span className="text-sakura">Smriti</span>!
          </h1>

          <p className="mt-6 text-lg md:text-2xl">
            The Hazaribaghi Mumbaiker
          </p>
        </div>
      </section>

      {/* ---------- Special message ---------- */}
      <section className="mx-auto max-w-3xl px-6 py-24">
        <h2
          className="mb-10 text-center font-anime text-3xl md:text-4xl"
          data-aos="fade-up"
        >
          A Special Message for You
        </h2>

        <article
          className="rounded-3xl bg-white px-7 py-9 shadow-xl sm:px-10 md:px-12 md:py-12"
          data-aos="fade-up"
        >
          <p className="mb-8 text-lg font-semibold text-navy">
            Dearest Smriti,
          </p>

          <div className="space-y-7 text-left text-base leading-8 text-navy/85 sm:text-lg sm:leading-9">
            <p>
              Disgustingly funny, they say,
              <br />
              when I&apos;m not able to express
              <br />
              how I feel about anything at all.
              <br />
              <span className="font-semibold text-navy">
                But you, you make me try.
              </span>
            </p>

            <p>
              Throughout life, I have been all alone,
              <br />
              thinking it has to be like this.
              <br />
              But you make me want to live alone,
              <br />
              <span className="font-semibold text-navy">
                but with you.
              </span>
            </p>

            <p>
              Afraid of affection,
              <br />
              afraid of hate,
              <br />
              afraid of being afraid.
              <br />
              <span className="font-semibold text-navy">
                You somehow make me a little less afraid to be.
              </span>
            </p>

            <p>
              You remind me how gentle we can be
              <br />
              in this cruel, cruel world.
              <br />
              You remind me how fierce one has to be
              <br />
              to protect the people we love.
              <br />
              <span className="font-semibold text-navy">
                You make me want to fight for the good.
              </span>
            </p>

            <p>
              And how many times can I sit with you for hours,
              <br />
              looking at local drainage water
              <br />
              and thinking it&apos;s a river?
              <br />
              There are people confirming it&apos;s a drain,
              <br />
              but we choose to refuse.
              <br />
              <span className="font-semibold text-navy">
                You make me believe in stupidity
                <br />
                and surrealism every day.
              </span>
            </p>

            <p>
              Through your eyes,
              <br />
              I have seen eyes made of love
              <br />
              for someone so little.
              <br />
              <span className="font-semibold text-navy">
                You make me believe in love,
                <br />
                ever and again.
              </span>
            </p>

            <p className="pt-2 font-semibold text-navy">
              Thank you for existing.
              <br />
              Happy Birthday!
            </p>
          </div>

          <div className="mt-10 border-t border-sakura/30 pt-7">
            <p className="text-navy/75">Yours and yours,</p>
            <p className="mt-2 font-anime text-2xl text-sakura">
              Harshit! 🌻
            </p>
          </div>
        </article>
      </section>

      {/* ---------- Story arc ---------- */}
      <section className="mx-auto max-w-4xl px-6 py-24">
        <h2
          className="mb-14 text-center font-anime text-3xl md:text-4xl"
          data-aos="fade-up"
        >
          Your Story Arc
        </h2>

        <ol className="relative ml-3 space-y-12 border-l-4 border-sakura pl-8">
          {STORY.map((story, index) => (
            <li
              key={`${story.title}-${index}`}
              className="relative"
              data-aos="fade-right"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[46px] top-1 h-6 w-6 rounded-full bg-sakura ring-4 ring-white"
              />

              <h3 className="font-anime text-xl md:text-2xl">
                {story.title}
              </h3>

              <p className="mt-2 leading-relaxed text-navy/80">
                {story.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Hall of fame ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2
          className="mb-10 text-center font-anime text-3xl md:text-4xl"
          data-aos="fade-up"
        >
          Hall of Fame
        </h2>

        <HallOfFame items={HALL_OF_FAME} />
      </section>

      {/* ---------- Video memories ---------- */}
      {MEMORY_VIDEOS.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-24">
          <h2
            className="mb-12 text-center font-anime text-3xl md:text-4xl"
            data-aos="fade-up"
          >
            Memories in Motion
          </h2>

          <div className="grid gap-10 lg:grid-cols-2">
            {MEMORY_VIDEOS.map((video, index) => (
              <div
                key={`${video.title ?? 'memory-video'}-${index}`}
                data-aos="fade-up"
                className={
                  index === 2
                    ? 'lg:col-span-2 lg:mx-auto lg:w-3/4'
                    : ''
                }
              >
                <DriveVideo {...video} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Footer ---------- */}
      <footer className="bg-navy px-6 py-16 text-center text-white">
        <h2 className="font-anime text-3xl md:text-4xl">
          Happy Birthday{' '}
          <span className="text-sakura">Smriti</span>
        </h2>

        <p className="mt-4">{FOOTER.line1}</p>
        <p className="mt-1 text-white/70">{FOOTER.line2}</p>
      </footer>
    </main>
  );
}