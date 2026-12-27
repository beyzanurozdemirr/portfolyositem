import orderScreen from '../assets/projects/yemek-siparis.webp';
import orderMenu from '../assets/projects/yemek-ana.webp';
import notepad from '../assets/projects/notepad.webp';
import battleship from '../assets/projects/amiral.webp';
import questionForm from '../assets/projects/soru-ekle.webp';
import questionMenu from '../assets/projects/soru-ana.webp';

/*
 * Yeni proje eklemek için listeye bir kayıt eklemen yeterli; ana sayfadaki
 * ağ da bu listeden çizilir.
 *   images   : en fazla iki ekran görüntüsü (ilki önde durur)
 *   featured : true ise baştan görünür, değilse "Daha Fazla Göster" ile açılır
 *   liveLink : varsa "Canlı" bağlantısı eklenir
 */
export const projects = [
    {
        id: 'yemek-siparis',
        title: 'Yemek Sipariş Sistemi',
        description:
            'PyQt5 ile kullanıcı dostu yemek sipariş sistemi: kayıt, giriş, adres yönetimi ve geçmiş sipariş görüntüleme.',
        techStack: ['PyQt5'],
        github: 'https://github.com/beyzanurozdemirr/Yemek_Siparis_Sistemi',
        featured: true,
        images: [
            { src: orderScreen, width: 1120, height: 1280, alt: 'Sipariş ekranı: adres, kategori ve sepetteki ürünler' },
            { src: orderMenu, width: 800, height: 640, alt: 'Uygulamanın ana menüsü' },
        ],
    },
    {
        id: 'pong',
        title: 'Pong-Game',
        description: 'İki oyunculu paddle ve top çarpışmasına dayalı klasik pong oyunu.',
        techStack: ['Python', 'PyGame'],
        github: 'https://github.com/beyzanurozdemirr/pong-game',
        featured: true,
        illustration: 'pong',
    },
    {
        id: 'notepad',
        title: 'NotePad',
        description: 'Tkinter ile geliştirilmiş hafif, hızlı ve kullanıcı dostu not alma uygulaması.',
        techStack: ['Python', 'PyQt5'],
        github: 'https://github.com/beyzanurozdemirr/NotePad-uygulamasi',
        featured: true,
        images: [{ src: notepad, width: 1600, height: 1120, alt: 'Not defteri penceresi: biçimlendirilmiş bir not' }],
    },
    {
        id: 'amiral-batti',
        title: 'AmiralBattı Oyunu',
        description:
            '8x8 tahtada klasik savaş gemisi oyunu. Oyuncu ve bilgisayar arasında hamlelerle geçen eğlenceli bir savaş!',
        techStack: ['Python', 'Tkinter'],
        github: 'https://github.com/beyzanurozdemirr/battleship-game',
        images: [{ src: battleship, width: 1384, height: 461, alt: 'Oyuncunun ve bilgisayarın tahtaları yan yana' }],
    },
    {
        id: 'soru-bankasi',
        title: 'PyQt5 Soru Bankası',
        description:
            'Öğrenciler için test çözme imkanı sunan, PyQt5 ile geliştirilen interaktif soru bankası uygulaması.',
        techStack: ['Python', 'PyQt5', 'Database'],
        github: 'https://github.com/beyzanurozdemirr/Soru_Bankasi',
        images: [
            { src: questionForm, width: 774, height: 1070, alt: 'Yeni soru ekleme formu' },
            { src: questionMenu, width: 600, height: 400, alt: 'Soru bankasının açılış ekranı' },
        ],
    },
];
