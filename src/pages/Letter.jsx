import React, { useRef, useState } from 'react'
import { Link } from 'react-router'
const Letter = () => {
    const lettersData = [
        {
            id: 1,
            name: "Rakib",
            msg: "Happy Birthday, Vuski Sumon! Here's to another year of questionable decisions 😂",
        },
        {
            id: 2,
            name: "Rakib",
            msg: "Another year older, still single, and still my favorite bro. Keep winning! 🤣",
        },
        {
            id: 3,
            name: "Rakib",
            msg: "Wishing you happiness, success, money, and unlimited peace this year! 🎉",
        },
        {
            id: 4,
            name: "Rakib",
            msg: "Your future has better surprises ahead—hopefully better choices too! 😂",
        },
        {
            id: 5,
            name: "Rakib",
            msg: "Relationships may come and go, but birthday treats are forever. 🍗",
        },
        {
            id: 6,
            name: "Rakib",
            msg: "Heal your heart, prepare the party, and keep smiling, bro! 🎂",
        },
        {
            id: 7,
            name: "Rakib",
            msg: "May this new chapter bring you plenty of laughs and good memories. Happy Birthday! 🎉",
        },
        {
            id: 8,
            name: "Rakib",
            msg: "Stay strong, stay happy, and don't forget the birthday treats! 😂",
        },
    ];
    const [openEnvelope, setOpenEnvelope] = useState(false);
    const [letters, setLetters] = useState(lettersData);
    const [zIndexCounter, setZIndexCounter] = useState(10);
    const lettersContainerRef = useRef(null);
    // Drag logic
    const handleMouseDown = (e) => {
        const isTouch = e.type === "touchstart";
        const startEvent = isTouch ? e.touches[0] : e;

        if (startEvent.target.tagName === "BUTTON") return;

        const letterEl = e.currentTarget;

        const rect = letterEl.getBoundingClientRect();

        const offsetX = startEvent.clientX - rect.left;
        const offsetY = startEvent.clientY - rect.top;

        const startLeft = rect.left + window.scrollX;
        const startTop = rect.top + window.scrollY;

        letterEl.style.transform = "none";
        letterEl.classList.remove("-translate-x-1/2");
        letterEl.classList.remove("-translate-y-1/2");

        letterEl.style.position = "absolute";
        letterEl.style.left = `${startLeft}px`;
        letterEl.style.top = `${startTop}px`;
        letterEl.style.margin = 0;
        letterEl.style.zIndex = zIndexCounter + 1;
        setZIndexCounter((current) => current + 1);

        const moveAt = (posX, posY) => {
            letterEl.style.left = `${posX - offsetX}px`;
            letterEl.style.top = `${posY - offsetY}px`;
        };

        const onMouseMove = (moveEvent) => {
            const ev = isTouch ? moveEvent.touches[0] : moveEvent;
            moveAt(ev.clientX, ev.clientY);
        };

        const onMouseUp = () => {
            if (isTouch) {
                document.removeEventListener("touchmove", onMouseMove);
                document.removeEventListener("touchend", onMouseUp);
            } else {
                document.removeEventListener("mousemove", onMouseMove);
                document.removeEventListener("mouseup", onMouseUp);
            }
        };

        if (isTouch) {
            document.addEventListener("touchmove", onMouseMove);
            document.addEventListener("touchend", onMouseUp);
        } else {
            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
        }
    };


    const handleCloseLetter = (id) => {
        setLetters((prev) => prev.filter((l) => l.id !== id));
    };


    return (
        <main className='munna h-screen w-full overflow-hidden birthday-notes'>
            <Link to="/" className="letter-back-button">
                <span aria-hidden="true">←</span> Back Home
            </Link>
            <section className="munna cssletter z-10">
                <div className={`envelope ${openEnvelope ? "active" : ""}`}>
                    <button
                        className="munna heart"
                        id="openEnvelope"
                        aria-label="Open Envelope"
                        onClick={() => setOpenEnvelope(true)}
                    >
                        <span className="munna heart-text">Open</span>
                    </button>
                    <div className="munna envelope-flap text-black relative">
                        <div className='munna absolute left-1/2 top-[20%] -translate-x-1/2 flex items-center justify-center flex-col md:gap-y-2'>
                            <span className='munna font-sriracha md:text-2xl text-lg'>Birthday Notes</span>
                            <span className='munna font-dancingScript md:text-3xl text-xl'>For Vuski Sumon</span>
                        </div>
                    </div>
                    <div className="munna envelope-folds">
                        <div className="munna envelope-left"></div>
                        <div className="munna envelope-right"></div>
                        <div className="munna envelope-bottom"></div>
                    </div>
                </div>

                <div className="munna letters" ref={lettersContainerRef}>
                    {letters.map((letter) => (
                        <blockquote
                            key={letter.id}
                            className="munna letter center -translate-x-1/2 -translate-y-1/2"
                            id={letter.id}
                            tabIndex={0}
                            style={{
                                position: 'absolute',
                                top: window.innerWidth < 768 ? '53%' : '50%',
                                left: window.innerWidth < 768 ? '50%' : '50%',
                                transform: 'translate(-50%, -50%)',
                            }}

                            onMouseDown={handleMouseDown}
                            onTouchStart={handleMouseDown}
                        >
                            <button
                                className="munna closeLetter"
                                title={`Close ${letter.name}'s letter`}
                                onClick={() => handleCloseLetter(letter.id)}
                            >
                                Close {letter.name}'s letter
                            </button>
                            <p>{letter.msg}</p>
                            <cite>{letter.name}</cite>
                        </blockquote>
                    ))}
                </div>
            </section>


            {/* ------------------ Birthday stars */}
            <div className="munna birthday-star absolute top-[20%] md:left-20 left-6" aria-hidden="true">
                ★
            </div>
            <div className="munna birthday-star birthday-star--second absolute bottom-[10%] md:right-20 right-6" aria-hidden="true">
                ★
            </div>
            {/* ------------------ Falling party confetti */}
            <div className="munna snowflakes z-0">
                {["#f4b942", "#38bdf8", "#f97316", "#ffffff", "#60a5fa", "#facc15", "#22d3ee", "#fb923c", "#e0f2fe", "#fbbf24"].map((color, i) => (
                    <div key={i} className="munna snowflake">
                        <span className="confetti-piece" style={{ backgroundColor: color }} />
                    </div>
                ))}
            </div>
        </main>
    )
}

export default Letter