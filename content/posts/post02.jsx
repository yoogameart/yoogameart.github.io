export default function Post02({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>Build Your Own Fan Club: Why Email Still Beats Social Media</h1>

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

            <p>In a world full of tweets, TikToks, and constantly changing algorithms, email might feel old-school. But if
                you're an indie game dev trying to build real momentum, email is still one of the most powerful tools you
                have. Here's why it works so well.</p>

            <blockquote>When you own the inbox, you own the connection. No middlemen. No algorithm changes. Just you and the
                fans who care the most.</blockquote>

            <h2>The Sales Funnel: Where Email Works Best</h2>
            <p>Marketing isn't just about shouting louder. It's about guiding people through a journey: Awareness, Interest,
                Desire, and Action. Email is most effective in the last two stages, where people are already curious and
                just need the right message to act.</p>

            <h2>Email vs. Social Media</h2>
            <ul>
                <li><strong>Control the Channel:</strong> Social media platforms can limit your reach. With email, you reach
                    your audience directly.</li>
                <li><strong>Higher Click Rates:</strong> Pixel Jam Games saw far more engagement from email during their
                    Kickstarter compared to Twitter. Same message, very different results.</li>
                <li><strong>More Personal:</strong> Email lets you speak directly to people in a human way, and that builds
                    trust over time.</li>
            </ul>

            <h2>Treat Your List Like a Fan Club</h2>
            <p>Your email list isn’t just a group of contacts. It’s your game’s early fanbase. These are people who raised
                their hand and said they want to hear from you. So treat them like insiders.</p>

            <ul>
                <li><strong>Drive Signups:</strong> Use your socials, website, or devlog to guide people toward joining your
                    list.</li>
                <li><strong>Offer a Freebie:</strong> Give them something fun or useful in return, like a demo, soundtrack,
                    or exclusive content.</li>
                <li><strong>Introduce Yourself:</strong> Set up a welcome email or series that tells them who you are and
                    what you're making.</li>
            </ul>

            <h2>Give, Give, Give... Then Ask</h2>
            <p>Don’t just send updates asking for wishlists or support. Share tips, art, dev insights, cheat codes -
                anything that feels like a bonus. Once you’ve built some trust, asking for support feels natural.</p>

            <p>The more value you give, the more likely fans are to stick around and eventually support your game.</p>

            <h2>Simple Email Tips That Work</h2>
            <ul>
                <li><strong>Write Like a Friend:</strong> Keep your tone casual and personal. You're not writing a press
                    release.</li>
                <li><strong>Keep It Short:</strong> One header image, a short message, and one clear link. This helps your
                    emails stay out of the "Promotions" tab.</li>
                <li><strong>Be Consistent:</strong> You don’t need to send emails all the time, but stay in touch regularly
                    so people don’t forget who you are.</li>
            </ul>

            <h2>People Want Your Emails (If They're Good)</h2>
            <p>One dev talked about a subscriber who shared the same name as their son. Another had fans asking for more
                emails. These are real moments of connection, and they matter.</p>

            <p>When you write emails that actually help or entertain your audience, they’ll want to hear from you. That’s
                how you build a real fan club - one email at a time.</p>

            <section className="blog-credit">
                <div className="credit-content">
                    <div className="credit-text">
                        <p>Inspired by this excellent <strong>GDC </strong> talk;</p>
                    </div>
                    <div className="video-wrapper">
                        <iframe
                            src="https://www.youtube-nocookie.com/embed/jZ5H6DeaKKs"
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
