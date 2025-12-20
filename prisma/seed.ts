import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')
  // Initializing database with Indonesian content

  // 1. Create User
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {
      password: hashedPassword
    },
    create: {
      email: 'demo@example.com',
      name: 'Trader Muda',
      password: hashedPassword,
      role: 'USER',
      xp: 2450,
      profile: {
        create: {
            bio: 'Learning to trade responsibly.',
            riskProfile: 'MEDIUM',
            interests: JSON.stringify(['Stocks', 'Crypto']),
            age: 25,
            gender: 'Male',
            education: 'Bachelor',
            occupation: 'Software Engineer',
            monthlyIncome: '> 10jt',
            region: 'Jakarta',
            numberOfStocks: 5
        }
      }
    },
  })
  console.log(`Created user: ${user.name}`)

  // 2. Glossary Items (13 items)
  const glossaryTerms = [
    {
      term: 'IPO',
      definition: 'Initial Public Offering: Penawaran saham perdana perusahaan kepada publik di bursa efek.',
      category: 'General'
    },
    {
      term: 'IHSG',
      definition: 'Indeks Harga Saham Gabungan: Indeks yang mengukur kinerja seluruh saham yang tercatat di Bursa Efek Indonesia.',
      category: 'General'
    },
    {
      term: 'LQ45',
      definition: 'Indeks yang terdiri dari 45 saham dengan likuiditas tinggi dan kapitalisasi pasar besar.',
      category: 'General'
    },
    {
      term: 'PER',
      definition: 'Price to Earnings Ratio: Rasio valuasi yang membandingkan harga saham dengan laba per lembar saham (EPS).',
      category: 'Analysis'
    },
    {
      term: 'PBV',
      definition: 'Price to Book Value: Rasio yang membandingkan harga saham dengan nilai buku per lembar saham.',
      category: 'Analysis'
    },
    {
      term: 'ROE',
      definition: 'Return on Equity: Rasio profitabilitas yang mengukur kemampuan perusahaan menghasilkan laba dari modal pemegang saham.',
      category: 'Analysis'
    },
    {
      term: 'DER',
      definition: 'Debt to Equity Ratio: Rasio utang terhadap modal. Semakin kecil semakin baik kesehatan finansial perusahaan.',
      category: 'Analysis'
    },
    {
      term: 'EPS',
      definition: 'Earnings Per Share: Laba per lembar saham. Indikator profitabilitas perusahaan.',
      category: 'Analysis'
    },
    {
      term: 'Bid/Offer',
      definition: 'Bid adalah harga permintaan beli, sedangkan Offer (Ask) adalah harga penawaran jual.',
      category: 'Trading'
    },
    {
      term: 'Lot',
      definition: 'Satuan perdagangan saham. Di Indonesia, 1 lot setara dengan 100 lembar saham.',
      category: 'Trading'
    },
    {
      term: 'Cut Loss',
      definition: 'Tindakan menjual saham di harga yang lebih rendah dari harga beli untuk membatasi kerugian.',
      category: 'Trading'
    },
    {
      term: 'Bullish',
      definition: 'Kondisi pasar dimana harga-harga saham cenderung naik.',
      category: 'Market Sentiment'
    },
    {
      term: 'Bearish',
      definition: 'Kondisi pasar dimana harga-harga saham cenderung turun.',
      category: 'Market Sentiment'
    },
    {
      term: 'Sideways',
      definition: 'Kondisi pasar dimana harga cenderung mendatar, tidak naik signifikan dan tidak turun signifikan.',
      category: 'Market Sentiment'
    }
  ];

  for (const item of glossaryTerms) {
    await prisma.glossaryItem.upsert({
      where: { term: item.term },
      update: item,
      create: item,
    })
  }
  console.log(`Seeded ${glossaryTerms.length} glossary items.`)

  // 3. Articles (5 items)
  const articles = [
      {
          title: "Mengenal Investasi Saham untuk Pemula",
          slug: "mengenal-investasi-saham",
          category: "Basics",
          content: "Saham adalah bukti kepemilikan nilai sebuah perusahaan. Dengan membeli saham, Anda menjadi pemilik sebagian kecil dari perusahaan tersebut. Keuntungan saham berasal dari Capital Gain (kenaikan harga) dan Dividen (pembagian laba).",
          imageUrl: "https://images.unsplash.com/photo-1611974765270-ca12586343bb?auto=format&fit=crop&q=80&w=400"
      },
      {
          title: "Cara Membaca Candlestick Chart",
          slug: "cara-baca-candlestick",
          category: "Technical",
          content: "Candlestick chart adalah jenis grafik harga yang digunakan dalam analisis teknikal. Terdiri dari Body (badan) dan Wick (sumbu). Hijau/Putih artinya harga naik (Close > Open), Merah/Hitam artinya harga turun (Close < Open).",
          imageUrl: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&q=80&w=400"
      },
      {
          title: "Memilih Saham Blue Chip: Strategi Aman",
          slug: "strategi-blue-chip",
          category: "Strategy",
          content: "Saham Blue Chip adalah saham perusahaan besar dengan reputasi baik, fundamental kuat, dan rutin membagi dividen. Contohnya BBCA, BBRI, TLKM, ASII. Cocok untuk investor pemula dengan profil risiko konservatif.",
          imageUrl: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=400"
      },
      {
          title: "Psikologi Trading: Mengatasi FOMO",
          slug: "mengatasi-fomo",
          category: "Psychology",
          content: "FOMO (Fear of Missing Out) adalah ketakutan ketinggalan profit saat harga saham naik tinggi. Hal ini sering membuat trader beli di pucuk. Kunci mengatasinya adalah disiplin pada Trading Plan dan tidak emosional.",
          imageUrl: "https://images.unsplash.com/photo-1533073526757-2c8ca1df9f1c?auto=format&fit=crop&q=80&w=400"
      },
      {
          title: "Analisis Laporan Keuangan: Neraca & Laba Rugi",
          slug: "analisis-laporan-keuangan",
          category: "Fundamental",
          content: "Laporan Keuangan adalah 'rapot' perusahaan. Neraca menunjukkan posisi Aset, Utang, dan Modal. Laporan Laba Rugi menunjukkan Pendapatan dan Profitabilitas. Perhatikan pertumbuhan Laba Bersih yang konsisten.",
          imageUrl: "https://images.unsplash.com/photo-1554224155-98406894dabb?auto=format&fit=crop&q=80&w=400"
      }
  ];

  for (const article of articles) {
      await prisma.article.upsert({
          where: { slug: article.slug },
          update: article,
          create: article
      })
  }
  console.log(`Seeded ${articles.length} articles.`)

  // 4. Learning Path Lessons (9 items)
  const lessons = [
    // Beginner
    {
      title: 'Pengenalan Pasar Modal',
      slug: 'market-intro',
      description: 'Pahami dasar-dasar investasi saham, IHSG, dan cara kerja bursa efek di Indonesia (IDX, KPEI, KSEI).',
      content: 'Pasar modal adalah tempat bertemunya pihak yang membutuhkan dana jangka panjang dengan pihak yang membutuhkan sarana investasi...',
      duration: 15,
      level: 'Beginner',
      order: 1,
      connectUser: true
    },
    {
      title: 'Saham vs Obligasi vs Reksadana',
      slug: 'asset-classes',
      description: 'Perbandingan risiko dan imbal hasil antara berbagai kelas aset investasi.',
      content: 'Saham adalah bukti kepemilikan, Obligasi adalah surat utang, dan Reksadana adalah wadah himpunan dana...',
      duration: 20,
      level: 'Beginner',
      order: 2,
    },
    {
      title: 'Membaca Indikator Pasar',
      slug: 'market-indicators',
      description: 'Cara membaca candlestick chart sederhana, volume perdagangan, dan running trade.',
      content: 'Candlestick menggambarkan pergerakan harga dalam periode tertentu. Hijau berarti naik, Merah berarti turun...',
      duration: 25,
      level: 'Beginner',
      order: 3,
    },
    
    // Intermediate
    {
      title: 'Analisis Fundamental: Laporan Keuangan',
      slug: 'fundamental-1',
      description: 'Cara membaca laporan keuangan sederhana (Neraca, Laba Rugi) dan menilai kesehatan perusahaan.',
      content: 'Laporan keuangan adalah rapot perusahaan. Aset = Kewajiban + Ekuitas...',
      duration: 30,
      level: 'Intermediate',
      order: 4,
    },
    {
      title: 'Analisis Teknikal: Tren & Support',
      slug: 'technical-trends',
      description: 'Mengidentifikasi tren pasar (Uptrend, Downtrend, Sideways) dan area Support/Resistance.',
      content: 'Trend is your friend. Garis trendline menghubungkan titik-titik terendah (uptrend) atau tertinggi (downtrend)...',
      duration: 35,
      level: 'Intermediate',
      order: 5,
    },
    {
      title: 'Psikologi Trading',
      slug: 'trading-psychology',
      description: 'Mengelola emosi Fear & Greed serta disiplin dalam rencana trading.',
      content: 'Musuh terbesar trader adalah dirinya sendiri. FOMO (Fear of Missing Out) sering menyebabkan kerugian...',
      duration: 20,
      level: 'Intermediate',
      order: 6,
    },

    // Advanced
    {
      title: 'Manajemen Risiko & Money Management',
      slug: 'risk-management',
      description: 'Strategi Position Sizing, Risk/Reward Ratio, dan penggunaan Stop Loss yang efektif.',
      content: 'Jangan taruh semua telur dalam satu keranjang. Batasi kerugian maksimal 2% dari total modal per trade...',
      duration: 40,
      level: 'Advanced',
      order: 7,
    },
    {
      title: 'Valuasi Saham Lanjutan',
      slug: 'advanced-valuation',
      description: 'Menghitung nilai intrinsik saham menggunakan metode Discounted Cash Flow (DCF).',
      content: 'Harga adalah yang anda bayar, nilai adalah yang anda dapatkan. DCF memproyeksikan arus kas masa depan...',
      duration: 45,
      level: 'Advanced',
      order: 8,
    },
    {
      title: 'Strategi Dividen Investing',
      slug: 'dividend-strategy',
      description: 'Membangun passive income jangka panjang melalui saham-saham pembagi dividen rutin.',
      content: 'Dividend Yield vs Dividend Payout Ratio. Mencari perusahaan cash-cow yang loyal membagi keuntungan...',
      duration: 30,
      level: 'Advanced',
      order: 9,
    },
  ]

  for (const lesson of lessons) {
    const { connectUser, ...data } = lesson;
    await prisma.lesson.upsert({
      where: { slug: lesson.slug },
      update: data,
      create: {
        ...data,
        usersCompleted: connectUser ? { connect: { id: user.id } } : undefined
      },
    })
  }
  console.log(`Seeded ${lessons.length} lessons.`)

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
