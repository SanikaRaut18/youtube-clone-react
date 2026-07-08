import React from "react";
import { useNavigate } from "react-router-dom";
import Style from "../css/VideoCard.module.css";


const VideoCard = ({ video }) => {

  const navigate = useNavigate();


  // Handles both search API and popular API
  const videoId = video?.id?.videoId || video?.id;


  function openVideo(){

    console.log("Video ID:", videoId);

    navigate(`/watch/${videoId}`);

  }



  return (

    <div 
      className={Style.card}
      onClick={openVideo}
    >

      <img
        src={video.snippet.thumbnails.medium.url}
        alt={video.snippet.title}
      />


      <h3>
        {video.snippet.title}
      </h3>


      <p>
        {video.snippet.channelTitle}
      </p>


    </div>

  );

};


export default VideoCard;