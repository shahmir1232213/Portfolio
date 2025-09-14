import React from 'react';
import './VideoComponent.css';

function VideoComponent({ myVideo }) {
  console.log("myVideo: ", myVideo);
  
  return (
    <div className="videoDiv">
      <video 
        className="video-element" 
        controls 
        playsInline 
        muted
        poster={myVideo.poster} // Add poster attribute here
      >
        <source src={myVideo.src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>       
    </div>
  );
}

export default VideoComponent;