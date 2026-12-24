"use client";

import { useState } from "react";
import { site, videos } from "@/lib/data";

export default function Videos() {
  const [order, setOrder] = useState(videos);
  const [playing, setPlaying] = useState(false);
  const [main, ...rest] = order;

  // The picked video trades places with the one in the big player.
  const play = (at: number) => {
    setOrder((all) => all.map((video, n) => (n === 0 ? all[at] : n === at ? all[0] : video)));
    setPlaying(true);
  };
  const picture = (video: (typeof videos)[number]) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/videos/${video.id}.jpg`} alt="" width={1120} height={630} loading="lazy" />
  );

  return (
    <section className="videos" id="videos" aria-labelledby="videos-title">
      <div className="wrap">
        <div className="videos-head">
          <h2 className="title" id="videos-title">I explain how it all works on McaupyGrinds</h2>
          <p>
            <a className="subscribe" href={`${site.links.youtubeGrinds}?sub_confirmation=1`} target="_blank" rel="noreferrer">Subscribe on YouTube</a>
            <a className="follow" href={site.links.instagram} target="_blank" rel="noreferrer">Follow on Instagram</a>
          </p>
        </div>
        <div className="video-wall">
          <div className="video-main">
            {playing ? (
              // YouTube loads only after someone presses play.
              <iframe
                key={main.id}
                src={`https://www.youtube-nocookie.com/embed/${main.id}?autoplay=1&rel=0`}
                title={main.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${main.title}`}>
                {picture(main)}
                <svg viewBox="0 0 100 100" aria-hidden><circle cx="50" cy="50" r="50" /><path d="M40 30v40l33-20z" /></svg>
              </button>
            )}
          </div>
          {rest.map((video, at) => (
            <button key={at} type="button" title={video.title} aria-label={`Play: ${video.title}`} onClick={() => play(at + 1)}>
              {picture(video)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
