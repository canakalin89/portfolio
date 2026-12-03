import React from 'react';
import {
    AcademicCapIcon,
    BellIcon,
    BookOpenIcon,
    ClipboardCheckIcon,
    CubeIcon,
    DesktopIcon,
    DocumentSearchIcon,
    EmailIcon,
    ExternalLinkIcon,
    GithubIcon,
    InstagramIcon,
    MicIcon,
    NewspaperIcon,
    PencilIcon,
    PuzzleIcon,
    ShareIcon,
    ShieldCheckIcon,
    TableIcon,
} from './components/Icons';

type IconType = React.FC<React.SVGProps<SVGSVGElement>>;

type Project = {
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    icon: IconType;
    /** Ana düğme: yalnızca herkese açık ve çalışan bir adres varsa verilir. */
    liveUrl?: string;
    actionLabel?: string;
    repoUrl?: string;
    /** Ek bağlantılar (ör. okulun resmî hesapları). */
    links?: { label: string; url: string }[];
    /** Bağlantı yoksa kartın altında görünen kısa durum notu. */
    note?: string;
};

type Milestone = {
    title: string;
    date: string;
    status: string;
    description: string;
    icon: IconType;
};

const schoolProjects: Project[] = [
    {
        title: 'Zeytin',
        subtitle: 'İngilizce konuşma sınavı',
        description:
            'Konuşma sınavında kaydı alır, açıklanabilir kurallarla not önerisi hazırlar; öğretmen nihai notu tek alandan kaydeder. Ses tanıma ve metin benzerliği uygulamanın kendi sunucusunda çalışır.',
        tags: ['React', 'TypeScript', 'PWA', 'Faster Whisper', 'MiniLM'],
        icon: MicIcon,
        note: 'Sınıf içi kullanım',
    },
    {
        title: 'ASAL Okul Uygulaması',
        subtitle: 'Okul haberleri ve duyurular',
        description:
            'Velilere yönelik okul uygulaması: MEB sitesinden haberleri içe aktarır, RSS yayını sunar ve web-push bildirimleri gönderir.',
        tags: ['PWA', 'Vercel', 'Web Push', 'RSS'],
        icon: BellIcon,
        liveUrl: 'https://aziz-sancar-okul.vercel.app/',
        actionLabel: 'Uygulamayı Aç',
    },
    {
        title: 'PikselPano',
        subtitle: 'Dijital okul panosu',
        description:
            'Duyuru, slayt, ders saati, nöbetçi öğretmen, hava durumu ve geri sayımı tek ekranda gösteren pano. Okul ağında yerel HTTPS sürümüyle de çalışır.',
        tags: ['React', 'Vite', 'PWA', 'Kiosk'],
        icon: DesktopIcon,
        liveUrl: 'https://www.pikselpano.com',
        actionLabel: 'Siteyi Aç',
    },
    {
        title: 'DYK Yoklama',
        subtitle: 'Telefondan yoklama',
        description:
            'Öğretmen kendi dersinde gelmeyenleri işaretler; yönetici öğrenci, program ve raporları yönetir. Telefonla parmak izi veya yüz doğrulamalı giriş desteklenir.',
        tags: ['Neon Postgres', 'SimpleWebAuthn', 'PWA', 'Vercel'],
        icon: ClipboardCheckIcon,
        note: 'Okul içi kullanım · giriş gerektirir',
    },
    {
        title: 'E-Dergi Kütüphanesi',
        subtitle: 'Okul dergileri',
        description:
            'Okulun basılı dergilerini sayfa çevirme animasyonlu bir okuyucuyla dijitale taşır. Yönetim paneli, rol sistemi ve PDF depolama içerir.',
        tags: ['PDF.js', 'StPageFlip', 'Vercel Blob', 'JWT'],
        icon: NewspaperIcon,
        liveUrl: 'https://asaldergi.vercel.app',
        actionLabel: 'Dergileri Aç',
        repoUrl: 'https://github.com/canakalin89/dergireader',
    },
    {
        title: 'Sanal Sergi',
        subtitle: 'Öğrenci eserleri',
        description:
            'Öğrenci eserlerini Google Drive klasörlerinden okuyarak sergiler. Normal galerinin yanı sıra Three.js ile 3 boyutlu sergi salonu sunar.',
        tags: ['Google Drive', 'Node.js', 'Three.js', 'Vercel'],
        icon: CubeIcon,
        liveUrl: 'https://asalgaleri.vercel.app',
        actionLabel: 'Sergiyi Gez',
        repoUrl: 'https://github.com/canakalin89/sanal_galeri',
    },
    {
        title: 'Dijital Okuryazarlık Kılavuzu',
        subtitle: 'Öğrenci ve veliler için',
        description:
            'Siber zorbalık, sextortion, deepfake gibi dijital şiddet konularını kaynaklı biçimde anlatan 11 bölümlük kılavuz; broşür ve baskıya hazır PDF içerir.',
        tags: ['GitHub Pages', 'Rehber', 'Dijital Güvenlik'],
        icon: ShieldCheckIcon,
        liveUrl: 'https://canakalin89.github.io/dijital-okuryazarlik/',
        actionLabel: 'Kılavuzu Aç',
        repoUrl: 'https://github.com/canakalin89/dijital-okuryazarlik',
    },
    {
        title: 'ASAL Sosyal Medya Motoru',
        subtitle: 'Okul görselleri üretimi',
        description:
            'Okulun Instagram ve web sitesi görsellerini şablonlardan parametreli olarak üretir; video tarafında ffmpeg kullanır.',
        tags: ['Python', 'Pillow', 'ffmpeg'],
        icon: ShareIcon,
        links: [
            { label: 'Okul Sitesi', url: 'https://azizsancaranadolu.meb.k12.tr' },
            { label: 'Instagram', url: 'https://www.instagram.com/asalkapakli2019' },
            { label: 'X', url: 'https://x.com/asalkapakli2019' },
            { label: 'YouTube', url: 'https://www.youtube.com/@AzizSancarAnadoluLisesi' },
        ],
    },
    {
        title: 'ASAL Kontrol',
        subtitle: 'Kılık kıyafet denetimi',
        description:
            'Öğretmenlerin hesaplarıyla kılık kıyafet denetimi yaptığı, kayıtları raporlayan ve PDF/Word belgeleri üreten uygulama.',
        tags: ['Next.js', 'Drizzle', 'PostgreSQL', 'pdf-lib', 'docx'],
        icon: ClipboardCheckIcon,
        note: 'Okul içi kullanım · giriş gerektirir',
    },
    {
        title: 'ExamReader',
        subtitle: 'Yazılı kâğıdı okuma',
        description:
            'Taranmış yazılı sınav kâğıtlarını okuyarak puanlamaya yardımcı olan araç. Cevap okuyucu, LoRA ile ince ayarlanmış bir dil modeline dayanır.',
        tags: ['FastAPI', 'OpenCV', 'PyMuPDF', 'LoRA', 'llama.cpp'],
        icon: DocumentSearchIcon,
        note: 'Okul içi kullanım · kaynak kodu gizli',
    },
    {
        title: 'Not Defterim',
        subtitle: 'Sınıf içi takip',
        description:
            'Defter ve kitap kontrolü, ödev takibi, öğrenci gözlem notları ve meslektaşlarla mesajlaşmayı tek yerde toplar. Android uygulaması da vardır.',
        tags: ['Next.js', 'TypeScript', 'Firebase', 'Capacitor'],
        icon: PencilIcon,
        liveUrl: 'https://notdefterim.vercel.app',
        actionLabel: 'Uygulamayı Aç',
    },
    {
        title: 'Not Çizelgesi',
        subtitle: 'Not birleştirme',
        description:
            'Yazılı, beceri sınavı ve performans notlarını birleştirir; dönem ve yıl sonu ortalamalarını hesaplar, MEB mevzuatına dayalı performans notu tavsiyesi üretir.',
        tags: ['PWA', 'Supabase'],
        icon: TableIcon,
        note: 'Öğretmen aracı · giriş gerektirir',
    },
    {
        title: 'Atatürk İlke ve İnkılapları Panosu',
        subtitle: 'Dijital okul panosu',
        description:
            "Atatürk'ün ilke ve inkılaplarını görsel bir zaman çizelgesi, canlı saat, TTS ve kiosk kullanımıyla sunar.",
        tags: ['Tarih', 'Kiosk', 'TTS'],
        icon: BookOpenIcon,
        liveUrl: 'https://ata1923.netlify.app',
        actionLabel: 'Panoyu Aç',
        repoUrl: 'https://github.com/canakalin89/ata_pano',
    },
];

const extensions: Project[] = [
    {
        title: 'Gelişim Raporu Asistanı',
        subtitle: 'Chrome uzantısı',
        description:
            'Gelişim raporu formlarını not tabanlı veya manuel olarak otomatik doldurur ve temizler. Giriş gerektirmez.',
        tags: ['Chrome', 'Otomasyon', 'E-Okul'],
        actionLabel: "Chrome'a Ekle",
        liveUrl:
            'https://chromewebstore.google.com/detail/geli%C5%9Fim-raporu-asistan%C4%B1/ljcjidfmpfnilniagebhccolaidkpogb',
        repoUrl: 'https://github.com/canakalin89/gelisim-raporu-asistani',
        icon: PuzzleIcon,
    },
    {
        title: 'e-Okul Kolay Not Girişi',
        subtitle: 'Chrome uzantısı',
        description:
            "Excel'den kopyalanan notları e-Okul sistemine toplu olarak yapıştırmayı sağlar. Yazılı, dinleme, konuşma, performans ve proje notlarını destekler.",
        tags: ['Chrome', 'e-Okul', 'Otomasyon'],
        actionLabel: "Chrome'a Ekle",
        liveUrl:
            'https://chromewebstore.google.com/detail/e-okul-kolay-not-giri%C5%9Fi/lpaoecjpkjpppnpcihejkhkffpnbcmbm',
        icon: PuzzleIcon,
    },
    {
        title: 'e-Okul Oturum Koruyucu',
        subtitle: 'Chrome uzantısı',
        description:
            'e-Okul ve MEBBİS sistemlerinde uzun form doldurma sırasında oturumun düşmesini önler. Hafif, gizlilik odaklı çalışır.',
        tags: ['Chrome', 'e-Okul', 'MEBBİS'],
        actionLabel: "Chrome'a Ekle",
        liveUrl:
            'https://chromewebstore.google.com/detail/e-okul-oturum-koruyucu/ehjkenpogkehihbildjheldefddobbkm',
        icon: PuzzleIcon,
    },
];

const milestones: Milestone[] = [
    {
        title: 'Yapay Zekâ Yıldızları Eğitici Eğitimi',
        date: '25–26 Kasım 2026',
        status: 'Tamamlandı',
        description: 'Yapay zekâ konusunda eğitici eğitimini tamamladım.',
        icon: AcademicCapIcon,
    },
    {
        title: 'GYS Gönüllü Eğitmenlik',
        date: 'Aralık 2026 itibarıyla',
        status: 'Başvuru yapıldı',
        description: 'Gönüllü eğitmenlik için başvurumu yaptım.',
        icon: AcademicCapIcon,
    },
];

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
    const Icon = project.icon;
    const hasActions = Boolean(project.liveUrl || project.repoUrl || project.links?.length);

    return (
        <article className="project-card">
            <div className="flex items-start justify-between gap-4">
                <div className="project-icon">
                    <Icon className="h-5 w-5" />
                </div>
                <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
            </div>

            <div className="card-body mt-6">
                <p className="project-subtitle">{project.subtitle}</p>
                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>
            </div>

            <div className="mt-auto pt-6">
                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                            {tag}
                        </span>
                    ))}
                </div>

                {hasActions ? (
                    <div className="mt-5 flex flex-wrap gap-3">
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
                                <ExternalLinkIcon className="h-4 w-4" />
                                {project.actionLabel ?? 'Aç'}
                            </a>
                        )}
                        {project.repoUrl && (
                            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                                <GithubIcon className="h-4 w-4" />
                                GitHub
                            </a>
                        )}
                        {project.links?.map((link) => (
                            <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="btn-ghost">
                                {link.label}
                            </a>
                        ))}
                    </div>
                ) : (
                    project.note && <p className="card-note">{project.note}</p>
                )}
            </div>
        </article>
    );
};

const MilestoneCard: React.FC<{ item: Milestone }> = ({ item }) => {
    const Icon = item.icon;

    return (
        <article className="project-card">
            <div className="flex items-start justify-between gap-4">
                <div className="project-icon">
                    <Icon className="h-5 w-5" />
                </div>
                <span className="status-pill">{item.status}</span>
            </div>
            <div className="card-body mt-6">
                <p className="project-subtitle">{item.date}</p>
                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </div>
        </article>
    );
};

const SectionHeading: React.FC<{ title: string; count: string }> = ({ title, count }) => (
    <div className="section-heading">
        <p>{title}</p>
        <span>{count}</span>
    </div>
);

const App: React.FC = () => {
    return (
        <div className="min-h-screen text-slate-100">
            <nav className="nav">
                <div className="nav-inner">
                    <a href="/" className="nav-brand">CAN HOCA</a>
                    <div className="nav-links">
                        <a href="mailto:canakalin59@gmail.com" className="icon-link" title="E-posta">
                            <EmailIcon className="h-4 w-4" />
                        </a>
                        <a
                            href="https://www.instagram.com/can_akalin"
                            target="_blank"
                            rel="noreferrer"
                            className="icon-link"
                            title="Instagram"
                        >
                            <InstagramIcon className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </nav>

            <header className="container hero">
                <div>
                    <p className="eyebrow">Can Akalın</p>
                    <h1 className="hero-title mt-5 max-w-3xl text-4xl font-extrabold sm:text-5xl md:text-7xl">
                        Eğitim için sade, hızlı ve işe yarayan araçlar.
                    </h1>
                </div>
                <div className="hero-note">
                    <p>
                        Sınıf, okul ve öğretmen iş akışları için geliştirilen küçük ama etkili uygulamalar.
                        Bunların birçoğu okulumda her gün kullanılıyor. Odak noktası net: pratik kullanım,
                        temiz arayüz ve gerçek ihtiyaçlar.
                    </p>
                </div>
            </header>

            <main className="container" style={{ paddingBottom: '6rem' }}>
                <section id="okul-projeleri">
                    <SectionHeading title="Okul İçin Geliştirdiklerim" count={`${schoolProjects.length} proje`} />
                    <div className="projects-grid">
                        {schoolProjects.map((project, index) => (
                            <ProjectCard key={project.title} project={project} index={index} />
                        ))}
                    </div>
                </section>

                <section id="uzantilar" className="section-gap">
                    <SectionHeading title="Chrome Uzantıları" count={`${extensions.length} uzantı`} />
                    <div className="projects-grid">
                        {extensions.map((project, index) => (
                            <ProjectCard key={project.title} project={project} index={index} />
                        ))}
                    </div>
                </section>

                <section id="egitim" className="section-gap">
                    <SectionHeading title="Eğitim ve Gelişim" count="2 başlık" />
                    <div className="projects-grid milestones-grid">
                        {milestones.map((item) => (
                            <MilestoneCard key={item.title} item={item} />
                        ))}
                    </div>
                </section>
            </main>

            <footer className="footer">
                &copy; 2026 Can Akalın
            </footer>
        </div>
    );
};

export default App;
