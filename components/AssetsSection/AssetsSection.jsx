import SectionBlock from '../SectionBlock/SectionBlock';
import MiniCard from '../MiniCard/MiniCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPersonRunning, faMountain, faVolumeHigh, faTableCells, faGift } from '@fortawesome/free-solid-svg-icons';

const assets = [
    { icon: <FontAwesomeIcon icon={faPersonRunning} />, color: 'amber', tag: '2D', title: 'Character Sprites', description: 'Animated sprite sheets ready to drop in.', href: 'https://assets.yoogameart.com' },
    { icon: <FontAwesomeIcon icon={faMountain} />, color: 'green', tag: '3D', title: 'Environment Packs', description: 'Modular scenes and tilesets for any genre.', href: 'https://assets.yoogameart.com' },
    { icon: <FontAwesomeIcon icon={faVolumeHigh} />, color: 'rose', tag: 'Audio', title: 'Sound Effects', description: 'Game-ready SFX packs, royalty free.', href: 'https://assets.yoogameart.com' },
    /* { icon: <FontAwesomeIcon icon={faTableCells} />, color: 'purple', tag: 'UI', title: 'UI Kits', description: 'Buttons, icons, and HUD elements.', href: 'https://assets.yoogameart.com' }, */
];

export default function AssetsSection() {
    return (
        <SectionBlock
            id="assets"
            label="Ready to use"
            title="Assets"
            icon={faGift} 
            viewAllHref="https://assets.yoogameart.com"
            viewAllLabel="Browse all"
            columns={3}
        >
            {assets.map((a) => (
                <MiniCard key={a.title} {...a} />
            ))}
        </SectionBlock>
    );
}