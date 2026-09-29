export interface Article {
  slug: string;
  titleFa: string;
  titleEn: string;
  excerptFa: string;
  excerptEn: string;
  paragraphsFa: string[];
  paragraphsEn: string[];
  date: string;
  categoryFa: string;
  categoryEn: string;
  readMinutes: number;
}

export const articles: Article[] = [
  {
    slug: "why-qaenat-saffron",
    titleFa: "چرا زعفران قائنات خاص است؟",
    titleEn: "Why Qaenat Saffron Is Special",
    excerptFa:
      "خاک، آفتاب و دست‌های کشاورز — سه عنصری که زعفران قائنات را به استانداردی جهانی تبدیل کرده است.",
    excerptEn:
      "Soil, sun, and the hands of the farmer — three elements that made Qaenat saffron a global standard.",
    paragraphsFa: [
      "زعفران قائنات در شرق ایران، جایی که آفتاب سوزان با شب‌های سرد کویر روبرو می‌شود، رشد می‌کند. این تضاد دمایی، گیاه زعفران را وادار می‌کند تا ترکیبات معطر خود را برای بقا غلیظ‌تر کند — و همین غلظت است که عطر و رنگ زعفران قائنات را از هر جای دیگری متمایز می‌کند.",
      "کشاورزان قائنات نسل به نسل آموخته‌اند که برداشت گل زعفران باید پیش از طلوع آفتاب انجام شود. گل‌هایی که در ساعات اولیه صبح چیده می‌شوند، هنوز رطوبت شب را در خود دارند و در فرآیند خشک‌کردن سنتی، عطر بیشتری حفظ می‌کنند.",
      "در علی‌بازار، هر بچ زعفران قائنات را با آزمایش رنگ‌دهی و تست اصالت تأیید می‌کنیم. تنها زعفرانی که رنگ‌دهی بالای ۲۴۰ واحد داشته باشد، به قفسه‌های ما راه پیدا می‌کند. این یعنی یک گرم زعفران ما می‌تواند چندین برابر زعفران‌های تجاری معمولی رنگ بدهد.",
      "اگر به دنبال طعم واقعی زعفران ایرانی هستید، زعفران سرگل قائنات انتخابی است که کشاورزان خودشان هم برای خانه‌شان استفاده می‌کنند.",
    ],
    paragraphsEn: [
      "Qaenat saffron grows in eastern Iran, where scorching daytime sun meets cold desert nights. This temperature contrast forces the saffron crocus to concentrate its aromatic compounds for survival — and that concentration is what sets Qaenat saffron apart from anywhere else in the world.",
      "Qaenat farmers have known for generations that saffron flowers must be harvested before sunrise. Flowers picked in the early hours still carry the night's moisture, and during traditional sun-drying, they retain more aroma than those picked later in the day.",
      "At AliBazar, every batch of Qaenat saffron is lab-tested for coloring strength and authenticity. Only saffron exceeding 240 units of coloring strength makes it to our shelves. That means one gram of our saffron can deliver several times the color of ordinary commercial saffron.",
      "If you're looking for the true taste of Iranian saffron, Qaenat Sargol is the choice that local farmers themselves use at home.",
    ],
    date: "2025-01-15",
    categoryFa: "داستان",
    categoryEn: "Story",
    readMinutes: 4,
  },
  {
    slug: "storing-saffron-spices",
    titleFa: "راهنمای نگهداری زعفران و ادویه",
    titleEn: "A Guide to Storing Saffron and Spices",
    excerptFa:
      "زعفران گران‌بهاترین ادویه جهان است — اما اگر درست نگهداری نشود، عطرش را در چند ماه از دست می‌دهد.",
    excerptEn:
      "Saffron is the world's most expensive spice — but without proper storage, it loses its aroma within months.",
    paragraphsFa: [
      "زعفران سه دشمن اصلی دارد: نور، رطوبت، و هوا. هر یک از این‌ها به‌تنهایی می‌تواند عطر زعفران را در عرض چند هفته از بین ببرد. اگر می‌خواهید زعفرانی که خریده‌اید تا سال‌ها طعم و عطر اصلی خود را حفظ کند، این پنج قاعده را رعایت کنید.",
      "اول، ظرف شیشه‌ای تیره. زعفران را از بسته‌بندی پلاستیکی یا کاغذی به یک شیشه کوچک تیره یا مات منتقل کنید. شیشه‌های کهربایی رنگ بهترین انتخاب هستند.",
      "دوم، درِ محکم. هر بار که شیشه را باز می‌کنید، هوا وارد آن می‌شود. سعی کنید شیشه را با یک درِ پیچی محکم ببندید و تنها زمانی باز کنید که واقعاً نیاز دارید.",
      "سوم، دور از نور. نور مستقیم خورشید عطر زعفران را به‌سرعت تخریب می‌کند. کابینت یا کشوی بسته بهترین محل نگهداری است. یخچال هم جای مناسبی است به‌شرط آنکه شیشه در محفظه‌ی در بسته باشد.",
      "چهارم، دور از ادویه‌های قوی. زعفران بوی ادویه‌های دیگر را جذب می‌کند. اگر آن را کنار سیر خشک یا پودر پیاز نگه دارید، عطر آن تغییر می‌کند. برای ادویه‌های دیگر هم همین قاعده صدق می‌کند — سماق، لیمو عمانی، و پودرهای گیاهی هم باید در ظرف‌های در بسته و در جای خشک نگهداری شوند.",
      "پنجم، تاریخ خرید را یادداشت کنید. اگرچه زعفران فاسد نمی‌شود، اما پس از دو سال عطرش به‌طور محسوسی کاهش می‌یابد. اگر نمی‌خواهید همه‌ی زعفران را در یک بازه زمانی کوتاه مصرف کنید، بهتر است آن را در بسته‌های کوچک خریداری کنید.",
    ],
    paragraphsEn: [
      "Saffron has three main enemies: light, humidity, and air. Any of these alone can destroy saffron's aroma within weeks. If you want your purchase to keep its original flavor for years, follow these five rules.",
      "First, use dark glass. Transfer saffron from plastic or paper packaging to a small dark or opaque jar. Amber-colored glass is the best choice.",
      "Second, seal it tight. Every time you open the jar, air gets in. Use a screw-top lid and open it only when truly needed.",
      "Third, keep it away from light. Direct sunlight breaks down saffron's aroma quickly. A closed cabinet or drawer is ideal. The refrigerator also works — as long as the jar stays sealed and inside a container.",
      "Fourth, keep it away from strong spices. Saffron absorbs the odors of other spices. Stored next to dried garlic or onion powder, its aroma shifts. The same rule applies to other spices — sumac, dried limes, and herbal powders should all be kept in sealed containers in a dry place.",
      "Fifth, note the purchase date. Though saffron doesn't spoil, its aroma noticeably fades after two years. If you don't plan to use it all quickly, buy in small batches.",
    ],
    date: "2025-02-03",
    categoryFa: "راهنما",
    categoryEn: "Guide",
    readMinutes: 3,
  },
  {
    slug: "rafsanjan-pistachio-orchards",
    titleFa: "قصه‌ای از باغ‌های پسته رفسنجان",
    titleEn: "A Story From Rafsanjan's Pistachio Orchards",
    excerptFa:
      "پشت هر پسته‌ای که روی میز شما می‌رسد، ماه‌ها کار و صبر باغ‌داران رفسنجان نهفته است.",
    excerptEn:
      "Behind every pistachio on your table are months of work and patience from Rafsanjan's growers.",
    paragraphsFa: [
      "پسته، درخت صبر است. یک درخت پسته تازه کاشته‌شده، حدود هفت تا ده سال زمان می‌برد تا اولین محصول قابل‌برداشت بدهد. این یعنی باغ‌دار رفسنجانی که امروز درخت می‌کارد، در واقع محصول را برای فرزند خودش آماده می‌کند.",
      "برداشت پسته در اواخر مرداد و اوایل شهریور انجام می‌شود. کارگران با دست پوست سبز پسته‌ها را جدا می‌کنند — کاری که نیاز به تجربه دارد چون پوست پسته می‌تواند دست را لکه‌دار کند.",
      "پس از پوست‌گیری، پسته‌ها باید به‌سرعت خشک شوند. اگر رطوبت بیش از حد باقی بماند، پسته کپک می‌زند و طعمش تلخ می‌شود. سنتی‌ترین روش، خشک‌کردن زیر آفتاب مستقیم است که دو تا سه روز طول می‌کشد.",
      "باغ‌داران قدیمی رفسنجان معتقدند که پسته‌ای که زیر آفتاب طبیعی خشک شده باشد، طعم شیرین‌تری دارد از پسته‌ای که با دستگاه خشک شده. در علی‌بازار، ما ترجیح می‌دهیم با باغ‌دارانی کار کنیم که هنوز به روش سنتی پایبند هستند.",
      "پسته اکبری که ما عرضه می‌کنیم، از باغ‌های منطقه رفسنجان می‌آید. هر بچ پیش از ارسال آزمایش سموم، رطوبت، و طعم می‌شود. آنچه به دست شما می‌رسد، نه‌فقط پسته است — نتیجه سال‌ها تلاش یک باغ‌دار است.",
    ],
    paragraphsEn: [
      "The pistachio tree is a tree of patience. A newly planted tree takes seven to ten years to produce its first harvestable crop. This means a Rafsanjan grower who plants today is preparing the harvest for their own children.",
      "Harvest happens in late August and early September. Workers peel the green husks by hand — a task that requires experience, since the husks stain skin and clothing.",
      "After hulling, pistachios must dry quickly. If too much moisture remains, the nuts mold and their flavor turns bitter. The most traditional method is direct sun-drying, which takes two to three days.",
      "Old Rafsanjan growers believe sun-dried pistachios have a sweeter flavor than machine-dried ones. At AliBazar, we prefer to work with growers who still hold to traditional methods.",
      "The Akbari pistachios we offer come from Rafsanjan orchards. Each batch is tested for contaminants, moisture, and taste before it ships. What reaches you is not just a pistachio — it's the result of years of one grower's effort.",
    ],
    date: "2025-02-20",
    categoryFa: "پشت‌صحنه",
    categoryEn: "Behind the Scenes",
    readMinutes: 4,
  },
  {
    slug: "yalda-night-nuts",
    titleFa: "شب یلدا و آجیل ایرانی",
    titleEn: "Yalda Night and Iranian Nuts",
    excerptFa:
      "درازترین شب سال، بهانه‌ای برای گردهم‌آمدن خانواده‌ها دور ظرف آجیل و انار.",
    excerptEn:
      "The longest night of the year — a reason for families to gather around bowls of nuts and pomegranates.",
    paragraphsFa: [
      "شب یلدا در فرهنگ ایرانی، شب تولد خورشید است. درازترین شب سال که از فردایش، روزها شروع به بلندتر شدن می‌کنند. این شب، خانواده‌های ایرانی دور هم جمع می‌شوند و آجیل، انار، هندوانه و شیرینی می‌خورند.",
      "آجیل شب یلدا خودش یک عالمه رسم و رسوم دارد. ترکیب سنتی شامل پسته، بادام، گردو، فندق، تخمه، کشمش، و انجیر خشک است. هر خانواده ممکن است ترکیب خودش را داشته باشد — بعضی‌ها پسته را بیشتر دوست دارند، بعضی‌ها تخمه.",
      "آنچه در همه‌ی خانه‌ها ثابت است، این است که آجیل باید تازه باشد. آجیل کهنه یا خیلی شور، لذت شب یلدا را از بین می‌برد. به همین دلیل، بسیاری از خانواده‌های ایرانی در روزهای منتهی به یلدا از فروشگاه‌های معتبر آجیل تازه تهیه می‌کنند.",
      "در علی‌بازار، بسته‌ی شب یلدا را طوری طراحی کرده‌ایم که آماده‌ی پذیرایی باشد: پسته اکبری خندان، بادام مامرا، مغز گردو، انجیر خشک استهبان، کشمش سبز و خرمای پیارم. یک ظرف آماده که فقط باید بازش کنید.",
      "شب یلدا فقط یک شب نیست — بهانه‌ای است برای اینکه به هم یادآوری کنیم که حتی در تاریک‌ترین شب سال، کنار هم بودن روشنایی می‌آورد.",
    ],
    paragraphsEn: [
      "Yalda night in Persian culture is the night the sun is reborn. The longest night of the year, after which the days begin to grow longer. On this night, Iranian families gather to share nuts, pomegranates, watermelon, and sweets.",
      "Yalda nuts come with their own traditions. The classic mix includes pistachios, almonds, walnuts, hazelnuts, seeds, raisins, and dried figs. Each family may have its own combination — some prefer more pistachios, others more seeds.",
      "What's constant in every home is freshness. Stale or overly salted nuts ruin the joy of Yalda night. That's why many Iranian families buy from trusted stores in the days leading up to Yalda.",
      "At AliBazar, our Yalda box is designed to be served directly: Akbari pistachios, Mamra almonds, walnut kernels, Estahban dried figs, green raisins, and Piarom dates. A ready-to-serve platter — just open it.",
      "Yalda night is not just one night — it's a reason to remind each other that even on the darkest night of the year, being together brings light.",
    ],
    date: "2025-03-05",
    categoryFa: "فرهنگ",
    categoryEn: "Culture",
    readMinutes: 3,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}