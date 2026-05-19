import { Injectable, Logger } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { ProductsService } from '../products/products.service';
import { PostsService } from '../posts/posts.service';
import { PagesService } from '../pages/pages.service';
import { RedirectsService } from '../redirects/redirects.service';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    private readonly users: UsersService,
    private readonly products: ProductsService,
    private readonly posts: PostsService,
    private readonly pages: PagesService,
    private readonly redirects: RedirectsService,
  ) {}

  async run(): Promise<void> {
    await this.seedUsers();
    await this.seedProducts();
    await this.seedPosts();
    await this.seedPages();
    await this.seedRedirects();
    this.logger.log('Seed complete');
  }

  private async seedRedirects(): Promise<void> {
    const existing = await this.redirects.findAll();
    if (existing.length > 0) return;
    // Sample legacy -> new mappings illustrating the URL migration strategy.
    const samples = [
      { fromPath: '/kron-pam', toPath: '/en/products/kron-pam' },
      { fromPath: '/aaa', toPath: '/en/products/kron-aaa' },
      { fromPath: '/blog', toPath: '/en/blog' },
    ];
    for (const s of samples) {
      await this.redirects.create({ ...s, statusCode: 301, active: true });
    }
    this.logger.log(`Seeded ${samples.length} sample redirects`);
  }

  private async seedUsers(): Promise<void> {
    if ((await this.users.count()) > 0) return;
    await this.users.create({
      email: process.env.ADMIN_EMAIL ?? 'admin@krontech.local',
      password: process.env.ADMIN_PASSWORD ?? 'Admin123!',
      name: 'Admin',
      role: Role.ADMIN,
    });
    await this.users.create({
      email: process.env.EDITOR_EMAIL ?? 'editor@krontech.local',
      password: process.env.EDITOR_PASSWORD ?? 'Editor123!',
      name: 'Editor',
      role: Role.EDITOR,
    });
    this.logger.log('Seeded admin + editor users');
  }

  private async seedProducts(): Promise<void> {
    if ((await this.products.count()) > 0) return;

    const items = [
      {
        slug: 'kron-pam',
        category: 'Identity & Access Management',
        iconKey: 'shield',
        heroImage: '/images/products/pam.webp',
        order: 1,
        translations: {
          en: {
            name: 'Kron PAM',
            tagline: 'Privileged Access Management for the modern enterprise',
            shortDescription:
              'Protect your data and critical infrastructure by managing privileged users and sessions with zero-trust principles.',
            features: [
              'Password & secrets management',
              'Session management with zero-trust',
              'Regulation and audit compliance',
              'Multi-factor authentication',
              'Real-time threat detection',
            ],
          },
          tr: {
            name: 'Kron PAM',
            tagline: 'Modern kurumlar için Ayrıcalıklı Erişim Yönetimi',
            shortDescription:
              'Ayrıcalıklı kullanıcı ve oturumları sıfır güven ilkesiyle yöneterek verilerinizi ve kritik altyapınızı koruyun.',
            features: [
              'Parola ve sır yönetimi',
              'Sıfır güven oturum yönetimi',
              'Mevzuat ve denetim uyumu',
              'Çok faktörlü kimlik doğrulama',
              'Gerçek zamanlı tehdit tespiti',
            ],
          },
        },
        seo: {
          en: {
            metaTitle: 'Kron PAM – Privileged Access Management',
            metaDescription:
              'Secure your privileged accounts with the world-leading PAM platform trusted across 35+ countries.',
          },
          tr: {
            metaTitle: 'Kron PAM – Ayrıcalıklı Erişim Yönetimi',
            metaDescription:
              'Ayrıcalıklı hesaplarınızı dünyanın önde gelen PAM platformuyla güvence altına alın.',
          },
        },
        status: 'published' as const,
      },
      {
        slug: 'aaa-server',
        category: 'Identity & Access Management',
        iconKey: 'server',
        heroImage: '/images/products/aaa.webp',
        order: 2,
        translations: {
          en: {
            name: 'AAA Server',
            tagline: 'Authentication, Authorization & Accounting at telco scale',
            shortDescription:
              'Manage AAA operations for mobile and fixed access subscriptions with built-in TACACS+ and RADIUS.',
            features: [
              'Telco-grade scalability',
              'Multi-vendor / multi-operator support',
              'M2M / IoT access subscription management',
              'Advanced subscriber profiling',
            ],
          },
          tr: {
            name: 'AAA Sunucusu',
            tagline: 'Telekom ölçeğinde Kimlik Doğrulama, Yetkilendirme ve Hesaplama',
            shortDescription:
              'Mobil ve sabit erişim abonelikleri için yerleşik TACACS+ ve RADIUS ile AAA operasyonlarını yönetin.',
            features: [
              'Telekom ölçeğinde performans',
              'Çoklu sağlayıcı / operatör desteği',
              'M2M / IoT abonelik yönetimi',
              'Gelişmiş abone profilleme',
            ],
          },
        },
        seo: {
          en: { metaTitle: 'Kron AAA Server', metaDescription: 'Authentication, Authorization & Accounting platform.' },
          tr: { metaTitle: 'Kron AAA Sunucusu', metaDescription: 'Kimlik doğrulama, yetkilendirme ve hesaplama platformu.' },
        },
        status: 'published' as const,
      },
      {
        slug: 'telemetry-pipeline',
        category: 'Data Security & Data Management',
        iconKey: 'pipeline',
        heroImage: '/images/products/telemetry.webp',
        order: 3,
        translations: {
          en: {
            name: 'Telemetry Pipeline',
            tagline: 'Manage observability & security data streams',
            shortDescription:
              'Mitigate vendor lock-in and break down data silos. Save 30–50% on data costs with intelligent routing and tiering.',
            features: [
              'Data tiering / rehydration',
              'In-stream alerting',
              'Sensitive data masking in motion',
              '50+ sources & 50+ destinations',
              'Save 30–50% on data costs',
            ],
          },
          tr: {
            name: 'Telemetry Pipeline',
            tagline: 'Gözlemlenebilirlik ve güvenlik veri akışlarını yönetin',
            shortDescription:
              'Tedarikçi kilidini aşın ve veri silolarını yıkın. Akıllı yönlendirme ve katmanlama ile veri maliyetlerinde %30-50 tasarruf.',
            features: [
              'Veri katmanlama / yeniden hidratlama',
              'Akış içi uyarılar',
              'Hareket halindeki hassas veri maskeleme',
              '50+ kaynak ve 50+ hedef',
              '%30-50 veri maliyeti tasarrufu',
            ],
          },
        },
        seo: {
          en: { metaTitle: 'Kron Telemetry Pipeline', metaDescription: 'Observability and security data pipeline.' },
          tr: { metaTitle: 'Kron Telemetry Pipeline', metaDescription: 'Gözlemlenebilirlik ve güvenlik veri hattı.' },
        },
        status: 'published' as const,
      },
      {
        slug: 'database-access-manager',
        category: 'Data Security & Data Management',
        iconKey: 'database',
        heroImage: '/images/products/dam.webp',
        order: 4,
        translations: {
          en: {
            name: 'Database Access Manager',
            tagline: 'Continuous compliance, data integrity, and operational stability',
            shortDescription:
              'Secure your databases with full visibility, real-time alerts, and granular policy control.',
            features: [
              'Monitor and track database activities',
              'Enhanced policy control',
              'Real-time alerts & threat detection',
              'Full visibility with access logging',
            ],
          },
          tr: {
            name: 'Veritabanı Erişim Yöneticisi',
            tagline: 'Sürekli uyum, veri bütünlüğü ve operasyonel kararlılık',
            shortDescription:
              'Tam görünürlük, gerçek zamanlı uyarılar ve ayrıntılı politika kontrolüyle veritabanlarınızı koruyun.',
            features: [
              'Veritabanı etkinliklerini izleme ve takip',
              'Gelişmiş politika kontrolü',
              'Gerçek zamanlı uyarılar ve tehdit tespiti',
              'Erişim günlüğüyle tam görünürlük',
            ],
          },
        },
        seo: {
          en: { metaTitle: 'Database Access Manager', metaDescription: 'Database security and compliance.' },
          tr: { metaTitle: 'Veritabanı Erişim Yöneticisi', metaDescription: 'Veritabanı güvenliği ve uyum.' },
        },
        status: 'published' as const,
      },
      {
        slug: 'dynamic-data-masking',
        category: 'Data Security & Data Management',
        iconKey: 'mask',
        heroImage: '/images/products/ddm.webp',
        order: 5,
        translations: {
          en: {
            name: 'Dynamic Data Masking',
            tagline: 'Tailored data protection for sensitive information',
            shortDescription:
              'Mask sensitive data in real time with flexible techniques including regular expressions and pattern-based rules.',
            features: [
              'Centralized database access control',
              'Sensitive data discovery',
              'Regex-based masking techniques',
              'Real-time policy enforcement',
            ],
          },
          tr: {
            name: 'Dinamik Veri Maskeleme',
            tagline: 'Hassas bilgi için özel veri koruma',
            shortDescription:
              'Düzenli ifadeler ve örüntü tabanlı kurallar dahil esnek tekniklerle hassas verileri gerçek zamanlı olarak maskeleyin.',
            features: [
              'Merkezi veritabanı erişim kontrolü',
              'Hassas veri keşfi',
              'Regex tabanlı maskeleme',
              'Gerçek zamanlı politika uygulama',
            ],
          },
        },
        seo: {
          en: { metaTitle: 'Dynamic Data Masking', metaDescription: 'Real-time sensitive data masking.' },
          tr: { metaTitle: 'Dinamik Veri Maskeleme', metaDescription: 'Gerçek zamanlı hassas veri maskeleme.' },
        },
        status: 'published' as const,
      },
      {
        slug: 'ipdr-logging',
        category: 'Telco Solutions',
        iconKey: 'log',
        heroImage: '/images/products/ipdr.webp',
        order: 6,
        translations: {
          en: {
            name: 'IPDR Logging',
            tagline: 'Purpose-built logging for telecom operators',
            shortDescription:
              'Collect, transform, and store broadband subscribers\' network traffic activities at petabyte scale.',
            features: [
              'Petabyte-scale storage',
              'Real-time ingestion',
              'Regulatory compliance ready',
              'Sub-second query response',
            ],
          },
          tr: {
            name: 'IPDR Loglama',
            tagline: 'Telekom operatörleri için özel olarak tasarlanmış loglama',
            shortDescription:
              'Geniş bant abonelerinin ağ trafiği etkinliklerini petabayt ölçeğinde toplayın, dönüştürün ve depolayın.',
            features: [
              'Petabayt ölçekli depolama',
              'Gerçek zamanlı veri alımı',
              'Mevzuat uyumluluğu hazır',
              'Saniye altı sorgu yanıtı',
            ],
          },
        },
        seo: {
          en: { metaTitle: 'IPDR Logging', metaDescription: 'Telco-grade IPDR logging.' },
          tr: { metaTitle: 'IPDR Loglama', metaDescription: 'Telekom ölçeğinde IPDR loglama.' },
        },
        status: 'published' as const,
      },
    ];

    for (const p of items) {
      await this.products.create(p);
    }
    this.logger.log(`Seeded ${items.length} products`);
  }

  private async seedPosts(): Promise<void> {
    if ((await this.posts.count()) > 0) return;

    const items = [
      {
        slug: 'what-is-privileged-access-management',
        category: 'Cybersecurity',
        coverImage: '/images/blog/pam-cover.webp',
        author: 'Kron Security Team',
        translations: {
          en: {
            title: 'What Is Privileged Access Management (PAM)?',
            excerpt: 'A deep dive into PAM — why it matters and how to implement it effectively.',
            body: `<h2>What is PAM?</h2><p>Privileged Access Management (PAM) is a category of cybersecurity solutions that control, monitor, and audit privileged accounts across an organization. These accounts — administrators, service accounts, database operators — represent the single biggest risk surface in any modern enterprise.</p><h2>Why PAM matters</h2><p>According to recent industry reports, over 80% of breaches involve privileged credentials. PAM is no longer optional; it is the foundation of a zero-trust architecture.</p><h2>Core capabilities</h2><ul><li>Credential vaulting</li><li>Session monitoring and recording</li><li>Just-in-time access</li><li>Multi-factor authentication</li><li>Audit and compliance reporting</li></ul><h2>Choosing the right PAM</h2><p>Look for a solution that combines password management, session control, threat analytics, and compliance reporting under one platform. Kron PAM is recognized by KuppingerCole as an Overall Leader.</p>`,
            readingTime: 6,
          },
          tr: {
            title: 'Ayrıcalıklı Erişim Yönetimi (PAM) Nedir?',
            excerpt: 'PAM\'a derinlemesine bir bakış — neden önemli ve nasıl etkili biçimde uygulanır.',
            body: `<h2>PAM nedir?</h2><p>Ayrıcalıklı Erişim Yönetimi (PAM), bir kuruluştaki ayrıcalıklı hesapları kontrol eden, izleyen ve denetleyen siber güvenlik çözümlerinin kategorisidir.</p><h2>PAM neden önemli?</h2><p>Son sektör raporlarına göre, ihlallerin %80'inden fazlası ayrıcalıklı kimlik bilgilerini içerir. PAM artık opsiyonel değildir; sıfır güven mimarisinin temelidir.</p><h2>Temel yetenekler</h2><ul><li>Kimlik bilgisi kasası</li><li>Oturum izleme ve kayıt</li><li>Anlık erişim</li><li>Çok faktörlü kimlik doğrulama</li><li>Denetim ve uyumluluk raporlaması</li></ul>`,
            readingTime: 6,
          },
        },
        seo: {
          en: {
            metaTitle: 'What Is Privileged Access Management (PAM)? | Kron',
            metaDescription: 'A deep dive into PAM — why it matters and how to implement it effectively.',
            structuredData: {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: 'What Is Privileged Access Management (PAM)?',
              author: { '@type': 'Organization', name: 'Kron' },
            },
          },
          tr: {
            metaTitle: 'Ayrıcalıklı Erişim Yönetimi (PAM) Nedir? | Kron',
            metaDescription: 'PAM\'a derinlemesine bakış.',
          },
        },
        status: 'published' as const,
      },
      {
        slug: 'zero-trust-and-least-privilege',
        category: 'Cybersecurity',
        coverImage: '/images/blog/zero-trust.webp',
        author: 'Kron Security Team',
        translations: {
          en: {
            title: 'Zero Trust and Least Privilege: Two Pillars of Modern Security',
            excerpt: 'Why combining zero trust with least-privilege access is non-negotiable in 2026.',
            body: `<h2>Trust nothing, verify everything</h2><p>Zero trust assumes the network is already compromised. Every request — internal or external — must be authenticated, authorized, and continuously validated.</p><h2>Least privilege in practice</h2><p>Users and services should have exactly the permissions they need to perform their work — and nothing more. Combined with just-in-time elevation, this dramatically reduces blast radius.</p><h2>How Kron helps</h2><p>Kron PAM enforces both principles natively, with session recording, command-level approval, and automated privilege revocation.</p>`,
            readingTime: 5,
          },
          tr: {
            title: 'Sıfır Güven ve En Az Ayrıcalık: Modern Güvenliğin İki Sütunu',
            excerpt: '2026\'da sıfır güveni en az ayrıcalıklı erişimle birleştirmek neden tartışmasız bir zorunluluktur.',
            body: `<h2>Hiçbir şeye güvenme, her şeyi doğrula</h2><p>Sıfır güven, ağın halihazırda ihlal edildiğini varsayar. Her istek — dahili veya harici — kimlik doğrulamalı, yetkilendirilmeli ve sürekli olarak doğrulanmalıdır.</p><h2>Uygulamada en az ayrıcalık</h2><p>Kullanıcılar ve servisler tam olarak ihtiyaç duydukları izinlere sahip olmalıdır — fazlasına değil.</p>`,
            readingTime: 5,
          },
        },
        seo: {
          en: {
            metaTitle: 'Zero Trust and Least Privilege | Kron',
            metaDescription: 'Why combining zero trust with least-privilege access is non-negotiable.',
          },
          tr: { metaTitle: 'Sıfır Güven ve En Az Ayrıcalık | Kron', metaDescription: 'Modern güvenliğin iki sütunu.' },
        },
        status: 'published' as const,
      },
      {
        slug: 'telemetry-pipeline-mssp-use-case',
        category: 'Telemetry',
        coverImage: '/images/blog/telemetry-mssp.webp',
        author: 'Kron Data Team',
        translations: {
          en: {
            title: 'Enhancing Log Routing for Security and Audit: An MSSP Use Case',
            excerpt: 'How an MSSP cut log volume by 93% with Kron Telemetry Pipeline.',
            body: `<h2>The problem</h2><p>A leading Managed Security Service Provider faced an exponential growth in firewall log volume — 12 TB/day and rising — while customer SLAs demanded sub-minute alert latency.</p><h2>The solution</h2><p>By routing logs through Kron Telemetry Pipeline, the MSSP applied in-stream filtering, sampling, and enrichment before shipping to the SIEM. The result: 93% reduction in log volume and a 4× improvement in alert response time.</p><h2>Lessons learned</h2><p>Modern observability is not about collecting more — it's about collecting smarter.</p>`,
            readingTime: 7,
          },
          tr: {
            title: 'Güvenlik ve Denetim için Log Yönlendirmeyi Geliştirme: Bir MSSP Kullanım Senaryosu',
            excerpt: 'Bir MSSP, Kron Telemetry Pipeline ile log hacmini nasıl %93 azalttı.',
            body: `<h2>Sorun</h2><p>Önde gelen bir Yönetilen Güvenlik Servis Sağlayıcısı, güvenlik duvarı log hacminde üstel bir büyümeyle karşılaştı.</p><h2>Çözüm</h2><p>Logları Kron Telemetry Pipeline üzerinden yönlendirerek MSSP, SIEM'e göndermeden önce akış içinde filtreleme, örnekleme ve zenginleştirme uyguladı.</p>`,
            readingTime: 7,
          },
        },
        seo: {
          en: {
            metaTitle: 'Enhancing Log Routing for MSSPs | Kron',
            metaDescription: 'How an MSSP cut log volume 93% with Kron Telemetry Pipeline.',
          },
          tr: {
            metaTitle: 'MSSP\'ler için Log Yönlendirmeyi Geliştirme | Kron',
            metaDescription: 'Kron Telemetry Pipeline ile log hacmini %93 azaltma.',
          },
        },
        status: 'published' as const,
      },
    ];

    for (const p of items) {
      await this.posts.create(p);
    }
    this.logger.log(`Seeded ${items.length} blog posts`);
  }

  private async seedPages(): Promise<void> {
    if ((await this.pages.count()) > 0) return;

    await this.pages.create({
      slug: 'about-us',
      translations: {
        en: {
          title: 'About Kron',
          description: 'Kron produces high technology solutions for telecom and cybersecurity.',
          blocks: [
            {
              type: 'hero',
              eyebrow: 'About Us',
              title: 'Securing the digital backbone of modern enterprises',
              subtitle:
                'For 18 years, Kron has delivered mission-critical cybersecurity and telecom software to over 1500 deployments across 35+ countries.',
              cta: { label: 'Talk to Sales', href: '/en/contact' },
            },
            {
              type: 'stats',
              title: 'Kron in numbers',
              items: [
                { label: 'Continents', value: '6' },
                { label: 'Countries', value: '35+' },
                { label: 'Partners', value: '200+' },
                { label: 'Deployments', value: '1500+' },
              ],
            },
            {
              type: 'features',
              title: 'What we believe',
              items: [
                { title: 'Engineering excellence', description: 'We build for telco-grade scale and 24/7 mission-critical workloads.' },
                { title: 'Customer obsession', description: 'Every roadmap starts with a customer problem worth solving.' },
                { title: 'Global mindset', description: 'Operating across 35+ countries with deep regional expertise.' },
              ],
            },
            {
              type: 'faq',
              title: 'Frequently asked questions',
              items: [
                { question: 'What sectors does Kron serve?', answer: 'Telecom, finance, energy, healthcare, and the public sector are our core verticals.' },
                { question: 'Where is Kron headquartered?', answer: 'Kron is headquartered in Istanbul, with offices across Europe, the Americas, and Asia.' },
                { question: 'How is Kron PAM differentiated?', answer: 'Kron PAM is recognized by KuppingerCole Analysts as an Overall Leader across multiple categories.' },
              ],
            },
            {
              type: 'cta',
              title: 'Ready to see Kron in action?',
              description: 'Book a personalized demo with our experts.',
              cta: { label: 'Request a Demo', href: '/en/contact' },
            },
          ],
        },
        tr: {
          title: 'Hakkımızda',
          description: 'Kron, telekom ve siber güvenlik için yüksek teknoloji çözümleri üretir.',
          blocks: [
            {
              type: 'hero',
              eyebrow: 'Hakkımızda',
              title: 'Modern kurumların dijital omurgasını güvence altına alıyoruz',
              subtitle:
                '18 yıldır Kron, 35+ ülkede 1500\'ü aşkın kuruluma kritik öneme sahip siber güvenlik ve telekom yazılımları sundu.',
              cta: { label: 'Satışla Görüşün', href: '/tr/contact' },
            },
            {
              type: 'stats',
              title: 'Rakamlarla Kron',
              items: [
                { label: 'Kıta', value: '6' },
                { label: 'Ülke', value: '35+' },
                { label: 'Partner', value: '200+' },
                { label: 'Kurulum', value: '1500+' },
              ],
            },
          ],
        },
      },
      seo: {
        en: { metaTitle: 'About Kron Technology', metaDescription: 'Learn more about Kron, a global cybersecurity & telecom software vendor.' },
        tr: { metaTitle: 'Kron Hakkında', metaDescription: 'Küresel bir siber güvenlik ve telekom yazılım sağlayıcısı olan Kron hakkında daha fazla bilgi edinin.' },
      },
      status: 'published',
    });

    this.logger.log('Seeded 1 page (about-us)');
  }
}
