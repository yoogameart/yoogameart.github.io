export default function Post01({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>No One Cares About Your Indie Game (Yet) – And That’s Okay</h1>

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

            <p>One of the most valuable marketing mindsets an indie game developer can adopt is simple but powerful: “No one
                cares about your game.” At least, not at first.</p>

            <blockquote>This idea isn't meant to be discouraging. Instead, it's a wake-up call. It's a reminder that your
                game won't naturally attract attention like an AAA release. You have to earn that attention through smart,
                deliberate marketing.</blockquote>

            <h2>The “Avengers” Problem</h2>
            <p>Big studios like Marvel can release a teaser with just a logo and millions will get hyped. That’s the
                Avengers model, and it doesn’t work for indies.</p>

            <p>As an indie dev, you don’t have that built-in audience. You have to prove your game is worth someone’s time,
                and you usually only get a few seconds to do it.</p>

            <h2>Micro-Level: Nail the First Impression</h2>
            <ul>
                <li><strong>Get to the Point – Fast:</strong> Lead with the hook. Show what makes your game special right
                    away.</li>
                <li><strong>Make Content Friendly for Newcomers:</strong> Provide context and keep language accessible.</li>
                <li><strong>Think About Where People Are Watching:</strong> Design your visuals and pacing accordingly.</li>
                <li><strong>Always Include the Next Step:</strong> Wishlist, follow, visit site – guide them.</li>
            </ul>

            <h2>Macro-Level: Marketing Strategy That Builds Momentum</h2>
            <ul>
                <li><strong>Show Your Game Again (and Again):</strong> Repetition helps new people discover you.</li>
                <li><strong>Know Your Money Shot:</strong> Use your most exciting moment or mechanic everywhere.</li>
                <li><strong>Structure Your PR:</strong> Reveal, promote, launch, repeat.</li>
                <li><strong>Understand Multipliers:</strong> Use TikTok, YouTube Shorts, press, etc. Make your store page
                    great.</li>
            </ul>

            <h2>Final Thoughts: Embrace the Mindset</h2>
            <p>When you approach marketing with the mindset that no one cares yet, you start focusing on why they should
                care and how to show them.</p>

            <p>So stay humble, stay sharp, and keep reintroducing your game to the world.</p>

            <section className="blog-credit">
                <div className="credit-content">
                    <div className="credit-text">
                        <p>Inspired by this excellent <strong>GDC </strong> talk;</p>
                    </div>
                    <div className="video-wrapper">
                        <iframe
                            src="https://www.youtube-nocookie.com/embed/-341jEXj-iI"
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
