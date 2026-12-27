import { FaDatabase, FaDocker, FaGitAlt, FaGithub, FaJava, FaNetworkWired } from 'react-icons/fa';
import {
    SiCanva, SiCss3, SiDjango, SiHtml5, SiJavascript, SiNextdotjs, SiNumpy, SiPandas, SiPostgresql, SiPrisma, SiPython,
    SiQt, SiReact, SiScikitlearn, SiSharp, SiSqlite, SiTailwindcss, SiTensorflow, SiTypescript, SiWireshark,
} from 'react-icons/si';

// Yalnızca projelerinde ya da GitHub profilinde geçen teknolojiler. İkonu olmayanlar yazıyla görünür.
export const skillGroups = [
    {
        title: 'Yapay Zekâ ve Veri Bilimi',
        items: [
            { name: 'TensorFlow', icon: SiTensorflow },
            { name: 'scikit-learn', icon: SiScikitlearn },
            { name: 'Pandas', icon: SiPandas },
            { name: 'NumPy', icon: SiNumpy },
            { name: 'KNIME' },
        ],
    },
    {
        title: 'Programlama Dilleri',
        items: [
            { name: 'Python', icon: SiPython },
            { name: 'JavaScript', icon: SiJavascript },
            { name: 'TypeScript', icon: SiTypescript },
            { name: 'SQL', icon: FaDatabase },
            { name: 'C#', icon: SiSharp },
            { name: 'Java', icon: FaJava },
            { name: 'MATLAB' },
        ],
    },
    {
        title: 'Frontend',
        items: [
            { name: 'React', icon: SiReact },
            { name: 'Next.js', icon: SiNextdotjs },
            { name: 'Tailwind CSS', icon: SiTailwindcss },
            { name: 'HTML', icon: SiHtml5 },
            { name: 'CSS', icon: SiCss3 },
        ],
    },
    {
        title: 'Backend ve Masaüstü',
        items: [
            { name: 'Django', icon: SiDjango },
            { name: 'Prisma', icon: SiPrisma },
            { name: 'PyQt5', icon: SiQt },
        ],
    },
    {
        title: 'Veritabanları',
        items: [
            { name: 'PostgreSQL', icon: SiPostgresql },
            { name: 'MySQL', icon: FaDatabase },
            { name: 'SQLite', icon: SiSqlite },
        ],
    },
    {
        title: 'Araçlar',
        items: [
            { name: 'Git', icon: FaGitAlt },
            { name: 'GitHub', icon: FaGithub },
            { name: 'Docker', icon: FaDocker },
            { name: 'Wireshark', icon: SiWireshark },
            { name: 'Packet Tracer', icon: FaNetworkWired },
            { name: 'Canva', icon: SiCanva },
        ],
    },
];
