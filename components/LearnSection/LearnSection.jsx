import SectionBlock from '../SectionBlock/SectionBlock';
import MiniCard from '../MiniCard/MiniCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilm, faBookOpen, faBoxOpen, faGraduationCap } from '@fortawesome/free-solid-svg-icons';

const resources = [
    { icon: <FontAwesomeIcon icon={faFilm} />, color: 'blue', tag: 'Video', title: 'Tutorials', description: 'Step-by-step walkthroughs on game art and development.', href: 'https://learn.yoogameart.com' },
    { icon: <FontAwesomeIcon icon={faBookOpen} />, color: 'teal', tag: 'Article', title: 'Guides', description: 'Deep dives into tools, workflows, and best practices.', href: 'https://learn.yoogameart.com' },
    { icon: <FontAwesomeIcon icon={faBoxOpen} />, color: 'amber', tag: 'Free', title: 'Free Resources', description: 'Templates, references and starter packs to download.', href: 'https://learn.yoogameart.com' },
];

export default function LearnSection() {
    return (
        <SectionBlock
            id="learn"
            label="Resources"
            title="Learn"
            icon={faGraduationCap} 
            viewAllHref="https://learn.yoogameart.com"
            viewAllLabel="All resources"
            columns={3}
        >
            {resources.map((r) => (
                <MiniCard key={r.title} {...r} />
            ))}
        </SectionBlock>
    );
}