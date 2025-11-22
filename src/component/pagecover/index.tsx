import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, BookOpen, Pause, Play } from "lucide-react";

const books = [
    {
        id: 1,
        title: "The Silent Forest",
        shortDesc:
            "A mystery novel set deep inside an ancient forest where secrets whisper through the trees...",
        image: "/images/book1.png",
    },
    {
        id: 2,
        title: "Journey Beyond Stars",
        shortDesc:
            "A sci-fi adventure through galaxies and time, exploring the infinite possibilities of the cosmos...",
        image: "/images/book2.png",
    },
    {
        id: 3,
        title: "Mindset Mastery",
        shortDesc:
            "A comprehensive guide to building lasting habits and reshaping your mindset for success...",
        image: "/images/book3.png",
    },
];

// Typewriter component using Framer Motion style animation
function TypeWriter({ text, delay = 0, speed = 50, className, style }) {
    const [displayText, setDisplayText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        setDisplayText("");
        setCurrentIndex(0);

        const startTimeout = setTimeout(() => {
            const interval = setInterval(() => {
                setCurrentIndex((prev) => {
                    if (prev < text.length - 1) {
                        return prev + 1;
                    } else {
                        clearInterval(interval);
                        return prev;
                    }
                });
            }, speed);

            return () => clearInterval(interval);
        }, delay);

        return () => clearTimeout(startTimeout);
    }, [text, delay, speed]);

    useEffect(() => {
        setDisplayText(text.substring(0, currentIndex + 1));
    }, [currentIndex, text]);

    return (
        <span className={className} style={style}>
            {displayText}
            {currentIndex < text.length - 1 && <span className="animate-pulse">|</span>}
        </span>
    );
}

export default function BookSlider() {
    const [index, setIndex] = useState(0);
    const [animating, setAnimating] = useState(false);
    const [direction, setDirection] = useState("next");
    const [isPlaying, setIsPlaying] = useState(true);
    const [progress, setProgress] = useState(0);

    const AUTO_PLAY_INTERVAL = 5000;
    const book = books[index];

    // Auto-play functionality
    useEffect(() => {
        if (!isPlaying) {
            setProgress(0);
            return;
        }

        const progressInterval = setInterval(() => {
            setProgress((p) => {
                const increment = 100 / (AUTO_PLAY_INTERVAL / 16);
                return p >= 100 ? 100 : p + increment;
            });
        }, 16);

        const autoPlayInterval = setInterval(() => {
            next();
        }, AUTO_PLAY_INTERVAL);

        return () => {
            clearInterval(progressInterval);
            clearInterval(autoPlayInterval);
        };
    }, [index, isPlaying]);

    const animate = (update) => {
        setAnimating(true);
        setTimeout(() => {
            update();
            setAnimating(false);
        }, 600);
    };

    const next = () => {
        if (animating) return;
        setDirection("next");
        setProgress(0);
        animate(() => setIndex((i) => (i + 1) % books.length));
    };

    const prev = () => {
        if (animating) return;
        setDirection("prev");
        setProgress(0);
        animate(() => setIndex((i) => (i - 1 + books.length) % books.length));
    };

    const goToSlide = (i) => {
        if (i !== index && !animating) {
            setDirection(i > index ? "next" : "prev");
            setProgress(0);
            animate(() => setIndex(i));
        }
    };

    return (
        <div
            className="relative w-full min-h-screen flex items-center justify-center px-6 py-12 overflow-hidden"
            style={{ backgroundColor: "#f1f2f1" }}
        >
            {/* Animated background elements */}
            <div
                className="absolute top-20 left-20 w-64 h-64 rounded-full blur-3xl opacity-20 animate-pulse"
                style={{ backgroundColor: "#bfa17a", animationDuration: "4s" }}
            />
            <div
                className="absolute bottom-20 right-20 w-80 h-80 rounded-full blur-3xl opacity-15 animate-pulse"
                style={{ backgroundColor: "#8ba69b", animationDuration: "5s" }}
            />

            <div className="w-full max-w-7xl relative z-10">
                {/* Navigation Buttons */}
                <button
                    onClick={prev}
                    disabled={animating}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 
                    p-4 rounded-full shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl 
                    disabled:opacity-50 disabled:cursor-not-allowed z-20 group"
                    style={{ backgroundColor: "#e1e3e2" }}
                    aria-label="Previous book"
                >
                    <ChevronLeft
                        size={28}
                        style={{ color: "#4e6e81" }}
                        className="group-hover:-translate-x-1 transition-transform duration-300"
                    />
                </button>

                <button
                    onClick={next}
                    disabled={animating}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16
                    p-4 rounded-full shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl 
                    disabled:opacity-50 disabled:cursor-not-allowed z-20 group"
                    style={{ backgroundColor: "#e1e3e2" }}
                    aria-label="Next book"
                >
                    <ChevronRight
                        size={28}
                        style={{ color: "#4e6e81" }}
                        className="group-hover:translate-x-1 transition-transform duration-300"
                    />
                </button>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Text Content */}
                    <div
                        className={`
                            order-2 lg:order-1 space-y-6 transition-all duration-700 ease-out
                        `}
                    >
                        <div className="flex items-center gap-3">
                            <BookOpen
                                size={32}
                                style={{ color: "#bfa17a" }}
                            />
                            <span
                                className="text-sm font-semibold uppercase tracking-wider"
                                style={{ color: "#4e6e81" }}
                            >
                                Featured Book
                            </span>
                        </div>

                        <h2
                            className={`text-4xl lg:text-6xl font-bold leading-tight  ${animating
                                ? direction === "next"
                                    ? "opacity-0"
                                    : "opacity-0"
                                : "opacity-100 translate-x-0 blur-0"
                                }`}
                            style={{ color: "#231123" }}
                        >
                            <TypeWriter
                                key={`title-${index}`}
                                text={book.title}
                                speed={80}
                                delay={200}
                            />
                        </h2>

                        <div
                            className="h-1 rounded-full transition-all duration-1000"
                            style={{
                                backgroundColor: "#bfa17a",
                                width: animating ? "0px" : "96px"
                            }}
                        />

                        <p
                            className={`text-lg lg:text-xl leading-relaxed min-h-[100px] ${animating
                                ? direction === "next"
                                    ? "opacity-0"
                                    : "opacity-0"
                                : "opacity-100 translate-x-0 blur-0"
                                }`}
                            style={{ color: "#4e6e81" }}
                        >
                            <TypeWriter
                                key={`desc-${index}`}
                                text={book.shortDesc}
                                speed={25}
                                delay={700}
                            />
                        </p>

                        <button
                            className="group flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-lg 
                               hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                            style={{ backgroundColor: "#4e6e81", color: "#e1e3e2" }}
                        >
                            <span>Discover More</span>
                            <ChevronRight
                                size={20}
                                className="group-hover:translate-x-1 transition-transform duration-300"
                            />
                        </button>
                    </div>

                    {/* Book Image */}
                    <div className="order-1 lg:order-2 relative flex flex-col items-center">
                        <div
                            className={`
                                relative transition-all duration-700 ease-out
                                ${direction === "next"
                                    ? animating
                                        ? "translate-x-2 opacity-0  scale-75"
                                        : "translate-x-0 opacity-100  scale-100"
                                    : animating
                                        ? "-translate-x-2 opacity-0  scale-75"
                                        : "translate-x-0 opacity-100  scale-100"
                                }
                            `}
                        >
                            <div
                                className="absolute -inset-6 rounded-2xl blur-3xl opacity-40 animate-pulse"
                                style={{ backgroundColor: "#bfa17a", animationDuration: "3s" }}
                            />
                            <img
                                src={book.image}
                                alt={book.title}
                                className="relative w-48 sm:w-56 md:w-64 lg:w-72 
                                           h-64 sm:h-72 md:h-80 lg:h-96 
                                           object-cover rounded-2xl shadow-2xl
                                           transition-transform duration-300 hover:scale-105"
                                style={{
                                    border: "4px solid",
                                    borderColor: "#e1e3e2",
                                }}
                            />
                        </div>

                        <img
                            src="/assets/tablebg.png"
                            className="w-80 sm:w-96 md:w-full max-w-lg opacity-70 -mt-8"
                            alt=""
                        />
                    </div>
                </div>

                {/* Progress Bar & Controls */}
                <div className="flex flex-col items-center gap-6 mt-16">
                    {/* Pagination Dots */}
                    <div className="flex gap-4">
                        {books.map((b, i) => (
                            <button
                                key={i}
                                onClick={() => goToSlide(i)}
                                disabled={animating}
                                className={`
                                    relative overflow-hidden rounded-full transition-all duration-500 
                                    hover:scale-125 disabled:cursor-not-allowed group
                                    ${i === index ? "w-16 h-4 shadow-lg" : "w-4 h-4 hover:w-8"}
                                `}
                                style={{
                                    backgroundColor: i === index ? "#4e6e81" : "#8ba69b",
                                }}
                                aria-label={`Go to ${b.title}`}
                            >
                                {/* Progress fill for active dot */}
                                {i === index && (
                                    <div
                                        className="absolute inset-0 transition-all duration-75 ease-linear"
                                        style={{
                                            backgroundColor: "#bfa17a",
                                            width: isPlaying ? `${progress}%` : "0%",
                                            boxShadow: isPlaying ? "0 0 10px rgba(191, 161, 122, 0.6)" : "none",
                                        }}
                                    />
                                )}

                                {/* Hover tooltip */}
                                <span
                                    className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs font-medium 
                                    rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 
                                    whitespace-nowrap pointer-events-none group-hover:-translate-y-1 shadow-lg"
                                    style={{
                                        backgroundColor: "#231123",
                                        color: "#e1e3e2",
                                    }}
                                >
                                    {b.title}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}