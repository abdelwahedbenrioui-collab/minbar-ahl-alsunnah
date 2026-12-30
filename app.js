const hadiths = [
  {
    text: "«مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ»",
    source: "رواه مسلم",
    benefit: "طلب العلم الشرعي من أعظم القربات التي ترفع الدرجات وتنير البصيرة في الدنيا والآخرة."
  },
  {
    text: "«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»",
    source: "رواه البخاري",
    benefit: "الاشتغال بكتاب الله تلاوةً وتدبراً وعملاً وتعليماً هو أشرف ما تُنفق فيه الأعمار."
  },
  {
    text: "«مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ»",
    source: "متفق عليه",
    benefit: "الفقه في الدين علامة إرادة الله الخير بعبده، لأنه يهديه إلى صواب العبادة والمعاملة."
  },
  {
    text: "«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»",
    source: "متفق عليه",
    benefit: "إخلاص النية لله تعالى هو أساس قبول كل عمل صالح ومضاعفة أجره."
  }
];

const lessonsData = [
  {
    id: 1,
    category: "aqeedah",
    categoryLabel: "العقيدة",
    title: "أصول الإيمان وأثرها في ثبات المسلم",
    speaker: "هاشم عبد الواحد",
    duration: "34:20",
    durationSeconds: 2060,
    summary: "شرح ميسّر لأركان الإيمان الستة وكيف تنعكس على طمأنينة القلب واستقامة السلوك."
  },
  {
    id: 2,
    category: "khutbah",
    categoryLabel: "خطب الجمعة",
    title: "الوسطية والاعتدال في منهج أهل السنة",
    speaker: "هاشم عبد الواحد",
    duration: "26:15",
    durationSeconds: 1575,
    summary: "خطبة جمعة حول معالم التوسط الشرعي بين الإفراط والتفريط في الفهم والتطبيق."
  },
  {
    id: 3,
    category: "fiqh",
    categoryLabel: "الفقه",
    title: "فقه الطهارة والصلاة — أحكام ميسرة",
    speaker: "هاشم عبد الواحد",
    duration: "41:10",
    durationSeconds: 2470,
    summary: "بيان عملي لأهم مسائل الطهارة وصفة صلاة النبي ﷺ بالأدلة الصحيحة."
  },
  {
    id: 4,
    category: "tazkiyah",
    categoryLabel: "التزكية والأخلاق",
    title: "حفظ اللسان وسلامة الصدر",
    speaker: "هاشم عبد الواحد",
    duration: "29:45",
    durationSeconds: 1785,
    summary: "تأملات إيمانية في آفات اللسان وسبل تزكية النفس وإصلاح ذات البين."
  }
];

const articlesData = [
  {
    id: 1,
    category: "manhaj",
    categoryLabel: "المنهج",
    title: "معالم منهج أهل السنة والجماعة في الاستدلال",
    readTime: "5 دقائق قراءة",
    author: "هاشم عبد الواحد",
    excerpt: "عرض موجز لقواعد التلقي والاستدلال بالكتاب والسنة وفهم الصحابة الكرام.",
    body: [
      "يقوم منهج أهل السنة والجماعة على أصلين عظيمين: التسليم التام لوحي الله تعالى في كتابه وسنة نبيه ﷺ، وفهمهما وفق منهج الصحابة والتابعين الذين شهدوا التنزيل وعرفوا مقاصد الشريعة.",
      "ومن أبرز خصائص هذا المنهج الجمع بين النصوص وعدم ضرب بعضها ببعض، وتقديم النقل الصحيح على الأهواء والآراء المجردة، مع رعاية مقاصد الشريعة في جلب المصالح ودرء المفاسد.",
      "كما يتميز أهل السنة بالرحمة بالخلق، والرفق في الدعوة، والإنصاف مع المخالف، والابتعاد عن التعصب المذموم للأشخاص أو الفرق."
    ]
  },
  {
    id: 2,
    category: "seerah",
    categoryLabel: "السيرة",
    title: "دروس تربوية من الهجرة النبوية المباركة",
    readTime: "6 دقائق قراءة",
    author: "هاشم عبد الواحد",
    excerpt: "كيف جمع النبي ﷺ بين كمال التوكل على الله والأخذ الدقيق بالأسباب.",
    body: [
      "لم تكن الهجرة النبوية مجرد انتقال مكاني، بل كانت مدرسة متكاملة في التخطيط وحسن التوكل على الله تعالى وبناء المجتمع المسلم.",
      "لقد أعد النبي ﷺ للرحلة عدتها من الرفيق والدليل والتموين وكتمان الخبر، ثم فوض أمره كله إلى الله، ليعلم الأمة أن التوكل الحقيقي لا ينافي الأخذ بالأسباب.",
      "وبعد الوصول إلى المدينة، بدأ ﷺ ببناء المسجد والمؤاخاة بين المهاجرين والأنصار، فكان ذلك أساس الدولة الراشدة."
    ]
  },
  {
    id: 3,
    category: "family",
    categoryLabel: "الأسرة والمجتمع",
    title: "البيت المسلم: المودة والرحمة والقدوة الحسنة",
    readTime: "4 دقائق قراءة",
    author: "هاشم عبد الواحد",
    excerpt: "ركائز استقرار الأسرة المسلمة وتربية الأبناء على القيم النبوية.",
    body: [
      "الأسرة هي اللبنة الأولى في بناء المجتمع الصالح، وقد جعل الله تعالى المودة والرحمة أساس العلاقة الزوجية.",
      "وتتحقق التربية الناجحة للأبناء بالقدوة الحسنة قبل الوعظ، وبإشاعة جو من الأمان والمحاورة والرفق، مع غرس محبة الله ورسوله ﷺ في قلوبهم منذ الصغر."
    ]
  }
];

const fatwasData = [
  {
    question: "ما حكم الجمع بين الصلاتين بسبب العمل أو السفر؟",
    answer: "يجوز الجمع للمسافر سفراً تُقصر فيه الصلاة، أما المقيم في عمله فلا يجمع إلا عند الحرج والمشقة الشديدة التي لا تنفك بغيره، والأصل أداء كل صلاة في وقتها."
  },
  {
    question: "كيف يبدأ طالب العلم المبتدئ في طلب العلم الشرعي؟",
    answer: "يبدأ بتصحيح العقيدة بقراءة مختصر نافع كـ(الأصول الثلاثة)، ثم يتدرج في فقه العبادات بمتن ميسر، مع المداومة على تلاوة القرآن الكريم وحضور مجالس أهل العلم الموثوقين."
  },
  {
    question: "ما ضابط التعامل مع الخلاف الفقهي بين العلماء؟",
    answer: "الخلاف السائغ المعتبر في الفروع يُتعامل معه بالأدب والإنصاف، مع اتباع الدليل الراجح دون تشهير أو تعصب أو هجر للمخالف."
  }
];

const libraryData = [
  {
    id: 1,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "الموسوعة العقدية المحققة: أهل السنة والأشاعرة والماتريدية والمعتزلة",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "8.4 MB",
    file: "books/al-mawsuaa-al-aqadiyya.pdf",
    downloadName: "الموسوعة_العقدية_المحققة_هاشم_عبد_الواحد.pdf",
    desc: "دراسة عقدية مقارنة محققة لمسائل الاعتقاد بين أهل السنة والجماعة والمدارس الكلامية."
  },
  {
    id: 2,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "فتح البصيرة: شرح مبسط موسع لدرء تعارض العقل والنقل",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "8.8 MB",
    file: "books/fath-al-basira.pdf",
    downloadName: "فتح_البصيرة_درء_تعارض_العقل_والنقل_هاشم_عبد_الواحد.pdf",
    desc: "شرح موسع وميسر لكتاب درء تعارض العقل والنقل لشيخ الإسلام ابن تيمية."
  },
  {
    id: 3,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "نور البصيرة: شرح مبسط لدرء تعارض العقل والنقل",
    author: "هاشم عبد الواحد",
    format: "DOCX",
    size: "742 KB",
    file: "books/nur-al-basira.docx",
    downloadName: "نور_البصيرة_درء_تعارض_العقل_والنقل_هاشم_عبد_الواحد.docx",
    desc: "مدخل ميسر لفهم قواعد درء تعارض العقل الصريح مع النقل الصحيح."
  },
  {
    id: 4,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "البرهان المنير في نقض شبهات منكري السنة والشعائر",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "10.2 MB",
    file: "books/al-burhan-al-munir.pdf",
    downloadName: "البرهان_المنير_في_نقض_شبهات_منكري_السنة_والشعائر_هاشم_عبد_الواحد.pdf",
    desc: "تأصيل علمي ورد مفصل بالأدلة الشرعية والعقلية على شبهات منكري السنة النبوية."
  },
  {
    id: 5,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "البيان المبين في نقض أصول ومصطلحات القراءة المعاصرة للتنزيل الحكيم",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "3.9 MB",
    file: "books/al-bayan-al-mubin.pdf",
    downloadName: "البيان_المبين_في_نقض_أصول_القراءة_المعاصرة_هاشم_عبد_الواحد.pdf",
    desc: "نقد علمي منهجي لأصول القراءات المعاصرة المنحرفة للنص القرآني ومصطلحاتها."
  },
  {
    id: 6,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الفلسفة اليونانية ومخالطة الإسلام ونقد المنطق الأرسطي",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "8.1 MB",
    file: "books/al-falsafa-al-yunaniyya.pdf",
    downloadName: "الفلسفة_اليونانية_ونقد_المنطق_الأرسطي_هاشم_عبد_الواحد.pdf",
    desc: "بحث موسع في أثر الفلسفة اليونانية ونقد المنطق الأرسطي في الميزان الشرعي والعقلي."
  },
  {
    id: 7,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "القول السديد في بيان التعسف في التفسير العلمي",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "1.0 MB",
    file: "books/al-qawl-al-sadid.pdf",
    downloadName: "القول_السديد_في_بيان_التعسف_في_التفسير_العلمي_هاشم_عبد_الواحد.pdf",
    desc: "بيان الضوابط المنهجية للتفسير العلمي والتحذير من التكلف والتعسف في تأويل القرآن."
  },
  {
    id: 8,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الميزان المنير في نقض أطروحات أركون",
    author: "هاشم عبد الواحد",
    format: "DOCX",
    size: "819 KB",
    file: "books/al-mizan-al-munir.docx",
    downloadName: "الميزان_المنير_في_نقض_أطروحات_أركون_هاشم_عبد_الواحد.docx",
    desc: "دراسة نقدية مفصلة لأطروحات محمد أركون في قراءة التراث والنص الديني."
  },
  {
    id: 9,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "دفع إيهام من أنكر الرقية الشرعية وإخراج الأرواح قبل الإسلام",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "3.4 MB",
    file: "books/daf-iham-al-ruqya.pdf",
    downloadName: "دفع_إيهام_من_أنكر_الرقية_الشرعية_هاشم_عبد_الواحد.pdf",
    desc: "تحقيق تاريخي وحديثي في إثبات مشروعية الرقية الشرعية والرد على منكريها."
  },
  {
    id: 10,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "بغية المتفقهين في تأصيل الفقه الإسلامي على القواعد الخمس الكبرى",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "3.8 MB",
    file: "books/bughyat-al-mutafaqqihin.pdf",
    downloadName: "بغية_المتفقهين_في_تأصيل_الفقه_الإسلامي_هاشم_عبد_الواحد.pdf",
    desc: "تأصيل فقهي يربط الفروع الفقهية بالقواعد الفقهية الخمس الكبرى بأسلوب واضح."
  },
  {
    id: 11,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "معالم الأصول ونبراس الفصول",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "7.4 MB",
    file: "books/maalim-al-usul.pdf",
    downloadName: "معالم_الأصول_ونبراس_الفصول_هاشم_عبد_الواحد.pdf",
    desc: "كتاب في أصول الفقه يجمع بين تحرير القواعد الأصولية وتوضيح تطبيقاتها."
  },
  {
    id: 12,
    category: "history",
    categoryLabel: "التاريخ والحضارة",
    title: "منارات الحضارة والعمران: إسهامات الإسلام والمسلمين",
    author: "هاشم عبد الواحد",
    format: "DOCX",
    size: "700 KB",
    file: "books/manarat-al-hadara.docx",
    downloadName: "منارات_الحضارة_والعمران_هاشم_عبد_الواحد.docx",
    desc: "توثيق لإسهامات الحضارة الإسلامية وعلماء المسلمين في العلوم والعمران."
  },
  {
    id: 13,
    category: "history",
    categoryLabel: "التاريخ والحضارة",
    title: "تحطيم أوثان التزوير التاريخي",
    author: "هاشم عبد الواحد",
    format: "DOCX",
    size: "114 KB",
    file: "books/tahtim-awthan-al-tazwir.docx",
    downloadName: "تحطيم_أوثان_التزوير_التاريخي_هاشم_عبد_الواحد.docx",
    desc: "كشف الشبهات والمغالطات التاريخية الموجهة ضد التاريخ الإسلامي."
  },
  // كتب ومؤلفات وبحوث مضافة من Google Drive
  {
    id: 14,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "مبحث مفصل في مسألة حوادث لا أول لها عند شيخ الإسلام ابن تيمية",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "706 KB",
    file: "https://drive.google.com/file/d/1JVj7TMVYulKCKkAcD9xRirI2vtbFMrxt/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1JVj7TMVYulKCKkAcD9xRirI2vtbFMrxt",
    downloadName: "مبحث_مفصل_حوادث_لا_أول_لها.pdf",
    desc: "دراسة عقدية محررة في مسألة تسلسل الحوادث عند شيخ الإسلام ابن تيمية."
  },
  {
    id: 15,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "المانع الأخلاقي عند الملحد",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "413 KB",
    file: "https://drive.google.com/file/d/1k7npS11rMSFBhRxA9Ka_3Ui9A6h_ZK3x/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1k7npS11rMSFBhRxA9Ka_3Ui9A6h_ZK3x",
    downloadName: "المانع_الأخلاقي_عند_الملحد.pdf",
    desc: "بحث فكري في نقد الأساس الأخلاقي في الفكر الإلحادي المعاصر."
  },
  {
    id: 16,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الردود العلمية النقلية والعقلية على الطائفة النكرانية (الجزء الأول)",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "4.1 MB",
    file: "https://drive.google.com/file/d/1-aD_nyA1A7dWll-eJNlywNQfETlr9vvV/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1-aD_nyA1A7dWll-eJNlywNQfETlr9vvV",
    downloadName: "الردود_العلمية_على_الطائفة_النكرانية_1.pdf",
    desc: "ردود علمية مؤصلة بالنقل والعقل على شبهات الطائفة النكرانية ومنكري السنة."
  },
  {
    id: 17,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الردود العلمية النقلية والعقلية على الطائفة النكرانية (الجزء الثالث)",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "2.7 MB",
    file: "https://drive.google.com/file/d/1v-fkFl-72qKCzcdlmo2o-QBXCtV2FjER/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1v-fkFl-72qKCzcdlmo2o-QBXCtV2FjER",
    downloadName: "الردود_العلمية_على_الطائفة_النكرانية_3.pdf",
    desc: "استكمال الردود العلمية النقلية والعقلية على شبهات منكري السنة النبوية."
  },
  {
    id: 18,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "كامل البيان المبين في نقض أصول ومصطلحات القراءة المعاصرة للتنزيل الحكيم",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "3.6 MB",
    file: "https://drive.google.com/file/d/1kYjHikiXrYV0zMcL1PXnlQxPxk6SxOxZ/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1kYjHikiXrYV0zMcL1PXnlQxPxk6SxOxZ",
    downloadName: "كامل_البيان_المبين.pdf",
    desc: "النسخة الكاملة في نقض أصول ومصطلحات القراءة المعاصرة للنص القرآني."
  },
  {
    id: 19,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "شرح رسالة التأنيب",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "2.8 MB",
    file: "https://drive.google.com/file/d/1Gw1eoJ0hKybP2AuV5RQTeaPxcQXmpfb3/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1Gw1eoJ0hKybP2AuV5RQTeaPxcQXmpfb3",
    downloadName: "شرح_رسالة_التأنيب.pdf",
    desc: "شرح علمي ميسر لرسالة التأنيب إلى السادة القراء بالتحزيب."
  },
  {
    id: 20,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "رسالة التأنيب إلى السادة القراء بالتحزيب",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "683 KB",
    file: "https://drive.google.com/file/d/1Rj9cQE-PUXxaspLSxvY5nqx1gKCwGAO5/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1Rj9cQE-PUXxaspLSxvY5nqx1gKCwGAO5",
    downloadName: "رسالة_التأنيب_إلى_السادة_القراء_بالتحزيب.pdf",
    desc: "رسالة علمية محققة في آداب تلاوة القرآن الكريم وتحزيب الأوراد."
  },
  {
    id: 21,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "مختصر كيف أخدم الإسلام (مشكول)",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "409 KB",
    file: "https://drive.google.com/file/d/1gCeU7UjqYzRk11Bq1gdm62Rk27OiGyq3/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1gCeU7UjqYzRk11Bq1gdm62Rk27OiGyq3",
    downloadName: "مختصر_كيف_أخدم_الإسلام_مشكل.pdf",
    desc: "مختصر عملي مشكول في سبل نصرة الدين وخدمة الإسلام على بصيرة."
  },
  {
    id: 22,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "حاشية الروض المربع",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "79.2 MB",
    file: "https://drive.google.com/file/d/1yVJWcHarFlr0KFjDWQWGRMQEzIPo0uZB/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1yVJWcHarFlr0KFjDWQWGRMQEzIPo0uZB",
    downloadName: "حاشية_الروض_المربع.pdf",
    desc: "حاشية فقهية موسعة على كتاب الروض المربع في الفقه الحنبلي."
  },
  {
    id: 23,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "بحث معضلة الشر",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "1.3 MB",
    file: "https://drive.google.com/file/d/1Vpq6OSqYrv_yxan6qOmZdeya9Mw3gsG9/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1Vpq6OSqYrv_yxan6qOmZdeya9Mw3gsG9",
    downloadName: "بحث_معضلة_الشر.pdf",
    desc: "معالجة عقدية وعقلية لشبهة معضلة الشر في ميزان الحكمة الإلهية."
  },
  {
    id: 24,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "ازدواجية المعايير عند الأشاعرة",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "11.7 MB",
    file: "https://drive.google.com/file/d/16NMddB3Dz9KtZLYr9ZroC0na-JxtTtyL/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=16NMddB3Dz9KtZLYr9ZroC0na-JxtTtyL",
    downloadName: "ازدواجية_المعايير_عند_الأشاعرة_هاشم_عبد_الواحد.pdf",
    desc: "دراسة نقدية مقارنة في أصول الاستدلال والتأويل لدى المدرسة الأشعرية."
  },
  {
    id: 25,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض مسطحة كما نراها لا كما يصورونها لنا",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "3.2 MB",
    file: "https://drive.google.com/file/d/1eTTG6AVuNgUHJwPXfwhGvYyrvkeDrXg8/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1eTTG6AVuNgUHJwPXfwhGvYyrvkeDrXg8",
    downloadName: "الأرض_مسطحة_كما_نراها.pdf",
    desc: "بحث مطول ومقارن في المسائل الكونية والنقاشات الفلكية المعاصرة."
  },
  {
    id: 26,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الموسوعة التحليلية المشكلة في شرح كتاب لماذا حركوا الأرض",
    author: "هاشم عبد الواحد",
    format: "PDF",
    size: "1.1 MB",
    file: "https://drive.google.com/file/d/1qx7WWEBBHrwc7QNzMn30kYhwLGsYE7Pg/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1qx7WWEBBHrwc7QNzMn30kYhwLGsYE7Pg",
    downloadName: "الموسوعة_التحليلية_لماذا_حركوا_الأرض.pdf",
    desc: "شرح تحليلي مفصل ومشكل لكتاب لماذا حركوا الأرض."
  },
  {
    id: 27,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "بحث في علل الحديث بين الدارقطني والبخاري (Daraqutni & Bukhari Ilal Research)",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "2.3 MB",
    file: "https://drive.google.com/file/d/19GLVq9gxf0vPhKWqNKKchA6ZxzQL-aBI/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=19GLVq9gxf0vPhKWqNKKchA6ZxzQL-aBI",
    downloadName: "daraqutni_bukhari_ilal_research.pdf",
    desc: "دراسة حديثية في منهج الإمام الدارقطني والإمام البخاري في علم علل الحديث."
  },
  {
    id: 28,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "القواعد والضوابط في علل الحديث (Al-Qawaid wal-Dawabit fi Ilal al-Hadith)",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "974 KB",
    file: "https://drive.google.com/file/d/1SU14E3xJCMP4cvuqbcO0_jWq7FYa-x20/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1SU14E3xJCMP4cvuqbcO0_jWq7FYa-x20",
    downloadName: "al_qawaid_wal_dawabit_fi_ilal_al_hadith.pdf",
    desc: "تأصيل للقواعد والضوابط المنهجية المعتمدة لدى المحدثين في تعليل الأحاديث."
  },
  {
    id: 29,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "موسوعة الإعجاز العلمي في القرآن والسنة - آيات الله في الآفاق",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "2.2 MB",
    file: "https://drive.google.com/file/d/1YNgsvxVOP1SNyINdHevjyHTpyP_P8OGF/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1YNgsvxVOP1SNyINdHevjyHTpyP_P8OGF",
    downloadName: "موسوعة_الإعجاز_العلمي_آيات_الله_في_الآفاق.pdf",
    desc: "استعراض لآيات الله في الآفاق والأنفس في ضوء الكتاب والسنة."
  },
  {
    id: 30,
    category: "history",
    categoryLabel: "التاريخ والحضارة",
    title: "الوحدة النفسية وعلاقتها بالمساندة الاجتماعية لدى الأسرى المحررين",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "2.2 MB",
    file: "https://drive.google.com/file/d/1gcyFV2i7mwDsCSJ8Ws-Xao3NU90_ZiEV/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1gcyFV2i7mwDsCSJ8Ws-Xao3NU90_ZiEV",
    downloadName: "الوحدة_النفسية_والمساندة_الاجتماعية.pdf",
    desc: "دراسة ميدانية واجتماعية حول المساندة الاجتماعية للأسرى المحررين."
  },
  {
    id: 31,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "دليل القراءة المعاصرة للتنزيل الحكيم: المنهج والمصطلحات",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "3.5 MB",
    file: "https://drive.google.com/file/d/1fQA6tpF2Oxw9VsmhYWkl8CehCtAGkrMt/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1fQA6tpF2Oxw9VsmhYWkl8CehCtAGkrMt",
    downloadName: "دليل_القراءة_المعاصرة_للتنزيل_الحكيم.pdf",
    desc: "عرض ونقد لمنهج ومصطلحات القراءة المعاصرة للنص القرآني."
  },
  {
    id: 32,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "كتاب القرآن ضد السنة",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "59.7 MB",
    file: "https://drive.google.com/file/d/1TaYe57ZRacvXXz50t6ilXG1Z5Z0ZKWsk/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1TaYe57ZRacvXXz50t6ilXG1Z5Z0ZKWsk",
    downloadName: "كتاب_القرآن_ضد_السنة.pdf",
    desc: "مناقشة علمية لفكرة التعارض المزعوم بين القرآن الكريم والسنة النبوية."
  },
  {
    id: 33,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "مقالات عن الأرض المسطحة",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "1.1 MB",
    file: "https://drive.google.com/file/d/1-8K9k_b0VaEY_LW4DEdJxB5K9ff0T7ND/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1-8K9k_b0VaEY_LW4DEdJxB5K9ff0T7ND",
    downloadName: "مقالات_عن_الأرض_المسطحة.pdf",
    desc: "مجموعة مقالات وبحوث حول هيئة الأرض في النقاشات الفكرية."
  },
  {
    id: 34,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "تجربتي في البحث عن الأرض المسطحة",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "2.2 MB",
    file: "https://drive.google.com/file/d/1vfaNi-gzuj-uyPjUzMRwWyhr_5iqfAkt/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1vfaNi-gzuj-uyPjUzMRwWyhr_5iqfAkt",
    downloadName: "تجربتي_في_البحث_عن_الأرض_المسطحة.pdf",
    desc: "كتاب يستعرض رحلة البحث والملاحظات حول مسألة شكل الأرض."
  },
  {
    id: 35,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "كذبة الأرض المسطحة",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "1.4 MB",
    file: "https://drive.google.com/file/d/141SKxcZNjmSEmBwbgX5LNQ-50xvNiWiL/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=141SKxcZNjmSEmBwbgX5LNQ-50xvNiWiL",
    downloadName: "كذبة_الأرض_المسطحة.pdf",
    desc: "دراسة نقدية في المسائل الكونية والردود المتبادلة حول شكل الأرض."
  },
  {
    id: 36,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض المسطحة - إدوين إبوت",
    author: "إدوين إبوت (Google Drive)",
    format: "PDF",
    size: "2.8 MB",
    file: "https://drive.google.com/file/d/1uyrpazq8OM0pj2aVEnmRM6_H4sUjrJZr/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1uyrpazq8OM0pj2aVEnmRM6_H4sUjrJZr",
    downloadName: "الأرض_المسطحة_إدوين_إبوت.pdf",
    desc: "النسخة العربية من العمل الأدبي والفلسفي المعروف في الأبعاد الهندسية."
  },
  {
    id: 37,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "دكتور بهاء الأمير: الأرض المسطحة",
    author: "د. بهاء الأمير (Google Drive)",
    format: "PDF",
    size: "435 KB",
    file: "https://drive.google.com/file/d/18Ta7-6OUXqhdF33AKtiCxpKM1hnCllIj/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=18Ta7-6OUXqhdF33AKtiCxpKM1hnCllIj",
    downloadName: "دكتور_بهاء_الأمير_الأرض_المسطحة.pdf",
    desc: "دراسة للدكتور بهاء الأمير حول التصور الكوني والفلسفي."
  },
  {
    id: 38,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض مسطحة (مختصر)",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "209 KB",
    file: "https://drive.google.com/file/d/1LKqLGlt73jEDp1kAOcjBEZ65bSFQ4wEU/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1LKqLGlt73jEDp1kAOcjBEZ65bSFQ4wEU",
    downloadName: "الأرض_مسطحة_مختصر.pdf",
    desc: "رسالة مختصرة حول المسائل الفلكية والكونية."
  },
  {
    id: 39,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض مسطحة ثابتة لا تتحرك",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "7.3 MB",
    file: "https://drive.google.com/file/d/1i2GKkZxsc3U_du6ShlhYL-jD6-EWZMej/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1i2GKkZxsc3U_du6ShlhYL-jD6-EWZMej",
    downloadName: "الأرض_مسطحة_ثابتة_لا_تتحرك.pdf",
    desc: "مؤلف يجمع النصوص والشواهد في مسألة ثبات الأرض."
  },
  {
    id: 40,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض المسطحة في القرآن والواقع - الجزء الأول",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "4.3 MB",
    file: "https://drive.google.com/file/d/1hsQPnyE7H0_-3lcoA_qAkHgNsjr3slA0/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1hsQPnyE7H0_-3lcoA_qAkHgNsjr3slA0",
    downloadName: "الأرض_المسطحة_في_القرآن_والواقع_ج1.pdf",
    desc: "الجزء الأول من سلسلة الأرض المسطحة في القرآن والواقع."
  },
  {
    id: 41,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض المسطحة في القرآن والواقع - الجزء الثاني",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "27.7 MB",
    file: "https://drive.google.com/file/d/1BMa9PE2SF3ftPcJdpXL3lobhDMksk7IN/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1BMa9PE2SF3ftPcJdpXL3lobhDMksk7IN",
    downloadName: "الأرض_المسطحة_في_القرآن_والواقع_ج2.pdf",
    desc: "الجزء الثاني من سلسلة الأرض المسطحة في القرآن والواقع."
  },
  {
    id: 42,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض المسطحة في القرآن والواقع - الجزء الثالث",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "15.8 MB",
    file: "https://drive.google.com/file/d/14JvF1SkhUho-KRgq0BQcNajp3tS2DxRW/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=14JvF1SkhUho-KRgq0BQcNajp3tS2DxRW",
    downloadName: "الأرض_المسطحة_في_القرآن_والواقع_ج3.pdf",
    desc: "الجزء الثالث من سلسلة الأرض المسطحة في القرآن والواقع."
  },
  {
    id: 43,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض المسطحة في القرآن والواقع - الجزء الرابع",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "11.0 MB",
    file: "https://drive.google.com/file/d/1ciBRuKv-9Pe8Ddg_2OLx8sC6ZvKLJz-K/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1ciBRuKv-9Pe8Ddg_2OLx8sC6ZvKLJz-K",
    downloadName: "الأرض_المسطحة_في_القرآن_والواقع_ج4.pdf",
    desc: "الجزء الرابع من سلسلة الأرض المسطحة في القرآن والواقع."
  },
  {
    id: 44,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض المسطحة في القرآن والواقع - الجزء الخامس",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "10.0 MB",
    file: "https://drive.google.com/file/d/1Gh2UMbwei7baBYGuiOPOgNhoYk9vbMmR/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1Gh2UMbwei7baBYGuiOPOgNhoYk9vbMmR",
    downloadName: "الأرض_المسطحة_في_القرآن_والواقع_ج5.pdf",
    desc: "الجزء الخامس من سلسلة الأرض المسطحة في القرآن والواقع."
  },
  {
    id: 45,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأرض المسطحة في القرآن والواقع - الجزء السادس",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "8.1 MB",
    file: "https://drive.google.com/file/d/15ZxkjXoG6g9SiYK2llWbbCMkt8OtikJS/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=15ZxkjXoG6g9SiYK2llWbbCMkt8OtikJS",
    downloadName: "الأرض_المسطحة_في_القرآن_والواقع_ج6.pdf",
    desc: "الجزء السادس من سلسلة الأرض المسطحة في القرآن والواقع."
  },
  {
    id: 46,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "كتاب الرد على الجهمية للإمام الدارمي (تحقيق عادل آل حمدان)",
    author: "الإمام الدارمي (Google Drive)",
    format: "PDF",
    size: "34.5 MB",
    file: "https://drive.google.com/file/d/1zp-uDPgm4EgvxDGAlOIvUvneJasPTPQS/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1zp-uDPgm4EgvxDGAlOIvUvneJasPTPQS",
    downloadName: "الرد_على_الجهمية_الدارمي.pdf",
    desc: "من أمهات كتب عقيدة السلف في إثبات الصفات والرد على الجهمية."
  },
  {
    id: 47,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "منظومة في تخفيف مواضع الصلاة - الخلوتي الحنبلي",
    author: "الخلوتي الحنبلي (Google Drive)",
    format: "PDF",
    size: "865 KB",
    file: "https://drive.google.com/file/d/1qCUBM47n0d4d3jFNwcDTDc-Es7hT6sPF/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1qCUBM47n0d4d3jFNwcDTDc-Es7hT6sPF",
    downloadName: "منظومة_في_تخفيف_مواضع_الصلاة.pdf",
    desc: "منظومة فقهية محققة في المواضع التي يُشرع فيها تخفيف الصلاة."
  },
  {
    id: 48,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "موسوعة البحوث والمباحث العلمية الكاملة (86 بحثاً)",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "3.4 MB",
    file: "https://drive.google.com/file/d/1-9sCAe7tiYVlt7C8cibNgZVp8EKlnupf/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1-9sCAe7tiYVlt7C8cibNgZVp8EKlnupf",
    downloadName: "موسوعة_البحوث_والمباحث_العلمية_86_بحثا.pdf",
    desc: "موسوعة جامعة تضم ستة وثمانين بحثاً علمياً متنوعاً في العقيدة والفقه والفكر."
  },
  {
    id: 49,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "آفات النقد - عادل رفوش",
    author: "عادل رفوش (Google Drive)",
    format: "PDF",
    size: "43 KB",
    file: "https://drive.google.com/file/d/1w8OAp0c2coN1LcJsBWYWKozYB5Jn5zGd/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1w8OAp0c2coN1LcJsBWYWKozYB5Jn5zGd",
    downloadName: "afat-al-naqd-adel-rafouch.pdf",
    desc: "مبحث منهجي في آداب النقد العلمي وضوابطه الشرعية."
  },
  {
    id: 50,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "تحت راية القرآن - مصطفى صادق الرافعي",
    author: "مصطفى صادق الرافعي (Google Drive)",
    format: "PDF",
    size: "1.1 MB",
    file: "https://drive.google.com/file/d/15wwIgpguQoH-xck1-RmilJ7ag6-knSYl/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=15wwIgpguQoH-xck1-RmilJ7ag6-knSYl",
    downloadName: "تحت_راية_القرآن_الرافعي.pdf",
    desc: "المعركة الأدبية والفكرية الشهيرة دفاعاً عن القرآن الكريم ولغته وبيانه."
  },
  {
    id: 51,
    category: "history",
    categoryLabel: "التاريخ والحضارة",
    title: "ماذا قدم المسلمون للعالم",
    author: "د. راغب السرجاني (Google Drive)",
    format: "PDF",
    size: "25.1 MB",
    file: "https://drive.google.com/file/d/1gIhkHkjKtVzHJMWXI7GNu33v-UUgFx8r/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1gIhkHkjKtVzHJMWXI7GNu33v-UUgFx8r",
    downloadName: "ماذا_قدم_المسلمون_للعالم.pdf",
    desc: "توثيق شامل لإسهامات الحضارة الإسلامية في العلوم والآداب والإنسانية."
  },
  {
    id: 52,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "نظرية الجوهر الفرد عند المتكلمين",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "1.9 MB",
    file: "https://drive.google.com/file/d/1EeGrH8ClXOx5cSgdK0jcgE1wF-f1UlgW/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1EeGrH8ClXOx5cSgdK0jcgE1wF-f1UlgW",
    downloadName: "نظرية_الجوهر_الفرد_عند_المتكلمين.pdf",
    desc: "دراسة عقدية وكلامية تحليلية لمفهوم الجوهر الفرد وأثره في علم الكلام."
  },
  {
    id: 53,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "حقول الدراسات القرآنية - د. فهد الوهبي",
    author: "د. فهد الوهبي (Google Drive)",
    format: "PDF",
    size: "83.8 MB",
    file: "https://drive.google.com/file/d/1b-vllHo0NjxtqlO0OdSdbBPWw-CFz9YX/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1b-vllHo0NjxtqlO0OdSdbBPWw-CFz9YX",
    downloadName: "حقول_الدراسات_القرآنية.pdf",
    desc: "مرجع موسوعي في خريطة الدراسات القرآنية ومجالات البحث المعاصرة."
  },
  {
    id: 54,
    category: "history",
    categoryLabel: "التاريخ والحضارة",
    title: "الشحوم في كتب الطب التراثية",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "2.9 MB",
    file: "https://drive.google.com/file/d/1UY5GY-rCWMFFFCvhNnUrcSNjL5960JfG/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1UY5GY-rCWMFFFCvhNnUrcSNjL5960JfG",
    downloadName: "الشحوم_في_كتب_الطب_التراثية.pdf",
    desc: "جمع وتوثيق لمباحث الشحوم واستعمالاتها في مصنفات الطب الإسلامي التراثية."
  },
  {
    id: 55,
    category: "history",
    categoryLabel: "التاريخ والحضارة",
    title: "الغلاء والوباء والمجاعة عبر القرون من مصنفات التاريخ والتراجم",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "9.3 MB",
    file: "https://drive.google.com/file/d/1SfHEK4m8SirqVnjx4PeKg7AdDDhDQP_Q/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1SfHEK4m8SirqVnjx4PeKg7AdDDhDQP_Q",
    downloadName: "الغلاء_والوباء_والمجاعة_عبر_القرون.pdf",
    desc: "رصد تاريخي موثق للأوبئة والمجاعات عبر القرون في كتب التاريخ والتراجم."
  },
  {
    id: 56,
    category: "history",
    categoryLabel: "التاريخ والحضارة",
    title: "الحلتيت والمرة في مصنفات الطب التراثية",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "2.1 MB",
    file: "https://drive.google.com/file/d/1_3LWgzTu0sJyIT6qIAIw-th1bi5OqR2a/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1_3LWgzTu0sJyIT6qIAIw-th1bi5OqR2a",
    downloadName: "الحلتيت_والمرة_في_مصنفات_الطب_التراثية.pdf",
    desc: "دراسة تراثية طبية في خصائص الحلتيت والمرة عند أطباء المسلمين."
  },
  {
    id: 57,
    category: "history",
    categoryLabel: "التاريخ والحضارة",
    title: "شرح الأخبار في فضائل الأئمة الأطهار - ج1",
    author: "القاضي النعمان المغربي (Google Drive)",
    format: "PDF",
    size: "12.3 MB",
    file: "https://drive.google.com/file/d/1HvynloBAh8gvhTSpU_ZASeXH3GBnk0bR/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1HvynloBAh8gvhTSpU_ZASeXH3GBnk0bR",
    downloadName: "شرح_الأخبار_ج1.pdf",
    desc: "الجزء الأول من كتاب شرح الأخبار في التراجم والتاريخ."
  },
  {
    id: 58,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "عام من التشيع: قصة هدايتي من المذهب الشيعي",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "1.6 MB",
    file: "https://drive.google.com/file/d/1UJ4TD3NVe8F2v6gG6tRnlc5pfZmoAA16/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1UJ4TD3NVe8F2v6gG6tRnlc5pfZmoAA16",
    downloadName: "عام_من_التشيع.pdf",
    desc: "قصة تحول علمي ومنهجي ومناقشة لبعض المسائل العقدية."
  },
  {
    id: 59,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "تحريف القرآن بين النوري الطبرسي وآغا بزرك الطهراني",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "1.4 MB",
    file: "https://drive.google.com/file/d/1VHNV5QL14blV2knUSZuxrJzehugNVFu2/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1VHNV5QL14blV2knUSZuxrJzehugNVFu2",
    downloadName: "تحريف_القرآن_بين_الطبرسي_والطهراني.pdf",
    desc: "بحث توثيقي حول أقوال المؤلفين في مسألة حفظ القرآن الكريم."
  },
  {
    id: 60,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "مختصر في العقيدة والمنهج (mshaq-t)",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "10.2 MB",
    file: "https://drive.google.com/file/d/1B1RVREK3vfQ-YrcM9nLMy4jUQZP2Ykig/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1B1RVREK3vfQ-YrcM9nLMy4jUQZP2Ykig",
    downloadName: "mshaq-t.pdf",
    desc: "مؤلف علمي من محفوظات المكتبة على Google Drive."
  },
  {
    id: 61,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "شرح تجريد التوحيد المفيد للشيخ سليمان العلوان (منسق ومرتب)",
    author: "الشيخ سليمان العلوان (Google Drive)",
    format: "PDF",
    size: "68.9 MB",
    file: "https://drive.google.com/file/d/107_-S4CoxVtJ3lGeylAXBF8E_wx1d7aH/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=107_-S4CoxVtJ3lGeylAXBF8E_wx1d7aH",
    downloadName: "شرح_تجريد_التوحيد_العلوان.pdf",
    desc: "شرح علمي نفيس على كتاب تجريد التوحيد المفيد للمقريزي."
  },
  {
    id: 62,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "موسوعة الأديان والمذاهب المعاصرة",
    author: "علي رمضان فاضل (Google Drive)",
    format: "PDF",
    size: "6.5 MB",
    file: "https://drive.google.com/file/d/16N-UXbdNt-kJi5xM0hZQ5wsHDDJ0P9Cy/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=16N-UXbdNt-kJi5xM0hZQ5wsHDDJ0P9Cy",
    downloadName: "موسوعة_الأديان_والمذاهب_المعاصرة.pdf",
    desc: "تعريف علمي موثق بالأديان والفرق والمذاهب الفكرية المعاصرة."
  },
  {
    id: 63,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "موسوعة الفرق والمذاهب والأديان المعاصرة",
    author: "ممدوح الحربي (Google Drive)",
    format: "PDF",
    size: "12.3 MB",
    file: "https://drive.google.com/file/d/1zpz3ZiGlfd_Z2tBAAUzTG4AvbefKm3y-/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1zpz3ZiGlfd_Z2tBAAUzTG4AvbefKm3y-",
    downloadName: "موسوعة_الفرق_والمذاهب_ممدوح_الحربي.pdf",
    desc: "موسوعة شاملة في بيان عقائد الفرق والمذاهب والأديان المعاصرة."
  },
  {
    id: 64,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "تأويل النص الشرعي",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "6.7 MB",
    file: "https://drive.google.com/file/d/13Fo81FNFBzhBl7s7qXuPKjaF74dGgEyS/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=13Fo81FNFBzhBl7s7qXuPKjaF74dGgEyS",
    downloadName: "تأويل_النص_الشرعي.pdf",
    desc: "دراسة أصولية في ضوابط تفسير وتأويل النصوص الشرعية."
  },
  {
    id: 65,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "اجتماع الجيوش الإسلامية على غزو المعطلة والجهمية",
    author: "الإمام ابن القيم (Google Drive)",
    format: "PDF",
    size: "9.6 MB",
    file: "https://drive.google.com/file/d/1OvEshIvxI1z2WHfZr3rO3KJXRZX_YVBj/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1OvEshIvxI1z2WHfZr3rO3KJXRZX_YVBj",
    downloadName: "اجتماع_الجيوش_الإسلامية.pdf",
    desc: "كتاب الإمام ابن القيم في إثبات علو الله تعالى على عرشه بإجماع السلف."
  },
  {
    id: 66,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "أسلمة الإلحاد",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "26.8 MB",
    file: "https://drive.google.com/file/d/1tUfCvRQhaAGzwnQI2FUcTPhW8arksiFW/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1tUfCvRQhaAGzwnQI2FUcTPhW8arksiFW",
    downloadName: "أسلمة_الإلحاد.pdf",
    desc: "نقد فكري لظاهرة تمرير المفاهيم الإلحادية في قوالب دينية."
  },
  {
    id: 67,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "الأدلة المادية على وجود الله",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "4.4 MB",
    file: "https://drive.google.com/file/d/1SPytNtEyX2Uzsm-qCYcvMAb7ci16Phhg/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1SPytNtEyX2Uzsm-qCYcvMAb7ci16Phhg",
    downloadName: "الأدلة_المادية_على_وجود_الله.pdf",
    desc: "عرض للبراهين الكونية والعلمية الدالة على وجود الخالق سبحانه."
  },
  {
    id: 68,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "التشجيرات الأصولية من كتاب تعليم علم الأصول",
    author: "د. نور الدين الخادمي (Google Drive)",
    format: "PDF",
    size: "3.7 MB",
    file: "https://drive.google.com/file/d/1Fs3cG-2BpxlWp6v5tFEJHxo3ycqd60cd/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1Fs3cG-2BpxlWp6v5tFEJHxo3ycqd60cd",
    downloadName: "التشجيرات_الأصولية.pdf",
    desc: "تشجيرات وخرائط ذهنية لتقريب مسائل علم أصول الفقه لطلبة العلم."
  },
  {
    id: 69,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الإلحاد للمبتدئين",
    author: "د. هشام عزمي (Google Drive)",
    format: "PDF",
    size: "1.8 MB",
    file: "https://drive.google.com/file/d/1WwauSMJOfPsJznDnw7aE8rUn4PCsfv73/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1WwauSMJOfPsJznDnw7aE8rUn4PCsfv73",
    downloadName: "الإلحاد_للمبتدئين_هشام_عزمي.pdf",
    desc: "مدخل واضح لنقض أبرز شبهات الإلحاد الجديد بأسلوب ميسر."
  },
  {
    id: 70,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "النظريات العلمية الحديثة",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "31.0 MB",
    file: "https://drive.google.com/file/d/1DnmlZKQr08U711lDMn25SSTWlYKnlHBb/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1DnmlZKQr08U711lDMn25SSTWlYKnlHBb",
    downloadName: "النظريات_العلمية_الحديثة.pdf",
    desc: "مناقشة نقدية للنظريات العلمية الحديثة وعلاقتها بالفلسفة والدين."
  },
  {
    id: 71,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "تشجير أصول الفقه",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "18.0 MB",
    file: "https://drive.google.com/file/d/1I-Gu19kHUkanVLTp7DjyRP2nf42nihpL/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1I-Gu19kHUkanVLTp7DjyRP2nf42nihpL",
    downloadName: "تشجير_أصول_الفقه.pdf",
    desc: "مخطط مشجر ومصور لمباحث علم أصول الفقه."
  },
  {
    id: 72,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "كهنة الإلحاد الجديد",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "1.1 MB",
    file: "https://drive.google.com/file/d/1ejIRumYYmoAw8TJy79jpK6tl5gui63M5/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1ejIRumYYmoAw8TJy79jpK6tl5gui63M5",
    downloadName: "كهنة_الإلحاد_الجديد.pdf",
    desc: "كشف التناقضات المنهجية والفلسفية لرموز الإلحاد المعاصر."
  },
  {
    id: 73,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "الأسس اللاعقلية للإلحاد",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "432 KB",
    file: "https://drive.google.com/file/d/10MAMyFJTMF33POnqEwyFmE78TcKvZvQU/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=10MAMyFJTMF33POnqEwyFmE78TcKvZvQU",
    downloadName: "الأسس_اللاعقلية_للإلحاد.pdf",
    desc: "تحليل عقلي يثبت افتقار الفكر الإلحادي إلى الأساس المنطقي السليم."
  },
  {
    id: 74,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "جامع المسائل لفقه الإمام ابن تيمية",
    author: "شيخ الإسلام ابن تيمية (Google Drive)",
    format: "PDF",
    size: "56.2 MB",
    file: "https://drive.google.com/file/d/1hqekupqB1u1jLjQhJTEEzbvTXjx908RS/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1hqekupqB1u1jLjQhJTEEzbvTXjx908RS",
    downloadName: "جامع_المسائل_لفقه_ابن_تيمية.pdf",
    desc: "موسوعة تجمع اختيارات ومسائل شيخ الإسلام ابن تيمية الفقهية."
  },
  {
    id: 75,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "أفي النبوءة شك",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "14.7 MB",
    file: "https://drive.google.com/file/d/1S2e13EFCYh-RRFMi4q5s-QOngk1EKxCZ/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1S2e13EFCYh-RRFMi4q5s-QOngk1EKxCZ",
    downloadName: "أفي_النبوءة_شك.pdf",
    desc: "دراسة في دلائل النبوة الصادقة والرد على الشبهات المثارة حولها."
  },
  {
    id: 76,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "براهين النبوة",
    author: "د. سامي عامري (Google Drive)",
    format: "PDF",
    size: "77.9 MB",
    file: "https://drive.google.com/file/d/1e4yl-VJeL4X31m-OCjZ5Us-LzpZNtKFg/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1e4yl-VJeL4X31m-OCjZ5Us-LzpZNtKFg",
    downloadName: "براهين_النبوة.pdf",
    desc: "موسوعة علمية مؤصلة في إثبات نبوة محمد ﷺ بالأدلة العقلية والنقلية."
  },
  {
    id: 77,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "جمع القرآن",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "4.5 MB",
    file: "https://drive.google.com/file/d/1ug8CCiMT5DgX5AW5JWhAzSfNtZCysaWN/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1ug8CCiMT5DgX5AW5JWhAzSfNtZCysaWN",
    downloadName: "جمع_القرآن.pdf",
    desc: "بحث موثق في تاريخ جمع القرآن الكريم وحفظه وتواتره."
  },
  {
    id: 78,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "براهين وجود الله",
    author: "د. سامي عامري (Google Drive)",
    format: "PDF",
    size: "104.5 MB",
    file: "https://drive.google.com/file/d/1sc4S1JKOGYxy1-WEc3ClmgvwBmsJWPu9/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1sc4S1JKOGYxy1-WEc3ClmgvwBmsJWPu9",
    downloadName: "براهين_وجود_الله.pdf",
    desc: "مرجع شامل في الأدلة العقلية والفطرية والعلمية على وجود الله تعالى."
  },
  {
    id: 79,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "الكون.. بين التوحيد والإلحاد",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "1.6 MB",
    file: "https://drive.google.com/file/d/1XQ5Xnlz45ENbFWiKjzPOWQgDflBw6Xjh/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1XQ5Xnlz45ENbFWiKjzPOWQgDflBw6Xjh",
    downloadName: "الكون_بين_التوحيد_والإلحاد.pdf",
    desc: "مقارنة علمية وفكرية بين الرؤية التوحيدية والتفسير الإلحادي للكون."
  },
  {
    id: 80,
    category: "aqeedah",
    categoryLabel: "العقيدة والمنهج",
    title: "درء تعارض العقل والنقل",
    author: "شيخ الإسلام ابن تيمية (Google Drive)",
    format: "PDF",
    size: "61.2 MB",
    file: "https://drive.google.com/file/d/1sajjvBQlt09telrEZ7aRtnikHCv2TsBP/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1sajjvBQlt09telrEZ7aRtnikHCv2TsBP",
    downloadName: "درء_تعارض_العقل_والنقل.pdf",
    desc: "الكتاب المرجعي لشيخ الإسلام ابن تيمية في موافقة صريح المعقول لصحيح المنقول."
  },
  {
    id: 81,
    category: "refutation",
    categoryLabel: "الردود والفكر",
    title: "المتقلبون",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "1.5 MB",
    file: "https://drive.google.com/file/d/1OTXl0WnILtHrVBvw3Z30nw6hpAiWJA7F/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1OTXl0WnILtHrVBvw3Z30nw6hpAiWJA7F",
    downloadName: "المتقلبون.pdf",
    desc: "دراسة فكرية في ظاهرة التقلبات المنهجية والفكرية المعاصرة."
  },
  {
    id: 82,
    category: "fiqh",
    categoryLabel: "الفقه والأصول",
    title: "تسهيل الوصول إلى زبدة علم الأصول",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "5.7 MB",
    file: "https://drive.google.com/file/d/1BYm87XpsI5LrGeXkNxLxYYawwjLuamkQ/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1BYm87XpsI5LrGeXkNxLxYYawwjLuamkQ",
    downloadName: "تسهيل_الوصول_إلى_زبدة_علم_الأصول.pdf",
    desc: "متن ميسر وشامل في خلاصة قواعد علم أصول الفقه."
  },
  {
    id: 83,
    category: "history",
    categoryLabel: "التاريخ والحضارة",
    title: "التاريخ بين الإنسان والشيطان",
    author: "مكتبة المنبر (Google Drive)",
    format: "PDF",
    size: "3.5 MB",
    file: "https://drive.google.com/file/d/1YtaXGJbRyv4v3pkiHU_U_pWBio_fH7bS/view?usp=drivesdk",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1YtaXGJbRyv4v3pkiHU_U_pWBio_fH7bS",
    downloadName: "التاريخ_بين_الإنسان_والشيطان.pdf",
    desc: "قراءة تاريخية وحضارية في سنن الصراع بين الحق والباطل عبر العصور."
  }
];

// DOM Elements
const lessonsGrid = document.getElementById("lessonsGrid");
const articlesGrid = document.getElementById("articlesGrid");
const fatwaAccordion = document.getElementById("fatwaAccordion");
const libraryGrid = document.getElementById("libraryGrid");
const globalSearch = document.getElementById("globalSearch");

let currentHadithIndex = 0;
let activeLessonCategory = "all";
let activeArticleCategory = "all";
let activeLibraryCategory = "all";
let searchQuery = "";

// Render Lessons
function renderLessons() {
  const filtered = lessonsData.filter((item) => {
    const matchCat = activeLessonCategory === "all" || item.category === activeLessonCategory;
    const matchSearch =
      !searchQuery ||
      item.title.includes(searchQuery) ||
      item.summary.includes(searchQuery) ||
      item.categoryLabel.includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    lessonsGrid.innerHTML = `<p class="section-subtitle">لا توجد دروس مطابقة لبحثك حالياً.</p>`;
    return;
  }

  lessonsGrid.innerHTML = filtered
    .map(
      (lesson) => `
      <article class="card">
        <div>
          <span class="card-tag">${lesson.categoryLabel}</span>
          <h3>${lesson.title}</h3>
          <p>${lesson.summary}</p>
        </div>
        <div class="card-footer">
          <span>⏱ ${lesson.duration}</span>
          <button class="play-btn" type="button" data-lesson-id="${lesson.id}">▶ استمع الآن</button>
        </div>
      </article>
    `
    )
    .join("");
}

// Render Articles
function renderArticles() {
  const filtered = articlesData.filter((item) => {
    const matchCat = activeArticleCategory === "all" || item.category === activeArticleCategory;
    const matchSearch =
      !searchQuery ||
      item.title.includes(searchQuery) ||
      item.excerpt.includes(searchQuery) ||
      item.categoryLabel.includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    articlesGrid.innerHTML = `<p class="section-subtitle">لا توجد مقالات مطابقة لبحثك حالياً.</p>`;
    return;
  }

  articlesGrid.innerHTML = filtered
    .map(
      (art) => `
      <article class="card">
        <div>
          <span class="card-tag">${art.categoryLabel}</span>
          <h3>${art.title}</h3>
          <p>${art.excerpt}</p>
        </div>
        <div class="card-footer">
          <span>📖 ${art.readTime}</span>
          <button class="read-btn" type="button" data-article-id="${art.id}">اقرأ المقال</button>
        </div>
      </article>
    `
    )
    .join("");
}

// Render Fatwas
function renderFatwas() {
  fatwaAccordion.innerHTML = fatwasData
    .map(
      (f, idx) => `
      <div class="accordion-item ${idx === 0 ? "open" : ""}">
        <button class="accordion-trigger" type="button" aria-expanded="${idx === 0}">
          <span>${f.question}</span>
          <span>${idx === 0 ? "−" : "+"}</span>
        </button>
        <div class="accordion-content">
          <p>${f.answer}</p>
        </div>
      </div>
    `
    )
    .join("");
}

// Render Library
function renderLibrary() {
  const booksCountStat = document.getElementById("booksCountStat");
  if (booksCountStat) booksCountStat.textContent = libraryData.length;
  const allBooksPill = document.getElementById("allBooksPill");
  if (allBooksPill) allBooksPill.textContent = `الكل (${libraryData.length})`;

  const filtered = libraryData.filter((book) => {
    const matchCat = activeLibraryCategory === "all" || book.category === activeLibraryCategory;
    const matchSearch =
      !searchQuery ||
      book.title.includes(searchQuery) ||
      book.desc.includes(searchQuery) ||
      book.author.includes(searchQuery) ||
      book.categoryLabel.includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    libraryGrid.innerHTML = `<p class="section-subtitle">لا توجد كتب مطابقة لبحثك حالياً.</p>`;
    return;
  }

  const WORD_ICON_SVG = `<svg class="word-icon-svg" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3" fill="#185abd"/><path d="M6.5 7.5h2.1l1.5 6.1 1.6-6.1h1.7l1.6 6.1 1.5-6.1h2l-2.4 9h-1.9l-1.6-5.8-1.6 5.8H9L6.5 7.5z" fill="#fff"/></svg>`;

  libraryGrid.innerHTML = filtered
    .map(
      (book) => `
      <article class="card">
        <div>
          <div class="book-badges">
            <span class="card-tag">${book.categoryLabel}</span>
            <span class="format-badge ${book.format === "DOCX" ? "is-word" : ""}">${book.format === "DOCX" ? WORD_ICON_SVG : ""}${book.format} • ${book.size}</span>
          </div>
          <h3>${book.title}</h3>
          <p>${book.desc}</p>
        </div>
        <div class="card-footer">
          <span>تأليف: ${book.author}</span>
          <div class="book-actions">
            ${
              book.format === "PDF"
                ? `<a class="btn-sm-outline" href="${book.file}" target="_blank" rel="noopener">تصفح</a>`
                : `<button class="btn-sm-outline read-word-btn" type="button" data-docx-read="${book.id}">${WORD_ICON_SVG} قراءة</button>`
            }
            ${
              book.downloadUrl
                ? `<a class="read-btn" href="${book.downloadUrl}" target="_blank" rel="noopener">تحميل</a>`
                : `<a class="read-btn" href="${book.file}" download="${book.downloadName}">تحميل</a>`
            }
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Hadith Switcher
document.getElementById("nextHadithBtn").addEventListener("click", () => {
  currentHadithIndex = (currentHadithIndex + 1) % hadiths.length;
  const h = hadiths[currentHadithIndex];
  document.getElementById("hadithText").textContent = h.text;
  document.getElementById("hadithSource").textContent = h.source;
  document.getElementById("hadithBenefit").innerHTML = `<strong>فائدة:</strong> ${h.benefit}`;
});

// Filter Pills
document.getElementById("lessonFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  document.querySelectorAll("#lessonFilters .pill").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  activeLessonCategory = btn.dataset.category;
  renderLessons();
});

document.getElementById("articleFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  document.querySelectorAll("#articleFilters .pill").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  activeArticleCategory = btn.dataset.category;
  renderArticles();
});

document.getElementById("libraryFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  document.querySelectorAll("#libraryFilters .pill").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  activeLibraryCategory = btn.dataset.category;
  renderLibrary();
});

// Global Search
globalSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderLessons();
  renderArticles();
  renderLibrary();
});

// Accordion Toggle
fatwaAccordion.addEventListener("click", (e) => {
  const trigger = e.target.closest(".accordion-trigger");
  if (!trigger) return;
  const item = trigger.parentElement;
  const isOpen = item.classList.toggle("open");
  trigger.setAttribute("aria-expanded", String(isOpen));
  trigger.lastElementChild.textContent = isOpen ? "−" : "+";
});

// Article Modal
const articleModal = document.getElementById("articleModal");
articlesGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".read-btn");
  if (!btn) return;
  const art = articlesData.find((a) => a.id === Number(btn.dataset.articleId));
  if (!art) return;
  document.getElementById("modalCategory").textContent = art.categoryLabel;
  document.getElementById("modalTitle").textContent = art.title;
  document.getElementById("modalMeta").textContent = `بقلم: ${art.author} • ${art.readTime}`;
  document.getElementById("modalBody").innerHTML = art.body.map((p) => `<p>${p}</p>`).join("");
  articleModal.classList.remove("hidden");
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  articleModal.classList.add("hidden");
});

articleModal.addEventListener("click", (e) => {
  if (e.target === articleModal) articleModal.classList.add("hidden");
});

// Simulated Audio Player
const audioBar = document.getElementById("audioBar");
const playPauseBtn = document.getElementById("playPauseBtn");
const seekBar = document.getElementById("seekBar");
const currentTimeEl = document.getElementById("currentTime");
const durationTimeEl = document.getElementById("durationTime");
const speedBtn = document.getElementById("speedBtn");

let audioTimer = null;
let isPlaying = false;
let elapsed = 0;
let totalDuration = 1800;
let playbackSpeed = 1;

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function updateAudioUI() {
  currentTimeEl.textContent = formatTime(elapsed);
  seekBar.value = Math.round((elapsed / totalDuration) * 100);
}

function startPlayback() {
  clearInterval(audioTimer);
  isPlaying = true;
  playPauseBtn.textContent = "❚❚";
  audioTimer = setInterval(() => {
    elapsed += playbackSpeed;
    if (elapsed >= totalDuration) {
      elapsed = 0;
      pausePlayback();
    }
    updateAudioUI();
  }, 1000);
}

function pausePlayback() {
  isPlaying = false;
  playPauseBtn.textContent = "▶";
  clearInterval(audioTimer);
}

lessonsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".play-btn");
  if (!btn) return;
  const lesson = lessonsData.find((l) => l.id === Number(btn.dataset.lessonId));
  if (!lesson) return;
  document.getElementById("playerTitle").textContent = lesson.title;
  document.getElementById("playerMeta").textContent = `${lesson.speaker} • ${lesson.categoryLabel}`;
  totalDuration = lesson.durationSeconds;
  elapsed = 0;
  durationTimeEl.textContent = lesson.duration;
  audioBar.classList.remove("hidden");
  updateAudioUI();
  startPlayback();
});

playPauseBtn.addEventListener("click", () => {
  isPlaying ? pausePlayback() : startPlayback();
});

seekBar.addEventListener("input", (e) => {
  elapsed = Math.round((Number(e.target.value) / 100) * totalDuration);
  updateAudioUI();
});

speedBtn.addEventListener("click", () => {
  const speeds = [1, 1.25, 1.5, 2];
  playbackSpeed = speeds[(speeds.indexOf(playbackSpeed) + 1) % speeds.length];
  speedBtn.textContent = `${playbackSpeed}x`;
});

document.getElementById("closePlayerBtn").addEventListener("click", () => {
  pausePlayback();
  audioBar.classList.add("hidden");
});

// Toast & Forms
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3500);
}

document.getElementById("questionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const qName = document.getElementById("qName")?.value.trim() || "زائر";
  const qCat = document.getElementById("qCategory")?.value || "عام";
  const qText = document.getElementById("qText")?.value.trim() || "";
  if (qText) {
    saveInboxItem({ type: "سؤال شرعي", name: qName, meta: qCat, text: qText });
  }
  e.target.reset();
  showToast("جزاكم الله خيراً، تم استلام سؤالكم وسيُعرض على المشرف العلمي.");
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const cName = document.getElementById("cName")?.value.trim() || "زائر";
  const cEmail = document.getElementById("cEmail")?.value.trim() || "";
  const cMessage = document.getElementById("cMessage")?.value.trim() || "";
  if (cMessage) {
    saveInboxItem({ type: "رسالة تواصل", name: cName, meta: cEmail, text: cMessage });
  }
  e.target.reset();
  showToast("تم إرسال رسالتكم بنجاح، نشكركم على تواصلكم مع منبر أهل السنة والجماعة.");
});

// Mobile Menu, Dark Mode & Color Theme Switcher
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const expanded = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(expanded));
});

const savedDarkMode = localStorage.getItem("minbar_dark_mode") === "true";
if (savedDarkMode) document.body.classList.add("dark-mode");

document.getElementById("themeToggle").addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("minbar_dark_mode", String(isDark));
});

const colorPicker = document.getElementById("colorPalettePicker");
const colorNames = {
  "royal-blue": "الأزرق الملكي",
  emerald: "الأخضر الزمردي",
  burgundy: "العنابي التراثي",
  teal: "الفيروزي العميق"
};

function applyColorTheme(theme, notify = false) {
  if (theme === "royal-blue") {
    document.body.removeAttribute("data-color-theme");
  } else {
    document.body.setAttribute("data-color-theme", theme);
  }
  localStorage.setItem("minbar_color_theme", theme);
  if (colorPicker) {
    colorPicker.querySelectorAll(".color-swatch").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === theme);
    });
  }
  if (notify && colorNames[theme]) {
    showToast(`تم تغيير لون الموقع إلى: ${colorNames[theme]}`);
  }
}

const savedColorTheme = localStorage.getItem("minbar_color_theme") || "royal-blue";
applyColorTheme(savedColorTheme, false);

if (colorPicker) {
  colorPicker.addEventListener("click", (e) => {
    const btn = e.target.closest(".color-swatch");
    if (!btn) return;
    applyColorTheme(btn.dataset.theme, true);
  });
}

document.getElementById("yearSpan").textContent = new Date().getFullYear();

// ==========================================
// Word (DOCX) In-Browser Reader
// ==========================================
const docxReaderModal = document.getElementById("docxReaderModal");
const docxModalBody = document.getElementById("docxModalBody");
let docxFontSize = 1.06;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function openDocxReader(bookId) {
  const book = libraryData.find((b) => b.id === Number(bookId));
  if (!book) return;
  document.getElementById("docxModalTitle").textContent = book.title;
  document.getElementById("docxModalMeta").textContent = `تأليف: ${book.author} • ${book.categoryLabel} • ${book.size}`;
  const dl = document.getElementById("docxDownloadLink");
  dl.href = book.downloadUrl || book.file;
  if (book.downloadUrl) {
    dl.setAttribute("target", "_blank");
    dl.removeAttribute("download");
  } else {
    dl.removeAttribute("target");
    dl.setAttribute("download", book.downloadName || "book.docx");
  }

  const contentsMap = window.DOCX_CONTENTS || {};
  const paras = contentsMap[book.file];
  if (Array.isArray(paras) && paras.length > 0) {
    docxModalBody.innerHTML = paras
      .map((item) => (item.h ? `<h4>${escapeHtml(item.t)}</h4>` : `<p>${escapeHtml(item.t)}</p>`))
      .join("");
  } else {
    docxModalBody.innerHTML = `<p>هذا الملف متاح للتحميل المباشر بصيغة Word. اضغط على زر <strong>تحميل الملف</strong> في الأعلى لفتحه على جهازك.</p>`;
  }

  docxModalBody.scrollTop = 0;
  docxReaderModal.classList.remove("hidden");
}

libraryGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-docx-read]");
  if (!btn) return;
  openDocxReader(btn.dataset.docxRead);
});

document.getElementById("closeDocxModalBtn").addEventListener("click", () => {
  docxReaderModal.classList.add("hidden");
});

docxReaderModal.addEventListener("click", (e) => {
  if (e.target === docxReaderModal) docxReaderModal.classList.add("hidden");
});

document.getElementById("docxFontInc").addEventListener("click", () => {
  docxFontSize = Math.min(1.6, Number((docxFontSize + 0.1).toFixed(2)));
  docxModalBody.style.setProperty("--docx-font-size", `${docxFontSize}rem`);
});

document.getElementById("docxFontDec").addEventListener("click", () => {
  docxFontSize = Math.max(0.85, Number((docxFontSize - 0.1).toFixed(2)));
  docxModalBody.style.setProperty("--docx-font-size", `${docxFontSize}rem`);
});

// ==========================================
// Supervisor Control Panel (Admin)
// ==========================================
const STORAGE_KEYS = {
  books: "minbar_custom_books",
  hiddenBooks: "minbar_hidden_book_ids",
  lessons: "minbar_custom_lessons",
  articles: "minbar_custom_articles",
  fatwas: "minbar_custom_fatwas",
  inbox: "minbar_inbox",
  settings: "minbar_site_settings"
};

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function saveInboxItem(item) {
  const list = readStore(STORAGE_KEYS.inbox, []);
  list.unshift({ ...item, date: new Date().toLocaleString("ar-EG") });
  writeStore(STORAGE_KEYS.inbox, list);
}

function loadCustomState() {
  const hiddenIds = new Set(readStore(STORAGE_KEYS.hiddenBooks, []));
  if (hiddenIds.size > 0) {
    for (let i = libraryData.length - 1; i >= 0; i--) {
      if (hiddenIds.has(libraryData[i].id)) libraryData.splice(i, 1);
    }
  }
  const customBooks = readStore(STORAGE_KEYS.books, []);
  customBooks.forEach((b) => libraryData.unshift(b));

  const customLessons = readStore(STORAGE_KEYS.lessons, []);
  customLessons.forEach((l) => lessonsData.unshift(l));

  const customArticles = readStore(STORAGE_KEYS.articles, []);
  customArticles.forEach((a) => articlesData.unshift(a));

  const customFatwas = readStore(STORAGE_KEYS.fatwas, []);
  customFatwas.forEach((f) => fatwasData.unshift(f));

  const settings = readStore(STORAGE_KEYS.settings, null);
  if (settings) applySiteSettings(settings);
}

function applySiteSettings(settings) {
  if (settings.siteTitle) {
    document.title = `${settings.siteTitle} | إشراف ${settings.supervisor || "هاشم عبد الواحد"}`;
    const brandStrong = document.querySelector(".brand-text strong");
    const heroH1 = document.querySelector(".hero-content h1");
    if (brandStrong) brandStrong.textContent = settings.siteTitle;
    if (heroH1) heroH1.textContent = settings.siteTitle;
  }
  if (settings.supervisor) {
    const pill = document.querySelector(".supervisor-pill");
    const brandSpan = document.querySelector(".brand-text span");
    const heroSup = document.querySelector(".hero-supervisor strong");
    if (pill) pill.textContent = `إشراف: ${settings.supervisor}`;
    if (brandSpan) brandSpan.textContent = `إشراف: ${settings.supervisor}`;
    if (heroSup) heroSup.textContent = settings.supervisor;
  }
  if (settings.heroDesc) {
    const heroDesc = document.querySelector(".hero-desc");
    if (heroDesc) heroDesc.textContent = settings.heroDesc;
  }
  if (settings.email) {
    const items = document.querySelectorAll(".contact-details li");
    if (items[1]) items[1].innerHTML = `<strong>البريد الإلكتروني:</strong> ${escapeHtml(settings.email)}`;
  }
  if (settings.liveTime) {
    const items = document.querySelectorAll(".contact-details li");
    if (items[2]) items[2].innerHTML = `<strong>أوقات البث المباشر:</strong> ${escapeHtml(settings.liveTime)}`;
  }
}

const adminModal = document.getElementById("adminModal");
const adminPanelBtn = document.getElementById("adminPanelBtn");

function renderAdminBooksList() {
  const listEl = document.getElementById("adminBooksList");
  const countEl = document.getElementById("admBookCount");
  if (!listEl) return;
  countEl.textContent = libraryData.length;
  listEl.innerHTML = libraryData
    .map(
      (b) => `
      <div class="admin-list-item">
        <div>
          <strong>${escapeHtml(b.title)}</strong>
          <span class="admin-item-meta">${escapeHtml(b.categoryLabel)} • ${escapeHtml(b.format)} • ${escapeHtml(b.author)}</span>
        </div>
        <button type="button" class="btn-sm-danger" data-del-book="${b.id}">حذف</button>
      </div>`
    )
    .join("");
}

function renderAdminInbox() {
  const listEl = document.getElementById("adminInboxList");
  if (!listEl) return;
  const items = readStore(STORAGE_KEYS.inbox, []);
  if (items.length === 0) {
    listEl.innerHTML = `<p class="section-subtitle">لا توجد أسئلة أو رسائل واردة حالياً.</p>`;
    return;
  }
  listEl.innerHTML = items
    .map(
      (it, idx) => `
      <div class="admin-list-item">
        <div>
          <strong>[${escapeHtml(it.type)}] ${escapeHtml(it.name)}</strong>
          <span class="admin-item-meta">${escapeHtml(it.meta)} • ${escapeHtml(it.date || "")}</span>
          <p style="margin:0.35rem 0 0">${escapeHtml(it.text)}</p>
        </div>
        <button type="button" class="btn-sm-danger" data-del-inbox="${idx}">حذف</button>
      </div>`
    )
    .join("");
}

function populateSettingsForm() {
  const saved = readStore(STORAGE_KEYS.settings, {});
  document.getElementById("admSiteTitle").value = saved.siteTitle || "منبر أهل السنة والجماعة";
  document.getElementById("admSupervisor").value = saved.supervisor || "هاشم عبد الواحد";
  document.getElementById("admHeroDesc").value =
    saved.heroDesc || document.querySelector(".hero-desc")?.textContent.trim() || "";
  document.getElementById("admEmail").value = saved.email || "info@minbar-alsunnah.org";
  document.getElementById("admLiveTime").value = saved.liveTime || "كل خميس بعد صلاة العشاء";
  document.getElementById("admPin").value = localStorage.getItem("minbar_supervisor_pin") || "2026";
}

// Supervisor-only Access Gate
const supervisorAuthModal = document.getElementById("supervisorAuthModal");
const supervisorBadge = document.getElementById("supervisorBadge");
const supervisorPinInput = document.getElementById("supervisorPinInput");

function syncSupervisorButton() {
  const isSup = localStorage.getItem("minbar_is_supervisor") === "true";
  adminPanelBtn.classList.toggle("hidden", !isSup);
}

function openSupervisorAuth() {
  if (localStorage.getItem("minbar_is_supervisor") === "true") {
    adminPanelBtn.click();
    return;
  }
  supervisorPinInput.value = "";
  supervisorAuthModal.classList.remove("hidden");
  setTimeout(() => supervisorPinInput.focus(), 50);
}

if (supervisorBadge) {
  supervisorBadge.addEventListener("dblclick", openSupervisorAuth);
}

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
    e.preventDefault();
    openSupervisorAuth();
  }
});

if (new URLSearchParams(window.location.search).get("admin") === "1") {
  setTimeout(openSupervisorAuth, 200);
}

document.getElementById("closeAuthModalBtn").addEventListener("click", () => {
  supervisorAuthModal.classList.add("hidden");
});

supervisorAuthModal.addEventListener("click", (e) => {
  if (e.target === supervisorAuthModal) supervisorAuthModal.classList.add("hidden");
});

document.getElementById("supervisorAuthForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const expectedPin = localStorage.getItem("minbar_supervisor_pin") || "2026";
  if (supervisorPinInput.value.trim() === expectedPin) {
    localStorage.setItem("minbar_is_supervisor", "true");
    syncSupervisorButton();
    supervisorAuthModal.classList.add("hidden");
    showToast("مرحباً بكم فضيلة المشرف، تم تفعيل زر التحكم.");
  } else {
    showToast("الرمز السري غير صحيح.");
    supervisorPinInput.select();
  }
});

syncSupervisorButton();

adminPanelBtn.addEventListener("click", () => {
  renderAdminBooksList();
  renderAdminInbox();
  populateSettingsForm();
  adminModal.classList.remove("hidden");
});

document.getElementById("closeAdminModalBtn").addEventListener("click", () => {
  adminModal.classList.add("hidden");
});

adminModal.addEventListener("click", (e) => {
  if (e.target === adminModal) adminModal.classList.add("hidden");
});

document.getElementById("adminTabs").addEventListener("click", (e) => {
  const tab = e.target.closest(".admin-tab");
  if (!tab) return;
  document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  const target = tab.dataset.tab;
  document.getElementById("adminTabBooks").classList.toggle("hidden", target !== "books");
  document.getElementById("adminTabContent").classList.toggle("hidden", target !== "content");
  document.getElementById("adminTabInbox").classList.toggle("hidden", target !== "inbox");
  document.getElementById("adminTabSettings").classList.toggle("hidden", target !== "settings");
});

const BOOK_CAT_LABELS = {
  aqeedah: "العقيدة والمنهج",
  fiqh: "الفقه والأصول",
  refutation: "الردود والفكر",
  history: "التاريخ والحضارة"
};

document.getElementById("adminAddBookForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const cat = document.getElementById("admBookCat").value;
  const format = document.getElementById("admBookFormat").value;
  const url = document.getElementById("admBookUrl").value.trim();
  const newBook = {
    id: Date.now(),
    category: cat,
    categoryLabel: BOOK_CAT_LABELS[cat] || "العقيدة والمنهج",
    title: document.getElementById("admBookTitle").value.trim(),
    author: document.getElementById("admBookAuthor").value.trim(),
    format,
    size: document.getElementById("admBookSize").value.trim() || "1.0 MB",
    file: url,
    downloadUrl: url.includes("drive.google.com") ? url : undefined,
    downloadName: `${document.getElementById("admBookTitle").value.trim()}.${format.toLowerCase()}`,
    desc: document.getElementById("admBookDesc").value.trim() || "كتاب مضاف من لوحة تحكم المشرف."
  };
  const customBooks = readStore(STORAGE_KEYS.books, []);
  customBooks.unshift(newBook);
  writeStore(STORAGE_KEYS.books, customBooks);
  libraryData.unshift(newBook);
  renderLibrary();
  renderAdminBooksList();
  e.target.reset();
  document.getElementById("admBookAuthor").value = "هاشم عبد الواحد";
  document.getElementById("admBookSize").value = "1.5 MB";
  showToast("تمت إضافة الكتاب إلى المكتبة بنجاح.");
});

document.getElementById("adminBooksList").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-del-book]");
  if (!btn) return;
  const id = Number(btn.dataset.delBook);
  const idx = libraryData.findIndex((b) => b.id === id);
  if (idx !== -1) libraryData.splice(idx, 1);
  const customBooks = readStore(STORAGE_KEYS.books, []).filter((b) => b.id !== id);
  writeStore(STORAGE_KEYS.books, customBooks);
  const hiddenIds = readStore(STORAGE_KEYS.hiddenBooks, []);
  if (!hiddenIds.includes(id)) {
    hiddenIds.push(id);
    writeStore(STORAGE_KEYS.hiddenBooks, hiddenIds);
  }
  renderLibrary();
  renderAdminBooksList();
  showToast("تم حذف الكتاب من المكتبة.");
});

document.getElementById("adminAddLessonForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const cat = document.getElementById("admLessonCat").value;
  const catNames = { aqeedah: "العقيدة", fiqh: "الفقه", khutbah: "خطب الجمعة", tazkiyah: "التزكية والأخلاق" };
  const newLesson = {
    id: Date.now(),
    category: cat,
    categoryLabel: catNames[cat] || "العقيدة",
    title: document.getElementById("admLessonTitle").value.trim(),
    speaker: document.getElementById("admSupervisor").value.trim() || "هاشم عبد الواحد",
    duration: document.getElementById("admLessonDuration").value.trim() || "35:00",
    durationSeconds: 2100,
    date: "مضاف حديثاً",
    summary: document.getElementById("admLessonSummary").value.trim()
  };
  const customLessons = readStore(STORAGE_KEYS.lessons, []);
  customLessons.unshift(newLesson);
  writeStore(STORAGE_KEYS.lessons, customLessons);
  lessonsData.unshift(newLesson);
  renderLessons();
  e.target.reset();
  showToast("تمت إضافة الدرس بنجاح.");
});

document.getElementById("adminAddArticleForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const cat = document.getElementById("admArtCat").value;
  const catNames = { manhaj: "المنهج", seerah: "السيرة", society: "الأسرة والمجتمع" };
  const bodyLines = document
    .getElementById("admArtBody")
    .value.split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const newArt = {
    id: Date.now(),
    category: cat,
    categoryLabel: catNames[cat] || "المنهج",
    title: document.getElementById("admArtTitle").value.trim(),
    author: document.getElementById("admSupervisor").value.trim() || "هاشم عبد الواحد",
    readTime: "4 دقائق للقراءة",
    excerpt: bodyLines[0] || "",
    body: bodyLines
  };
  const customArticles = readStore(STORAGE_KEYS.articles, []);
  customArticles.unshift(newArt);
  writeStore(STORAGE_KEYS.articles, customArticles);
  articlesData.unshift(newArt);
  renderArticles();
  e.target.reset();
  showToast("تمت إضافة المقال بنجاح.");
});

document.getElementById("adminAddFatwaForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const newFatwa = {
    q: document.getElementById("admFatwaQ").value.trim(),
    a: document.getElementById("admFatwaA").value.trim()
  };
  const customFatwas = readStore(STORAGE_KEYS.fatwas, []);
  customFatwas.unshift(newFatwa);
  writeStore(STORAGE_KEYS.fatwas, customFatwas);
  fatwasData.unshift(newFatwa);
  renderFatwas();
  e.target.reset();
  showToast("تمت إضافة الفتوى بنجاح.");
});

document.getElementById("adminInboxList").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-del-inbox]");
  if (!btn) return;
  const idx = Number(btn.dataset.delInbox);
  const list = readStore(STORAGE_KEYS.inbox, []);
  list.splice(idx, 1);
  writeStore(STORAGE_KEYS.inbox, list);
  renderAdminInbox();
});

document.getElementById("adminSettingsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const settings = {
    siteTitle: document.getElementById("admSiteTitle").value.trim(),
    supervisor: document.getElementById("admSupervisor").value.trim(),
    heroDesc: document.getElementById("admHeroDesc").value.trim(),
    email: document.getElementById("admEmail").value.trim(),
    liveTime: document.getElementById("admLiveTime").value.trim()
  };
  const newPin = document.getElementById("admPin").value.trim();
  if (newPin) localStorage.setItem("minbar_supervisor_pin", newPin);
  writeStore(STORAGE_KEYS.settings, settings);
  applySiteSettings(settings);
  showToast("تم حفظ إعدادات الموقع بنجاح.");
});

document.getElementById("adminLogoutBtn").addEventListener("click", () => {
  localStorage.removeItem("minbar_is_supervisor");
  syncSupervisorButton();
  adminModal.classList.add("hidden");
  showToast("تم إخفاء زر التحكم بنجاح.");
});

document.getElementById("adminExportBtn").addEventListener("click", () => {
  const backup = {};
  Object.values(STORAGE_KEYS).forEach((k) => {
    backup[k] = readStore(k, null);
  });
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "minbar-backup.json";
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById("adminResetBtn").addEventListener("click", () => {
  Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
  showToast("تمت استعادة الإعدادات الافتراضية، جاري إعادة التحميل...");
  setTimeout(() => location.reload(), 800);
});

// Initial Render
loadCustomState();
renderLessons();
renderArticles();
renderFatwas();
renderLibrary();
