export default function Post({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>What Is a Game?</h1>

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

            <p>We play them. We make them. But what is a game, really? Ask ten people and you’ll get ten different answers. Some
                say it’s entertainment. Some say it’s interaction. Some say it’s art. The truth is - a game isn’t one thing.
                It’s a system. It’s a space. And above all, it’s a player’s experience.</p>

            <blockquote>“A game is a set of rules you choose to follow for the sake of play.” - Bernard Suits</blockquote>

            <h2>Core Definition</h2>
            <p>At its most basic, a game is a structured form of play with rules, goals, and feedback. But that definition alone
                doesn’t capture why games are so powerful. Or why we’re drawn to them.</p>

            <ul>
                <li>They create tension through goals</li>
                <li>They offer challenge, not chaos</li>
                <li>They give us agency in a safe space</li>
                <li>They make failure part of the fun</li>
            </ul>

            <h2>Games vs. Toys vs. Puzzles</h2>
            <p>A toy is something you play with. A puzzle has one solution. A game is different - it invites repeated play,
                decision-making, and often competition (against self, others, or time).</p>

            <ul>
                <li><strong>Toy:</strong> A sandbox with no goal</li>
                <li><strong>Puzzle:</strong> A problem to solve</li>
                <li><strong>Game:</strong> A system with goals, rules, and feedback</li>
            </ul>

            <h2>What Makes a Game Feel “Fun”?</h2>
            <p>Fun is subjective, but it often comes from these design ingredients:</p>

            <ul>
                <li>Clear goals with satisfying feedback</li>
                <li>Meaningful choices</li>
                <li>A balance of skill and challenge</li>
                <li>A sense of progress or mastery</li>
            </ul>

            <p>The magic happens when mechanics and emotions align. A horror game uses tension. A casual game uses flow. A party
                game uses chaos. There’s no single formula - just alignment between design and feeling.</p>

            <h2>The Player Makes the Game</h2>
            <p>Without the player, the game doesn’t exist. They bring the system to life. That’s why designing a game is really
                about designing an experience - a journey through tension, surprise, and reward.</p>

            <blockquote>A game isn’t just what you build - it’s what the player does inside it.</blockquote>

            <h2>Why This Question Matters</h2>
            <p>When you clearly understand what a game is, you make better design choices. You focus on interaction, feedback,
                and clarity. You stop adding features for the sake of it and start shaping meaningful play.</p>

            <blockquote>Knowing what a game is helps you make games that matter. Not just to you - but to the people who play
                them.</blockquote>

        </div>
    )
}
