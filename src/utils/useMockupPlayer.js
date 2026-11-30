import { useEffect, useRef, useState } from "react";

const DEFAULT_VOLUME = 50;
const POLL_MS = 100;

// State and controls for a looping <video> that starts muted (browsers block
// autoplay with sound). Attach `videoRef` to the element.
export function useMockupPlayer() {
  const videoRef = useRef(null);
  const scrubbingRef = useRef(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    video.volume = DEFAULT_VOLUME / 100;

    // `timeupdate` only fires ~4x per second, too choppy for the playhead
    const poll = setInterval(() => {
      if (video.duration) setDuration(video.duration);
      if (!scrubbingRef.current) setTime(video.currentTime);
    }, POLL_MS);

    return () => clearInterval(poll);
  }, []);

  const play = () => {
    // Rejects if the browser blocks playback; the next click tries again
    videoRef.current.play().catch(() => {});
  };

  const applySound = (nextMuted, nextVolume) => {
    setMuted(nextMuted);
    setVolume(nextVolume);
    videoRef.current.muted = nextMuted;
    videoRef.current.volume = nextVolume / 100;
    play();
  };

  return {
    videoRef,
    muted,
    volume,
    time,
    duration,
    // Unmuting at zero volume would stay silent, so bring the volume back too
    toggleMute: () => applySound(!muted, muted && volume === 0 ? DEFAULT_VOLUME : volume),
    changeVolume: (level) => applySound(level === 0, level),
    scrub: (seconds) => {
      scrubbingRef.current = true;
      videoRef.current.pause();
      videoRef.current.currentTime = seconds;
      setTime(seconds);
    },
    endScrub: () => {
      if (!scrubbingRef.current) return;
      scrubbingRef.current = false;
      play();
    }
  };
}
