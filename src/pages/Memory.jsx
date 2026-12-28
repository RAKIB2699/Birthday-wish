import React, { useState } from 'react'
import { Link } from 'react-router'
import birthdayPhoto from '../assets/photo_2026-12-29_00-00-22.jpg'
import beachAtNight from '../assets/memory/photo_2026-12-29_00-38-27.jpg'
import cyclingCrew from '../assets/memory/photo_2026-12-29_00-38-30.jpg'
import beachCrew from '../assets/memory/photo_2026-12-29_00-38-45.jpg'
import seasideFriends from '../assets/memory/photo_2026-12-29_00-38-49.jpg'
import groupRide from '../assets/memory/photo_2026-12-29_00-38-53.jpg'
import '../Memory.css'

const groupPhotos = [
    { src: beachAtNight, alt: 'Friends together by the ocean at night', caption: 'By the waves, after dark' },
    { src: cyclingCrew, alt: 'Friends riding bicycles along the coast', caption: 'A ride with the crew' },
    { src: beachCrew, alt: 'Friends spread out along the rocky shoreline', caption: 'A little space, a lot of stories' },
    { src: seasideFriends, alt: 'Four friends facing the sea together', caption: 'Salt air, good company' },
    { src: groupRide, alt: 'Friends taking a selfie during a ride together', caption: 'All aboard, all together' },
]

const moments = [
    {
        number: '01',
        label: 'THE BIRTHDAY LOOK',
        title: 'Main character energy',
        text: 'Blue hat, big smile, and a whole new year to make your own.',
    },
    {
        number: '02',
        label: 'THE WISH',
        title: 'More wins, more peace',
        text: 'Here is to happiness, success, money, and all the good surprises ahead.',
    },
    {
        number: '03',
        label: 'THE RULE',
        title: 'Birthday treats are forever',
        text: 'Make room for good food, big laughs, and one more slice of cake.',
    },
]

const Memory = () => {
    const [pageIndex, setPageIndex] = useState(0)
    const [turnDirection, setTurnDirection] = useState('next')
    const leftPhoto = groupPhotos[pageIndex]
    const rightPhoto = groupPhotos[pageIndex + 1]

    const turnPages = (direction) => {
        const nextIndex = pageIndex + (direction === 'next' ? 2 : -2)
        if (nextIndex < 0 || nextIndex >= groupPhotos.length) return

        setTurnDirection(direction)
        setPageIndex(nextIndex)
    }

    return (
        <main className="memory-page">
            <div className="memory-orbit memory-orbit--one" aria-hidden="true" />
            <div className="memory-orbit memory-orbit--two" aria-hidden="true" />

            <div className="memory-content">
            <header className="memory-topbar">
                <Link to="/" className="memory-home">← HOME</Link>
                <span className="memory-edition">VUSKI SUMON <i /> 31 DEC</span>
                <Link to="/letter" className="memory-notes-link">BIRTHDAY NOTES ↗</Link>
            </header>

            <section className="memory-hero">
                <div className="memory-intro">
                    <p className="memory-kicker"><span /> A LITTLE TIME CAPSULE</p>
                    <h1>One day.<br /><em>A lifetime of stories.</em></h1>
                    <p className="memory-description">
                        A birthday snapshot for Vuski Sumon, saved for the laughs, the new chapter,
                        and all the good things still ahead.
                    </p>
                    <div className="memory-date">
                        <span className="memory-date-star" aria-hidden="true">✦</span>
                        <div>
                            <span>THE DAY TO CELEBRATE</span>
                            <strong>December 31</strong>
                        </div>
                    </div>
                </div>

                <figure className="memory-photo-card">
                    <div className="memory-photo-frame memory-photo-frame--portrait">
                        <img src={birthdayPhoto} alt="Vuski Sumon celebrating in a blue birthday hat" />
                        <span className="memory-photo-sparkle memory-photo-sparkle--one" aria-hidden="true">✦</span>
                        <span className="memory-photo-sparkle memory-photo-sparkle--two" aria-hidden="true">✧</span>
                    </div>
                    <figcaption>
                        <span>THE BIRTHDAY BOY</span>
                        <strong>Vuski, in his element.</strong>
                        <span className="memory-caption-mark" aria-hidden="true">31</span>
                    </figcaption>
                </figure>
            </section>

            <section className="memory-gallery" aria-labelledby="memory-gallery-title">
                <div className="memory-section-heading">
                    <div>
                        <p className="memory-kicker"><span /> THE GROUP PHOTO ALBUM</p>
                        <h2 id="memory-gallery-title">Our kind of memories.</h2>
                    </div>
                    <p className="memory-gallery-note">Different days. Same people to laugh with.</p>
                </div>
                <div className="memory-book-wrap">
                    <div className="memory-book">
                        <div
                            className={`memory-book-spread memory-book-spread--${turnDirection}`}
                            key={pageIndex}
                            role="group"
                            aria-roledescription="photo book spread"
                            aria-label={`Photos ${pageIndex + 1}${rightPhoto ? ` and ${pageIndex + 2}` : ''} of ${groupPhotos.length}`}
                        >
                            <figure className="memory-book-page memory-book-page--left">
                                <div className="memory-book-image">
                                    <img src={leftPhoto.src} alt={leftPhoto.alt} />
                                </div>
                                <figcaption>{leftPhoto.caption}</figcaption>
                                <span className="memory-book-page-number">{String(pageIndex + 1).padStart(2, '0')}</span>
                            </figure>
                            {rightPhoto ? (
                                <figure className="memory-book-page memory-book-page--right">
                                    <div className="memory-book-image">
                                        <img src={rightPhoto.src} alt={rightPhoto.alt} />
                                    </div>
                                    <figcaption>{rightPhoto.caption}</figcaption>
                                    <span className="memory-book-page-number">{String(pageIndex + 2).padStart(2, '0')}</span>
                                </figure>
                            ) : (
                                <div className="memory-book-page memory-book-note-page">
                                    <span className="memory-note-star" aria-hidden="true">✦</span>
                                    <p>More laughs.<br />More stories.<br /><em>More adventures together.</em></p>
                                    <span className="memory-book-page-number">THE END?</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <nav className="memory-book-controls" aria-label="Photo book navigation">
                        <button type="button" onClick={() => turnPages('previous')} disabled={pageIndex === 0}>
                            <span aria-hidden="true">←</span> Previous
                        </button>
                        <span aria-live="polite">
                            {String(pageIndex + 1).padStart(2, '0')}–{String(Math.min(pageIndex + 2, groupPhotos.length)).padStart(2, '0')}
                            <span className="memory-page-total"> / {String(groupPhotos.length).padStart(2, '0')}</span>
                        </span>
                        <button type="button" onClick={() => turnPages('next')} disabled={pageIndex + 2 >= groupPhotos.length}>
                            Next <span aria-hidden="true">→</span>
                        </button>
                    </nav>
                </div>
            </section>

            <section className="memory-moments" aria-labelledby="memory-moments-title">
                <div className="memory-section-heading">
                    <p className="memory-kicker"><span /> SNAPSHOTS & WISHES</p>
                    <h2 id="memory-moments-title">Keep the good bits.</h2>
                </div>
                <div className="memory-card-grid">
                    {moments.map((moment) => (
                        <article className="memory-card" key={moment.number}>
                            <div className="memory-card-content">
                                <div className="memory-card-top">
                                    <span>{moment.label}</span>
                                    <span>{moment.number}</span>
                                </div>
                                <h3>{moment.title}</h3>
                                <p>{moment.text}</p>
                                <span className="memory-card-star" aria-hidden="true">✦</span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <footer className="memory-footer">
                <span>MADE FOR THE MOMENTS THAT MATTER</span>
                <Link to="/letter">Open Rakib’s birthday notes <span aria-hidden="true">↗</span></Link>
            </footer>
            </div>
        </main>
    )
}

export default Memory
