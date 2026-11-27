export default function Post15({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>The 10 Types of Game Developers</h1>

            <p className="post-date">
                Published:{' '}
                <time dateTime={meta.published}>
                    {new Date(meta.published).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                    })}
                </time>
            </p>

            <p>
                Every game developer has their own way of creating and expressing ideas.
                Some are dreamers with endless imagination, while others are perfectionists
                who polish every detail. Whether you’re coding deep systems, painting
                worlds, or documenting your journey online, each type brings something
                special to the craft of game development. Let’s explore ten distinct
                types of developers you’ll find in the game dev world.
            </p>

            <h2>1. The Visionary</h2>
            <h3>Creative Dreamers with Big Ideas</h3>
            <ul>
                <li><strong>Strengths:</strong> Push the boundaries of creativity and innovation, inspire others to think outside the box and aim high.</li>
                <li><strong>Weaknesses:</strong> Scope often too large to complete without a large team, first projects tend to be massive MMOs or open-world RPGs.</li>
            </ul>

            <h2>2. The Perfectionist</h2>
            <h3>Seek Flawless and Professional Quality</h3>
            <ul>
                <li><strong>Strengths:</strong> Create visually stunning and highly polished games, set high standards for the entire team.</li>
                <li><strong>Weaknesses:</strong> Risk sacrificing fun or originality, sometimes produce soulless but beautiful games.</li>
            </ul>

            <h2>3. The Prototyper</h2>
            <h3>Constant Innovators and Experimenters</h3>
            <ul>
                <li><strong>Strengths:</strong> Skilled at rapid testing and creating playable prototypes, generate unique concepts weekly.</li>
                <li><strong>Weaknesses:</strong> Struggle to finish projects, often leave many half-done games.</li>
            </ul>

            <h2>4. The Jack of All Trades</h2>
            <h3>Versatile Solo Developers</h3>
            <ul>
                <li><strong>Strengths:</strong> Handle coding, art, music, and marketing alone, embody indie spirit.</li>
                <li><strong>Weaknesses:</strong> Difficulty accepting help, risk burnout or underpolished projects.</li>
            </ul>

            <h2>5. The Programmer</h2>
            <h3>Technical Wizards of Development</h3>
            <ul>
                <li><strong>Strengths:</strong> Implement complex systems with ease, optimize efficiently.</li>
                <li><strong>Weaknesses:</strong> Add unnecessary features, risk overcomplicating games.</li>
            </ul>

            <h2>6. The Designer</h2>
            <h3>Planning and System Architects</h3>
            <ul>
                <li><strong>Strengths:</strong> Create detailed design documents and maintain project direction.</li>
                <li><strong>Weaknesses:</strong> Struggle to adapt when plans change or evolve.</li>
            </ul>

            <h2>7. The Artist</h2>
            <h3>Masters of Visual Style</h3>
            <ul>
                <li><strong>Strengths:</strong> Produce stunning and cohesive visuals.</li>
                <li><strong>Weaknesses:</strong> Art can overshadow gameplay or substance.</li>
            </ul>

            <h2>8. The Copycat</h2>
            <h3>Trend Followers and Cloners</h3>
            <ul>
                <li><strong>Strengths:</strong> Execute popular mechanics reliably, sometimes improve ideas.</li>
                <li><strong>Weaknesses:</strong> Lack originality, rely on clones for quick profit.</li>
            </ul>

            <h2>9. The Critic Slayer</h2>
            <h3>Confident and Resilient Developers</h3>
            <ul>
                <li><strong>Strengths:</strong> Stand firm in their vision despite feedback.</li>
                <li><strong>Weaknesses:</strong> May take criticism personally and miss opportunities to improve.</li>
            </ul>

            <h2>10. The YouTuber</h2>
            <h3>Documenters and Content Creators</h3>
            <ul>
                <li><strong>Strengths:</strong> Inspire through devlogs and tutorials, build supportive communities.</li>
                <li><strong>Weaknesses:</strong> Focus on content can distract from actual development.</li>
            </ul>

            <blockquote>
                No matter which type you are, every developer plays a vital role in shaping
                the future of games. Recognizing your strengths and weaknesses can help
                you balance your craft and grow as both a creator and a storyteller.
            </blockquote>

            <p>
                In the end, most of us are a mix of these types. You might start as a
                prototyper, evolve into a designer, and eventually become a YouTuber
                sharing your journey. What matters most is continuing to create,
                learn, and enjoy the process. The world of game development is vast
                enough for all of us — just keep building.
            </p>

            <section className="blog-credit">
                <div className="credit-content">
                    <div className="credit-text">
                        <p>Inspired by this excellent video by <strong>Bean Juice Studios </strong></p>
                    </div>
                    <div className="video-wrapper">
                        <iframe
                            src="https://www.youtube-nocookie.com/embed/FV3LLWnB_SE"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    )
}
