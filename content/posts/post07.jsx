export default function Post({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>Why You Struggle to Stay Consistent as a Game Dev & How to Fix It </h1>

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

            <p>Ever sit at your desk, full of dreams about your game…<br></br>
                But somehow, you can’t bring yourself to open the engine?</p>

            <p>You're not lazy.<br></br>
                You're not unmotivated.<br></br>
                You're just <strong>divided</strong>.</p>

            <p>Let me explain.</p>



            <h2> The Body, The Brain, and The Soul - All Want Different Things</h2>

            <p>What if your body, brain, and soul are <strong>separate forces</strong>, each pulling you in a different
                direction?</p>

            <h3>The Body</h3>
            <p>Wants comfort. Warmth. Food. Sleep. Pleasure.<br></br>
                It says:</p>
            <blockquote>“This is hard. Let’s scroll. Let’s take a break.”</blockquote>

            <h3>The Brain</h3>
            <p>Wants logic. Structure. Safety.<br></br>
                It says:</p>
            <blockquote>“You should work, but also… will this game even sell? Isn’t this risky?”</blockquote>

            <h3>The Soul</h3>
            <p>Wants expression. Passion. Purpose.<br></br>
                It says:</p>
            <blockquote>“I want to build worlds, tell stories, create something beautiful.”</blockquote>


            <h2> And Then You Sit Down to Make a Game...</h2>

            <p>But these three parts don’t agree.</p>
            <ul>
                <li>The body is tired.</li>
                <li>The brain is scared or doubtful.</li>
                <li>The soul is screaming to create.</li>
            </ul>

            <p>You’re stuck in a <strong>mental tug-of-war</strong>.<br></br>
                That’s why you keep abandoning projects. That’s why you feel burnt out. That’s why motivation disappears.
            </p>


            <h2> The Key Is <em>Alignment</em></h2>

            <p>True creative momentum happens when:</p>
            <ul>
                <li>Your <strong>body is rested and healthy</strong>.</li>
                <li>Your <strong>brain trusts the plan</strong>.</li>
                <li>Your <strong>soul is excited to build</strong>.</li>
            </ul>

            <p>If even one of them resists, it’ll slow you down or pull you off track.</p>

            <p>So what can you do?</p>


            <h2> Practical Tips for Game Dev Alignment</h2>

            <ol>
                <li><strong>Respect the Body</strong>
                    <ul>
                        <li>Sleep enough. Move a little. Eat clean.</li>
                        <li>Don’t push through burnout - it backfires.</li>
                    </ul>
                </li>
                <li><strong>Reassure the Brain</strong>
                    <ul>
                        <li>Break your game into small, logical steps.</li>
                        <li>Have a clear plan - even just a todo list.</li>
                    </ul>
                </li>
                <li><strong>Feed the Soul</strong>
                    <ul>
                        <li>Remind yourself why you’re doing this.</li>
                        <li>Watch devlogs, play inspiring games, or read feedback from players.</li>
                    </ul>
                </li>
            </ol>


            <h2> Final Thought</h2>

            <p>Game dev isn’t just technical. It’s <strong>emotional warfare</strong> inside you.</p>

            <p>Your body, brain, and soul aren’t enemies. <br></br>
                They’re a <strong>team</strong> - but you have to help them work together.</p>

            <p>So the next time you feel stuck, ask:</p>

            <blockquote>"Which part of me is holding back right now?"</blockquote>

            <p>And work with it - not against it.</p>

        </div>
    )
}
