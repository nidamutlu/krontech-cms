import { defaultLocale, type Locale } from '../i18n';

export const dict = {
  en: {
    nav: {
      products: 'Products',
      resources: 'Resources',
      blog: 'Blog',
      about: 'About',
      contact: 'Contact',
      requestDemo: 'Request Demo',
    },
    hero: {
      eyebrow: 'Telecom & Cybersecurity Technologies',
      title: 'Securing the digital backbone of modern enterprises',
      subtitle:
          'Cutting-edge software products in privileged access, identity, data security, and telecom — trusted by over 1,500 deployments across 35+ countries.',
      ctaPrimary: 'Explore Products',
      ctaSecondary: 'Request a Demo',
      kpis: ['18 years of engineering excellence', 'KuppingerCole Overall Leader', '24/7 enterprise support'],
    },
    sections: {
      productsTitle: 'Our Products',
      productsSubtitle: "Kron's cutting-edge technology and cybersecurity software products",
      blogTitle: 'Keep up to date',
      blogSubtitle: 'Latest insights from our security and engineering teams',
      statsTitle: 'Kron in numbers',
      ctaTitle: 'Ready to see Kron in action?',
      ctaSubtitle: 'Talk to our experts and get a personalized demo tailored to your environment.',
      learnMore: 'Learn more',
      readMore: 'Read article',
      viewAll: 'View all',
      whyTitle: 'Why Kron?',
      whyBody:
          'Kron adds value to your business with cutting-edge software products in ICT access control, service activation, and cybersecurity.',
    },
    stats: [
      { label: 'Continents', value: '6' },
      { label: 'Countries', value: '35+' },
      { label: 'Partners', value: '200+' },
      { label: 'Deployments', value: '1500+' },
    ],
    form: {
      title: 'Get in touch',
      subtitle: 'Tell us a bit about your needs and we will get back within one business day.',
      name: 'Full name',
      email: 'Work email',
      company: 'Company',
      phone: 'Phone (optional)',
      message: 'How can we help?',
      kvkkLabel:
          'I consent to the processing of my personal data under the Privacy Policy.',
      marketingLabel: 'I would like to receive marketing communications from Kron.',
      submit: 'Send message',
      submitting: 'Sending…',
      success: 'Thanks — your message has been received. We will be in touch shortly.',
      error: 'Something went wrong. Please try again.',
      kvkkRequired: 'You must accept the privacy notice to continue.',
    },
    footer: {
      products: 'Products',
      company: 'Company',
      resources: 'Resources',
      copyright: '© 2007–2026 Kron. All rights reserved.',
      newsletter: 'Subscribe to our newsletter',
      newsletterCta: 'Subscribe',
    },
    about: {
      eyebrow: 'About Kron',
      title: 'The trusted technology partner of mission-critical enterprises',
      subtitle:
          'For 18 years, Kron has engineered the invisible infrastructure that keeps banks, telecoms, energy grids, and governments secure — across 35+ countries and over 1,500 deployments.',
      ctaPrimary: 'Talk to our team',
      ctaSecondary: 'See our products',
      storyEyebrow: 'Our story',
      storyTitle: 'Built by engineers, trusted by enterprises',
      storyBody1:
          'Founded in 2007 in Istanbul, Kron started with a clear belief: that the most critical systems deserve the most rigorous security. We began by serving telecom operators — the backbone of digital infrastructure — and grew into a global cybersecurity company recognized by KuppingerCole as a Leader across multiple categories.',
      storyBody2:
          'Today, Kron consists of competent engineers and researchers united under values of team spirit, innovation, curiosity, and honesty within an unlayered organizational structure. We strategically prioritize our human assets in the global race for developing new-generation technologies.',
      storyBody3:
          'From privileged access management to data security and telecom analytics, every product we build serves the same purpose: protecting what matters most, without compromise.',
      timeline: [
        { year: '2007', label: 'Founded in Istanbul' },
        { year: '2014', label: 'Expanded to 10+ countries' },
        { year: '2019', label: 'KuppingerCole Leader recognition' },
        { year: '2024', label: '1,500+ deployments worldwide' },
        { year: '2026', label: 'Securing 35+ countries today' },
      ],
      valuesEyebrow: 'What we stand for',
      valuesTitle: 'The values that shape our work',
      valuesSubtitle:
          'These are not posters on a wall. They guide how we hire, how we build, and how we serve our customers every day.',
      values: [
        {
          title: 'Team spirit',
          description: 'We move as one unit. No silos, no hierarchies that slow us down — just shared purpose.',
          icon: 'users',
        },
        {
          title: 'Innovation',
          description: 'We invest in R&D continuously because security threats never stand still, and neither do we.',
          icon: 'lightbulb',
        },
        {
          title: 'Curiosity',
          description: 'We ask the harder questions. Every product decision starts with deep understanding of the customer problem.',
          icon: 'compass',
        },
        {
          title: 'Communication',
          description: 'Clear, direct, and transparent — both inside the company and with our partners.',
          icon: 'message-circle',
        },
        {
          title: 'Passion',
          description: 'We care about cybersecurity as a craft. The work matters because the systems we protect matter.',
          icon: 'flame',
        },
        {
          title: 'Courage',
          description: 'We take on hard problems others avoid. Mission-critical means there is no room for shortcuts.',
          icon: 'shield',
        },
        {
          title: 'Honesty',
          description: 'We say what we mean, even when it is uncomfortable. Trust is earned through consistency.',
          icon: 'badge-check',
        },
      ],
      officesEyebrow: 'Global presence',
      officesTitle: 'Close to our customers, wherever they operate',
      officesSubtitle:
          'With offices across three continents, our teams are positioned to deliver fast response and deep local expertise.',
      offices: [
        { city: 'Istanbul', country: 'Türkiye', role: 'Global HQ', lat: 41.0082, lng: 28.9784 },
        { city: 'Ankara', country: 'Türkiye', role: 'Engineering', lat: 39.9334, lng: 32.8597 },
        { city: 'Izmir', country: 'Türkiye', role: 'R&D Center', lat: 38.4237, lng: 27.1428 },
        { city: 'New Jersey', country: 'United States', role: 'Americas Office', lat: 40.0583, lng: -74.4057 },
      ],
      statsEyebrow: 'By the numbers',
      statsTitle: 'A track record built on trust',
      statsItems: [
        { value: '18+', label: 'Years of engineering' },
        { value: '1,500+', label: 'Deployments worldwide' },
        { value: '35+', label: 'Countries served' },
        { value: '200+', label: 'Active partners' },
      ],
      ctaTitle: 'Want to see how we can secure your enterprise?',
      ctaSubtitle:
          'Our engineers are ready to discuss your environment and design a deployment that fits your needs.',
      ctaButton: 'Schedule a conversation',
    },
  },
  tr: {
    nav: {
      products: 'Ürünler',
      resources: 'Kaynaklar',
      blog: 'Blog',
      about: 'Hakkımızda',
      contact: 'İletişim',
      requestDemo: 'Demo Talep Edin',
    },
    hero: {
      eyebrow: 'Telekom ve Siber Güvenlik Teknolojileri',
      title: 'Modern kurumların dijital omurgasını güvence altına alıyoruz',
      subtitle:
          'Ayrıcalıklı erişim, kimlik, veri güvenliği ve telekom alanlarında en ileri yazılım ürünleri — 35+ ülkede 1.500\'ü aşkın kurulumla güvenilen.',
      ctaPrimary: 'Ürünleri Keşfedin',
      ctaSecondary: 'Demo Talep Edin',
      kpis: ['18 yıllık mühendislik mükemmelliği', 'KuppingerCole Genel Lider', '7/24 kurumsal destek'],
    },
    sections: {
      productsTitle: 'Ürünlerimiz',
      productsSubtitle: 'Kron\'un en ileri teknoloji ve siber güvenlik yazılım ürünleri',
      blogTitle: 'Güncel kalın',
      blogSubtitle: 'Güvenlik ve mühendislik ekiplerimizden en son içgörüler',
      statsTitle: 'Rakamlarla Kron',
      ctaTitle: 'Kron\'u iş başında görmeye hazır mısınız?',
      ctaSubtitle: 'Uzmanlarımızla görüşün ve ortamınıza özel kişiselleştirilmiş bir demo alın.',
      learnMore: 'Daha fazla',
      readMore: 'Yazıyı oku',
      viewAll: 'Tümünü gör',
      whyTitle: 'Neden Kron?',
      whyBody:
          'Kron, BİT erişim kontrolü, servis aktivasyonu ve siber güvenlik alanlarındaki en ileri yazılım ürünleriyle işinize değer katar.',
    },
    stats: [
      { label: 'Kıta', value: '6' },
      { label: 'Ülke', value: '35+' },
      { label: 'Partner', value: '200+' },
      { label: 'Kurulum', value: '1500+' },
    ],
    form: {
      title: 'İletişime geçin',
      subtitle: 'İhtiyaçlarınızı kısaca anlatın, bir iş günü içinde size dönelim.',
      name: 'Ad soyad',
      email: 'Kurumsal e-posta',
      company: 'Şirket',
      phone: 'Telefon (opsiyonel)',
      message: 'Size nasıl yardımcı olabiliriz?',
      kvkkLabel: 'Gizlilik Politikası kapsamında kişisel verilerimin işlenmesine onay veriyorum.',
      marketingLabel: 'Kron\'dan pazarlama iletişimleri almak istiyorum.',
      submit: 'Mesaj gönder',
      submitting: 'Gönderiliyor…',
      success: 'Teşekkürler — mesajınız alındı. En kısa sürede size döneceğiz.',
      error: 'Bir sorun oluştu. Lütfen tekrar deneyin.',
      kvkkRequired: 'Devam etmek için gizlilik bildirimini kabul etmelisiniz.',
    },
    footer: {
      products: 'Ürünler',
      company: 'Şirket',
      resources: 'Kaynaklar',
      copyright: '© 2007–2026 Kron. Tüm hakları saklıdır.',
      newsletter: 'Bültenimize abone olun',
      newsletterCta: 'Abone ol',
    },
    about: {
      eyebrow: 'Hakkımızda',
      title: 'Kritik kurumların güvendiği teknoloji ortağı',
      subtitle:
          '18 yıldır Kron, bankaları, telekomları, enerji şebekelerini ve devletleri güvence altına alan görünmez altyapıyı inşa ediyor — 35+ ülkede ve 1.500\'ü aşkın kurulumla.',
      ctaPrimary: 'Ekibimizle görüşün',
      ctaSecondary: 'Ürünlerimizi inceleyin',
      storyEyebrow: 'Hikayemiz',
      storyTitle: 'Mühendisler tarafından inşa edildi, kurumlar tarafından güvenildi',
      storyBody1:
          '2007 yılında İstanbul\'da kurulan Kron, net bir inançla yola çıktı: en kritik sistemler en titiz güvenliği hak eder. Dijital altyapının omurgası olan telekom operatörlerine hizmet vererek başladık ve KuppingerCole tarafından birden fazla kategoride Lider olarak tanınan global bir siber güvenlik şirketine dönüştük.',
      storyBody2:
          'Bugün Kron; takım ruhu, inovasyon, merak ve dürüstlük değerleri etrafında birleşmiş, hiyerarşisiz bir organizasyon yapısı içinde alanlarında saygın yetkin mühendis ve araştırmacılardan oluşuyor. Yeni nesil teknolojiler geliştirme yarışında stratejik olarak insan kaynağımıza öncelik veriyoruz.',
      storyBody3:
          'Ayrıcalıklı erişim yönetiminden veri güvenliğine, telekom analitiğine kadar geliştirdiğimiz her ürün aynı amaca hizmet ediyor: en kritik olanı, ödün vermeden korumak.',
      timeline: [
        { year: '2007', label: 'İstanbul\'da kuruldu' },
        { year: '2014', label: '10+ ülkeye genişledi' },
        { year: '2019', label: 'KuppingerCole Lider unvanı' },
        { year: '2024', label: '1.500+ küresel kurulum' },
        { year: '2026', label: 'Bugün 35+ ülkede güvenlik sağlıyor' },
      ],
      valuesEyebrow: 'Neyi savunuyoruz',
      valuesTitle: 'Çalışmamızı şekillendiren değerler',
      valuesSubtitle:
          'Bunlar duvardaki posterler değil. İşe alımdan ürün geliştirmeye, müşteri hizmetine kadar her gün bizi yönlendiriyor.',
      values: [
        {
          title: 'Takım ruhu',
          description: 'Tek bir birim olarak hareket ederiz. Silolar yok, bizi yavaşlatan hiyerarşiler yok — sadece ortak amaç.',
          icon: 'users',
        },
        {
          title: 'İnovasyon',
          description: 'Ar-Ge\'ye sürekli yatırım yapıyoruz çünkü güvenlik tehditleri asla durmuyor, biz de durmuyoruz.',
          icon: 'lightbulb',
        },
        {
          title: 'Merak',
          description: 'Daha zor soruları soruyoruz. Her ürün kararı, müşteri probleminin derinden anlaşılmasıyla başlar.',
          icon: 'compass',
        },
        {
          title: 'İletişim',
          description: 'Net, doğrudan ve şeffaf — hem şirket içinde hem de iş ortaklarımızla.',
          icon: 'message-circle',
        },
        {
          title: 'Tutku',
          description: 'Siber güvenliği bir zanaat olarak görüyoruz. Koruduğumuz sistemler önemli olduğu için yaptığımız iş önemli.',
          icon: 'flame',
        },
        {
          title: 'Cesaret',
          description: 'Başkalarının kaçındığı zor problemleri üstleniyoruz. Kritik öneme sahip işlerde kestirme yola yer yoktur.',
          icon: 'shield',
        },
        {
          title: 'Dürüstlük',
          description: 'Söylediğimizi yaparız, rahatsız edici olsa bile. Güven, tutarlılıkla kazanılır.',
          icon: 'badge-check',
        },
      ],
      officesEyebrow: 'Küresel varlık',
      officesTitle: 'Müşterilerimizin olduğu her yerde, yanlarındayız',
      officesSubtitle:
          'Üç kıtaya yayılan ofislerimizle ekiplerimiz hızlı yanıt ve derin yerel uzmanlık sunmak için konumlandırılmıştır.',
      offices: [
        { city: 'İstanbul', country: 'Türkiye', role: 'Genel Merkez', lat: 41.0082, lng: 28.9784 },
        { city: 'Ankara', country: 'Türkiye', role: 'Mühendislik', lat: 39.9334, lng: 32.8597 },
        { city: 'İzmir', country: 'Türkiye', role: 'Ar-Ge Merkezi', lat: 38.4237, lng: 27.1428 },
        { city: 'New Jersey', country: 'Amerika Birleşik Devletleri', role: 'Amerika Ofisi', lat: 40.0583, lng: -74.4057 },
      ],
      statsEyebrow: 'Rakamlarla',
      statsTitle: 'Güvenle inşa edilmiş bir sicil',
      statsItems: [
        { value: '18+', label: 'Yıllık mühendislik' },
        { value: '1.500+', label: 'Küresel kurulum' },
        { value: '35+', label: 'Hizmet verilen ülke' },
        { value: '200+', label: 'Aktif iş ortağı' },
      ],
      ctaTitle: 'Kurumunuzu nasıl güvence altına alabileceğimizi görmek ister misiniz?',
      ctaSubtitle:
          'Mühendislerimiz, ortamınızı tartışmak ve ihtiyaçlarınıza uygun bir kurulum tasarlamak için hazır.',
      ctaButton: 'Görüşme planlayın',
    },
  },
} as const;

export function t(locale: Locale | string | undefined) {
  if (locale && locale in dict) {
    return dict[locale as Locale];
  }
  return dict[defaultLocale];
}