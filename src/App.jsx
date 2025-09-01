import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  // currentIndex & maxIndex
  const [vals, setvals] = useState({
    currentIndex: 1,
    maxIndex: 650,
  });

  const imgObject = useRef([]);
  const imagesLoaded = useRef(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    preloadimages();
  });

  // preloadimages
  const preloadimages = () => {
    for (let i = 0; i <= vals.maxIndex; i++) {
      const imageUrl = `./images/${i.toString().padStart(3, "0")}.jpg`;
      const img = new Image();
      img.src = imageUrl;
      img.onload = () => {
        imagesLoaded.current++;
        if (imagesLoaded.current) {
          loadImages(vals.currentIndex);
        }
      };
      imgObject.current.push(img);
    }
  };

  const loadImages = (index) => {
    if (index >= 0 && index <= vals.maxIndex) {
      const img = imgObject.current[index];
      const canvas = canvasRef.current;
      if (canvas && img) {
        let ctx = canvas.getContext("2d");
        if (ctx) {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
          const scaleX = canvas.width / img.width;
          const scaleY = canvas.height / img.height;
          const scale = Math.max(scaleX, scaleY);
          const newWidth = img.width * scale;
          const newHeight = img.height * scale;
          const offsetX = (canvas.width - newWidth) / 2;
          const offsetY = (canvas.height - newHeight) / 2;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);
          setvals((prevVals) => ({
            ...prevVals,
            currentIndex: index,
          }));
        }
      }
    }
  };

  const parentDivRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: parentDivRef.current,
        start: "top top",
        scrub: 2,
        end: "bottom bottom",
      },
    });
    tl.to(vals, {
      currentIndex: vals.maxIndex,
      onUpdate: ()=>{
        loadImages(Math.floor(vals.currentIndex));
      }
    });
  });

  return (
    <div className="w-full bg-zinc-900">
      <div ref={parentDivRef} className="w-full h-[400vh]">
        <div className="w-full h-52 sticky left-0 top-0">
          <canvas ref={canvasRef} className="w-full h-screen"></canvas>
        </div>
      </div>
    </div>
  );
};

export default App;
