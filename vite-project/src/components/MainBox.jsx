import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Style from "../css/MainBox.module.css";

const MainBox = () => {

  const [videos, setVideos] = useState([]);

  const navigate = useNavigate();


  useEffect(() => {
    apiData();
  }, []);


  async function apiData() {

    try {

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&maxResults=12&regionCode=IN&key=${
          import.meta.env.VITE_YOUTUBE_API_KEY
        }`
      );


      const data = await response.json();


      console.log(data.items);

      setVideos(data.items || []);


    } catch (err) {

      console.log(err);

    }

  }



  return (

    <div className={Style.main}>


      <div className={Style.videoGrid}>


        {videos.map((video)=>(


          <div

          className={Style.card}

          key={video.id}

          onClick={()=>{

            console.log("Opening:",video.id);

            navigate(`/watch/${video.id}`);

          }}

          >


            <img

            className={Style.thumbnail}

            src={video.snippet.thumbnails.high.url}

            alt={video.snippet.title}

            />



            <div className={Style.info}>


              <img

              className={Style.channel}

              src="https://yt3.googleusercontent.com/ytc-placeholder=s88-c-k-c0x00ffffff-no-rj"

              alt=""

              />


              <div>


                <h3>
                  {video.snippet.title}
                </h3>


                <p>
                  {video.snippet.channelTitle}
                </p>


                <span>

                {Number(video.statistics.viewCount).toLocaleString()} views

                </span>


              </div>


            </div>


          </div>


        ))}


      </div>


    </div>

  );

};


export default MainBox;