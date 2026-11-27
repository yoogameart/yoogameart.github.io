export default function Post({ meta }) {
    const imageSrc = `/blog-images/post${meta.id}.jpg`

    return (
        <div className="blog-container">
            <img className="title-image" src={imageSrc} alt={meta.title} />

            <h1>Optimizing Modular 2D Character Animation</h1>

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
                Modular animation, where a character is built from separate body parts
                like arms, legs, and heads, is a popular technique for 2D game characters.
                While it offers flexibility and reusability, proper setup and optimization
                are key to achieving smooth, professional-looking animations.
            </p>

            <blockquote>
                Modular animation saves time, memory, and allows for dynamic character
                customization, but requires careful organization and pivot placement.
            </blockquote>

            <h2>1. Consistent Pivots (Anchor Points)</h2>
            <p>
                Each body part should have its pivot point at the joint or rotation point
                (e.g., shoulder for arms, hip for legs). Consistent pivots ensure that
                swapping sprites or animating limbs doesn’t break the character’s structure.
            </p>

            <h2>2. Add Padding to Avoid Gaps</h2>
            <p>
                When rotating or scaling parts, small gaps can appear at joints. Adding
                a few transparent pixels around the joint area helps prevent visible seams
                during animations.
            </p>

            <h2>3. Optimize Image Sizes</h2>
            <ul>
                <li>Crop each part close to its shape to save texture memory.</li>
                <li>Use logical sizes: small parts (hands 64x64, arms 128x256) and
                    larger parts (torso 256x512).</li>
            </ul>

            <h2>4. Organize Parts and Naming</h2>
            <ul>
                <li>Name parts clearly: <code>torso.png, arm_left.png, leg_right.png</code></li>
                <li>For variations: <code>arm_left_armor1.png, arm_left_armor2.png</code></li>
                <li>Group similar parts together for easier reference and swapping.</li>
            </ul>

            <h2>5. Use Sprite Sheets (Atlas) for Body Parts</h2>
            <p>
                Packing all body parts into a single sprite sheet reduces draw calls
                and improves performance while still allowing modular animation.
            </p>

            <h2>6. Mix Procedural and Frame-by-Frame Elements</h2>
            <p>
                Combine modular animation for main movement with frame-by-frame effects
                like weapon swings, particle effects, or blinking eyes to add more
                expressiveness.
            </p>

            <h2>7. Plan Resolution Early</h2>
            <p>
                Decide your target resolution before creating parts. For example, if
                characters are 128px tall in-game, design parts slightly larger to allow
                downscaling without losing detail. Avoid creating extremely large parts
                unnecessarily, as they waste memory.
            </p>

            <h2>Conclusion</h2>
            <p>
                By following these tips, you can make modular 2D character animation
                efficient, flexible, and visually appealing. Proper pivots, padding,
                organized files, and smart use of sprite sheets will make your workflow
                faster and your animations smoother.
            </p>
        </div>
    )
}
