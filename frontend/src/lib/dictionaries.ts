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
  },
} as const;

export function t(locale: Locale | string | undefined) {
  if (locale && locale in dict) {
    return dict[locale as Locale];
  }
  return dict[defaultLocale];
}