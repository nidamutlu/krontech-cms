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
        heroImage: '/illustrations/products/kron-pam.svg',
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
            blocks: [
              {
                type: 'richText',
                html: '<h2>Overview</h2><p>Kron PAM is a unified privileged access management platform that secures, monitors and records every privileged session across on-prem, cloud and hybrid infrastructure. It eliminates standing privileges, enforces least-privilege access, and gives security teams a complete, tamper-proof audit trail.</p>',
              },
              {
                type: 'features',
                title: 'Capabilities in depth',
                items: [
                  { title: 'Dynamic password vault', description: 'Automated rotation and brokered injection so credentials are never exposed to end users.' },
                  { title: 'Session isolation & recording', description: 'Full keystroke and video recording with real-time policy enforcement and termination.' },
                  { title: 'Just-in-time access', description: 'Time-bound, approval-based elevation that removes standing privileges entirely.' },
                  { title: 'Compliance reporting', description: 'Out-of-the-box reports for ISO 27001, PCI-DSS, SOX, KVKK and GDPR.' },
                ],
              },
              {
                type: 'stats',
                title: 'Proven at scale',
                items: [
                  { label: 'Deployments', value: '1,500+' },
                  { label: 'Countries', value: '35+' },
                  { label: 'Uptime SLA', value: '99.99%' },
                ],
              },
              {
                type: 'faq',
                title: 'Common use cases',
                items: [
                  { question: 'Securing third-party vendor access', answer: 'Grant time-boxed, fully recorded access to external contractors without sharing credentials.' },
                  { question: 'Meeting audit and regulatory mandates', answer: 'Produce complete session evidence and access reports for auditors on demand.' },
                  { question: 'Protecting cloud and DevOps pipelines', answer: 'Broker secrets to CI/CD and infrastructure tooling without hardcoded credentials.' },
                ],
              },
              {
                type: 'cta',
                title: 'See Kron PAM in action',
                description: 'Book a tailored demo with our security engineers.',
                cta: { label: 'Request a Demo', href: '/en/contact' },
              },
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
        heroImage: '/illustrations/products/aaa-server.svg',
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
        heroImage: '/illustrations/products/telemetry-pipeline.svg',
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
        heroImage: '/illustrations/products/database-access-manager.svg',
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
        heroImage: '/illustrations/products/dynamic-data-masking.svg',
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
        heroImage: '/illustrations/products/ipdr-logging.svg',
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
        coverImage: '/illustrations/blog/what-is-privileged-access-management.svg',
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
        coverImage: '/illustrations/blog/zero-trust-and-least-privilege.svg',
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
        coverImage: '/illustrations/blog/telemetry-pipeline-mssp-use-case.svg',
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

    await this.pages.create({
      slug: 'privacy-policy',
      translations: {
        en: {
          title: 'Privacy Policy',
          description:
              'How Kron Technologies collects, uses and protects personal data under KVKK and GDPR.',
          blocks: [
            {
              type: 'hero',
              eyebrow: 'Legal',
              title: 'Privacy Policy',
              subtitle:
                  'This policy explains how Kron Technologies processes your personal data in accordance with KVKK (Law No. 6698) and the EU GDPR.',
            },
            {
              type: 'richText',
              html:
                  '<h2>1. Data Controller</h2><p>Kron Telekomünikasyon Hizmetleri A.Ş. ("Kron") is the data controller for personal data collected through this website and our services.</p>' +
                  '<h2>2. Personal Data We Process</h2><p>We process the personal data you provide when you contact us, request a demo, or subscribe to communications — including your name, work email, company, phone, job title and the contents of your message. We also process limited technical data (IP, user-agent, anonymized analytics) for security and service quality.</p>' +
                  '<h2>3. Purposes of Processing</h2><ul><li>Responding to your enquiries and demo requests</li><li>Providing and improving our products and services</li><li>Sending marketing communications, only with your explicit consent</li><li>Meeting legal, regulatory and contractual obligations</li><li>Detecting and preventing fraud and security incidents</li></ul>' +
                  '<h2>4. Legal Bases</h2><p>We rely on your explicit consent (for marketing), the performance of a contract, our legitimate interests, and compliance with legal obligations, depending on the purpose.</p>' +
                  '<h2>5. Sharing</h2><p>We share personal data only with service providers acting under written contracts (hosting, CRM, email delivery) and with public authorities when legally required. We do not sell personal data.</p>' +
                  '<h2>6. International Transfers</h2><p>Where data is transferred outside Türkiye or the EEA, we rely on adequacy decisions or Standard Contractual Clauses.</p>' +
                  '<h2>7. Retention</h2><p>We retain personal data only as long as necessary for the purposes above and for the period required by applicable law.</p>' +
                  '<h2>8. Your Rights</h2><p>Under KVKK Article 11 and GDPR Articles 15–22, you have the right to access, rectify, erase, restrict or object to the processing of your personal data, and the right to data portability. To exercise these rights, contact us at <a href="mailto:kvkk@krontech.com">kvkk@krontech.com</a>.</p>' +
                  '<h2>9. Contact</h2><p>Kron Telekomünikasyon Hizmetleri A.Ş., Istanbul, Türkiye. Email: <a href="mailto:kvkk@krontech.com">kvkk@krontech.com</a>.</p>' +
                  '<h2>10. Updates</h2><p>We may update this policy from time to time. The "last updated" date below indicates when it was last revised.</p>',
            },
          ],
        },
        tr: {
          title: 'Gizlilik Politikası',
          description:
              'Kron Technologies, KVKK ve GDPR kapsamında kişisel verileri nasıl toplar, kullanır ve korur.',
          blocks: [
            {
              type: 'hero',
              eyebrow: 'Yasal',
              title: 'Gizlilik Politikası',
              subtitle:
                  'Bu politika, Kron Technologies\'in kişisel verilerinizi 6698 sayılı KVKK ve AB GDPR kapsamında nasıl işlediğini açıklar.',
            },
            {
              type: 'richText',
              html:
                  '<h2>1. Veri Sorumlusu</h2><p>Bu web sitesi ve hizmetlerimiz aracılığıyla toplanan kişisel veriler için veri sorumlusu Kron Telekomünikasyon Hizmetleri A.Ş.\'dir ("Kron").</p>' +
                  '<h2>2. İşlenen Kişisel Veriler</h2><p>Bizimle iletişime geçtiğinizde, demo talep ettiğinizde veya iletişim aboneliği yaptığınızda sağladığınız adınız, kurumsal e-postanız, şirketiniz, telefonunuz, göreviniz ve mesajınızın içeriği gibi kişisel veriler işlenir. Ayrıca güvenlik ve hizmet kalitesi için sınırlı teknik veriler (IP, user-agent, anonimleştirilmiş analitik) işlenir.</p>' +
                  '<h2>3. İşleme Amaçları</h2><ul><li>Soru ve demo taleplerinize cevap verilmesi</li><li>Ürün ve hizmetlerimizin sunulması ve iyileştirilmesi</li><li>Yalnızca açık rızanızla pazarlama iletişimleri</li><li>Yasal, düzenleyici ve sözleşmesel yükümlülüklerin karşılanması</li><li>Dolandırıcılık ve güvenlik olaylarının tespiti ve önlenmesi</li></ul>' +
                  '<h2>4. Hukuki Sebepler</h2><p>Amaca göre açık rızanıza (pazarlama için), bir sözleşmenin ifasına, meşru menfaatlerimize veya yasal yükümlülüklere dayanırız.</p>' +
                  '<h2>5. Paylaşım</h2><p>Kişisel verileri yalnızca yazılı sözleşmeler kapsamında çalışan hizmet sağlayıcılarla (barındırma, CRM, e-posta) ve yasal olarak gerekli olduğunda kamu makamlarıyla paylaşırız. Kişisel verileri satmıyoruz.</p>' +
                  '<h2>6. Yurt Dışı Aktarımları</h2><p>Verilerin Türkiye veya AEA dışına aktarıldığı durumlarda, yeterlilik kararlarına veya Standart Sözleşmesel Maddelere dayanırız.</p>' +
                  '<h2>7. Saklama</h2><p>Kişisel verileri yukarıdaki amaçlar için gerekli olan süre ve yürürlükteki yasaların gerektirdiği süre boyunca saklarız.</p>' +
                  '<h2>8. Haklarınız</h2><p>KVKK Madde 11 ve GDPR Madde 15-22 kapsamında, kişisel verilerinize erişme, düzeltme, silme, işlenmesini kısıtlama veya itiraz etme ve veri taşınabilirliği haklarına sahipsiniz. Bu hakları kullanmak için <a href="mailto:kvkk@krontech.com">kvkk@krontech.com</a> adresinden bize ulaşın.</p>' +
                  '<h2>9. İletişim</h2><p>Kron Telekomünikasyon Hizmetleri A.Ş., İstanbul, Türkiye. E-posta: <a href="mailto:kvkk@krontech.com">kvkk@krontech.com</a>.</p>' +
                  '<h2>10. Güncellemeler</h2><p>Bu politikayı zaman zaman güncelleyebiliriz. Aşağıdaki "son güncelleme" tarihi en son ne zaman revize edildiğini gösterir.</p>',
            },
          ],
        },
      },
      seo: {
        en: {
          metaTitle: 'Privacy Policy | Kron',
          metaDescription:
              'How Kron Technologies processes personal data under KVKK and GDPR — your rights, our obligations.',
        },
        tr: {
          metaTitle: 'Gizlilik Politikası | Kron',
          metaDescription:
              'Kron Technologies\'in kişisel verileri KVKK ve GDPR kapsamında nasıl işlediği — haklarınız, yükümlülüklerimiz.',
        },
      },
      status: 'published',
    });

    await this.pages.create({
      slug: 'cookie-policy',
      translations: {
        en: {
          title: 'Cookie Policy',
          description:
              'How Kron Technologies uses cookies and similar technologies on this website.',
          blocks: [
            {
              type: 'hero',
              eyebrow: 'Legal',
              title: 'Cookie Policy',
              subtitle:
                  'This page explains the cookies and similar technologies used on krontech.com and how you can control them.',
            },
            {
              type: 'richText',
              html:
                  '<h2>1. What are cookies?</h2><p>Cookies are small text files that a website places on your device. They are widely used to make websites work, to make them work more efficiently, and to provide reporting information to site owners.</p>' +
                  '<h2>2. Categories we use</h2><ul><li><strong>Strictly necessary cookies</strong> — required for the site to function (e.g. session, security). They cannot be disabled.</li><li><strong>Preference cookies</strong> — remember your language (<code>/en</code> vs <code>/tr</code>) and other choices.</li><li><strong>Analytics cookies</strong> — anonymized usage statistics so we can improve the site.</li><li><strong>Marketing cookies</strong> — used only with your explicit consent.</li></ul>' +
                  '<h2>3. Managing cookies</h2><p>You can manage non-essential cookies through your browser settings at any time. Blocking strictly necessary cookies may prevent parts of the site from working.</p>' +
                  '<h2>4. Third parties</h2><p>Where third-party services (e.g. analytics, embedded video) set cookies, they do so under their own privacy and cookie policies.</p>' +
                  '<h2>5. Contact</h2><p>Questions about this policy? Email <a href="mailto:kvkk@krontech.com">kvkk@krontech.com</a>.</p>',
            },
            {
              type: 'faq',
              title: 'Frequently asked questions',
              items: [
                {
                  question: 'Do you use cookies to track me across other sites?',
                  answer:
                      'No. We do not deploy cross-site tracking cookies. Marketing cookies are only set with your explicit consent and can be revoked at any time.',
                },
                {
                  question: 'How do I withdraw consent?',
                  answer:
                      'Clear your browser cookies for this domain, or contact kvkk@krontech.com to have any records associated with you reviewed.',
                },
              ],
            },
          ],
        },
        tr: {
          title: 'Çerez Politikası',
          description:
              'Kron Technologies, bu web sitesinde çerezleri ve benzeri teknolojileri nasıl kullanır.',
          blocks: [
            {
              type: 'hero',
              eyebrow: 'Yasal',
              title: 'Çerez Politikası',
              subtitle:
                  'Bu sayfa, krontech.com\'da kullanılan çerezleri ve benzer teknolojileri ve bunları nasıl kontrol edebileceğinizi açıklar.',
            },
            {
              type: 'richText',
              html:
                  '<h2>1. Çerez nedir?</h2><p>Çerezler, bir web sitesinin cihazınıza yerleştirdiği küçük metin dosyalarıdır. Web sitelerinin çalışmasını, daha verimli çalışmasını ve site sahiplerine raporlama sağlamak için yaygın olarak kullanılırlar.</p>' +
                  '<h2>2. Kullandığımız kategoriler</h2><ul><li><strong>Kesinlikle gerekli çerezler</strong> — sitenin çalışması için gereklidir (örn. oturum, güvenlik). Devre dışı bırakılamaz.</li><li><strong>Tercih çerezleri</strong> — dilinizi (<code>/en</code> veya <code>/tr</code>) ve diğer seçimlerinizi hatırlar.</li><li><strong>Analitik çerezler</strong> — siteyi geliştirebilmemiz için anonimleştirilmiş kullanım istatistikleri.</li><li><strong>Pazarlama çerezleri</strong> — yalnızca açık rızanızla kullanılır.</li></ul>' +
                  '<h2>3. Çerezleri yönetme</h2><p>Temel olmayan çerezleri istediğiniz zaman tarayıcı ayarlarınızdan yönetebilirsiniz. Kesinlikle gerekli çerezleri engellemek, sitenin bazı bölümlerinin çalışmamasına neden olabilir.</p>' +
                  '<h2>4. Üçüncü taraflar</h2><p>Üçüncü taraf hizmetlerin (örn. analitik, gömülü video) çerez yerleştirdiği durumlarda, bunu kendi gizlilik ve çerez politikaları kapsamında yaparlar.</p>' +
                  '<h2>5. İletişim</h2><p>Bu politika hakkında sorularınız mı var? <a href="mailto:kvkk@krontech.com">kvkk@krontech.com</a> adresine yazın.</p>',
            },
            {
              type: 'faq',
              title: 'Sıkça sorulan sorular',
              items: [
                {
                  question: 'Beni diğer sitelerde takip etmek için çerez kullanıyor musunuz?',
                  answer:
                      'Hayır. Siteler arası takip çerezleri yerleştirmiyoruz. Pazarlama çerezleri yalnızca açık rızanızla yerleştirilir ve istediğiniz zaman geri çekilebilir.',
                },
                {
                  question: 'Rızamı nasıl geri alırım?',
                  answer:
                      'Bu alan adına ait tarayıcı çerezlerinizi temizleyin veya size ait kayıtların incelenmesi için kvkk@krontech.com adresine yazın.',
                },
              ],
            },
          ],
        },
      },
      seo: {
        en: {
          metaTitle: 'Cookie Policy | Kron',
          metaDescription:
              'How Kron Technologies uses cookies on krontech.com and how you can control them.',
        },
        tr: {
          metaTitle: 'Çerez Politikası | Kron',
          metaDescription:
              'Kron Technologies, krontech.com\'da çerezleri nasıl kullanır ve bunları nasıl kontrol edebilirsiniz.',
        },
      },
      status: 'published',
    });

    this.logger.log('Seeded 3 pages (about-us, privacy-policy, cookie-policy)');
  }
}