import React from "react";
import { useParams } from "react-router-dom";

const PlayVideo = () => {

  const { id } = useParams();


  return (
    <div>

      <iframe

        width="1060"

        height="505"

        src={`https://www.youtube.com/embed/${id}`}

        title="YouTube video player"

        frameBorder="0"

        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"

        referrerPolicy="strict-origin-when-cross-origin"

        allowFullScreen

      ></iframe>


    </div>
  );
};


export default PlayVideo;