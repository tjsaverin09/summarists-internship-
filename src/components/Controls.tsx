import { useState } from "react";
import {
  BsFillPauseFill,
  BsFillPlayFill,
} from "react-icons/bs";
import { RiForward10Fill, RiReplay10Line } from "react-icons/ri";

type ControlsProps = {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export default function Controls({ isPlaying, onTogglePlay }: ControlsProps) {
  return(
    <button onClick={onTogglePlay}>
      {isPlaying ? "Pause" : "Play"}
    </button>
  );
}

//<div className="audio-controls__wrapper">
//      <div className="audio__controls">
//      <button className="audio__controls--btn">
//        <RiReplay10Line />
//      </button>
//      <button className="audio__controls--btn audio__controls--btn-play">
//        <BsFillPlayFill />
 //     </button>
  //    <button className="audio__controls--btn">
    //    <RiForward10Fill />
      //</button>
      //</div>
   // </div> 