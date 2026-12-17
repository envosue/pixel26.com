'use client';
import { useEffect, useRef } from 'react';

// Fires /api/track once on page open, then on YouTube IFrame API progress
// milestones (25/50/75/100%) once a video is embedded. Booking itself is
// already tracked by the existing GHL calendar workflow — this only covers
// "opened" and "watched", the two statuses GHL doesn't see on its own.
export default function VideoTracker({ slug }) {
  const sentMilestones = useRef(new Set());

  useEffect(() => {
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, event: 'opened' }),
    }).catch(() => {});
  }, [slug]);

  useEffect(() => {
    const iframe = document.getElementById('lead-video');
    if (!iframe) return; // no video yet for this lead

    let player;
    let pollId;

    function send(event) {
      if (sentMilestones.current.has(event)) return;
      sentMilestones.current.add(event);
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, event }),
      }).catch(() => {});
    }

    function onReady() {
      send('watch_started');
      pollId = setInterval(() => {
        if (!player?.getDuration) return;
        const duration = player.getDuration();
        const current = player.getCurrentTime();
        if (!duration) return;
        const pct = (current / duration) * 100;
        if (pct >= 25) send('watched_25');
        if (pct >= 50) send('watched_50');
        if (pct >= 90) send('watched_complete');
      }, 3000);
    }

    function initPlayer() {
      player = new window.YT.Player('lead-video', {
        events: {
          onReady,
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.PLAYING) send('watch_started');
          },
        },
      });
    }

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => clearInterval(pollId);
  }, [slug]);

  return null;
}
