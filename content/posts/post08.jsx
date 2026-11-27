export default function Post({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>The Art of Breaking: Why Small Tasks Build Better Games</h1>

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

            <p>Game development can feel overwhelming. One moment you’re excited about your big idea, and the next you’re stuck
                wondering how to finish anything. The secret isn’t to push harder - it’s to break smarter. Learning to break big
                goals into small, focused tasks isn’t just a productivity trick. It’s a mindset shift that helps you build more,
                stress less, and actually finish your game.</p>
            <blockquote>Don’t aim to finish a game. Aim to finish a task. Then repeat.</blockquote>
            <h2>Big Plans Kill Momentum</h2>
            <p>When you start a project, it’s tempting to plan everything at once - mechanics, levels, story, art, UI. But the
                more you try to hold in your head, the slower you move. You start hesitating. You second-guess yourself. That’s
                how projects stall.</p>
            <p>Breaking things down gives you something solid to do <b>today</b> instead of worrying about <b>everything</b>.
            </p>
            <h2>Small Tasks = Fast Wins</h2>
            <p>Small tasks give you momentum. When you complete something - even something tiny - your brain registers progress.
                That sense of “I did something” is powerful. It keeps you going. A task like “polish movement” feels vague. But
                “add jump sound effect” or “tweak air speed” is clear, doable, and finishable in one sitting.</p>
            <h2>Breaking Helps You Think Better</h2>
            <p>When you break tasks down, you see the real structure of what you’re building. You notice things you’d miss in a
                giant to-do list. You start thinking in systems, in flow, in order - not chaos. It also forces clarity.
            </p>
            <blockquote>If you
                can’t break a task into parts, you probably don’t understand it well enough yet.</blockquote>
            <h2>Less Overwhelm, More Focus</h2>
            <p>“Make a boss fight” is huge. It demands AI, animations, attacks, balance, visuals, sounds, and more. But “design
                boss attack pattern 1” is specific. It’s something you can start and finish. Fewer decisions. Less friction.
                More progress.</p>
            <h2>It Feeds Consistency</h2>
            <p>Working in small, broken-down tasks allows you to work even on low-energy days. You don’t need a full block of
                time. You just need 15 focused minutes. One small win a day adds up to something real in a month.</p>
            <h2>How to Break Better</h2>
            <ul>
                <li>Turn every vague goal into a list of parts.</li>
                <li>If a task takes more than an hour, break it again.</li>
                <li>Write tasks that start with action words: “Add”, “Fix”, “Test”, “Animate”.</li>
                <li>Keep a backlog. Pull a few tasks into focus each day.</li>
                <li>Group related tasks into themes (like “UI polish” or “player feedback”).</li>
            </ul>
            <h2>Real Progress is Built One Brick at a Time</h2>
            <p>Your dream game is a wall. Small tasks are the bricks. Stop staring at the whole wall. Lay the next brick. And
                then the next. That’s how games get finished - not in one huge leap, but in hundreds of focused steps.</p>
            <blockquote>Break things down until they feel easy - then start building. That’s the art of breaking.</blockquote>


        </div>
    )
}
