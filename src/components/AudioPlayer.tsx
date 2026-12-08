"use client";

import { useEffect, useState } from "react";
import Controls from "@/src/components/Controls";


type AudioPlayerProps = {
  title?: string;
  summary?: string;
  author?: string;
  text?: string;
};

export default function AudioPlayer({
  title,
  summary,
  author,
  text,
}: AudioPlayerProps ) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      if("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);


  const handleTogglePlay = () => {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(
      `${title}. By ${author}. ${text}`
    );

    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };


  return (
    <div className="audio-player">
     <h2>{title}</h2>
     <p>{summary}</p>

    <Controls
      isPlaying={isPlaying}
      onTogglePlay={handleTogglePlay}
      />     
    </div>
  );
}
