export default function Post({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>The Power of Prototypes: Build Fast, Learn Faster</h1>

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

            <p>Most indie games don’t fail because of bad ideas - they fail because the idea stayed in someone’s head too long.
                If you want to make better games, faster, there’s one habit that separates dreamers from finishers: prototyping.
            </p>

            <blockquote>Prototypes are where real learning begins. Not your notebook. Not your mind. The moment you test an idea
                in-game - that’s when development truly starts.</blockquote>

            <h2>What Is a Prototype, Really?</h2>

            <p>A prototype isn’t a polished game. It’s not your final art. It’s not the UI. It’s a fast, rough version of one
                idea: a mechanic, a system, or even just a movement test.</p>

            <ul>
                <li>A bouncing ball with jump physics</li>
                <li>A dialogue system with two branching paths</li>
                <li>A combat loop using placeholder cubes</li>
            </ul>

            <p>If it works at this stage, it will likely work later. If it doesn’t, better to find out now - not after weeks of
                art, sound, and polish.</p>

            <h2>Why You Should Prototype Sooner</h2>

            <ul>
                <li>It prevents feature bloat</li>
                <li>It gives you fast feedback from testers or friends</li>
                <li>It keeps motivation high (you can “play” early)</li>
                <li>It saves time by killing weak ideas early</li>
            </ul>

            <p>The sooner you test an idea, the sooner you know whether to pursue it or pivot. Waiting too long builds
                attachment to ideas that might not be fun.</p>

            <h2>What to Prototype First?</h2>

            <p>Start with your game’s core loop. Ask: what’s the thing the player does over and over again? Build that - even
                with cubes and grey boxes.</p>

            <ul>
                <li>If it's a platformer, prototype the jump.</li>
                <li>If it's a puzzle game, prototype the rule logic.</li>
                <li>If it's story-driven, test how choices work.</li>
            </ul>

            <p>The rest can wait. Music, menus, polish - all come after. The fun comes first.</p>

            <h2>Keep It Ugly on Purpose</h2>

            <p>Your prototype should be quick, disposable, and unpolished. It’s a tool for learning, not impressing. The goal is
                speed and clarity, not perfection. You’re not showing off - you’re testing if it’s fun.</p>

            <h2>Final Thought</h2>

            <p>If you want to stop guessing and start building games people enjoy, prototyping is your best tool. It shortens
                the gap between idea and insight.</p>

            <blockquote>The faster you build, the faster you learn. The faster you learn, the better your game becomes.
            </blockquote>

        </div>
    )
}
