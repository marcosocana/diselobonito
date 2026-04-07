'use client';

import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function MusicPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  function togglePlayback() {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
      return;
    }

    audioRef.current.play().catch(() => {
      setPlaying(false);
    });
    setPlaying(true);
  }

  return (
    <div className="flex items-center gap-3">
      <audio ref={audioRef} src={src} preload="none" onEnded={() => setPlaying(false)} />
      <Button type="button" variant="luxe" onClick={togglePlayback} className="gap-2">
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        {playing ? 'Pausar música' : 'Activar música'}
      </Button>
      <span className="text-sm text-[#6f5856]">Acompaña la experiencia con su canción favorita.</span>
    </div>
  );
}
