export default function Post({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>10 Best Free Google Fonts for Your Funny Style Game</h1>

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

            <p>A funny or cartoony game needs more than just jokes and cute characters - it needs the right visual tone. One
                of the easiest ways to set that tone is through your font choice. Whether you're making a light-hearted
                mobile game or a quirky desktop title, these fonts will help your game feel as fun as it plays.</p>
            <blockquote>You don’t need custom typefaces. You just need the right free fonts used the right way.</blockquote>
            <h3>Here are 10 free Google Fonts that bring humor, charm, and personality to your game:</h3>

            <h2>Bangers</h2>
            <img className="small-image" src="/blog-images/post6/1.png" alt="" />
            <p>Big, bold, and full of comic book energy. Bangers is a classic choice for titles that need to feel chaotic,
                exaggerated, and fun. It grabs attention fast and sets a playful tone from the start.</p>
            <p><a href="https://fonts.google.com/specimen/Bangers" target="_blank">View on Google Fonts</a></p>

            <h2>Luckiest Guy</h2>
            <img className="small-image" src="/blog-images/post6/2.png" alt="" />
            <p>This font is loud, chunky, and cheerful. With its soft curves and bold presence, Luckiest Guy is perfect for
                humorous games that don’t take themselves too seriously. It’s expressive and always readable.</p>
            <p><a href="https://fonts.google.com/specimen/Luckiest+Guy" target="_blank">View on Google Fonts</a></p>

            <h2>Lilita One</h2>
            <img className="small-image" src="/blog-images/post6/3.png" alt="" />
            <p>If you want something fun but a little cleaner and more modern, Lilita One strikes a nice balance. It keeps
                the cartoony feel while staying sleek enough for UI and menus.</p>
            <p><a href="https://fonts.google.com/specimen/Lilita+One" target="_blank">View on Google Fonts</a></p>

            <h2>Fredoka</h2>
            <img className="small-image" src="/blog-images/post6/4.png" alt="" />
            <p>Fredoka has a soft, round look that feels friendly and approachable. It works especially well for
                kid-friendly games or puzzle titles that need to feel warm and lighthearted.</p>
            <p><a href="https://fonts.google.com/specimen/Fredoka" target="_blank">View on Google Fonts</a></p>

            <h2>Comic Neue</h2>
            <img className="small-image" src="/blog-images/post6/5.png" alt="" />
            <p>A modern take on comic-style fonts. Comic Neue gives you that playful feel without the awkwardness of older
                comic fonts. It’s especially useful if you want humor with a cleaner, more polished tone.</p>
            <p><a href="https://fonts.google.com/specimen/Comic+Neue" target="_blank">View on Google Fonts</a></p>

            <h2>Chewy</h2>
            <img className="small-image" src="/blog-images/post6/6.png" alt="" />
            <p>Stretchy, fun, and a little wild. Chewy has personality in every letter. It’s not subtle, but that’s the
                point. Use it when your game is silly, bouncy, or off-the-wall weird in the best way.</p>
            <p><a href="https://fonts.google.com/specimen/Chewy" target="_blank">View on Google Fonts</a></p>

            <h2>Boogaloo</h2>
            <img className="small-image" src="/blog-images/post6/7.png" alt="" />
            <p>Boogaloo brings retro cartoon energy to your title screens. It’s great for games that borrow from classic
                animation or 1960s-style design. Fun, bold, and packed with character.</p>
            <p><a href="https://fonts.google.com/specimen/Boogaloo" target="_blank">View on Google Fonts</a></p>

            <h2>Baloo 2</h2>
            <img className="small-image" src="/blog-images/post6/8.png" alt="" />
            <p>This font is big-hearted and friendly. Baloo 2 is ideal for UI text, shop labels, or any area where clarity
                meets charm. Rounded and bold, it’s easy to read while still feeling playful.</p>
            <p><a href="https://fonts.google.com/specimen/Baloo+2" target="_blank">View on Google Fonts</a></p>

            <h2> Frijole </h2>
            <img className="small-image" src="/blog-images/post6/9.png" alt="" />
            <p>Frijole is wild. The letterforms are exaggerated and loud, almost vibrating with energy. It’s not for every
                screen, but when you want to make a loud first impression, this font delivers.</p>
            <p><a href="https://fonts.google.com/specimen/Frijole" target="_blank">View on Google Fonts</a></p>

            <h2> Titan One </h2>
            <img className="small-image" src="/blog-images/post6/10.png" alt="" />
            <p>Bold and balloon-like, Titan One is perfect for splash screens, titles, and calls to action. It gives a game
                a larger-than-life feeling while staying clean and readable.</p>
            <p><a href="https://fonts.google.com/specimen/Titan+One" target="_blank">View on Google Fonts</a></p>

            <h2>How to Use These Fonts Effectively</h2>
            <p>Funny fonts are powerful, but don’t overdo it. Use them where they have the most impact - title screens, UI
                headers, or key moments. Pair them with simpler body fonts like Open Sans, Nunito, or Inter to keep things
                balanced. And always test your font choices inside your game to make sure they read well on different screen
                sizes.</p>
            <blockquote>The right font doesn’t just look good. It tells players what kind of game they’re about to play.
            </blockquote>
            <p>Choosing fonts is design, not decoration. With these ten free fonts, your funny game will not only look
                better - it’ll <strong>feel</strong> fun from the first screen.</p>

        </div>
    )
}