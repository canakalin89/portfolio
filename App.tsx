import React from 'react';
import { ArrowUpRightIcon, GithubIcon, InstagramIcon, MailIcon } from './components/Icons';

type Project = {
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    /** Ana düğme: yalnızca herkese açık ve çalışan bir adres varsa verilir. */
    liveUrl?: string;
    actionLabel?: string;
    repoUrl?: string;
    /** Bağlantı yoksa damga olarak görünen kısa durum notu. */
    note?: string;
};

type Milestone = {
    title: string;
    date: string;
    status: string;
    description: string;
};

/** Öne çıkan proje: sayfanın en üstünde, ayrı ve büyük gösterilir. */
const featured = {
    title: 'PikselPano',
    kicker: 'Öne çıkan proje · dijital okul panosu',
    lead:
        'Okul koridorlarındaki ekranlar için dijital pano: duyuru, slayt, ders saati, nöbetçi öğretmen, hava durumu ve geri sayım tek ekranda.',
    body:
        'Tarayıcıdan çalışır, kurulum gerektirmez. Okul ağı sürümü ise pano bilgisayarına kurulan yerel HTTPS sunucusuyla çalışır; aynı ağdaki başka bilgisayarlardan şifreli biçimde düzenlenebilir.',
    facts: [
        { label: 'Kullanım', value: 'Okulda her gün' },
        { label: 'Ekranlar', value: 'Koridor TV’leri, akıllı tahtalar' },
        { label: 'Sürümler', value: 'Web (kurulumsuz) ve okul ağı (yerel HTTPS)' },
    ],
    tags: ['React', 'Vite', 'PWA', 'react-grid-layout'],
    liveUrl: 'https://www.pikselpano.com',
    actionLabel: 'Siteyi aç',
    image: '/pikselpano-pano.png',
    imageAlt:
        'PikselPano pano ekranı: okul adı, hava durumu ve saat üstte; slayt, duyurular, ders saati, nöbetçi öğretmen ve belirli günler kutuları altta; en altta kayan yazı.',
    imageCaption: 'Demo okulla hazırlanmış örnek pano ekranı',
};

const schoolProjects: Project[] = [
    {
        title: 'Word Drift',
        subtitle: 'İngilizce kelime oyunu',
        description: 'İngilizce ipucunu oku, doğru kelimeye dokun ya da taşı hedefe sürükle. 24 bölümde kelimeleri pekiştir, zorlandıklarını tekrar oyna.',
        tags: ['İngilizce', 'Kelime oyunu', 'Akıllı tahta'],
        liveUrl: '/word-drift/',
        actionLabel: 'Oyunu oyna',
    },
    {
        title: 'Zeytin',
        subtitle: 'İngilizce konuşma sınavı',
        description:
            'Konuşma sınavında kaydı alır, açıklanabilir kurallarla not önerisi hazırlar; öğretmen nihai notu tek alandan kaydeder. Ses tanıma ve metin benzerliği uygulamanın kendi sunucusunda çalışır.',
        tags: ['React', 'TypeScript', 'PWA', 'Faster Whisper', 'MiniLM'],
        note: 'Sınıf içi kullanım',
    },
    {
        title: 'ASAL Okul Uygulaması',
        subtitle: 'Okul haberleri ve duyurular',
        description:
            'Velilere yönelik okul uygulaması: MEB sitesinden haberleri içe aktarır, RSS yayını sunar ve web-push bildirimleri gönderir.',
        tags: ['PWA', 'Vercel', 'Web Push', 'RSS'],
        liveUrl: 'https://aziz-sancar-okul.vercel.app/',
        actionLabel: 'Uygulamayı aç',
    },
    {
        title: 'E-Dergi Kütüphanesi',
        subtitle: 'Okul dergileri',
        description:
            'Okulun basılı dergilerini sayfa çevirme animasyonlu bir okuyucuyla dijitale taşır. Yönetim paneli, rol sistemi ve PDF depolama içerir.',
        tags: ['PDF.js', 'StPageFlip', 'Vercel Blob', 'JWT'],
        liveUrl: 'https://asaldergi.vercel.app',
        actionLabel: 'Dergileri aç',
        repoUrl: 'https://github.com/canakalin89/dergireader',
    },
    {
        title: 'Sanal Sergi',
        subtitle: 'Öğrenci eserleri',
        description:
            'Öğrenci eserlerini Google Drive klasörlerinden okuyarak sergiler. Normal galerinin yanı sıra Three.js ile 3 boyutlu sergi salonu sunar.',
        tags: ['Google Drive', 'Node.js', 'Three.js', 'Vercel'],
        liveUrl: 'https://asalgaleri.vercel.app',
        actionLabel: 'Sergiyi gez',
        repoUrl: 'https://github.com/canakalin89/sanal_galeri',
    },
    {
        title: 'Dijital Okuryazarlık Kılavuzu',
        subtitle: 'Öğrenci ve veliler için',
        description:
            'Siber zorbalık, sextortion, deepfake gibi dijital şiddet konularını kaynaklı biçimde anlatan 11 bölümlük kılavuz; broşür ve baskıya hazır PDF içerir.',
        tags: ['GitHub Pages', 'Rehber', 'Dijital Güvenlik'],
        liveUrl: 'https://canakalin89.github.io/dijital-okuryazarlik/',
        actionLabel: 'Kılavuzu aç',
        repoUrl: 'https://github.com/canakalin89/dijital-okuryazarlik',
    },
    {
        title: 'Not Defterim',
        subtitle: 'Sınıf içi takip',
        description:
            'Defter ve kitap kontrolü, ödev takibi, öğrenci gözlem notları ve meslektaşlarla mesajlaşmayı tek yerde toplar. Android uygulaması da vardır.',
        tags: ['Next.js', 'TypeScript', 'Firebase', 'Capacitor'],
        liveUrl: 'https://notdefterim.vercel.app',
        actionLabel: 'Uygulamayı aç',
    },
    {
        title: 'Not Çizelgesi',
        subtitle: 'Not birleştirme',
        description:
            'Yazılı, beceri sınavı ve performans notlarını birleştirir; dönem ve yıl sonu ortalamalarını hesaplar, MEB mevzuatına dayalı performans notu tavsiyesi üretir.',
        tags: ['PWA', 'Supabase'],
        note: 'Öğretmen aracı · giriş gerektirir',
    },
];

const milestones: Milestone[] = [
    {
        title: 'Yapay Zekâ Yıldızları Eğitici Eğitimi',
        date: '25–26 Kasım 2026',
        status: 'Tamamlandı',
        description: 'Yapay zekâ konusunda eğitici eğitimini tamamladım.',
    },
    {
        title: 'GYS Gönüllü Eğitmenlik',
        date: 'Aralık 2026 itibarıyla',
        status: 'Başvuru yapıldı',
        description: 'Gönüllü eğitmenlik için başvurumu yaptım.',
    },
];

const CONTACT_EMAIL = 'canakalin59@gmail.com';
const INSTAGRAM_URL = 'https://www.instagram.com/can_akalin';

/** PikselPano öne çıkan bölümde ayrıca sayıldığı için toplama +1 eklenir. */
const appCount = schoolProjects.length + 1;

const NewTab: React.FC = () => <span className="sr-only"> (yeni sekmede açılır)</span>;

const ExternalLink: React.FC<{
    href: string;
    className: string;
    children: React.ReactNode;
}> = ({ href, className, children }) => (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
        <NewTab />
    </a>
);

const Tags: React.FC<{ tags: string[] }> = ({ tags }) => (
    <ul className="tags" aria-label="Teknolojiler">
        {tags.map((tag) => (
            <li key={tag} className="tag">
                {tag}
            </li>
        ))}
    </ul>
);

const Actions: React.FC<{ project: Project }> = ({ project }) => {
    const { liveUrl, actionLabel, repoUrl, note } = project;

    if (!liveUrl && !repoUrl) {
        return note ? <p className="stamp">{note}</p> : null;
    }

    return (
        <div className="actions">
            {liveUrl && (
                <ExternalLink href={liveUrl} className="btn btn-primary">
                    {actionLabel ?? 'Aç'}
                    <ArrowUpRightIcon className="icon" />
                </ExternalLink>
            )}
            {repoUrl && (
                <ExternalLink href={repoUrl} className="btn">
                    <GithubIcon className="icon" />
                    GitHub
                </ExternalLink>
            )}
        </div>
    );
};

const ProjectRow: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
    <li className="row">
        <span className="row-num" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
        </span>
        <article className="row-main">
            <p className="kicker">{project.subtitle}</p>
            <h3 className="row-title">
                <span className="sweep">{project.title}</span>
            </h3>
            <p className="row-desc">{project.description}</p>
            <Tags tags={project.tags} />
        </article>
        <div className="row-side">
            <Actions project={project} />
        </div>
    </li>
);

const App: React.FC = () => {
    return (
        <>
            <a href="#icerik" className="skip-link">
                İçeriğe geç
            </a>

            <div className="page">
                <header className="masthead">
                    <a href="#top" className="wordmark">
                        Can Akalın
                    </a>
                    <nav aria-label="Sayfa bölümleri">
                        <ul className="nav-list">
                            <li><a href="#pikselpano">PikselPano</a></li>
                            <li><a href="#uygulamalar">Diğer projeler</a></li>
                            <li><a href="#egitim">Eğitim</a></li>
                            <li><a href="#iletisim">İletişim</a></li>
                        </ul>
                    </nav>
                </header>

                <main id="icerik" tabIndex={-1}>
                    <section className="hero" id="top" aria-labelledby="baslik">
                        <div className="hero-copy">
                            <p className="eyebrow">İngilizce öğretmeni · geliştirici</p>
                            <h1 id="baslik" className="hero-title">
                                İngilizce öğretmeniyim. Okulum için{' '}
                                <span className="pen">
                                    uygulamalar
                                    <svg
                                        className="pen-line"
                                        viewBox="0 0 240 14"
                                        preserveAspectRatio="none"
                                        aria-hidden="true"
                                        focusable="false"
                                    >
                                        <path
                                            pathLength={1}
                                            d="M3 10 C 40 3, 92 13, 140 6 S 205 9, 237 4"
                                        />
                                    </svg>
                                </span>{' '}
                                yazıyorum.
                            </h1>
                            <p className="hero-lead">
                                Konuşma sınavından okul haberlerine, e-dergiden dijital panoya: sınıfta ve okulda
                                gerçekten kullanılan araçlar. Yapay zekâ ile birlikte üretiyor, sade ve işe yarar
                                tutuyorum.
                            </p>
                        </div>

                        <aside className="scorecard" aria-label="Özet">
                            <p className="scorecard-title">Not kâğıdı</p>
                            <dl className="stats">
                                <div>
                                    <dt>okul uygulaması</dt>
                                    <dd>{appCount}</dd>
                                </div>
                                <div className="stat-wide">
                                    <dt>Yapay Zekâ Yıldızları eğitici eğitimi · 25–26 Kasım 2026</dt>
                                    <dd className="stat-check">Tamamlandı</dd>
                                </div>
                            </dl>
                        </aside>
                    </section>

                    <section id="pikselpano" className="feature" aria-labelledby="pikselpano-baslik">
                        <div className="feature-copy">
                            <p className="feature-kicker">{featured.kicker}</p>
                            <h2 id="pikselpano-baslik" className="feature-title">
                                {featured.title}
                            </h2>
                            <p className="feature-lead">{featured.lead}</p>
                            <p className="feature-body">{featured.body}</p>

                            <dl className="facts">
                                {featured.facts.map((fact) => (
                                    <div key={fact.label}>
                                        <dt>{fact.label}</dt>
                                        <dd>{fact.value}</dd>
                                    </div>
                                ))}
                            </dl>

                            <Tags tags={featured.tags} />

                            <div className="actions feature-actions">
                                <ExternalLink href={featured.liveUrl} className="btn btn-primary btn-large">
                                    {featured.actionLabel}
                                    <ArrowUpRightIcon className="icon" />
                                </ExternalLink>
                            </div>
                        </div>

                        <figure className="screen">
                            <img
                                src={featured.image}
                                alt={featured.imageAlt}
                                width={1280}
                                height={720}
                                decoding="async"
                                fetchPriority="high"
                            />
                            <figcaption>{featured.imageCaption}</figcaption>
                        </figure>
                    </section>

                    <section id="uygulamalar" className="block" aria-labelledby="uygulamalar-baslik">
                        <div className="block-head">
                            <p className="block-num" aria-hidden="true">01</p>
                            <h2 id="uygulamalar-baslik" className="block-title">
                                Diğer okul projeleri
                            </h2>
                            <p className="block-note">
                                {schoolProjects.length} proje. Bağlantısı olmayanlar sınıfta ve okulda kullanılır.
                            </p>
                        </div>
                        <ol className="rows rows-compact">
                            {schoolProjects.map((project, index) => (
                                <ProjectRow key={project.title} project={project} index={index} />
                            ))}
                        </ol>
                    </section>

                    <section id="egitim" className="block" aria-labelledby="egitim-baslik">
                        <div className="block-head">
                            <p className="block-num" aria-hidden="true">02</p>
                            <h2 id="egitim-baslik" className="block-title">
                                Eğitim ve gelişim
                            </h2>
                            <p className="block-note">Öğrenmeye ve öğretmeye devam.</p>
                        </div>
                        <ol className="timeline">
                            {milestones.map((item) => (
                                <li key={item.title} className="timeline-item">
                                    <p className="timeline-date">{item.date}</p>
                                    <div>
                                        <h3 className="timeline-title">{item.title}</h3>
                                        <p className="timeline-desc">{item.description}</p>
                                    </div>
                                    <p className="stamp stamp-ok">{item.status}</p>
                                </li>
                            ))}
                        </ol>
                    </section>
                </main>

                <footer id="iletisim" className="footer" aria-labelledby="iletisim-baslik">
                    <h2 id="iletisim-baslik" className="footer-title">
                        İletişim
                    </h2>
                    <div className="actions">
                        <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary">
                            <MailIcon className="icon" />
                            E-posta gönder
                        </a>
                        <ExternalLink href={INSTAGRAM_URL} className="btn">
                            <InstagramIcon className="icon" />
                            Instagram
                        </ExternalLink>
                    </div>
                    <p className="copyright">&copy; 2026 Can Akalın</p>
                </footer>
            </div>
        </>
    );
};

export default App;
