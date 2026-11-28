import { useState } from "react";
import ArrowRight from "../assets/arrow-right.svg"
import ArrowLeft from "../assets/arrow-left.svg"
function Gallery({ images = [], width, height, radius}) {
const [currentIndex, setCurrentIndex] = useState(0);

if(!images.length) return null;

const nextSlide = () => {
    if(currentIndex < images.length - 1) {
        setCurrentIndex(currentIndex + 1);
    }
};

const prevSlide = () => {
    if(currentIndex > 0){
        setCurrentIndex(currentIndex - 1);
    }
};

return(
    <div className={`relative overflow-hidden${radius}`} style={{width, height}}>
        <img
        src={images[currentIndex].src}
        alt="Slide"
        className="w-full h-full object cover"
        />
        <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-4 bg-black/50 text-white w-10 h-10
        flex items-center justify-center rounded-full hover:bg-black/70 transition"
        >
            <img src={ArrowLeft} alt="" />
        </button>

        <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white w-10 h-10
        flex items-center justify-center rounded-full hover:bg-black/70 transition"
        >
            <img src={ArrowRight} alt="" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) =>(
            <span key={index}
            className={`w-2 h-2 rounded-full transition ${index === currentIndex ? "bg-white" : "bg-white/50"}`} />
        ))}
        </div>
    </div>
);
}
export default Gallery;