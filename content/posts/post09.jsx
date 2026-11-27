export default function Post({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>How Top Indie Games Shape Yours</h1>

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

            <p>If you're an indie game developer, chances are you spend most of your time building, tweaking, and debugging your
                own game. But here’s a mindset shift that can seriously level up your skills:</p>

            <blockquote>Play more successful indie games. Not just for fun - but as part of your learning and development
                process.</blockquote>

            <h2>1. Understand What Works (and Why)</h2>
            <p>When you play a polished, successful indie title, you’re not just seeing good design - you're experiencing what
                <strong>works</strong>.
            </p>
            <p>Notice how the game introduces mechanics, how it balances challenge, how it uses sound and visuals to enhance
                emotion.</p>
            <ul>
                <li>Why is this tutorial so smooth?</li>
                <li>How does this story keep me engaged?</li>
                <li>Why do I care about these characters?</li>
            </ul>

            <h2>2. Discover Creative Solutions to Common Problems</h2>
            <p>Successful indie devs often find clever workarounds due to small budgets and limited time.</p>
            <p>You might notice how they:</p>
            <ul>
                <li>Use simple art but strong color theory</li>
                <li>Reuse level design patterns creatively</li>
                <li>Lean into one unique mechanic instead of many</li>
            </ul>

            <h2>3. Spot Market Trends and Audience Expectations</h2>
            <p>Playing recent hits shows you what players are loving <em>now</em>. You’ll pick up:</p>
            <ul>
                <li>What kind of humor lands</li>
                <li>Which mechanics feel fresh</li>
                <li>What level of polish players expect</li>
            </ul>

            <h2>4. Build Empathy with Players</h2>
            <p>When you play as a <em>player</em>, not a dev, you feel what frustrates, excites, and motivates people.</p>
            <p>You start asking: <strong>Would I enjoy this moment in my own game?</strong></p>

            <h2>5. Refuel Your Passion</h2>
            <p>Sometimes, after weeks of solo development, burnout hits.</p>
            <blockquote>Playing a great indie game reminds you why you started. It reignites the fire to create something
                meaningful - something that makes someone else say, "Whoa. That was amazing."</blockquote>

            <h2>Final Thought</h2>
            <p>Playing other indie games isn't wasting time. It’s sharpening your instincts. It's learning from those who walked
                the path before you. And most importantly - it's reminding you of the joy you want your own game to deliver.</p>

            <blockquote>So go ahead: pause development for an evening, pick a great indie game, and play like a creator. You’ll
                return to your project with clearer vision - and fresh fuel to make it even better.</blockquote>


        </div>
    )
}
