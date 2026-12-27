import internHome from '../assets/projects/staj-genel.webp';
import internReview from '../assets/projects/staj-basvuru.webp';
import jamHome from '../assets/projects/gamejam-ana.webp';
import jamPanel from '../assets/projects/gamejam-panel.webp';
import waste from '../assets/projects/atik.webp';
import churn from '../assets/projects/churn-kume.webp';
import quiz from '../assets/projects/milyoner.webp';

/*
 * Yeni proje eklemek için listeye bir kayıt eklemen yeterli; ana sayfadaki ağ da buradan çizilir.
 *   images       : en fazla iki ekran görüntüsü (ilki önde durur); span: tek görselin genişliği (%)
 *   illustration : ekran görüntüsü yoksa ProjectCard içindeki bir çizimin adı
 *   large        : satırı tek başına kaplayan geniş kart
 *   graph        : ana sayfadaki ağda gösterilecek teknolojiler
 *   github       : depo herkese açıksa adresi; yoksa kartta "Kaynak kodu özel" yazar
 *   liveLink     : varsa "Canlı" bağlantısı eklenir
 */
export const projects = [
    {
        id: 'staj-yonetim',
        title: 'Staj Yönetim Sistemi',
        shortTitle: 'Staj Yönetimi',
        description:
            'Bölümün staj sürecini baştan sona yürüten web uygulaması. Yapay zekâ, öğrencinin formunu 25 maddede ön denetimden geçiriyor; son kararı komisyon veriyor. Tarih hesabı gibi kesin kuralları model değil, kod uyguluyor.',
        techStack: ['Python', 'Django', 'PostgreSQL', 'OpenAI API', 'Docker'],
        graph: ['Python', 'Django', 'PostgreSQL'],
        large: true,
        images: [
            { src: internHome, width: 1400, height: 875, alt: 'Komisyonun genel bakış sayfası: bekleyen işler ve inceleme sırası' },
            { src: internReview, width: 1400, height: 875, alt: 'Bir başvurunun belgesi ve staj defterinin yapay zekâ özeti' },
        ],
    },
    {
        id: 'game-jam',
        title: 'BAÜN Game Jam Platformu',
        shortTitle: 'Game Jam Platformu',
        description:
            'Oyun geliştirme kampı ve game jam için yönetim platformu: başvuru, takım kurma, oyun yükleme ve ağırlıklı jüri puanlaması. Yüklenen oyunlar doğrudan tarayıcıda oynanıyor.',
        techStack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
        graph: ['TypeScript', 'Next.js', 'PostgreSQL'],
        large: true,
        images: [
            { src: jamHome, width: 1400, height: 875, alt: 'Platformun ana sayfası: etkinlik ve geri sayım' },
            { src: jamPanel, width: 1400, height: 875, alt: 'Organizatör panelindeki etkinlik listesi' },
        ],
    },
    {
        id: 'makine-arizasi',
        title: 'Makine Arızası Sınıflandırma',
        shortTitle: 'Makine Arızası',
        description:
            'Bir arızayı anlamak için hangi sensörler gerçekten gerekli? Dokuz girdinin olası 511 birleşimini 10 algoritmayla karşılaştıran, 2,3 milyona yakın iç değerlendirmelik bir deney.',
        techStack: ['Python', 'scikit-learn', 'XGBoost', 'SHAP'],
        graph: ['Python', 'scikit-learn'],
        illustration: 'featureMasks',
        caption: 'Her küçük kare bir sensör birleşimi: 511 olasılığın tamamı.',
    },
    {
        id: 'atik-ayristirma',
        title: 'Otonom Atık Ayrıştırma',
        shortTitle: 'Atık Ayrıştırma',
        description:
            'Fotoğrafı yüklenen atığı altı sınıfa ayıran ve geri dönüştürülüp dönüştürülemeyeceğini söyleyen derin öğrenme modeli. MobileNetV2 üzerinde transfer öğrenme ile eğitildi.',
        techStack: ['Python', 'TensorFlow', 'Gradio'],
        graph: ['Python', 'TensorFlow'],
        github: 'https://github.com/beyzanurozdemirr/otonom_atik_ayristirma',
        images: [{ src: waste, width: 1400, height: 700, alt: 'Modelin sarı bir kapağı yüzde 98 olasılıkla plastik olarak tanıması' }],
    },
    {
        id: 'musteri-kaybi',
        title: 'Müşteri Kaybı Analizi',
        shortTitle: 'Müşteri Kaybı',
        description:
            'Tek veri kümesi, üç problem: 7.043 telekom müşterisinden kimin ayrılacağı, aylık ücretlerin tahmini ve müşteri grupları. Veri sızıntısına karşı kontroller deneyin parçası.',
        techStack: ['Python', 'scikit-learn', 'Pandas'],
        graph: ['Python', 'scikit-learn'],
        github: 'https://github.com/beyzanurozdemirr/telco-customer-churn',
        images: [{ src: churn, width: 535, height: 469, span: 60, alt: 'K-Means ile bulunan üç müşteri grubu' }],
    },
    {
        id: 'milyoner',
        title: 'Kim Milyoner Olmak İster?',
        shortTitle: 'Milyoner',
        description:
            'Joker hakları, süre sınırı, ses efektleri ve skor geçmişi olan masaüstü bilgi yarışması. Sorular zorluk seviyesine göre veritabanından seçiliyor.',
        techStack: ['Python', 'PyQt5', 'SQLite'],
        graph: ['Python', 'PyQt5'],
        github: 'https://github.com/beyzanurozdemirr/kim_milyoner_olmak_ister',
        images: [{ src: quiz, width: 1200, height: 760, alt: 'Oyun ekranı: jokerler, ödül basamakları ve soru' }],
    },
];
