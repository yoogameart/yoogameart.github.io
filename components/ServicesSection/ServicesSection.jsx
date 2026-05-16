import SectionBlock from '../SectionBlock/SectionBlock';
import MiniCard from '../MiniCard/MiniCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faVideo, faPaintBrush, faDisplay, faGamepad } from '@fortawesome/free-solid-svg-icons';

const services = [
     /* { image: '/images/video-ads.jpg', icon: <FontAwesomeIcon icon={faVideo} />, color: 'purple', tag: 'Video', title: 'Yoo Video Ads', description: 'Game trailers and promotional video content for your project.', href: 'https://services.yoogameart.com/yoovideoads' }, */
    { icon: <FontAwesomeIcon icon={faVideo} />, color: 'purple', tag: 'Video', title: 'Yoo Video Ads', description: 'Game trailers and promotional video content for your project.', href: 'https://services.yoogameart.com/yoovideoads' },
    { icon: <FontAwesomeIcon icon={faPaintBrush} />, color: 'blue', tag: 'Art', title: 'Concept Art', description: 'Characters, environments and props for games and pitches.', href: 'https://services.yoogameart.com' },
    { icon: <FontAwesomeIcon icon={faDisplay} />, color: 'teal', tag: 'UI', title: 'Game UI Design', description: 'Clean and immersive interfaces built for players.', href: 'https://services.yoogameart.com' },
];

export default function ServicesSection() {
    return (
        <SectionBlock
            id="services"
            label="What we do"
            title="Services"
            icon={faGamepad} 
            viewAllHref="https://services.yoogameart.com"
            viewAllLabel="View all"
            columns={3}
        >
            {services.map((s) => (
                <MiniCard key={s.title} {...s} />
            ))}
        </SectionBlock>
    );
}