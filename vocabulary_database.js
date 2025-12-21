(function () {
    const v = [];
    const add = (w, t, s, m, c, ctr, g) => {
        v.push({
            id: 'w_' + v.length,
            word: w,
            translation: t,
            synonym: s,
            mnemonic: m,
            context: c,
            context_tr: ctr,
            grammar: g || "Analiz hazırlanıyor..." // Default if missing
        });
    };

    // --- PACK 1-4: A & B (High Quality) ---
    add("abandon", "terk etmek", "leave", "Issız adayı terk et.", "The captain gave the order to abandon the sinking ship immediately.", "Kaptan, batan gemiyi derhal terk etme emri verdi.", "📌 **Infinitive Clause:** 'to abandon...' (Emrin içeriğini açıklar).");
    add("absorb", "emmek", "soak up", "Sünger suyu absorbe eder.", "Plants absorb nutrients and water directly from the soil.", "Bitkiler besinleri ve suyu doğrudan topraktan emer.", "📌 **Simple Present Tense:** Genel bir bilimsel gerçeği anlatır.");
    add("abundant", "bol", "plentiful", "A-bun-dance (bol dans).", "The region contains abundant natural resources such as coal and natural gas.", "Bölge, kömür ve doğalgaz gibi bol doğal kaynaklar içerir.", "📌 **Adjective Phrase:** 'abundant natural resources' (Sıfat tamlaması).");
    add("access", "erişim", "entry", "Aksesuar dükkanına erişim.", "Unauthorized personnel were denied access to the secure server room.", "Yetkisiz personelin güvenli sunucu odasına erişimi reddedildi.", "📌 **Passive Voice:** 'were denied access' (Erişim reddedildi, eylemi yapan belirsiz).");
    add("accommodate", "barındırmak", "house", "Koma (accom) halinde barındır.", "The new hotel has enough rooms to accommodate over 500 guests.", "Yeni otelde 500'den fazla konuğu ağırlayacak kadar oda var.", "📌 **Infinitive of Purpose:** 'to accommodate...' (Odaların amacını belirtir).");
    add("accompany", "eşlik etmek", "go with", "Bir şirkete (company) eşlik et.", "Children under 12 must be accompanied by an adult at all times.", "12 yaşından küçük çocuklara her zaman bir yetişkin eşlik etmelidir.", "📌 **Passive + Modal:** 'must be accompanied' (Zorunluluk ve Pasif yapı).");
    add("accumulate", "birikmek", "gather", "Akü-müle birikir.", "Dust tends to accumulate in corners if not cleaned regularly.", "Düzenli temizlenmezse toz köşelerde birikme eğilimindedir.", "📌 **Conditional (Type 0/1):** 'if not cleaned' (Kısaltılmış If Clause - 'if it is not cleaned').");
    add("acknowledge", "kabul etmek", "admit", "Bilgiyi (know) kabul et.", "The government refused to acknowledge the severity of the economic crisis.", "Hükümet ekonomik krizin ciddiyetini kabul etmeyi reddetti.", "📌 **Gerund/Infinitive:** 'refused to acknowledge' (Refuse fiili to ve infinitive alır).");
    add("acquire", "edinmek", "obtain", "Kıvrımlı yoldan kazan.", "He worked hard to acquire the necessary skills for the job.", "İş için gerekli becerileri edinmek için çok çalıştı.", "📌 **Infinitive of Purpose:** 'to acquire...' (Çalışmasının amacını belirtir).");
    add("adapt", "uymak", "adjust", "Adaptör uyar.", "Animals must adapt to changing environmental conditions to survive.", "Hayvanlar hayatta kalmak için değişen çevre koşullarına uyum sağlamalıdır.", "📌 **Infinitive of Purpose:** 'to survive' (Neden adapte olmalılar? Hayatta kalmak için).");
    add("adequate", "yeterli", "sufficient", "Adı kuvvetli.", "Make sure you have adequate time to complete all sections of the exam.", "Sınavın tüm bölümlerini tamamlamak için yeterli zamanınız olduğundan emin olun.", "📌 **Noun Clause:** 'that you have...' (Make sure fiilinden sonra gizli 'that').");
    add("adjust", "ayarlamak", "modify", "Sadece (just) ayarla.", "You need to adjust the mirror before you start driving.", "Sürmeye başlamadan önce aynayı ayarlamanız gerekir.", "📌 **Time Clause:** 'before you start driving' (Eylemin zamanını belirtir).");
    add("adopt", "benimsemek", "embrace", "Adını (opt) ver.", "The committee decided to adopt a new approach to solve the problem.", "Komite, sorunu çözmek için yeni bir yaklaşım benimsemeye karar verdi.", "📌 **Infinitive:** 'decided to adopt' (Decide fiili to alır).");
    add("adverse", "ters, olumsuz", "unfavorable", "Tersine (verse).", "The drug was withdrawn from the market due to adverse side effects.", "İlaç, olumsuz yan etkileri nedeniyle piyasadan çekildi.", "📌 **Prepositional Phrase:** 'due to' (Sebep bildirir: ...nedeniyle).");
    add("advocate", "savunmak", "support", "Avukat savunur.", "Many health experts advocate for a diet rich in fruits and vegetables.", "Birçok sağlık uzmanı, meyve ve sebze açısından zengin bir diyeti savunur.", "📌 **Preposition:** 'advocate for' (Bir şeyi savunmak/desteklemek).");
    add("alleviate", "hafifletmek", "ease", "Ali eve (allevi) yükü attı.", "Painkillers are used to alleviate simple headaches and muscle pain.", "Ağrı kesiciler basit baş ağrılarını ve kas ağrılarını hafifletmek için kullanılır.", "📌 **Passive Voice:** 'are used to alleviate' (...için kullanılır).");
    add("allocate", "tahsis etmek", "assign", "Alo (allo) deyip yer ayır.", "The institute allocated substantial funds for cancer research.", "Enstitü kanser araştırmaları için önemli fonlar tahsis etti.", "📌 **Simple Past:** 'allocated' (Geçmişte olmuş bitmiş eylem).");
    add("alter", "değiştirmek", "change", "Altını (alter) değiştir.", "We had to alter our travel plans because of the storm.", "Fırtına nedeniyle seyahat planlarımızı değiştirmek zorunda kaldık.", "📌 **Modal (Past):** 'had to' (Zorundaydık - Geçmiş zorunluluk).");
    add("ambiguous", "belirsiz", "vague", "Amblem belirsiz.", "His instructions were ambiguous, leaving the team confused.", "Talimatları muğlaktı, ekibin kafasını karıştırdı.", "📌 **Participle Phrase:** 'leaving the team confused' (Sonuç bildiren kısaltma - 've bu durum ekibin kafasını karıştırdı').");
    add("amplify", "artırmak", "boost", "Amfi sesi artırır.", "Social media can amplify fake news very quickly.", "Sosyal medya sahte haberleri çok hızlı bir şekilde yayabilir ve güçlendirebilir.", "📌 **Modal of Possibility:** 'can amplify' (...artırabilir, ihtimal).");
    add("anticipate", "ummak", "expect", "Antipatik biri gelmesin.", "Economists anticipate a slight increase in inflation next year.", "Ekonomistler gelecek yıl enflasyonda hafif bir artış bekliyorlar.", "📌 **Simple Present:** Genel beklenti durumunu anlatır.");
    add("apparent", "açık, bariz", "obvious", "Apartman (appar) bariz.", "It became apparent that the company was facing financial difficulties.", "Şirketin mali zorluklarla karşı karşıya olduğu bariz hale geldi.", "📌 **Noun Clause:** 'that the company was facing...' (It öznesinin açılımı).");
    add("appreciate", "takdir etmek", "value", "Proje (preci) bitti.", "I appreciate your help in finishing this project on time.", "Bu projeyi zamanında bitirmemdeki yardımınızı takdir ediyorum.", "📌 **Gerund Phrase:** 'in finishing' (Preposition'dan sonra fiil -ing alır).");
    add("approach", "yaklaşım", "method", "Proje (proach) yaklaşımı.", "We need to adopt a more scientific approach to this experiment.", "Bu deneye daha bilimsel bir yaklaşımla bakmalıyız.", "📌 **Collocation:** 'adopt an approach' (Bir yaklaşımı benimsemek).");
    add("appropriate", "uygun", "suitable", "Arpa suyu uygun.", "Jeans are not appropriate attire for a formal business meeting.", "Kot pantolon, resmi bir iş toplantısı için uygun kıyafet değildir.", "📌 **Adjective Phrase:** 'appropriate attire' (Uygun kıyafet).");
    add("approve", "onaylamak", "sanction", "Prova (prove) onaylandı.", "The board of directors approved the annual budget.", "Yönetim kurulu yıllık bütçeyi onayladı.", "📌 **Simple Past:** 'approved' (Geçmiş zaman).");
    add("arise", "ortaya çıkmak", "emerge", "Arazide (arise) çıktı.", "Conflicts often arise when communication is poor.", "İletişim zayıf olduğunda çatışmalar sıklıkla ortaya çıkar.", "📌 **Time Clause:** 'when communication is poor' (Zaman zarfı tümceciği).");
    add("artificial", "yapay", "synthetic", "Artist yapay.", "This product contains no artificial colors or preservatives.", "Bu ürün hiçbir yapay renklendirici veya koruyucu içermez.", "📌 **Quantifier:** 'no artificial colors' (Hiçbir...).");
    add("assess", "değerlendirmek", "evaluate", "Asistanı (assess) sına.", "The insurance company sent an expert to assess the damage.", "Sigorta şirketi hasarı değerlendirmek için bir uzman gönderdi.");
    add("associate", "ilişkilendirmek", "link", "Asosyal ilişki.", "Researchers associate smoking with lung diseases.", "Araştırmacılar sigara içmeyi akciğer hastalıklarıyla ilişkilendirirler.");
    add("assume", "varsaymak", "presume", "Asuman (assume) sandım.", "I assume you have read the terms and conditions.", "Şartlar ve koşulları okuduğunuzu varsayıyorum.");
    add("attempt", "girişim", "try", "At (at) koşusu.", "He made a desperate attempt to rescue the drowning child.", "Boğulan çocuğu kurtarmak için umutsuz bir girişimde bulundu.");
    add("attribute", "bağlamak", "ascribe", "Tribute (haraç) bağlamak.", "Scientists attribute the warming trend to human activity.", "Bilim adamları ısınma eğilimini insan faaliyetlerine bağlıyorlar.");
    add("beneficial", "faydalı", "helpful", "Beni fişleyen (benefi).", "Regular physical exercise is beneficial for both body and mind.", "Düzenli fiziksel egzersiz hem beden hem de zihin için yararlıdır.");
    add("bias", "önyargı", "prejudice", "Bay (bi) Asit çok önyargılı.", "The experiment was designed to avoid any potential bias.", "Deney, olası herhangi bir önyargıdan kaçınmak için tasarlandı.");
    add("breach", "ihlal etmek", "violate", "Bir iç (breach) savaş ihlali.", "They were accused of breaching the terms of the contract.", "Sözleşme şartlarını ihlal etmekle suçlandılar.");
    add("breakthrough", "atılım", "advance", "Kırıp (break) geçmek.", "Scientists have made a major breakthrough in cancer treatment.", "Bilim insanları kanser tedavisinde büyük bir atılım gerçekleştirdiler.");
    add("bulk", "büyük kısım, hacim", "majority", "Büyük (bulk) yük.", "The bulk of the population lives in urban areas.", "Nüfusun büyük kısmı kentsel alanlarda yaşamaktadır.");
    // --- PACK 5: C Words (High Quality) ---
    add("calculate", "hesaplamak", "compute", "Hesap makinesi (calc).", "Scientists calculated the distance to the nearest star.", "Bilim adamları en yakın yıldıza olan mesafeyi hesapladılar.");
    add("capable", "yetenekli", "competent", "Kap (cap) kaçak.", "She is capable of handling complex mathematical problems.", "Karmaşık matematik problemlerini çözme yeteneğine sahiptir.");
    add("capture", "yakalamak", "catch", "Kap (cap) tur.", "The camera captured the moment the bird took flight.", "Kamera, kuşun uçtuğu anı yakaladı.");
    add("cease", "durmak", "stop", "Sis (cease) inince.", "The fighting ceased after the peace treaty was signed.", "Barış antlaşması imzalandıktan sonra çatışmalar sona erdi.");
    add("challenge", "meydan okuma", "difficulty", "Çeldirici (challen).", "Climbing Mount Everest presents a huge physical challenge.", "Everest Dağı'na tırmanmak büyük bir fiziksel zorluk (meydan okuma) sunar.");
    add("cite", "atıf yapmak", "quote", "Site (cite) göster.", "You must cite all the sources you used in your research paper.", "Araştırma makalenizde kullandığınız tüm kaynaklara atıf yapmalısınız.");
    add("clarify", "açıklamak", "explain", "Klarnet (clari) net.", "Could you please clarify what you mean by 'immediate action'?", "'Acil eylem' ile neyi kastettiğinizi lütfen açıklar mısınız?");
    add("cohere", "uyumlu olmak, yapışmak", "stick together", "Her (here) yer uyumlu.", "The different parts of the plan failed to cohere.", "Planın farklı kısımları uyumlu olmayı başaramadı.");
    add("coincide", "denk gelmek", "overlap", "Coin (coincide) atışı.", "My vacation dates coincide with the national holiday.", "Tatil tarihlerim ulusal tatille örtüşüyor.");
    add("collapse", "çökmek", "fall down", "Kolları (colla) çöktü.", "The roof of the old building collapsed under the heavy snow.", "Eski binanın çatısı ağır karın altında çöktü.");
    add("collide", "çarpışmak", "crash", "Kollar (colli) çarpıştı.", "Two satellites could collide in orbit if not monitored carefully.", "Dikkatli izlenmezse iki uydu yörüngede çarpışabilir.");
    add("commence", "başlamak", "start", "Kamen (commen) başladı.", "The construction of the bridge is scheduled to commence next month.", "Köprünün inşasının gelecek ay başlaması planlanıyor.");
    add("compel", "zorlamak", "force", "Komposto (compel) iç.", "Bad weather compelled us to stay indoors all day.", "Kötü hava bizi bütün gün içeride kalmaya zorladı.");
    add("compensate", "telafi etmek", "make up for", "Kompanse etmek.", "The company promised to compensate workers for their overtime.", "Şirket, işçilerin fazla mesailerini tazmin edeceğine söz verdi.");
    add("compile", "derlemek", "assemble", "Kamp (comp) verisi.", "We are trying to compile a list of all the eligible voters.", "Tüm uygun seçmenlerin bir listesini derlemeye çalışıyoruz.");
    add("comply", "uymak", "obey", "Komple (compli) uy.", "All employees must comply with the safety regulations.", "Tüm çalışanlar güvenlik düzenlemelerine uymalıdır.");
    add("compose", "oluşturmak", "create", "Kompozisyon.", "Water is composed of hydrogen and oxygen atoms.", "Su, hidrojen ve oksijen atomlarından oluşur.");
    add("comprehend", "kavramak", "understand", "Kamp (compre) yeri.", "It is difficult to comprehend the scale of the universe.", "Evrenin ölçeğini kavramak zordur.");
    add("compromise", "uzlaşmak", "settle", "Komşu (compro) ile uzlaş.", "After hours of negotiation, they finally reached a compromise.", "Saatler süren müzakerelerden sonra sonunda bir uzlaşmaya vardılar.");
    add("conceal", "gizlemek", "hide", "Konsol (concea) arkası.", "He tried to conceal his true identity from the police.", "Gerçek kimliğini polisten gizlemeye çalıştı.");
    add("concede", "kabullenmek", "admit", "Konseyde (concede) kabul.", "After seeing the results, he had to concede defeat.", "Sonuçları gördükten sonra yenilgiyi kabul etmek zorunda kaldı.");
    add("conceive", "tasarlamak", "imagine", "Konsept (concei).", "It is hard to conceive of a world without electricity.", "Elektriğin olmadığı bir dünya tasarlamak (hayal etmek) zordur.");
    add("condense", "yoğunlaştırmak", "compress", "Konserve (condense).", "The speaker had to condense his one-hour speech into five minutes.", "Konuşmacı bir saatlik konuşmasını beş dakikaya sığdırmak zorunda kaldı.");
    add("conduct", "yürütmek", "carry out", "Kondüktör.", "The university will conduct a survey on student satisfaction.", "Üniversite, öğrenci memnuniyeti üzerine bir anket yürütecektir.");
    add("confess", "itiraf etmek", "admit", "Konfe (confe) itirafı.", "The suspect eventually confessed to the crime.", "Şüpheli sonunda suçu itiraf etti.");
    add("confine", "sınırlamak", "restrict", "Konfeti (confine) sınırı.", "Please confine your remarks to the topic under discussion.", "Lütfen yorumlarınızı tartışılan konuyla sınırlandırın.");
    add("conflict", "çatışma", "dispute", "Konfeti değil.", "The conflict between the two nations lasted for decades.", "İki ulus arasındaki çatışma on yıllarca sürdü.");
    add("confront", "yüzleşmek", "face", "Kon (con) önünde (front).", "You must confront your fears to overcome them.", "Onların üstesinden gelmek için korkularınızla yüzleşmelisiniz.");
    add("conserve", "korumak", "preserve", "Konserve korur.", "To save money, we must conserve energy at home.", "Para biriktirmek için evde enerjiyi korumalıyız.");
    add("considerable", "önemli", "significant", "Konsider.", "The project required a considerable amount of time and effort.", "Proje hatırı sayılır miktarda zaman ve çaba gerektirdi.");
    add("consistent", "tutarlı", "steady", "Asistan (sist).", "The team has shown consistent performance throughout the season.", "Takım sezon boyunca tutarlı bir performans sergiledi.");
    add("consolidate", "birleştirmek", "combine", "Katı (solid) birleşim.", "The two companies decided to consolidate their operations.", "İki şirket operasyonlarını birleştirmeye karar verdi.");
    add("constitute", "oluşturmak", "form", "Anayasa (constitution).", "Women constitute 50% of the workforce in this sector.", "Kadınlar bu sektördeki işgücünün %50'sini oluşturmaktadır.");
    add("consult", "danışmak", "seek advice", "Konsolos.", "You should consult a doctor before starting any new diet.", "Herhangi bir yeni diyete başlamadan önce bir doktora danışmalısınız.");
    // ... continues with D-E-F ...
    add("decay", "çürümek", "rot", "Dikey (decay) diş.", "Sugar can cause your teeth to decay rapidly.", "Şeker dişlerinizin hızla çürümesine neden olabilir.");
    add("deceive", "kandırmak", "trick", "Ceviz (ceiv).", "He tried to deceive the public with false statistics.", "Sahte istatistiklerle halkı kandırmaya çalıştı.");
    add("declare", "ilan etmek", "announce", "Deklarasyon.", "The government declared a state of emergency.", "Hükümet olağanüstü hal ilan etti.");
    add("decline", "azalmak, reddetmek", "decrease", "Dik (dec) yokuş.", "Sales have continued to decline for the third month.", "Satışlar üçüncü ayda da düşmeye devam etti.");
    add("dedicate", "adamak", "devote", "Dedi ki (dedi) adadım.", "She decided to dedicate her life to helping the poor.", "Hayatını yoksullara yardım etmeye adamaya karar verdi.");
    add("deduce", "sonuç çıkarmak", "infer", "Dedektif (dedu).", "From the footprints, we can deduce that he went this way.", "Ayak izlerinden bu yoldan gittiği sonucunu çıkarabiliriz.");
    add("defect", "kusur", "flaw", "Defolu (defect).", "The car was recalled due to a serious manufacturing defect.", "Araba ciddi bir üretim hatası (kusuru) nedeniyle geri çağrıldı.");
    add("defend", "savunmak", "protect", "Defans.", "They fought bravely to defend their country.", "Ülkelerini savunmak için cesurca savaştılar.");
    add("deficiency", "eksiklik", "shortage", "Defi (define).", "Vitamin D deficiency is common in people who work indoors.", "D vitamini eksikliği kapalı alanlarda çalışan kişilerde yaygındır.");
    add("defy", "karşı gelmek", "resist", "Def (defy) et.", "He was punished because he chose to defy the rules.", "Kurallara karşı gelmeyi seçtiği için cezalandırıldı.");
    add("delay", "erteleme", "postpone", "Halay (delay).", "The flight was delayed due to technical problems.", "Uçuş teknik sorunlar nedeniyle ertelendi.");
    add("deliberately", "kasten", "intentionally", "Deli (deli) bilerek.", "He deliberately ignored my questions during the meeting.", "Toplantı sırasında sorularımı kasten görmezden geldi.");
    add("delicate", "hassas", "fragile", "Delik (deli) açma.", "The ecosystem is very delicate and easily damaged.", "Ekosistem çok hassastır ve kolayca zarar görür.");
    add("demonstrate", "göstermek", "show", "Demo.", "The teacher demonstrated how to solve the problem.", "Öğretmen problemin nasıl çözüleceğini gösterdi.");
    add("denounce", "kınamak", "condemn", "Donsuz (denou).", "Leaders from around the world denounced the terrorist attack.", "Dünyanın her yerinden liderler terör saldırısını kınadı.");
    add("deny", "reddetmek, inkar etmek", "reject", "Deni (yeni) inkar.", "He denied all allegations of corruption.", "Tüm yolsuzluk iddialarını reddetti.");
    add("depict", "tasvir etmek", "portray", "Picture (pict).", "The painting depicts a 19th-century rural landscape.", "Tablo, 19. yüzyıl kırsal manzarasını tasvir ediyor.");
    add("deplete", "tüketmek", "exhaust", "Depo (deple).", "Overfishing has depleted the ocean's fish stocks.", "Aşırı avlanma okyanusun balık stoklarını tüketti.");
    add("derive", "türetmek, kaynaklanmak", "obtain", "Dereden (deri).", "Many English words are derived from Latin.", "Birçok İngilizce kelime Latinceden türetilmiştir.");
    add("descend", "inmek", "go down", "Desen (descend).", "The plane began to descend towards the airport.", "Uçak havaalanına doğru alçalmaya (inmeye) başladı.");
    add("deserve", "hak etmek", "merit", "Diz (dese) çök.", "She deserves a promotion for her hard work.", "Sıkı çalışmasıyla terfiyi hak ediyor.");
    add("designate", "belirlemek, atamak", "appoint", "Dizayn (design) et.", "This area has been designated as a national park.", "Bu alan milli park olarak belirlenmiştir.");
    add("desperate", "umutsuz", "hopeless", "De (The) süper.", "He was desperate for money to pay his debts.", "Borçlarını ödemek için paraya şiddetle (umutsuzca) ihtiyacı vardı.");
    add("deteriorate", "kötüleşmek", "worsen", "Deterjan (deter).", "His health continued to deteriorate despite the treatment.", "Tedaviye rağmen sağlığı kötüleşmeye devam etti.");
    add("determine", "belirlemek", "decide", "Termin (termin).", "Investigators are trying to determine the cause of the fire.", "Müfettişler yangının nedenini belirlemeye çalışıyorlar.");
    add("devastate", "mahvetmek", "ruin", "Dev (deva).", "The hurricane devastated the entire coastal region.", "Kasırga tüm kıyı bölgesini mahvetti.");
    add("devise", "tasarlamak", "invent", "Vize (vise).", "Engineers devised a new method to purify water.", "Mühendisler suyu arıtmak için yeni bir yöntem tasarladılar.");
    add("devote", "adamak", "dedicate", "Davet (devote).", "She decided to devote more time to her family.", "Ailesine daha fazla zaman ayırmaya (adamaya) karar verdi.");
    add("differentiate", "ayırt etmek", "distinguish", "Diferansiyel.", "It is hard to differentiate between the twins.", "İkizleri birbirinden ayırt etmek zordur.");
    add("diminish", "azalmak", "decrease", "Demin (dimin).", "The drug's effect will diminish after a few hours.", "İlacın etkisi birkaç saat sonra azalacaktır.");

    // --- Pack 2: E-F-G-H (High Quality) ---
    add("eliminate", "elemek, yok etmek", "remove", "Ele (elim)yip at.", "The new policy aims to eliminate gender discrimination in the workplace.", "Yeni politika, işyerindeki cinsiyet ayrımcılığını ortadan kaldırmayı amaçlıyor.");
    add("embark", "başlamak (gemiye binmek)", "start", "Emre bak (embark) gemiye biniyor.", "He is about to embark on a new journey in his career.", "Kariyerinde yeni bir yolculuğa çıkmak (başlamak) üzere.");
    add("embrace", "benimsemek, kucaklamak", "adopt", "Emre reis (embrace) herkesi kucaklar.", "We should embrace technological changes rather than resisting them.", "Teknolojik değişikliklere direnmek yerine onları benimsemeliyiz.");
    add("emerge", "ortaya çıkmak", "appear", "E-merci (emerge) verince ortaya çıktı.", "New evidence has emerged that contradicts the witness's statement.", "Tanığın ifadesiyle çelişen yeni kanıtlar ortaya çıktı.");
    add("emit", "yaymak (gaz, ışık)", "release", "Ümit (emit) gaz yaydı.", "Vehicles emit harmful gases that contribute to air pollution.", "Araçlar hava kirliliğine katkıda bulunan zararlı gazlar yayar.");
    add("emphasize", "vurgulamak", "highlight", "En faz (empha) bu.", "The report emphasizes the importance of early childhood education.", "Rapor, erken çocukluk eğitiminin önemini vurgulamaktadır.");
    add("enable", "olanak sağlamak", "allow", "Enabil (enable) kablo.", "This software enables users to edit videos easily.", "Bu yazılım, kullanıcıların videoları kolayca düzenlemesine olanak tanır.");
    add("encounter", "karşılaşmak", "meet", "En (en) kontra (counter) vuruşla karşılaştı.", "Hikers may encounter wild animals in the forest.", "Yürüyüşçüler ormanda vahşi hayvanlarla karşılaşabilirler.");
    add("endure", "katlanmak, dayanmak", "bear", "En dur (endure) diyen dayandı.", "He had to endure severe pain during his recovery.", "İyileşme sürecinde şiddetli ağrıya katlanmak zorunda kaldı.");
    add("enforce", "uygulamak (yasa)", "apply", "Zorla (force) uygula.", "Police are here to enforce the traffic laws.", "Polis trafik yasalarını uygulamak (zorunlu kılmak) için burada.");
    add("enhance", "geliştirmek, artırmak", "improve", "En hınzır (enhance) yöntemle geliştirdi.", "Reading regularly can enhance your vocabulary significantly.", "Düzenli okumak kelime dağarcığınızı önemli ölçüde geliştirebilir.");
    add("ensure", "sağlamak, emin olmak", "guarantee", "Emin (ensure) ol.", "Please check the equipment to ensure it is working properly.", "Lütfen düzgün çalıştığından emin olmak için ekipmanı kontrol edin.");
    add("entail", "gerektirmek", "involve", "En tel (entail) iş bunu gerektirir.", "The job entails a lot of traveling abroad.", "İş, yurtdışına çok fazla seyahat etmeyi gerektiriyor.");
    add("equip", "donatmak", "provide", "Ekip (equip)man.", "The laboratory is equipped with state-of-the-art technology.", "Laboratuvar en son teknoloji ile donatılmıştır.");
    add("eradicate", "yok etmek, kökünü kazımak", "wipe out", "Radyasyonla yok et.", "The government pledged to eradicate poverty within ten years.", "Hükümet on yıl içinde yoksulluğu ortadan kaldırmayı (kökünü kazımayı) taahhüt etti.");
    add("erupt", "patlamak (yanardağ)", "explode", "Ey rap (e-rupt) patladı.", "The volcano could erupt at any moment.", "Yanardağ her an patlayabilir.");
    add("escalate", "tırmanmak, yükselmek", "increase", "İskeleye (escala) tırmandı.", "The conflict began to escalate after the peace talks failed.", "Barış görüşmeleri başarısız olduktan sonra çatışma tırmanmaya başladı.");
    add("establish", "kurmak", "set up", "Estat (estate) emlak kurdu.", "The company was established in 1990.", "Şirket 1990 yılında kuruldu.");
    add("estimate", "tahmin etmek", "guess", "Eti (esti) mat (mate) ettim tahminle.", "Scientists estimate that the universe is 13.8 billion years old.", "Bilim adamları evrenin 13.8 milyar yaşında olduğunu tahmin ediyor.");
    add("evaluate", "değerlendirmek", "assess", "Eve (evalu) eti değerlendir.", "Teachers evaluate student progress through regular tests.", "Öğretmenler, düzenli testler yoluyla öğrenci gelişimini değerlendirir.");
    add("evade", "kaçınmak", "avoid", "Evde (evade) saklanıp kaçındı.", "He managed to evade capture for three weeks.", "Üç hafta boyunca yakalanmaktan kaçınmayı başardı.");
    add("evident", "açık, belli", "clear", "Evi (evi) dent (dişçi) dükkanı, belli.", "It was evident that she was exhausted.", "Yorgun olduğu açıktı (belliydi).");
    add("evolve", "evrimleşmek, gelişmek", "develop", "Volvo (evolve) gelişti.", "Bacteria can evolve to become resistant to antibiotics.", "Bakteriler antibiyotiklere dirençli hale gelmek için evrimleşebilir.");
    add("exaggerate", "abartmak", "overstate", "Egzoz (exagg) sesi abartılı.", "Don't exaggerate the problem; it's not that serious.", "Sorunu abartmayın; o kadar ciddi değil.");
    add("exceed", "aşmak", "go beyond", "Eksi (exceed) limiti aşmak.", "Drivers who exceed the speed limit will be fined.", "Hız sınırını aşan sürücülere para cezası verilecektir.");
    add("exclude", "hariç tutmak", "leave out", "Eksi (ex) kutu (clude) hariç.", "The price excludes tax and service charges.", "Fiyat, vergi ve servis ücretlerini hariç tutar.");
    add("execute", "idam etmek, yürütmek", "carry out", "Eksi (exe) kutu idam edildi.", "The plan was executed perfectly.", "Plan mükemmel bir şekilde yürütüldü (uygulandı).");
    add("exhaust", "tüketmek, yormak", "use up", "Egzoz (exhaust) dumanı yordu.", "We have exhausted all possible options.", "Tüm olası seçenekleri tükettik.");
    add("exhibit", "sergilemek", "display", "Eksi (ex) bit (hibit) sergisi.", "The museum will exhibit ancient Roman artifacts.", "Müze, antik Roma eserlerini sergileyecek.");
    add("expand", "genişlemek", "grow", "Eks (ex) pand (pand) genişler.", "Metals expand when heated.", "Metaller ısıtıldığında genişler.");
    add("expenditure", "harcama, masraf", "spending", "Ekspen (expen) pahalı harcama.", "Government expenditure on health has increased.", "Hükümetin sağlık harcamaları arttı.");
    add("exploit", "sömürmek, faydalanmak", "abuse", "Eks (expl) oyunu sömürdü.", "Companies should not exploit their workers.", "Şirketler işçilerini sömürmemelidir.");
    add("expose", "maruz bırakmak", "subject", "Poz (pose) verip maruz kaldı.", "Do not expose your skin to direct sunlight for long periods.", "Cildinizi uzun süre doğrudan güneş ışığına maruz bırakmayın.");
    add("extensive", "kapsamlı, geniş", "widespread", "Eks (extens) tansiyon geniş.", "The fire caused extensive damage to the building.", "Yangın binada kapsamlı (büyük) hasara yol açtı.");
    add("extent", "boyut, derece", "degree", "Eks (ext) tente boyutu.", "To a certain extent, I agree with you.", "Belli bir dereceye kadar sana katılıyorum.");
    add("extract", "çıkarmak, özütlemek", "remove", "Ekstra (extra) aktı (act).", "They extract oil from olives to make olive oil.", "Zeytinyağı yapmak için zeytinlerden yağ çıkarırlar (özütlerler).");
    add("facilitate", "kolaylaştırmak", "ease", "Fosil (facil) işi kolaylaştırdı.", "The new software will facilitate data entry.", "Yeni yazılım veri girişini kolaylaştıracaktır.");
    add("fade", "solmak", "disappear", "Fayda (fade) etmedi soldu.", "The colors of the flag faded in the sun.", "Bayrağın renkleri güneşte soldu.");
    add("famine", "kıtlık, açlık", "starvation", "Feminist (famine) kıtlığı.", "Drought often leads to famine in the region.", "Kuraklık genellikle bölgede kıtlığa yol açar.");
    add("fatal", "ölümcül", "deadly", "Fatal hata ölümcül.", "He suffered a fatal heart attack.", "Ölümcül bir kalp krizi geçirdi.");
    add("feasible", "uygulanabilir, mümkün", "possible", "Fizibilite (feasible) çalışması.", "It is not economically feasible to build a bridge here.", "Buraya bir köprü inşa etmek ekonomik olarak uygulanabilir değildir.");
    add("feature", "özellik", "characteristic", "Fiş (feature) özelliği.", "The latest model features a better camera.", "Son model daha iyi bir kamera özelliğine sahip.");
    add("fluctuate", "dalgalanmak", "vary", "Fülüt (flu) sesi dalgalı.", "Vegetable prices fluctuate depending on the season.", "Sebze fiyatları mevsime göre dalgalanır.");
    add("forecast", "tahmin etmek (hava/piyasa)", "predict", "For (for) kestim (cast) tahmin ettim.", "Experts forecast a recovery in the economy.", "Uzmanlar ekonomide bir toparlanma tahmin ediyor.");
    add("former", "önceki, eski", "previous", "Form (form) eridi eski hali.", "The former president revisited the White House.", "Eski başkan Beyaz Saray'ı tekrar ziyaret etti.");
    add("fragile", "kırılgan", "delicate", "Frajil (fragile) cam.", "Handle with care; the contents are fragile.", "Dikkatli taşıyın; içerik kırılgandır.");
    add("frustrate", "hayal kırıklığına uğratmak", "annoy", "Fırsat (frust) kaçtı, hüsran.", "Constant delays began to frustrate the passengers.", "Sürekli gecikmeler yolcuları hayal kırıklığına uğratmaya (sinirlendirmeye) başladı.");
    add("fulfill", "yerine getirmek", "carry out", "Ful (ful) fiil.", "He failed to fulfill his duties as a manager.", "Bir yönetici olarak görevlerini yerine getirmekte başarısız oldu.");
    add("fundamental", "temel, esas", "basic", "Funda (funda) mentol temeli.", "Freedom of speech is a fundamental human right.", "İfade özgürlüğü temel bir insan hakkıdır.");
    add("gather", "toplamak, bir araya gelmek", "collect", "Getir (gather) topla.", "A crowd gathered to hear the speech.", "Konuşmayı duymak için bir kalabalık toplandı.");
    add("generate", "üretmek, oluşturmak", "produce", "Jeneratör elektrik üretir.", "The project is expected to generate new jobs.", "Projenin yeni işler (istihdam) üretmesi bekleniyor.");
    add("glance", "göz atmak", "look", "Gel (gl) ansızın bak.", "She glanced at her watch and realized she was late.", "Saatine göz attı ve geç kaldığını fark etti.");
    add("gradual", "kademe kademe, yavaş", "slow", "Grade (derece) kademeli.", "There has been a gradual improvement in his condition.", "Durumunda kademeli bir iyileşme oldu.");
    add("grant", "vermek, bağışlamak", "give", "Garanti (grant) ver.", "The university granted him a scholarship.", "Üniversite ona burs verdi.");
    add("grasp", "kavramak, anlamak", "understand", "Gasp (grasp) etti kolunu kavradı.", "He quickly grasped the complexity of the situation.", "Durumun karmaşıklığını çabucak kavradı.");
    add("gratitude", "minnettarlık", "thankfulness", "Garanti (grati) minnet.", "She expressed her deep gratitude to the doctors.", "Doktorlara derin minnettarlığını ifade etti.");
    add("guarantee", "garanti etmek", "ensure", "Garanti.", "We cannot guarantee the delivery time.", "Teslimat süresini garanti edemeyiz.");
    add("halt", "durmak, durdurmak", "stop", "Halt (halt) etme dur.", "Construction halted due to lack of funds.", "Fon yetersizliği nedeniyle inşaat durdu.");
    add("hamper", "engellemek, köstek olmak", "hinder", "Ham (ham) yapma engelle.", "Heavy traffic hampered our progress.", "Yoğun trafik ilerlememizi engelledi (köstek oldu).");
    add("harsh", "sert, kaba", "severe", "Her (har) şey sert.", "The harsh winter conditions made travel impossible.", "Sert kış koşulları seyahati imkansız hale getirdi.");
    add("harvest", "hasat etmek", "gather", "Har (har) vurup harman savurma hasat.", "Farmers harvest crops in the autumn.", "Çiftçiler sonbaharda mahsulleri hasat ederler.");
    add("hazard", "tehlike", "danger", "Hazar (hazard) denizi tehlikeli.", "Smoking is a serious health hazard.", "Sigara içmek ciddi bir sağlık tehlikesidir.");
    add("hesitate", "tereddüt etmek", "waver", "Her (he) saati (sitate) bekledi.", "Don't hesitate to ask for help if you need it.", "İhtiyacınız olursa yardım istemekten çekinmeyin (tereddüt etmeyin).");
    add("hinder", "engel olmak", "obstruct", "Hintli (hin) der (der) ki dur.", "High taxes hinder economic growth.", "Yüksek vergiler ekonomik büyümeye engel olur.");
    add("hostile", "düşmanca", "unfriendly", "Host (host) ile kavga etti.", "The crowd became hostile towards the police.", "Kalabalık polise karşı düşmanca davrandı.");
    add("humiliate", "aşağılamak", "embarrass", "Hamle (humi) yapıp aşağıladı.", "He felt humiliated by his boss's public criticism.", "Patronunun halka açık eleştirisiyle aşağılanmış hissetti.");


    // --- Pack 3: I-J-K-L-M (High Quality) ---
    add("identify", "tanımlamak, tespit etmek", "recognize", "Ay dede (identy)yi tanımla.", "The police were able to identify the suspect from the security footage.", "Polis, güvenlik kamerasından şüpheliyi tespit edebildi.");
    add("ignore", " görmezden gelmek", "disregard", "İğne (igno) batmasını görmezden gel.", "If you ignore the warning signs, the problem will get worse.", "Uyarı işaretlerini görmezden gelirseniz, sorun daha da kötüleşecektir.");
    add("illuminate", "aydınlatmak", "light up", "İlim (illu) aydınlatır.", "Streetlights illuminate the road at night.", "Sokak lambaları gece yolu aydınlatır.");
    add("illustrate", "göstermek, örneklemek", "demonstrate", "İllüstrasyon ile göster.", "The lecturer used a diagram to illustrate the complex process.", "Öğretim görevlisi, karmaşık süreci göstermek için bir diyagram kullandı.");
    add("impact", "etki, darbe", "effect", "İmparatorun (impa) etkisi.", "The economic crisis had a negative impact on small businesses.", "Ekonomik krizin küçük işletmeler üzerinde olumsuz bir etkisi oldu.");
    add("impair", "bozmak, zayıflatmak", "damage", "İmparator (impair) sağlığı bozuldu.", "Alcohol consumption can impair your ability to drive safely.", "Alkol tüketimi güvenli sürüş yeteneğinizi bozabilir.");
    add("implement", "uygulamak", "carry out", "İmplant (imple) uygula.", "The government plans to implement new tax reforms next year.", "Hükümet gelecek yıl yeni vergi reformlarını uygulamayı planlıyor.");
    add("imply", "ima etmek", "suggest", "İma (imply) pilavlı.", "Are you implying that I am lying?", "Yalan söylediğimi mi ima ediyorsun?");
    add("impose", "dayatmak, koymak (vergi)", "enforce", "Poz (pose) verip kural dayattı.", "The council decided to impose a fine on littering.", "Konsey, yere çöp atmaya para cezası koymaya karar verdi.");
    add("impress", "etkilemek", "influence", "Pres (press) yapıp etkiledi.", "She tried to impress the interviewers with her portfolio.", "Portföyüyle görüşmecileri etkilemeye çalıştı.");
    add("improve", "geliştirmek", "enhance", "İmparator (impro) ülkeyi geliştirdi.", "Regular practice is the best way to improve your language skills.", "Düzenli pratik, dil becerilerinizi geliştirmenin en iyi yoludur.");
    add("incline", "eğilimi olmak", "tend", "İn (in) klanına eğilimli.", "I am inclined to agree with your proposal.", "Teklifinize katılma eğilimindeyim.");
    add("include", "içermek", "contain", "İn (in) içine ekle.", "The price includes breakfast and dinner.", "Fiyata kahvaltı ve akşam yemeği dahildir.");
    add("indicate", "göstergesi olmak, belirtmek", "show", "İndikatör gösterir.", "Research indicates that stress can cause heart problems.", "Araştırmalar stresin kalp problemlerine neden olabileceğini gösteriyor.");
    add("induce", "neden olmak, tetiklemek", "cause", "İn (in) düz (duce) yolda kaza tetikledi.", "Certain drugs can induce sleep.", "Bazı ilaçlar uykuyu tetikleyebilir (uykuya neden olabilir).");
    add("inevitable", "kaçınılmaz", "unavoidable", "Eve table (masa) almak kaçınılmaz.", "Death is an inevitable part of life.", "Ölüm yaşamın kaçınılmaz bir parçasıdır.");
    add("infer", "sonuç çıkarmak", "deduce", "İn (in) feri sönünce sonuç çıkardı.", "We can infer from his silence that he is guilty.", "Sessizliğinden suçlu olduğu sonucunu çıkarabiliriz.");
    add("influence", "etkilemek", "affect", "İnfluencer etkiler.", "Parents have a strong influence on their children's behavior.", "Ebeveynlerin çocuklarının davranışları üzerinde güçlü bir etkisi vardır.");
    add("inherit", "miras almak", "heir", "Her (herit) şeyi miras aldı.", "She inherited a large fortune from her grandfather.", "Büyükbabasından büyük bir servet miras aldı.");
    add("inhibit", "engellemek, baskılamak", "hinder", "İn (in) bit (hibit) engelledi.", "Fear can inhibit people from expressing their true feelings.", "Korku, insanların gerçek duygularını ifade etmelerini engelleyebilir.");
    add("initiate", "başlatmak", "start", "İnşaata (initiate) başlat.", " The company initiated a new training program for employees.", "Şirket çalışanlar için yeni bir eğitim programı başlattı.");
    add("injure", "yaralamak", "hurt", "İncir (injure) yerken yaralandı.", "Two people were seriously injured in the accident.", "Kazada iki kişi ağır yaralandı.");
    add("innovate", "yenilik yapmak", "invent", "İnovasyon.", "Companies must innovate to stay competitive.", "Şirketler rekabetçi kalmak için yenilik yapmalıdır.");
    add("insist", "ısrar etmek", "persist", "İs (insist) lekesinde ısrar etti.", "He insisted on paying for the dinner.", "Akşam yemeğini ödemekte ısrar etti.");
    add("inspect", "denetlemek, incelemek", "examine", "Müfettiş (inspect) inceledi.", "Officials inspect the factory regularly for safety compliance.", "Yetkililer fabrikayı güvenlik uyumu açısından düzenli olarak denetler.");
    add("inspire", "ilham vermek", "motivate", "İspirto (inspire) ilham verdi.", "Her speech inspired many young women to pursue science.", "Konuşması birçok genç kadına bilimle uğraşmaları için ilham verdi.");
    add("install", "kurmak, yerleştirmek", "set up", "Stal (stall) kurmak.", "We need to install antivirus software on all computers.", "Tüm bilgisayarlara antivirüs yazılımı kurmamız gerekiyor.");
    add("integrate", "bütünleştirmek", "combine", "Entegre etmek.", "Use this software to integrate text and images.", "Metin ve görüntüleri bütünleştirmek için bu yazılımı kullanın.");
    add("monitor", "izlemek", "watch", "Monitörden izle.", "Doctors closely monitored the patient's condition.", "Doktorlar hastanın durumunu yakından izlediler.");
    add("motivate", "motive etmek", "encourage", "Motive.", "A good teacher knows how to motivate students.", "İyi bir öğretmen öğrencileri nasıl motive edeceğini bilir.");
    add("legislate", "yasa yapmak", "enact", "Meclis (legis) yasa yapar.", "The government pledged to legislate against discrimination.", "Hükümet ayrımcılığa karşı yasa yapmayı taahhüt etti.");
    add("maintain", "sürdürmek, bakım yapmak", "sustain", "Meydan (main)da sürdür.", "He managed to maintain his composure despite the insults.", "Hakaretlere rağmen soğukkanlılığını sürdürmeyi başardı.");
    add("justify", "haklı çıkarmak", "defend", "Jesti (justi) haklı çıkardı.", "War can never be justified.", "Savaş asla haklı çıkarılamaz.");
    add("investigate", "araştırmak, soruşturmak", "examine", "Yelek (vest) izini araştır.", "The police are investigating the cause of the fire.", "Polis yangının nedenini soruşturuyor.");
    add("interfere", "müdahale etmek", "meddle", "Ter (terfere) silmeye müdahale etme.", "Don't interfere in things that don't concern you.", "Sizi ilgilendirmeyen şeylere müdahale etmeyin (karışmayın).");
    add("interpret", "yorumlamak, çevirmek", "translate", "Tercüman (interpret) çevirir.", "It is difficult to interpret data without proper context.", "Uygun bağlam olmadan verileri yorumlamak zordur.");
    add("jeopardize", "tehlikeye atmak", "endanger", "Jeo-park tehlikeli.", "Bad weather could jeopardize the rescue mission.", "Kötü hava kurtarma görevini tehlikeye atabilir.");
    add("judge", "yargılamak", "decide", "Yargıç (judge).", "Don't judge a book by its cover.", "Bir kitabı kapağına bakarak yargılama.");
    add("launch", "piyasaya sürmek, fırlatmak", "start", "Lounch (öğle) yemeğinde lansman.", " The company plans to launch a new smartphone next month.", "Şirket gelecek ay yeni bir akıllı telefon piyasaya sürmeyi planlıyor.");
    add("lead", "yol açmak, liderlik etmek", "guide", "Lider (lead) yol açar.", "Poor diet can lead to health problems.", "Kötü beslenme sağlık sorunlarına yol açabilir.");
    add("leak", "sızdırmak", "escape", "Delik (leak) sızdırıyor.", "The roof implies leaking whenever it rains.", "Çatı her yağmur yağdığında sızdırıyor.");
    add("lean", "yaslanmak, eğilmek", "rest", "Leylek (lean) yaslandı.", "Don't lean against the glass door.", "Cam kapıya yaslanma.");
    add("locate", "yerini belirlemek", "find", "Lokasyon.", "Rescuers are trying to locate the missing hikers.", "Kurtarma ekipleri kayıp yürüyüşçülerin yerini belirlemeye çalışıyor.");
    add("magnify", "büyütmek", "enlarge", "Magnet (magni) ile büyüt.", "The microscope magnifies the cells 100 times.", "Mikroskop hücreleri 100 kat büyütür.");
    add("manage", "yönetmek, başarmak", "handle", "Menajer yönetir.", "I don't know how she manages to work and study at the same time.", "Hem çalışıp hem de okumayı aynı anda nasıl başardığını (yönettiğini) bilmiyorum.");
    add("manipulate", "manipüle etmek", "influence", "El (mani) ile oynat.", "He knows how to manipulate people to get what he wants.", "İstediğini elde etmek için insanları nasıl manipüle edeceğini biliyor.");
    add("match", "eşleşmek", "correspond", "Maç (match) eşleşmesi.", "Her fingerprints match those found on the weapon.", "Parmak izleri silahın üzerinde bulunanlarla eşleşiyor.");
    add("measure", "ölçmek", "calculate", "Mezura ile ölç.", "We need to measure the dimensions of the room.", "Odanın boyutlarını ölçmemiz gerekiyor.");
    add("mediate", "arabuluculuk yapmak", "negotiate", "Medya (media) arabulucu oldu.", "UN officials are trying to mediate a peace treaty.", "BM yetkilileri bir barış antlaşmasına arabuluculuk yapmaya çalışıyor.");
    add("mention", "bahsetmek", "refer to", "Men (men) etmekten bahset.", "Did he mention when he would be back?", "Ne zaman döneceğinden bahsetti mi?");
    add("merge", "birleşmek", "combine", "Mermer (merge) gibi birleşti.", "The two banks agreed to merge next year.", "İki banka gelecek yıl birleşme konusunda anlaştı.");
    add("igrate", "göç etmek", "move", "Migros'a (migrate) göç etti.", "Birds migrate south for the winter.", "Kuşlar kışın güneye göç ederler.");
    add("modify", "değiştirmek", "alter", "Modifiye araba.", "The design was modified to improve safety.", "Tasarım, güvenliği artırmak için değiştirildi (modifiye edildi).");

    // --- Pack 4: N-O-P-Q-R (High Quality) ---
    add("necessitate", "gerektirmek", "require", "Ne ses (neces) ne seda gerektirir.", "The new regulations necessitate changes in our production process.", "Yeni düzenlemeler üretim sürecimizde değişiklikleri gerektirmektedir.");
    add("neglect", "ihmal etmek", "ignore", "Ney (neg) çaldı, dersi ihmal etti.", "He was criticized for neglecting his responsibilities.", "Sorumluluklarını ihmal ettiği için eleştirildi.");
    add("negotiate", "müzakere etmek", "bargain", "Ne, o (nego) fiyatı müzakere et.", "The government refused to negotiate with terrorists.", "Hükümet teröristlerle müzakere etmeyi reddetti.");
    add("notify", "bildirmek", "inform", "Not (not) ile bildir.", "Please notify the bank immediately if your card is lost.", "Kartınız kaybolursa lütfen hemen bankaya bildirin.");
    add("objection", "itiraz", "opposition", "Obje (objec) fırlatıp itiraz etti.", "His main objection to the plan was the high cost.", "Plana asıl itirazı yüksek maliyetti.");
    add("obligatory", "zorunlu", "compulsory", "O lig (oblig) zorunlu.", "Attendance at the meeting is obligatory for all staff.", "Toplantı katılım tüm personel için zorunludur.");
    add("observe", "gözlemlemek", "watch", "O biz (obse)i gözlemliyor.", "Scientists observed the behavior of the chimps for years.", "Bilim adamları yıllarca şempanzelerin davranışlarını gözlemlediler.");
    add("obtain", "elde etmek", "get", "On beyin (obtain) elde et.", "He managed to obtain a copy of the report.", "Raporun bir kopyasını elde etmeyi başardı.");
    add("occupy", "işgal etmek, meşgul etmek", "inhabit", "Okul (occu) yerini işgal etme.", "Protesters continued to occupy the square.", "Protestocular meydanı işgal etmeye devam ettiler.");
    add("occur", "meydana gelmek", "happen", "Okur (occur) yazar meydana geldi.", "A serious accident occurred on the highway yesterday.", "Dün otoyolda ciddi bir kaza meydana geldi.");
    add("offend", "gücendirmek, suç işlemek", "insult", "Of (off) dedi gücendi.", "I didn't mean to offend you with my comments.", "Yorumlarımla seni gücendirmek istememiştim.");
    add("oppose", "karşı çıkmak", "resist", "O poz (oppose)a karşı çıktı.", "Many residents oppose the construction of the new airport.", "Birçok sakin yeni havaalanının inşasına karşı çıkıyor.");
    add("originate", "kökeni olmak, kaynaklanmak", "begin", "Orijin (origin) köken.", "The tradition originated in the middle ages.", "Gelenek orta çağda ortaya çıktı (kökeni orasıdır).");
    add("outcome", "sonuç", "result", "Aut (out) atış sonucu.", "We are waiting for the outcome of the election.", "Seçimin sonucunu bekliyoruz.");
    add("outrage", "gazap, öfke", "anger", "Aut (out) atışına öfke.", "The scandal caused public outrage.", "Skandal halkın öfkesine neden oldu.");
    add("overcome", "üstesinden gelmek", "conquer", "O ver (over) ben gelirim üstesinden.", "He managed to overcome his fear of heights.", "Yükseklik korkusunun üstesinden gelmeyi başardı.");
    add("participate", "katılmak", "take part", "Parti (parti)ye katıl.", "Students are encouraged to participate in sports activities.", "Öğrenciler spor aktivitelerine katılmaya teşvik edilir.");
    add("perceive", "algılamak", "see", "Perdeyi (perceive) aç algıla.", "How you perceive the world depends on your experiences.", "Dünyayı nasıl algıladığınız deneyimlerinize bağlıdır.");
    add("perform", "gerçekleştirmek", "carry out", "Performans.", "Surgeons performed a complex operation on the patient.", "Cerrahlar hasta üzerinde karmaşık bir operasyon gerçekleştirdiler.");
    add("persist", "ısrar etmek, sürmek", "continue", "Per (per) perişan olsa da ısrar etti.", "If the symptoms persist, consult a doctor.", "Semptomlar devam ederse (sürerse) bir doktora danışın.");
    add("persuade", "ikna etmek", "convince", "Porsuk (persua) seni ikna etti.", "I tried to persuade him to stay, but he refused.", "Onu kalmaya ikna etmeye çalıştım ama reddetti.");
    add("pertain", "ilgili olmak", "relate", "Perde (pert) ile ilgili.", "The documents pertain to a lawsuit filed last year.", "Belgeler geçen yıl açılan bir davayla ilgilidir.");
    add("pioneer", "öncü olmak", "lead", "Piyon (pioneer) öncüdür.", "He was a pioneer in the field of computer science.", "Bilgisayar bilimleri alanında bir öncüydü.");
    add("pose", "oluşturmak (tehlike/soru)", "present", "Poz (pose) verip tehlike oluşturdu.", "Pollution poses a threat to marine life.", "Kirlilik deniz yaşamı için bir tehdit oluşturmaktadır.");
    add("postpone", "ertelemek", "delay", "Postacı (post) erteledi.", "The meeting has been postponed until next week.", "Toplantı gelecek haftaya ertelendi.");
    add("predict", "tahmin etmek", "forecast", "Pre (önce) dikte (dict) et.", "It is impossible to predict the exact time of the earthquake.", "Depremin tam zamanını tahmin etmek imkansızdır.");
    add("preserve", "korumak (bozulmadan)", "protect", "Prezer (preserve) korur.", "We must preserve our cultural heritage for future generations.", "Kültürel mirasımızı gelecek nesiller için korumalıyız.");
    add("prevail", "hakim olmak, yaygın olmak", "dominate", "Pre (pre) kral hakim oldu.", "Justice will eventually prevail.", "Adalet sonunda yerini bulacak (hakim olacak).");
    add("prevent", "önlemek", "stop", "Pre (prevent) önlem.", "Regular exercise helps prevent heart disease.", "Düzenli egzersiz kalp hastalığını önlemeye yardımcı olur.");
    add("probibit", "yasaklamak", "ban", "Pro (pro) yasakladı.", "Smoking is prohibited in public places.", "Halka açık yerlerde sigara içmek yasaktır.");
    add("promote", "teşvik etmek, terfi ettirmek", "encourage", "Promosyon teşvik eder.", "The campaign aims to promote healthy eating habits.", "Kampanya sağlıklı beslenme alışkanlıklarını teşvik etmeyi amaçlıyor.");
    add("propose", "önermek", "suggest", "Pro (pro) proje önerdi.", "She proposed a new solution to the problem.", "Soruna yeni bir çözüm önerdi.");
    add("prosper", "zenginleşmek, gelişmek", "thrive", "Piro (pros) zenginleşti.", "The country prospered under the new leadership.", "Ülke yeni liderlik altında zenginleşti (gelişti).");
    add("protect", "korumak", "guard", "Pro (pro) korur.", "Helmets are designed to protect your head.", "Kasklar başınızı korumak için tasarlanmıştır.");
    add("protest", "protesto etmek", "object", "Protesto.", "Thousands marched to protest against the war.", "Binlerce kişi savaşı protesto etmek için yürüdü.");
    add("provide", "sağlamak", "supply", "Prova (provi) sağladı.", "The hotel provides free Wi-Fi for guests.", "Otel konuklar için ücretsiz Wi-Fi sağlar.");
    add("provoke", "kışkırtmak", "incite", "Prova (provo) kışkırttı.", "His rude comments provoked an angry response.", "Kaba yorumları öfkeli bir tepkiyi kışkırttı.");
    add("publish", "yayınlamak", "issue", "Public (halk)a yayınla.", "She has published several books on history.", "Tarih üzerine birkaç kitap yayınladı.");
    add("purchase", "satın almak", "buy", "Parça (purch) parça satın al.", "He purchased a new car yesterday.", "Dün yeni bir araba satın aldı.");
    add("pursue", "kovalamak, sürdürmek", "chase", "Porsu (pursu) kovaladı.", "She plans to pursue a career in medicine.", "Tıpta bir kariyer kovalamayı (sürdürmeyi) planlıyor.");
    add("qualify", "hak kazanmak, nitelendirmek", "entitle", "Kalite (quali) kazandı.", "He didn't qualify for the finals.", "Finallere katılmaya hak kazanamadı.");
    add("quote", "alıntı yapmak", "cite", "Kota (quote) alıntı.", "He quoted a famous line from Shakespeare.", "Shakespeare'den ünlü bir dize alıntıladı.");
    add("raise", "artırmak, yükseltmek", "increase", "Rize (raise) çayı.", "The government plans to raise taxes.", "Hükümet vergileri artırmayı planlıyor.");
    add("range", "çeşitlilik göstermek, menzil", "vary", "Renk (range) çeşitliliği.", "Prices range from $10 to $50.", "Fiyatlar 10 ile 50 dolar arasında değişmektedir.");
    add("react", "tepki göstermek", "respond", "Reaktör tepki verdi.", "How did he react to the news?", "Habere nasıl tepki verdi?");
    add("realize", "fark etmek, gerçekleştirmek", "notice", "Reel (real) fark et.", "He didn't realize that he had lost his wallet.", "Cüzdanını kaybettiğini fark etmedi.");
    add("recall", "hatırlamak", "remember", "Re (geri) call (çağır).", "I cannot recall meeting him before.", "Onunla daha önce tanıştığımı hatırlayamıyorum.");
    add("receive", "almak", "get", "Resim (receiv) aldı.", "Did you receive my email?", "E-postamı aldın mı?");
    add("recognize", "tanımak, kabul etmek", "identify", "Rekor (recog) tanıdık.", "I didn't recognize her with her new haircut.", "Yeni saç kesimiyle onu tanıyamadım.");
    add("recommend", "tavsiye etmek", "suggest", "Reklam (recom) tavsiyesi.", "Doctors recommend drinking 8 glasses of water a day.", "Doktorlar günde 8 bardak su içilmesini tavsiye ediyor.");
    add("reduce", "azaltmak", "decrease", "Radyus (preduce) azalt.", "We need to reduce our expenses.", "Masraflarımızı azaltmamız gerekiyor.");
    add("refer", "atıfta bulunmak, bahsetmek", "mention", "Referans ver.", "The term 'PC' refers to 'Personal Computer'.", "'PC' terimi 'Kişisel Bilgisayar'ı ifade eder (atıfta bulunur).");
    add("reflect", "yansıtmak", "mirror", "Reflektör yansıtır.", "The calm water reflected the trees.", "Sakin su ağaçları yansıtıyordu.");
    add("refuse", "reddetmek", "decline", "Raf (refu) doluydu reddetti.", "She refused to answer questions about her private life.", "Özel hayatıyla ilgili soruları cevaplamayı reddetti.");
    add("regard", "saymak, görmek", "consider", "Regaip (regard) kandili saygı.", "He is regarded as the best doctor in town.", "Kasabanın en iyi doktoru olarak görülüyor (sayılıyor).");
    add("regret", "pişman olmak", "repent", "Re (geri) git (gret) pişman oldum.", "I regret telling him the secret.", "Ona sırrı söylediğim için pişmanım.");
    add("regulate", "düzenlemek", "control", "Regülatör düzenler.", "The body has mechanisms to regulate temperature.", "Vücudun sıcaklığı düzenleyen mekanizmaları vardır.");
    add("reinforce", "güçlendirmek", "strengthen", "Rain (yağmur) force (güç) takviye.", "We need to reinforce the walls against the storm.", "Duvarları fırtınaya karşı güçlendirmemiz gerekiyor.");
    add("reject", "reddetmek", "sturn down", "Rej (rej)i reddetti.", "The committee rejected the proposal.", "Komite öneriyi reddetti.");
    add("release", "serbest bırakmak, yayınlamak", "free", "Ralli (rele) serbest.", "The hostages were released yesterday.", "Rehineler dün serbest bırakıldı.");
    add("rely", "güvenmek", "depend", "Ralli (rely) pilotuna güven.", "You can't rely on him to keep a secret.", "Sır tutması konusunda ona güvenemezsin.");
    add("remain", "kalmak", "stay", "Re (geri) main (ana) kaldı.", "Despite the chaos, she remained calm.", "Kaosa rağmen sakin kaldı.");
    add("remove", "kaldırmak", "eliminate", "Rimel (remove) kaldır.", "Please remove your shoes before entering.", "Lütfen girmeden önce ayakkabılarınızı çıkarın (kaldırın).");
    add("render", "hale getirmek, sunmak", "make", "Rende (render) hale/püre getirdi.", "The accident rendered him unconscious.", "Kaza onu bilinçsiz hale getirdi.");
    add("renew", "yenilemek", "refresh", "Re (tekrar) new (yeni).", "I need to renew my passport.", "Pasaportumu yenilemem gerekiyor.");
    add("renounce", "vazgeçmek, feragat etmek", "give up", "Re (geri) anons (nounce) vazgeçti.", "He decided to renounce his title.", "Unvanından feragat etmeye karar verdi.");
    add("repair", "tamir etmek", "mending", "Re (tekrar) pair (çift) tamir.", "It costs a lot to repair the car.", "Arabayı tamir etmek çok pahalıya mal olur.");
    add("replace", "yer değiştirmek", "substitute", "Re (tekrar) place (yer).", "We need to replace the old batteries.", "Eski pilleri değiştirmemiz gerekiyor.");
    add("reply", "cevaplamak", "answer", "Re (tekrar) play (oynat) cevapla.", "She didn't reply to my letter.", "Mektubuma cevap vermedi.");
    add("represent", "temsil etmek", "stand for", "Re (tekrar) present (sun).", "The blue lines on the map represent rivers.", "Haritadaki mavi çizgiler nehirleri temsil eder.");
    add("require", "gerektirmek", "need", "Renk (requ) gerektirir.", "This plant requires daily watering.", "Bu bitki günlük sulama gerektirir.");
    add("resent", "kızmak, alınmak", "dislike", "Reis (res) sent (gönderdi) diye alındı.", "She resents being treated like a child.", "Çocuk muamelesi görmekten alınıyor (kızıyor).");
    add("resign", "istifa etmek", "quit", "Re (geri) sign (imza) istifa.", "The minister was forced to resign.", "Bakan istifa etmeye zorlandı.");
    add("resist", "direnmek", "oppose", "Reist (resist) direnç.", "The soldiers resisted the enemy attack for days.", "Askerler günlercede düşman saldırısına direndi.");
    add("resolve", "çözmek (sorun)", "solve", "Re (tekrar) solve (çöz).", "We need to resolve this issue as soon as possible.", "Bu sorunu en kısa sürede çözmemiz gerekiyor.");
    add("respond", "yanıt vermek", "reply", "Re (tekrar) spond (yanıt).", "He didn't respond to my question.", "Sorumu yanıtlamadı.");
    add("restore", "eski haline getirmek", "bring back", "Store (mağaza) restore edildi.", "The techinicans are trying to restore power.", "Teknisyenler elektriği geri getirmeye çalışıyorlar.");
    add("restrict", "kısıtlamak", "limit", "Rest (rest) çekip kısıtladı.", "Access to this area is restricted.", "Bu alana erişim kısıtlanmıştır.");
    add("result", "sonuçlanmak", "lead to", "Rize (result) sonuç.", "The heavy rain resulted in floods.", "Şiddetli yağmur sellerle sonuçlandı.");
    add("retain", "muhafaza etmek, tutmak", "keep", "Reten (retain) tutmak.", "The company managed to retain its best employees.", "Şirket en iyi çalışanlarını elinde tutmayı (muhafaza etmeyi) başardı.");
    add("retire", "emekli olmak", "stop working", "Re (tekrar) tire (teker) emekli.", "He plans to retire at the age of 60.", "60 yaşında emekli olmayı planlıyor.");
    add("retrieve", "geri almak, bulup getirmek", "recover", "Retriever köpek geri getirir.", "Computers allow us to store and retrieve information easily.", "Bilgisayarlar bilgiyi kolayca depolamamızı ve geri almamızı sağlar.");
    add("reveal", "açığa çıkarmak", "disclose", "Rival (rakip) sırrı açığa çıkardı.", "The investigation revealed a major fraud.", "Soruşturma büyük bir dolandırıcılığı açığa çıkardı.");
    add("revise", "gözden geçirmek", "review", "Vize (vise) tekrarı.", "You should revise your essay before submitting it.", "Teslim etmeden önce makalenizi gözden geçirmelisiniz.");
    add("revive", "canlandırmak", "bring back to life", "Revir (revi)de canlandı.", "Attempts to revive the economy have failed.", "Ekonomiyi canlandırma girişimleri başarısız oldu.");

    // --- Pack 5: S-T-U-V-W-X-Y-Z (Grand Finale ~150 Words) ---
    add("sacrifice", "fedakarlık etmek", "give up", "Sakrifis (sacri) fedakarlık.", "Parents often sacrifice their own happiness for their children.", "Ebeveynler genellikle çocukları için kendi mutluluklarını feda ederler.");
    add("scarcity", "kıtlık, azlık", "shortage", "Sakar (scar) şehirde kıtlık.", "The scarcity of water is a major problem in the region.", "Su kıtlığı bölgede büyük bir sorundur.");
    add("scatter", "dağıtmak, saçmak", "disperse", "Sakat (scat) er dağıldı.", "The wind scattered the leaves across the lawn.", "Rüzgar yaprakları çimlerin üzerine saçtı.");
    add("scope", "kapsam, alan", "range", "Teleskop (scope) alanı.", "This problem is beyond the scope of my knowledge.", "Bu sorun benim bilgi kapsamımın ötesindedir.");
    add("seek", "aramak", "search for", "Sik (seek)let araması.", "Hundreds of refugees are seeking asylum in the country.", "Yüzlerce mülteci ülkede sığınma (iltica) arıyor.");
    add("segregate", "ayırmak", "separate", "Siğ (seg)ara içenleri ayır.", "Schools were historically segregated by race.", "Okullar tarihsel olarak ırka göre ayrılmıştı.");
    add("select", "seçmek", "choose", "Selektör yap seç.", "She was selected to represent the team.", "Takımı temsil etmek üzere seçildi.");
    add("sensible", "mantıklı", "reasonable", "Sens (sense) bilirsin mantıklı.", "It would be sensible to take an umbrella.", "Şemsiye almak mantıklı olurdu.");
    add("sentence", "ceza vermek, cümle", "condemn", "Sen ters (sentence) ceza verdin.", "He was sentenced to ten years in prison.", "On yıl hapse mahkum edildi (cezalandırıldı).");
    add("separate", "ayırmak", "divide", "Sepet (sepa)leri ayır.", "The two issues should be kept separate.", "İki konu ayrı tutulmalıdır.");
    add("settle", "yerleşmek, halletmek", "resolve", "Set (sett)e yerleşti.", "They decided to settle in a small village.", "Küçük bir köye yerleşmeye karar verdiler.");
    add("severe", "şiddetli, sert", "harsh", "Süvari (severe) serttir.", "He suffered severe head injuries in the accident.", "Kazada şiddetli kafa yaralanmaları geçirdi.");
    add("shortage", "kıtlık, eksiklik", "lack", "Şort (short) eksikliği.", "There is a shortage of skilled workers in the industry.", "Sektörde kalifiye işçi eksikliği (kıtlığı) var.");
    add("significant", "önemli", "important", "Sim (sig)e kanat önemli.", "There has been a significant increase in sales.", "Satışlarda önemli bir artış oldu.");
    add("simulate", "taklit etmek", "imitate", "Simülasyon.", "The computer program simulates dangerous driving conditions.", "Bilgisayar programı tehlikeli sürüş koşullarını simüle eder (taklit eder).");
    add("simultaneous", "eş zamanlı", "concurrent", "Simültane tercüme.", "The two explosions were simultaneous.", "İki patlama eş zamanlıydı.");
    add("solitary", "yalnız, tek başına", "alone", "Sol (sol)ist yalnız.", "He leads a solitary life in the mountains.", "Dağlarda yalnız bir hayat sürüyor.");
    add("speculate", "tahmin yürütmek", "guess", "Spekülasyon.", "It is too early to speculate on the cause of the crash.", "Kazanın nedeni hakkında spekülasyon yapmak (tahmin yürütmek) için çok erken.");
    add("spread", "yaymak, yayılmak", "expand", "Sprey (spre) yayılır.", "The virus spread rapidly throughout the city.", "Virüs şehre hızla yayıldı.");
    add("stabilize", "istikrar kazandırmak", "steady", "Stabilize yol.", "The government is trying to stabilize the currency.", "Hükümet para birimine istikrar kazandırmaya çalışıyor.");
    add("starve", "açlık çekmek", "hunger", "Istar (star) aç kaldı.", "Thousands of people are starving due to the famine.", "Kıtlık nedeniyle binlerce insan açlık çekiyor.");
    add("stimulate", "uyarmak, teşvik etmek", "encourage", "Simit (stimu) ile uyardı.", "Government policies aim to stimulate economic growth.", "Hükümet politikaları ekonomik büyümeyi teşvik etmeyi amaçlıyor.");
    add("strengthen", "güçlendirmek", "reinforce", "String (ip) güçlendi.", "Exercises to strengthen your back muscles.", "Sırt kaslarınızı güçlendirmek için egzersizler.");
    add("strive", "çabalamak", "try hard", "Stres (stri) yapma çabala.", "We must strive to achieve our goals.", "Hedeflerimize ulaşmak için çabalamalıyız.");
    add("submit", "sunmak, boyun eğmek", "present", "Su (sub) bit sunumu.", "You must submit your application by Friday.", "Başvurunuzu Cuma gününe kadar sunmalısınız.");
    add("subscibe", "abone olmak", "sign up", "Abone ol.", "Subscribe to our newsletter for updates.", "Güncellemeler için bültenimize abone olun.");
    add("substitute", "yerine geçmek", "replace", "Yedek (substitute) oyuncu.", "You can substitute honey for sugar in this recipe.", "Bu tarifte şeker yerine balı kullanabilirsiniz.");
    add("subtle", "hemen göze çarpmayan, ince", "slight", "Sabı (sub) taşın altındaki ince fark.", "There is a subtle difference between the two shades of blue.", "Mavinin iki tonu arasında ince (hemen göze çarpmayan) bir fark var.");
    add("succeed", "başarmak", "achieve", "Saksı (succ) düştü ama başardı.", "She worked hard to succeed in her career.", "Kariyerinde başarılı olmak için çok çalıştı.");
    add("sufficient", "yeterli", "enough", "Sufle (suffi) yeterli.", "We have sufficient food for everyone.", "Herkes için yeterli yiyeceğimiz var.");
    add("suggest", "önermek", "propose", "Saka (sug) jest yaptı önerdi.", "I suggest that we leave early to avoid traffic.", "Trafiğe yakalanmamak için erken çıkmamızı öneririm.");
    add("supply", "tedarik etmek", "provide", "Saplı (supply) poşet tedarik et.", "The organization supplies food to refugees.", "Organizasyon mültecilere yiyecek tedarik ediyor.");
    add("support", "desteklemek", "back", "Spor (suppor)u destekle.", "My family supported me throughout my studies.", "Eğitimim boyunca ailem beni destekledi.");
    add("suppose", "varsaymak", "assume", "Sürpriz (suppo) olduğunu varsay.", "I suppose he will be late again.", "Yine geç kalacağını varsayıyorum.");
    add("surpass", "aşmak, geçmek", "exceed", "Sürpriz (surp) pası aştı.", "Her performance surpassed all expectations.", "Performansı tüm beklentileri aştı.");
    add("surrender", "teslim olmak", "give in", "Sür (surr) eldiveni teslim ol.", "The rebels were forced to surrender.", "İsyancılar teslim olmaya zorlandı.");
    add("survive", "hayatta kalmak", "exist", "Survivor.", "Only a few passengers survived the crash.", "Kazadan sadece birkaç yolcu sağ kurtuldu (hayatta kaldı).");
    add("suspect", "şüphelenmek", "doubt", "Siz (sus) pek şüphelisiniz.", "Police suspect arson in the warehouse fire.", "Polis depo yangınında kundaklamadan şüpheleniyor.");
    add("sustain", "sürdürmek, ayakta tutmak", "maintain", "Sus (sus) ten (tain)ini sürdür.", "The economy cannot sustain this rate of growth.", "Ekonomi bu büyüme oranını sürdüremez.");
    add("tackle", "ele almak, mücadele etmek", "deal with", "Tekel (tackle) bayi ile mücadele et.", "We need to tackle the problem of unemployment.", "İşsizlik sorunuyla mücadele etmemiz (ele almamız) gerekiyor.");
    add("take over", "devralmak", "assume control", "Tek (take) over (üstü) devraldı.", "The new manager will take over next month.", "Yeni müdür gelecek ay görevi devralacak.");
    add("target", "hedeflemek", "aim", "Targıt (hedef).", "The campaign targets young voters.", "Kampanya genç seçmenleri hedefliyor.");
    add("terminate", "sonlandırmak", "end", "Terminatör sonlandırır.", "His contract was terminated last week.", "Sözleşmesi geçen hafta feshedildi (sonlandırıldı).");
    add("threaten", "tehdit etmek", "menace", "Tire (thre) ten (on) kere tehdit etti.", "He threatened to call the police.", "Polisi aramakla tehdit etti.");
    add("thrive", "gelişmek, serpilmek", "prosper", "Tire (thri) ve geliş.", "Children thrive in a supportive environment.", "Çocuklar destekleyici bir ortamda serpilir (gelişir).");
    add("tolerate", "tahammül etmek", "endure", "Tolerans göster.", "I will not tolerate such behavior.", "Böyle bir davranışa tahammül etmeyeceğim.");
    add("trace", "izini sürmek", "track", "Teras (trace)ta iz sür.", "Police are trying to trace the phone call.", "Polis telefon görüşmesinin izini sürmeye çalışıyor.");
    add("transform", "dönüştürmek", "convert", "Transformers.", "The old factory was transformed into an art gallery.", "Eski fabrika bir sanat galerisine dönüştürüldü.");
    add("transmit", "iletmek, bulaştırmak", "convey", "Transit (transmit) ilet.", "Mosquitoes transmit malaria.", "Sivrisinekler sıtma bulaştırır.");
    add("treat", "tedavi etmek, davranmak", "cure", "Tirit (treat) tedavisi.", "He is being treated for cancer.", "Kanser tedavisi görüyor.");
    add("trigger", "tetiklemek", "cause", "Tirübün (trigger) tetiklendi.", "Smoke triggered the fire alarm.", "Duman yangın alarmını tetikledi.");
    add("trust", "güvenmek", "rely on", "Tröst (trust).", "You can trust him; he is honest.", "Ona güvenebilirsin; dürüsttür.");
    add("underestimate", "küçümsemek", "undervalue", "Under (alt) estimate (tahmin).", "Never underestimate your opponent.", "Rakibinizi asla küçümsemeyin.");
    add("undergo", "geçirmek (ameliyat/değişim)", "experience", "Under (alt) go (git) ameliyat geçir.", "The company is undergoing a major restructuring.", "Şirket büyük bir yeniden yapılanma geçiriyor.");
    add("undermine", "baltalamak, zayıflatmak", "weaken", "Under (alt) mine (mayın) baltalar.", "Criticism can undermine confidence.", "Eleştiri güveni zayıflatabilir (baltalayabilir).");
    add("undertake", "üstlenmek", "take on", "Under (alt) take (al) üstlen.", "She undertook the responsibility of organizing the event.", "Etkinliği düzenleme sorumluluğunu üstlendi.");
    add("unite", "birleşmek", "join", "Ünite (unite) birleşti.", "We must unite against the common enemy.", "Ortak düşmana karşı birleşmeliyiz.");
    add("urge", "teşvik etmek, ısrar etmek", "encourage", "Hörgüç (urge) deve, ısrar et.", "The UN urged all parties to stop fighting.", "BM, tüm tarafları çatışmayı durdurmaya çağırdı (ısrar etti).");
    add("utilize", "kullanmak, yararlanmak", "use", "Ütü (uti) kullan.", "We must utilize our resources efficiently.", "Kaynaklarımızı verimli kullanmalıyız.");
    add("vacate", "boşaltmak", "leave", "Vakit (vacate) geldi boşalt.", "Guests must vacate their rooms by 11 AM.", "Konuklar odalarını sabah 11'e kadar boşaltmalıdır.");
    add("vague", "belirsiz", "unclear", "Vagon (vague) belirsiz.", "He gave a vague description of the attacker.", "Saldırganın belirsiz bir tanımını yaptı.");
    add("validate", "doğrulamak, geçerli kılmak", "confirm", "Vali (vali) data (date)yı doğruladı.", "The data is validated by independent studies.", "Veriler bağımsız çalışmalarla doğrulanmaktadır.");
    add("vanish", "yok olmak", "disappear", "Vanish (deterjan) lekeyi yok eder.", "The ship vanished without a trace.", "Gemi iz bırakmadan yok oldu.");
    add("vary", "çeşitlilik göstermek", "differ", "Veri (vary) çeşitlidir.", "Symptoms vary from person to person.", "Semptomlar kişiden kişiye değişir.");
    add("verify", "doğrulamak", "check", "Veri (verify) doğrula.", "Please verify your email address.", "Lütfen e-posta adresinizi doğrulayın.");
    add("violate", "ihlal etmek", "break", "Viya (via) ihlali.", "They were accused of violating human rights.", "İnsan haklarını ihlal etmekle suçlandılar.");
    add("volunteer", "gönüllü olmak", "offer", "Volan (volun) gönüllü.", "She volunteered to help at the hospital.", "Hastanede yardım etmek için gönüllü oldu.");
    add("warn", "uyarmak", "alert", "Varan (warn) turizm uyardı.", "He warned me about the heavy traffic.", "Beni yoğun trafik konusunda uyardı.");
    add("waste", "israf etmek, atık", "squander", "Vazo (waste) kırıldı israf.", "Don't waste your time arguing with him.", "Onunla tartışarak zamanını boşa harcama (israf etme).");
    add("weaken", "zayıflatmak", "impair", "Weak (güçsüz).", "The scandal weakened the government's position.", "Skandal hükümetin pozisyonunu zayıflattı.");
    add("widen", "genişletmek", "expand", "Wide (geniş).", "The road is being widened to reduce congestion.", "Yol, sıkışıklığı azaltmak için genişletiliyor.");
    add("withdraw", "geri çekilmek, (para) çekmek", "pull out", "Viz (with) vız çekil.", "The troops began to withdraw from the city.", "Birlikler şehirden geri çekilmeye başladı.");
    add("withstand", "dayanmak", "resist", "With (ile) stand (dur) dayan.", "The building is designed to withstand earthquakes.", "Bina depremlere dayanacak şekilde tasarlanmıştır.");
    add("witness", "tanık olmak", "see", "Vitrin (witn) tanığı.", "He witnessed the accident.", "Kazaya tanık oldu.");
    add("wonder", "merak etmek", "curious", "Van (won) kedisi meraklı.", "I wonder what happened to him.", "Ona ne olduğunu merak ediyorum.");
    add("worsen", "kötüleşmek", "deteriorate", "Worse (kötü).", "The weather worsened overnight.", "Hava gece boyunca kötüleşti.");
    add("yield", "ürün vermek, teslim olmak", "produce", "Yıl (yield) verimi.", "The investment yielded high returns.", "Yatırım yüksek getiri (ürün) sağladı.");


    window.YDS_VOCABULARY = v;
})();

// --- HARDCORE SENTENCE LAB DATABASE ---
(function () {
    const s = [];
    const addS = (id, eng, tr, grammar) => {
        s.push({ id: 's_' + s.length, eng, tr, grammar });
    };

    // BATCH 1: Inversions, Mixed Conditionals, Noun Clauses, Complex Passives
    addS(1,
        "Not only has the swift expansion of digital platforms transformed the way we communicate, but it has also redefined the traditional boundaries of privacy and security.",
        "Dijital platformların hızlı genişlemesi sadece iletişim biçimimizi dönüştürmekle kalmadı, aynı zamanda gizlilik ve güvenliğin geleneksel sınırlarını da yeniden tanımladı.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">INVERSION</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Not only has..." (Devrik Cümle).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ NEDEN DİĞERLERİ OLMAZ?</span>
                    <ul class="list-disc pl-4 text-sm text-gray-400 space-y-1">
                        <li><strong>Düz Cümle Hatası:</strong> "Not only the expansion has..." diyemeyiz. Cümle başına <em>"Not only, No sooner, Barely, Scarcely"</em> gibi olumsuzluk zarfları geldiğinde, yardımcı fiil (has) öznenin (expansion) önüne geçmek <strong>zorundadır</strong>.</li>
                        <li><strong>Tense Hatası:</strong> "Not only did..." (Past) yerine "has" (Present Perfect) kullanıldı çünkü etkisi hala devam ediyor (transformed).</li>
                    </ul>
                </span>
            </li>
            <li class="flex gap-3">
                <span class="shrink-0 bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">CORRELATIVE</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Not only... but also..."
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ KIYASLAMA</span>
                    <ul class="list-disc pl-4 text-sm text-gray-400 space-y-1">
                        <li><strong>Both... and:</strong> Paralel bağlar ama "sadece o değil, bu da" vurgusunu vermez.</li>
                        <li><strong>Either... or:</strong> "Ya o ya bu" demektir, burada iki durum da gerçekleştiği için uymaz.</li>
                    </ul>
                </span>
            </li>
        </ul>`);

    addS(2,
        "Had the government implemented stricter regulations earlier, the economic downturn that devastated small businesses might have been avoided.",
        "Hükümet daha sıkı düzenlemeleri daha erken uygulamış olsaydı, küçük işletmeleri harap eden ekonomik durgunluk önlenebilirdi.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">IF CLAUSE TYPE 3</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Had the government implemented..." (= If it had implemented).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ TIPLER NEDEN OLMAZ?</span>
                    <ul class="list-disc pl-4 text-sm text-gray-400 space-y-1">
                        <li><strong>Type 1 (Real Present):</strong> "If the government implements..." diyemeyiz. Olay "earlier" (daha önce) dediği için geçmişte bitmiştir. Geleceğe veya genele dair bir ihtimal yok.</li>
                        <li><strong>Type 2 (Unreal Present):</strong> "If the government implemented..." (Past Simple) olamaz. Type 2, <em>"şu anda olsa"</em> hayallerini anlatır. Ama kriz <strong>geçmişte yaşandı</strong> ve bitti. Geçmişin hayali <strong>Type 3</strong> gerektirir.</li>
                    </ul>
                </span>
            </li>
            <li class="flex gap-3">
                <span class="shrink-0 bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">PASSIVE VOICE</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "might have been avoided".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ ACTIVE NEDEN OLMAZ?</span>
                    <span class="text-gray-400 text-sm">
                        "Might have avoided" deseydik; "kriz (bir şeyi) önleyebilirdi" anlamı çıkardı. Kriz önleyen değil, <strong>önlenendir</strong>. Bu yüzden "been + V3" (Passive) şarttır.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(3,
        "The discovery that certain bacteria can survive in extreme conditions has challenged the long-held assumption that life requires a moderate environment to exist.",
        "Belirli bakterilerin zorlu koşullarda hayatta kalabildiği keşfi, yaşamın var olmak için ılıman bir çevre gerektirdiği yönündeki uzun süredir devam eden varsayıma meydan okudu.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-pink-500/20 text-pink-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">APPOSITIVE</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "The discovery THAT..." (Noun Clause).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ RELATIVE CLAUSE FARKI</span>
                    <span class="text-gray-400 text-sm">
                        Eğer "discovery <strong>which</strong> was made" deseydik, keşfi tanımlardık. Ama "discovery <strong>that</strong> bacteria can survive" dediğimizde, keşfin <strong>kendisini/içeriğini</strong> anlatıyoruz. Bu durumda "Which" ASLA kullanılamaz. Bu bir "Appositive Clause"dur.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(4,
        "Despite being criticized for its high cost, the new infrastructure project is expected to yield significant long-term benefits for the region's economy.",
        "Yüksek maliyeti nedeniyle eleştirilmesine rağmen, yeni altyapı projesinin bölge ekonomisi için uzun vadede önemli faydalar sağlaması bekleniyor.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-teal-500/20 text-teal-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">REDUCTION</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Despite being criticized..." (Passive Gerund).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ NEDEN DİĞERLERİ OLMAZ?</span>
                    <ul class="list-disc pl-4 text-sm text-gray-400 space-y-1">
                        <li><strong>Active Hata:</strong> "Despite criticizing" olamaz. Proje eleştirmez, <strong>eleştirilir</strong> (Passive).</li>
                        <li><strong>Full Sentence Hata:</strong> "Despite it was criticized" olamaz. <em>Despite</em> edattır, cümle almaz. Cümle kurmak için "Although it was criticized" dememiz gerekirdi.</li>
                    </ul>
                </span>
            </li>
             <li class="flex gap-3">
                <span class="shrink-0 bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">PASSIVE INF.</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "is expected to yield".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ GERUND NEDEN OLMAZ?</span>
                    <span class="text-gray-400 text-sm">
                        İngilizcede kuraldır: Pasif fiil yapılarından sonra (be thought, be claimed, be expected) her zaman <strong>"to V0"</strong> (Infinitive) gelir. "Expected yielding" yanlıştır.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(5,
        "Whatever the outcome of the negotiations may be, it is imperative that both parties remain committed to maintaining a peaceful dialogue.",
        "Müzakerelerin sonucu ne olursa olsun, her iki tarafın da barışçıl bir diyaloğu sürdürmeye bağlı kalması zorunludur.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-red-500/20 text-red-300 px-2 py-1 rounded text-xs font-bold h-fit mt-1">SUBJUNCTIVE</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "It is imperative that... parties remain" (Yalın Fiil).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ TENSE NEDEN YOK?</span>
                    <span class="text-gray-400 text-sm">
                        "Imperative, Critical, Vitial, Essential" gibi zorunluluk sıfatları, arkasından gelen cümlede <strong>Subjunctive</strong> (Dilek Kipi) ister. Bu yüzden özne tekil olsa bile (ör: "the party"), fiil asla "s" takısı almaz veya geçmiş zamana girmez. Hep yalın (<strong>remain</strong>, be) kalır.
                    </span>
                </span>
            </li>
             <li class="flex gap-3">
                <span class="shrink-0 bg-green-500/20 text-green-300 px-2 py-1 rounded text-xs font-bold h-fit mt-1">PHRASAL VERB</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "committed to maintaining".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ INFINITIVE HATASI</span>
                    <span class="text-gray-400 text-sm">
                        Genelde "to"dan sonra fiil yalın gelir AMA "committed to, object to, look forward to" yapılarındaki "to" <strong>edattır</strong>. Edatlardan sonra fiil her zaman <strong>-ing</strong> alır. "Maintain" derseniz elenirsiniz.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(6,
        "No sooner had the peace treaty been signed than fresh skirmishes broke out along the border, signaling the fragility of the agreement.",
        "Barış antlaşması imzalanır imzalanmaz sınır boyunca yeni çatışmalar patlak verdi, bu da anlaşmanın kırılganlığını işaret ediyordu.",
        "📌 **Inversion:** 'No sooner had... than...'. **Past Perfect Passive:** 'had... been signed'. **Participle Phrase:** 'signaling...' (which signaled).");

    addS(7,
        "It is widely believed that were it not for the timely intervention of the central bank, the currency would have collapsed completely.",
        "Merkez bankasının zamanında müdahalesi olmasaydı, para biriminin tamamen çökmüş olacağına yaygın olarak inanılmaktadır.",
        "📌 **Passive Voice:** 'It is widely believed that...'. **Inverted Cond. (Type 3):** 'were it not for...' (= If it hadn't been for).");

    addS(8,
        "The extent to which artificial intelligence will replace human labor depends largely on how quickly society can adapt to these technological shifts.",
        "Yapay zekanın insan emeğinin yerini ne ölçüde alacağı, büyük ölçüde toplumun bu teknolojik değişimlere ne kadar hızlı uyum sağlayabileceğine bağlıdır.",
        "📌 **Noun Clause:** 'The extent to which... will replace...'. **Prepositional Phrase:** 'depends on'. **Noun Clause:** 'how quickly society can adapt'.");

    addS(9,
        "Seldom do we encounter a leader who possesses both the charisma to inspire the masses and the wisdom to make prudent decisions in times of crisis.",
        "Hem kitlelere ilham verecek karizmaya hem de kriz zamanlarında sağduyulu kararlar alacak bilgeliğe sahip bir liderle nadiren karşılaşırız.",
        "📌 **Inversion:** 'Seldom do we encounter...' (Nadiren karşılaşırız). **Relative Clause:** 'who possesses...'.");

    addS(10,
        "Given the complexity of the human brain, it is not surprising that scientists are still struggling to understand the mechanisms underlying consciousness.",
        "İnsan beyninin karmaşıklığı göz önüne alındığında, bilim adamlarının bilincin altında yatan mekanizmaları anlamakta hala zorlanmaları şaşırtıcı değildir.",
        "📌 **Participle Phrase:** 'Given the...' (= Considering). **Noun Clause:** 'that scientists are...'. **Reduced Relative Clause:** 'mechanisms underlying...' (= which underlie).");

    addS(11,
        "Much as I admire his dedication to the cause, I cannot overlook the fact that his methods are often ethically questionable.",
        "Davaya olan bağlılığına ne kadar hayran olsam da, yöntemlerinin genellikle etik açıdan sorgulanabilir olduğu gerçeğini görmezden gelemem.",
        "📌 **Concession Clause:** 'Much as I admire...'. **Noun Clause (Appositive):** 'the fact that his methods are...'.");

    addS(12,
        "By the time the rescue team reached the remote village, the villagers had already managed to extinguish the fire using their own limited resources.",
        "Kurtarma ekibi uzak köye ulaştığında, köylüler kendi sınırlı kaynaklarını kullanarak yangını söndürmeyi çoktan başarmışlardı.",
        "📌 **Time Clause:** 'By the time...'. **Past Perfect:** 'had already managed'. **Participle Phrase:** 'using their own...' (by using).");

    addS(13,
        "Essential though water is for survival, it is often taken for granted in developed countries where supply is abundant and reliable.",
        "Su hayatta kalmak için ne kadar elzem olsa da, arzın bol ve güvenilir olduğu gelişmiş ülkelerde genellikle kanıksanır (değeri bilinmez).",
        "📌 **Inverted Concession:** 'Essential though water is...' (= Although water is essential). **Relative Clause:** 'where supply is abundant'.");

    addS(14,
        "Under no circumstances should valid safety procedures be bypassed to accelerate the production process, regardless of the pressure from management.",
        "Yönetimden gelen baskı ne olursa olsun, üretim sürecini hızlandırmak için geçerli güvenlik prosedürleri hiçbir koşulda atlanmamalıdır.",
        "📌 **Inversion:** 'Under no circumstances should... be bypassed'. **Passive Modal:** 'should be bypassed'.");

    addS(15,
        "The report suggests that had the bridge been inspected more regularly, the structural fatigue that led to its collapse would have been detected earlier.",
        "Rapor, köprü daha düzenli denetlenmiş olsaydı, çökmesine neden olan yapısal yorgunluğun daha erken tespit edilmiş olacağını öne sürüyor.",
        "📌 **Noun Clause:** 'suggests that...'. **Inverted Cond. (Type 3):** 'had the bridge been inspected...'. **Passive:** 'would have been detected'.");

    addS(16,
        "Just as the industrial revolution transformed the 19th century, so too is the digital revolution reshaping the economic landscape of the 21st century.",
        "Tıpkı sanayi devriminin 19. yüzyılı dönüştürmesi gibi, dijital devrim de 21. yüzyılın ekonomik manzarasını yeniden şekillendiriyor.",
        "📌 **Comparative Structure:** 'Just as..., so too...'. **Continuous Tense:** 'is reshaping'.");

    addS(17,
        "Scarcely had the new policy been announced when public protests erupted across the capital, demonstrating the deep dissatisfaction with the government.",
        "Yeni politika açıklanır açıklanmaz başkentte halk protestoları patlak verdi, bu da hükümete duyulan derin memnuniyetsizliği gösteriyordu.",
        "📌 **Inversion:** 'Scarcely had... when...'. **Participle Phrase:** 'demonstrating...' (Sonuç bildiren).");

    addS(18,
        "Whether the global community can unite to combat climate change effectively remains the most pressing question of our time.",
        "Küresel topluluğun iklim değişikliğiyle etkili bir şekilde mücadele etmek için birleşip birleşemeyeceği, zamanımızın en acil sorusu olmaya devam ediyor.",
        "📌 **Noun Clause (Subject):** 'Whether the global community can unite...'. **Verb:** 'remains'.");

    addS(19,
        "Not since the Great Depression has the world economy faced a crisis of such magnitude, affecting both developed and developing nations alike.",
        "Büyük Buhran'dan bu yana dünya ekonomisi, hem gelişmiş hem de gelişmekte olan ulusları etkileyen bu büyüklükte bir krizle karşılaşmamıştı.",
        "📌 **Inversion:** 'Not since... has the world economy faced'. **Participle Phrase:** 'affecting both...'.");

    addS(20,
        "Only by investing heavily in renewable energy sources can we hope to mitigate the catastrophic effects of global warming in the coming decades.",
        "Gelecek on yıllarda küresel ısınmanın felaket etkilerini hafifletmeyi, ancak yenilenebilir enerji kaynaklarına büyük yatırımlar yaparak umabiliriz.",
        "📌 **Inversion:** 'Only by investing... can we hope'. **Gerund:** 'investing'.");

    addS(21,
        "It was not until the invention of the printing press that knowledge began to disseminate rapidly among the common people, sparking an intellectual revolution.",
        "Matbaanın icadına kadar bilgi sıradan insanlar arasında hızla yayılmaya başlamamış ve bir entelektüel devrimi ateşlememişti.",
        "📌 **Cleft Sentence:** 'It was not until... that...'. **Participle Phrase:** 'sparking...' (Sonuç).");

    addS(22,
        "Lest we forget the lessons of history, it is crucial to educate the younger generation about the consequences of war and intolerance.",
        "Tarihin derslerini unutmayalım diye (unutmamak için), genç nesli savaşın ve hoşgörüsüzlüğün sonuçları hakkında eğitmek çok önemlidir.",
        "📌 **Subjunctive/Conjunction:** 'Lest we forget...' (Unutmayalım diye). **Infinitive:** 'to educate'.");

    addS(23,
        "So immense was the impact of the asteroid meant to have wiped out the dinosaurs that it altered the planet's climate for thousands of years.",
        "Dinozorları yok ettiği düşünülen asteroidin etkisi o kadar büyüktü ki, gezegenin iklimini binlerce yıl boyunca değiştirdi.",
        "📌 **Inversion (So... that):** 'So immense was the impact... that...'. **Perfect Infinitive:** 'meant to have wiped out'.");

    addS(24,
        "Were the committee to approve the proposal, it would set a precedent that could complicate future negotiations significantly.",
        "Komite öneriyi onaylayacak olsa, bu, gelecekteki müzakereleri önemli ölçüde karmaşıklaştırabilecek bir emsal teşkil ederdi.",
        "📌 **Inverted Cond. (Type 2):** 'Were the committee to approve...' (= If the committee were to approve). **Relative Clause:** 'that could complicate'.");

    addS(25,
        "Unless strict measures are taken to curb pollution, not only will marine life suffer irreversible damage, but coastal economies will also collapse.",
        "Kirliliği kontrol altına almak için sıkı önlemler alınmadıkça, sadece deniz yaşamı geri döndürülemez bir zarar görmekle kalmayacak, aynı zamanda kıyı ekonomileri de çökecektir.",
        "📌 **Conditional:** 'Unless...'. **Passive:** 'are taken'. **Inversion:** 'not only will marine life suffer...'.");

    // BATCH 2: Subjunctive, Reduced Clauses, Parallelism, Cleft Sentences
    addS(26,
        "It is high time (that) the international community acknowledged the severity of the crisis and took immediate action to resolve it.",
        "Uluslararası toplumun krizin ciddiyetini kabul etmesinin ve onu çözmek için derhal harekete geçmesinin tam zamanıdır.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">IT IS HIGH TIME</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "It is high time... acknowledged" (Past Simple).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ PRESENT OLMAZ MI?</span>
                    <span class="text-gray-400 text-sm">
                        "It is time" kalıbından sonra gelen fiil <strong>Simple Past</strong> (V2) olmak zorundadır. Anlam "şimdi olması gerekirken olmadı" (Unreal Present) olduğu için Subjunctive mantığıyla geçmiş zaman kullanılır. "Acknowledge" veya "will acknowledge" derseniz yanlış olur.
                    </span>
                </span>
            </li>
            <li class="flex gap-3">
                <span class="shrink-0 bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">INFINITIVE OF PURPOSE</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "action TO resolve".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ FOR RESOLVING?</span>
                    <span class="text-gray-400 text-sm">
                        "Measure to, steps to, action to" gibi girişim bildiren isimlerden sonra amaç belirtirken genelde "to V0" kullanılır. "For resolving" daha ziyade aletlerin işlevini anlatırken kullanılır (This tool is for resolving...).
                    </span>
                </span>
            </li>
        </ul>`);

    addS(27,
        "Unless the government implements these reforms immediately, the country risks falling behind its economic competitors.",
        "Hükümet bu reformları derhal uygulamazsa, ülke ekonomik rakiplerinin gerisinde kalma riskiyle karşı karşıya kalır.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">IF CLAUSE (UNLESS)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Unless... implements" (= If it doesn't implement).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ GELECEK ZAMAN HATASI</span>
                    <span class="text-gray-400 text-sm">
                        "Derhal" (immediately) kelimesi kafanızı karıştırmasın; If/Unless cümleciklerinin içinde "will" kullanılmaz. "Unless it will implement" yanlıştır. Present Simple (implements) gelecek anlamı taşır.
                    </span>
                </span>
            </li>
             <li class="flex gap-3">
                <span class="shrink-0 bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">GERUND</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "risks falling".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ INFINITIVE OLMAZ</span>
                    <span class="text-gray-400 text-sm">
                        "Risk" fiili her zaman <strong>-ing (Gerund)</strong> alır. "Risk to fall" derseniz elenirsiniz. (Ezber listesi: risk, enjoy, avoid, suggest -> Ving).
                    </span>
                </span>
            </li>
        </ul>`);

    addS(28,
        "Hardly had the new law come into effect when protests erupted across the capital city.",
        "Yeni yasa yürürlüğe girer girmez başkentte protestolar patlak verdi.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">INVERSION (HARDLY)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Hardly had... when..." (Zaman Bağlacı/Devrik).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ THAN OLSAYDI?</span>
                    <span class="text-gray-400 text-sm">
                        "Than" sadece "No sooner" ile kullanılır. "Hardly / Scarcely" ikilisi ise <strong>"WHEN"</strong> ile kullanılır. Testlerde en çok sorulan eşleştirmedir.
                    </span>
                </span>
            </li>
            <li class="flex gap-3">
                <span class="shrink-0 bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">PHRASAL VERB</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "come into effect" (Yürürlüğe girmek).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ ALTERNATİF</span>
                    <span class="text-gray-400 text-sm">
                        Eş anlamlısı "come into force" veya "be enacted" olabilir. "Become effective" de denir ama "come into effect" kalıplaşmış bir yapıtaşıdır.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(29,
        "It is essential that every employee be familiar with the safety protocols designed to prevent workplace accidents.",
        "Her çalışanın iş kazalarını önlemek için tasarlanmış güvenlik protokollerine aşina olması şarttır.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">SUBJUNCTIVE</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "essential that every employee BE familiar".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ IS OLMAZ MI?</span>
                    <span class="text-gray-400 text-sm">
                        Normalde "every employee IS" denir. Ancak "Essential, Vital, Critical" gibi zorunluluk sıfatları Subjunctive (Dilek Kipi) gerektirdiği için fiil YALIN (BE) kalır. "Is" derseniz yanlış olur.
                    </span>
                </span>
            </li>
             <li class="flex gap-3">
                <span class="shrink-0 bg-teal-500/20 text-teal-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">REDUCTION</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "protocols designed..." (= which are designed).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ DESIGNING?</span>
                    <span class="text-gray-400 text-sm">
                        Protokoller tasarlamaz, tasarlanır (Passive). Bu yüzden V3 (Past Participle) kullanılır.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(30,
        "Whether the updated software will be compatible with older systems remains to be seen.",
        "Güncellenen yazılımın eski sistemlerle uyumlu olup olmayacağı henüz belli değil.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-pink-500/20 text-pink-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">NOUN CLAUSE (SUBJECT)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Whether... remains" (Özne Konumunda).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ IF KULLANILABİLİR Mİ?</span>
                    <span class="text-gray-400 text-sm">
                        Hayır. "If" ile başlayan noun clause CÜMLE BAŞINDA (özne olarak) kullanılamaz. Sadece "Whether" kullanılabilir. Cümle sonunda (nesne olarak) ikisi de olurdu ama başta sadece "Whether".
                    </span>
                </span>
            </li>
            <li class="flex gap-3">
                <span class="shrink-0 bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">PREPOSITION</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "compatible WITH".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ TO OLMAZ MI?</span>
                    <span class="text-gray-400 text-sm">
                        "Compatible" sıfatı "with" alır. Türkçedeki "-e uyumlu" mantığıyla "to" derseniz yanılırsınız.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(31,
        "Only when the final results were published did the magnitude of the victory become apparent.",
        "Ancak nihai sonuçlar yayınlandığında zaferin büyüklüğü anlaşıldı.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">INVERSION (ONLY WHEN)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Only when... did the magnitude become...".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ YERLEŞİM DİKKAT</span>
                    <span class="text-gray-400 text-sm">
                        "Only when" ifadesi yan cümleciği (results were published) normal dizer, ANA cümleyi (did the magnitude become) devirir. Yan cümleyi devirmeye kalkmayın (Only when did the results...).
                    </span>
                </span>
            </li>
        </ul>`);

    addS(32,
        "Would that I had realized the implications of my decision sooner!",
        "Keşke kararımın sonuçlarını daha önce fark etseydim!",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">ARCHAIC SUBJUNCTIVE/WISH</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Would that I had..." (= I wish I had...).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ ANLAMI NEDİR?</span>
                    <span class="text-gray-400 text-sm">
                        Bu çok edebi ve ileri seviye bir "Keşke" kalıbıdır. "Would that" + Past Perfect = Geçmişe duyulan pişmanlık. YDS paragraflarında şaşırtmaca olarak çıkabilir.
                    </span>
                </span>
            </li>
             <li class="flex gap-3">
                <span class="shrink-0 bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">NOUN</span>
                <span class="text-gray-300 text-base">
                    <strong>Kelime:</strong> "Implications" (Olası sonuçlar/etkiler).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ SADECE 'İMA' DEĞİL</span>
                    <span class="text-gray-400 text-sm">
                        Imply (ima etmek) kökünden gelse de, çoğul hali genelde "sonuçlar, etkiler" (consequences) anlamında kullanılır.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(33,
        "It is the intricate plot and the depth of character development that make this novel a masterpiece of modern literature.",
        "Bu romanı modern edebiyatın bir başyapıtı yapan şey, karmaşık kurgusu ve karakter gelişiminin derinliğidir.",
        "📌 **Cleft Sentence:** 'It is... that make...'. Used for emphasis.");

    addS(34,
        "Barely had we started our picnic when the dark clouds gathered overhead and it began to pour, ruining our plans completely.",
        "Pikniğimize henüz başlamıştık ki üzerimizde kara bulutlar toplandı ve yağmur yağmaya başladı, planlarımızı tamamen mahvetti.",
        "📌 **Inversion:** 'Barely had we started... when...'. **Participle Phrase:** 'ruining...' (Sonuç).");

    addS(35,
        "The new regulations, aimed at reducing carbon emissions, require that all factories upgrade their filtration systems by the end of the year.",
        "Karbon emisyonlarını azaltmayı amaçlayan yeni düzenlemeler, tüm fabrikaların filtrasyon sistemlerini yıl sonuna kadar yükseltmesini gerektiriyor.",
        "📌 **Past Participle Phrase:** 'aimed at...'. **Subjunctive:** 'require that all factories upgrade...' (Maskeli emir).");

    addS(36,
        "It is the intricate plot and the depth of character development that make this novel a masterpiece of modern literature.",
        "Bu romanı modern edebiyatın bir başyapıtı yapan şey, karmaşık kurgusu ve karakter gelişiminin derinliğidir.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">CLEFT SENTENCE (PLURAL)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "It is [A and B] that make..."
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ MAKES OLMAZ MI?</span>
                    <span class="text-gray-400 text-sm">
                        Hayır. "It is" yapısı sizi kandırmasın. "Make" fiilinin öznesi vurgulanan kısımdır. Vurgulanan kısım "plot AND depth" (çoğul) olduğu için fiil "make" (çoğul) olur. Eğer sadece "plot" olsaydı "makes" olurdu.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(37,
        "Were it not for the generous donations from the alumni, the university would have been unable to complete the construction of the new research center.",
        "Mezunlardan gelen cömert bağışlar olmasaydı, üniversite yeni araştırma merkezinin inşasını tamamlayamazdı.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">IF CLAUSE (BUT FOR)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Were it not for..." (= If it were not for...).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ HAD IT NOT BEEN FARKI</span>
                    <span class="text-gray-400 text-sm">
                        "Were it not for" genellikle <strong>şimdiki zaman</strong> (Type 2) için kullanılır ("Şu an olmasa..."). Ancak burada ana cümle "would have been" (Type 3) olduğu için bu bir <strong>Mixed Conditional</strong> (Karışık Tip) örneğidir. "Bağışlar (genel bir durum olarak) olmasa, yapamazdık" anlamı var.
                    </span>
                </span>
            </li>
            <li class="flex gap-3">
                <span class="shrink-0 bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">MODAL (ABILITY)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "would have been unable to".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ COULDN'T HAVE DONE?</span>
                    <span class="text-gray-400 text-sm">
                        "Would not have been able to" ile "Could not have done" çok yakındır. Burada "unable" sıfatı kullanılarak durum (state) vurgulanmış.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(38,
        "The committee suggested that the proposal be revised to address the environmental concerns raised by the local community.",
        "Komite, yerel halk tarafından dile getirilen çevresel endişeleri gidermek için teklifin revize edilmesini önerdi.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">SUBJUNCTIVE</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "suggested that... be revised".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ SHOULD KULLANILIR MI?</span>
                    <span class="text-gray-400 text-sm">
                        Evet, İngiliz İngilizcesinde "should be revised" denebilir. Ancak Amerikan İngilizcesinde ve YDS'de "subjunctive" (yalın hal - be) daha yaygındır. "Is/Was revised" derseniz yanlış olur.
                    </span>
                </span>
            </li>
            <li class="flex gap-3">
                <span class="shrink-0 bg-teal-500/20 text-teal-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">REDUCTION</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "concerns raised..." (= which were raised).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ RAISING?</span>
                    <span class="text-gray-400 text-sm">
                        Endişeler "raise" etmez (arttırmaz/kaldırmaz), "raise" edilir (dile getirilir). Bu yüzden Passive (V3) kullanılır.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(39,
        "Under no circumstances should you open the confidential files without prior usage authorization from the director.",
        "Müdürden önceden kullanım izni almadan gizli dosyaları hiçbir koşulda açmamalısınız.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">INVERSION (NEGATIVE)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Under no circumstances should you..."
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ DÜZ CÜMLE HATASI</span>
                    <span class="text-gray-400 text-sm">
                        Cümle "No" veya "Never" içeren bir zarfla başlıyorsa <strong>devrik</strong> (should you) olmak zorundadır. "Under no circumstances you should..." derseniz gramer hatasıdır.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(40,
        "Assuming that the market trends continue, the company is poised to achieve record profits in the coming fiscal year.",
        "Piyasa eğilimlerinin devam ettiği varsayılırsa, şirketin önümüzdeki mali yılda rekor karlar elde etmesi bekleniyor (hazırdır).",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">PARTICIPLE (IF)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "Assuming that..." (= If we assume that...).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ PROVIDED THAT FARKI</span>
                    <span class="text-gray-400 text-sm">
                        "Provided that" genelde şart/koşul (on condition that) bildirir. "Assuming that" ise bir varsayım/hipotez (let's say) kurar. İkisi de If Clause yerine geçebilir.
                    </span>
                </span>
            </li>
             <li class="flex gap-3">
                <span class="shrink-0 bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">VOCABULARY</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "poised to achieve" (Eli kulağında, hazır).
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ READY TO FARKI</span>
                    <span class="text-gray-400 text-sm">
                        "Ready" sadece hazır olmayı anlatır. "Poised" ise bir şeyin olmak üzere olduğunu, dengede ve harekete geçmeye hazır beklediğini (on the verge of) anlatır. Daha güçlü bir ifadedir.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(41,
        "It was not until the early 20th century that the theory of relativity fundamentally altered our understanding of space and time.",
        "Görelilik teorisinin uzay ve zaman anlayışımızı temelden değiştirmesi ancak 20. yüzyılın başlarında oldu.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">CLEFT (NOT UNTIL)</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "It was not until [Zaman] that [Olay Olur]".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ WHEN KULLANILIR MI?</span>
                    <span class="text-gray-400 text-sm">
                        Bu "Cleft Sentence" yapısıdır ve "that" ile bağlanır. Eğer "It was 1990 <strong>when</strong>..." deseydik zamanı tanımlardık. Ama "It was not until..." yapısında vurgu "o zamana kadar olmadığı" üzerinedir ve "that" tercih edilir.
                    </span>
                </span>
            </li>
             <li class="flex gap-3">
                <span class="shrink-0 bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">DEVRİK OLUR MU?</span>
                <span class="text-gray-300 text-base">
                    <strong>Dikkat:</strong> Eğer cümle "Not until the early 20th century" diye başlasaydı, devamı "did the theory alter" şeklinde DEVRİK olurdu. Ama "It was..." ile başladığı için devrik yapılmaz.
                </span>
            </li>
        </ul>`);

    addS(42,
        "It is essential that every student be given the opportunity to explore their potential, regardless of their socioeconomic background.",
        "Sosyoekonomik geçmişine bakılmaksızın her öğrenciye potansiyelini keşfetme fırsatı verilmesi esastır.",
        "📌 **Subjunctive Pattern:** 'It is essential that... be given'. **Passive Voice:** 'be given'.");

    addS(43,
        "Looking back on his career, he realized that it was his failures, rather than his successes, that had taught him the most valuable lessons.",
        "Kariyerine dönüp baktığında, ona en değerli dersleri öğretenin başarılarından ziyade başarısızlıkları olduğunu fark etti.",
        "📌 **Participle Phrase:** 'Looking back...'. **Cleft Sentence:** 'it was his failures... that had taught...'.");

    addS(44,
        "Provided that all safety precautions are strictly observed, the experiment poses minimal risk to the researchers involved.",
        "Tüm güvenlik önlemlerine sıkı sıkıya uyulması koşuluyla, deney, katılan araştırmacılar için minimum risk oluşturmaktadır.",
        "📌 **Conjunction:** 'Provided that...' (= If / On condition that). **Passive:** 'are strictly observed'.");

    addS(45,
        "Whoever is responsible for this leakage of confidential information will face severe disciplinary action, including immediate termination.",
        "Bu gizli bilgi sızıntısından kim sorumluysa, derhal işten çıkarma da dahil olmak üzere ciddi disiplin cezasıyla karşı karşıya kalacaktır.",
        "📌 **Noun Clause (Subject):** 'Whoever is responsible for...'. **Participle Phrase:** 'including immediate termination'.");

    addS(46,
        "It is imperative that every student be given the opportunity to explore their potential, regardless of their socioeconomic background.",
        "Her öğrenciye, sosyoekonomik geçmişine bakılmaksızın potansiyelini keşfetme fırsatı verilmesi zorunludur.",
        `<ul class="space-y-3">
            <li class="flex gap-3">
                <span class="shrink-0 bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">SUBJUNCTIVE</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "imperative that... be given".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ IS GIVEN OLUR MU?</span>
                    <span class="text-gray-400 text-sm">
                        "Imperative" gibi zorunluluk sıfatları Subjunctive ister. Fiil yalın (be) kalır. Ayrıca pasif yapı (given) vardır. "Student is given" (Normal) -> "Student be given" (Subjunctive).
                    </span>
                </span>
            </li>
            <li class="flex gap-3">
                <span class="shrink-0 bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-bold h-fit mt-1">PREPOSITION</span>
                <span class="text-gray-300 text-base">
                    <strong>Yapı:</strong> "regardless OF".
                    <br><span class="text-xs text-red-400 font-mono mt-2 block mb-1">⛔ IRRESPECTIVE?</span>
                    <span class="text-gray-400 text-sm">
                         "Irrespective of" ile "Regardless of" aynıdır. Ancak "Regarding" (hakkında) ile karıştırmayın; "Regardless" (-e bakılmaksızın) demektir.
                    </span>
                </span>
            </li>
        </ul>`);

    addS(47,
        "The assumption that all technological progress is inherently beneficial is a dangerous one, ignoring the potential social and environmental costs.",
        "Tüm teknolojik ilerlemelerin doğası gereği yararlı olduğu varsayımı, potansiyel sosyal ve çevresel maliyetleri görmezden gelen tehlikeli bir varsayımdır.",
        "📌 **Noun Clause (Appositive):** 'The assumption that...'. **Participle Phrase:** 'ignoring...' (which ignores).");

    addS(48,
        "Had the warning signs been heeded by the authorities, the catastrophe that claimed hundreds of lives could likely have been averted.",
        "Uyarı işaretleri yetkililer tarafından dikkate alınmış olsaydı, yüzlerce cana mal olan felaket muhtemelen önlenebilirdi.",
        "📌 **Inverted Cond. (Type 3):** 'Had the warning signs been heeded...'. **Passive:** 'could... have been averted'.");

    addS(49,
        "The manager insisted that the report be rewritten, claiming that it lacked the necessary depth and analytical rigor required for the board meeting.",
        "Yönetici, yönetim kurulu toplantısı için gereken derinlikten ve analitik titizlikten yoksun olduğunu iddia ederek raporun yeniden yazılmasında ısrar etti.",
        "📌 **Subjunctive:** 'insisted that... be rewritten'. **Participle Phrase:** 'claiming that...'. **Noun Clause:** 'that it lacked...'.");

    addS(50,
        "Hardly had the applause died down when the speaker launched into another passionate appeal for unity and cooperation among the nations.",
        "Alkışlar henüz dinmişti ki konuşmacı, uluslar arasında birlik ve işbirliği için bir başka tutkulu çağrıya başladı.",
        "📌 **Inversion:** 'Hardly had... when...'. **Prepositional Phrase:** 'among the nations'.");

    window.YDS_SENTENCES = s;
})();
