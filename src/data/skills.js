import { FaDatabase, FaFeatherAlt, FaGamepad, FaGithub, FaJava } from 'react-icons/fa';
import {
    SiCanva, SiCss3, SiHtml5, SiJavascript, SiPython, SiQt, SiReact, SiSharp, SiTailwindcss,
} from 'react-icons/si';

/*
 * Yalnızca sitede ve projelerde geçen teknolojiler listelenir.
 * Yeni bir alan öğrendiğinde (ör. Backend, Yapay Zekâ) buraya bir grup eklemen yeterli.
 *   level : isteğe bağlı, 0-100 arası seviye çubuğu
 *   wide  : geniş kart
 */
export const skillGroups = [
    {
        title: 'Programlama Dilleri',
        wide: true,
        items: [
            { name: 'Python', icon: SiPython, level: 85 },
            { name: 'Java', icon: FaJava, level: 75 },
            { name: 'C#', icon: SiSharp, level: 60 },
        ],
    },
    {
        title: 'Frontend Teknolojileri',
        wide: true,
        items: [
            { name: 'React', icon: SiReact, level: 70 },
            { name: 'JavaScript', icon: SiJavascript },
            { name: 'HTML', icon: SiHtml5 },
            { name: 'CSS', icon: SiCss3 },
            { name: 'Tailwind CSS', icon: SiTailwindcss },
        ],
    },
    {
        title: 'Masaüstü ve Oyun',
        items: [
            { name: 'PyQt5', icon: SiQt },
            { name: 'Tkinter', icon: FaFeatherAlt },
            { name: 'Pygame', icon: FaGamepad },
        ],
    },
    {
        title: 'Veritabanları',
        items: [{ name: 'MySQL', icon: FaDatabase }],
    },
    {
        title: 'Araçlar',
        items: [
            { name: 'GitHub', icon: FaGithub },
            { name: 'Canva', icon: SiCanva },
        ],
    },
];

export const focusAreas = [
    {
        title: 'Uygulama Geliştirme',
        description:
            'Masaüstü uygulama geliştirme alanında, Python ve PyQt5 kullanarak çok pencereli ve kullanıcı dostu grafik arayüzlü yazılımlar geliştiriyorum. Ayrıca, MySQL gibi veritabanı sistemleriyle entegrasyon sağlayarak kalıcı veri yönetimi, kullanıcı bilgileri ve geçmiş kayıtların saklanması gibi işlemleri güvenli ve etkili bir şekilde gerçekleştiriyorum.',
        loadAnimation: () => import('../animations/code-dark.json'),
        hiddenLayers: ['PHP', 'c++'], // animasyondaki, yetenek listesinde olmayan rozetler
    },
    {
        title: 'Frontend Geliştirme',
        description:
            'Modern ve kullanıcı odaklı web arayüzleri geliştirme konusunda HTML, CSS, JavaScript, React ve Tailwind CSS gibi güncel teknolojileri etkin bir şekilde kullanıyorum. Kod yapısını okunabilir, yeniden kullanılabilir ve ölçeklenebilir olacak şekilde organize ederek sürdürülebilir projeler üretmeye özen gösteriyorum.',
        loadAnimation: () => import('../animations/frontend.json'),
    },
    {
        title: 'Oyun Geliştirme',
        description:
            'Pygame kullanarak 2D oyun geliştirme üzerine çalışmalar yapıyorum. Oyun mekaniği tasarımı, grafiklerin yönetimi, kullanıcı etkileşimi ve animasyonlar gibi temel oyun geliştirme süreçlerine hakimim. Oyunlarda akıcı kontrol, görsel efektler ve ses entegrasyonu gibi öğeleri başarılı şekilde uygulayarak eğlenceli ve sürükleyici deneyimler yaratıyorum.',
        loadAnimation: () => import('../animations/gamedevelopment.json'),
    },
];
