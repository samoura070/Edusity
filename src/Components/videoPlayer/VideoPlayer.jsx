import "./videoPlayer.css";
import video from "../../assets/college-video.mp4";
import { useRef } from "react";

function VideoPlayer({ setPlay, play }) {
  const player = useRef(null);
  return (
    <div
      className={`video-player ${!play && "hide"} `}
      ref={player}
      onClick={(e) => {
        if (e.target === player.current) {
          setPlay(false);
        }
      }}
    >
      <video src={video} autoPlay muted controls></video>
    </div>
  );
}

export default VideoPlayer;
