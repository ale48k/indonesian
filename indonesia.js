// Each scene has five independently written captions, all accompanied by a usable phrase.
const memeGroups=`
When the Indonesian playlist hits just right|Lagu ini enak banget!|This song is so good!
Learning with the same song on repeat|Sekali lagi, ya.|One more time, please.
My brain after understanding one lyric|Aku mengerti!|I understand!
The moment my vocabulary app becomes a DJ set|Musik dulu, baru belajar.|Music first, then study.
Indonesian homework with headphones on|Aku sedang belajar.|I'm studying.
---
When I ask for a LITTLE sambal|Sedikit saja, ya!|Just a little, please!
My brave face at the warung|Tidak terlalu pedas.|Not too spicy.
Three seconds after saying I love spicy food|Air, tolong!|Water, please!
Trying to impress my Indonesian friends|Wah, pedas sekali!|Wow, it's really spicy!
I thought I could handle the red sauce|Saya mau tanpa sambal.|I would like it without sambal.
---
Me after discovering the prefix ber-|Tunggu sebentar.|Wait a moment.
When one word has five related forms|Apa artinya?|What does it mean?
Me opening the A1 book with C1 confidence|Pelan-pelan saja.|Take it slowly.
When my homework has homework|Banyak sekali kata baru!|So many new words!
I remembered the word but forgot the sentence|Aku lupa lagi.|I forgot again.
---
My brain after learning the word pantai|Aku mau ke pantai!|I want to go to the beach!
Everyone else is planning deadlines|Aku mau liburan.|I want a holiday.
Me imagining future Indonesian trips|Hari ini cerah.|It's sunny today.
Ordering coconut water in my head|Es kelapa satu, ya.|One iced coconut, please.
When my vacation outfit is ready a year early|Aku sudah siap.|I'm already ready.
---
Weather forecast said a chance of rain|Hujan deras!|It's pouring!
My hair versus tropical humidity|Panas sekali.|It's so hot.
When I remember the umbrella after leaving home|Payungku di mana?|Where is my umbrella?
My perfect sightseeing itinerary|Kita tunggu dulu.|Let's wait first.
I asked for a little rain|Hujannya belum berhenti.|The rain hasn't stopped yet.
---
Before the first cup of kopi|Kopi dulu.|Coffee first.
When the cafe has Indonesian coffee|Kopinya enak sekali.|The coffee is really good.
My morning study ritual in one sentence|Saya mau kopi tanpa gula.|I'd like coffee without sugar.
When five vocabulary cards become a coffee break|Istirahat sebentar.|Take a short break.
One sip and suddenly I know every word|Aku siap belajar.|I'm ready to study.
---
I was going to order a small lunch|Tambah nasi, ya.|Extra rice, please.
When nasi goreng arrives with a fried egg|Selamat makan!|Enjoy your meal!
My only serious travel research|Makan apa hari ini?|What shall we eat today?
The waiter asks if I need anything else|Enak banget!|So delicious!
When all food vocabulary suddenly becomes useful|Saya lapar sekali.|I'm really hungry.
---
When one trip becomes eight saved itineraries|Kapan kita berangkat?|When are we leaving?
I don't need new clothes. I need new islands.|Aku ingin jalan-jalan.|I want to travel around.
Looking at maps of Indonesia instead of doing laundry|Jauh atau dekat?|Far or near?
My plan after the first volcano photo|Ayo ke gunung!|Let's go to the mountains!
Packing for a trip that exists in my imagination|Tas sudah siap.|The bag is ready.
---
When I learn the word for traffic jam|Macet lagi!|Traffic jam again!
My commute playlist is longer than expected|Aku masih di jalan.|I'm still on the road.
When the driver says we're almost there|Berapa lama lagi?|How much longer?
Remembering to buckle my helmet|Hati-hati di jalan.|Take care on the road.
My travel directions consist of left, right and hope|Belok kiri, ya.|Turn left, please.
---
When someone says my Indonesian is improving|Terima kasih banyak!|Thank you so much!
Me when my friend sends an unexpected message|Apa kabar, temanku?|How are you, my friend?
The first time a local understands my joke|Aku senang sekali.|I'm so happy.
When I finally understand a friendly text without translating|Sampai besok!|See you tomorrow!
Me rehearsing a simple compliment fifty times|Kamu baik sekali.|You're very kind.
---
My budget after adding another Indonesian island|Berapa harganya?|How much does it cost?
When I see a big number in rupiah|Bisa lebih murah?|Could it be cheaper?
My souvenirs have their own baggage allowance|Saya beli satu saja.|I'll buy just one.
My coffee budget and my coffee personality|Uangku habis.|I've run out of money.
When I say just one souvenir and mean seven|Dompetku kosong.|My wallet is empty.
---
My alarm versus my five-minute study plan|Lima menit lagi.|Five more minutes.
The Indonesian lesson I promised to do at dawn|Selamat pagi!|Good morning!
I closed my eyes for one second|Sudah jam berapa?|What time is it already?
When I study after a long workday|Aku capek.|I'm tired.
Even my dream has flashcards now|Aku mau tidur.|I want to sleep.
---
Me when I type the right suffix on my first attempt|Benar, kan?|It's right, isn't it?
I opened the portal for just ten minutes|Sudah selesai?|Finished yet?
When I find the perfect translation at midnight|Akhirnya!|Finally!
Me fighting autocorrect in Indonesian|Tulis sekali lagi.|Write it one more time.
When I add another beautiful phrase instead of finishing the deck|Simpan kata ini.|Save this word.
---
Me explaining why I need a camera in Indonesia|Boleh saya foto?|May I take a photo?
When every view deserves its own album|Pemandangannya indah.|The view is beautiful.
My friends waiting while I find the perfect angle|Tunggu, satu foto lagi.|Wait, one more photo.
I went for a walk and took 200 pictures|Bagus sekali!|Wonderful!
When I finally get the portrait right|Senyum, ya!|Smile, please!
---
Me trying to choose between ku, mu and nya|Yang mana?|Which one?
My first attempt at a long sentence|Aku masih bingung.|I'm still confused.
When I know French, English and Portuguese but this is new|Bisa ulangi?|Can you repeat that?
Understanding the words separately|Maksudnya apa?|What does it mean?
When a verb suddenly looks like three verbs|Saya belum mengerti.|I don't understand yet.
---
When I press Easy on a card I used to fear|Aku bisa!|I can do it!
A tiny victory worthy of confetti|Bagus!|Great!
When my daily streak survives a chaotic week|Semangat terus!|Keep it up!
The first little conversation in Indonesian|Senang bertemu denganmu.|Nice to meet you.
Me realising I actually remember yesterday's words|Sedikit demi sedikit.|Little by little.
`.trim().split('\n---\n').map((s,art)=>s.split('\n').map(l=>[art,...l.split('|')]))
const dailyMemes=Array.from({length:5},(_,k)=>memeGroups.map(a=>a[k])).flat()
const quotes=`
Sedikit demi sedikit, lama-lama menjadi bukit.|Little by little, it eventually becomes a hill.|Indonesian proverb
Tak kenal maka tak sayang.|It is hard to love what you do not know.|Indonesian proverb
Di mana bumi dipijak, di situ langit dijunjung.|Wherever you stand, respect the local ways.|Indonesian proverb
Berat sama dipikul, ringan sama dijinjing.|Share both heavy and light burdens.|Indonesian proverb
Bersatu kita teguh, bercerai kita runtuh.|United we stand, divided we fall.|Indonesian proverb
Bahasa membuka pintu menuju dunia baru.|Language opens a door to a new world.
Hari ini satu kata, besok satu percakapan.|One word today, one conversation tomorrow.
Setiap pulau punya cerita, dan kamu bisa menjadi pendengarnya.|Every island has a story, and you can be its listener.
Jangan takut salah. Belajar adalah perjalanan.|Don't fear mistakes. Learning is a journey.
Suatu hari nanti, kamu akan memesan kopi dalam bahasa Indonesia.|One day, you'll order coffee in Indonesian.
Langkah kecil tetap membawa kita lebih dekat.|Small steps still bring us closer.
Dunia lebih luas daripada rasa takut kita.|The world is wider than our fears.
Belajar bahasa baru berarti menemukan cara baru untuk melihat dunia.|Learning a new language means finding a new way to see the world.
Senyum adalah awal dari banyak percakapan.|A smile is the beginning of many conversations.
Tidak perlu terburu-buru, yang penting terus berjalan.|There's no need to rush; what matters is to keep going.
Indonesia menunggu untuk kamu jelajahi.|Indonesia is waiting for you to explore it.
Hari ini kamu datang. Itu sudah berarti.|You showed up today. That already matters.
Setiap kata yang kamu pelajari adalah kesempatan baru.|Every word you learn is a new opportunity.
Di antara ribuan pulau, selalu ada cerita baru.|Among thousands of islands, there is always a new story.
Kamu tidak harus tahu segalanya untuk memulai.|You don't have to know everything to begin.
Berani berbicara adalah bagian dari belajar.|Daring to speak is part of learning.
Mimpi besar dimulai dengan langkah sederhana.|Big dreams begin with simple steps.
Dengarkan dengan hati, dan bicaralah dengan keberanian.|Listen with your heart and speak with courage.
Satu hari di masa depan dimulai hari ini.|A day in the future starts today.
Setiap kata adalah jembatan kecil antara dua dunia.|Every word is a little bridge between two worlds.
Teman baru mungkin menunggu di balik kata halo.|A new friend may be waiting beyond the word hello.
Pelajari bahasa untuk memahami manusia.|Learn a language to understand people.
Jangan lupa menikmati perjalananmu.|Don't forget to enjoy your journey.
Kamu boleh belajar sambil tertawa.|You can learn while laughing.
Di balik setiap percakapan ada kesempatan untuk tumbuh.|Behind every conversation is a chance to grow.
Hujan pun punya keindahan.|Even rain has its beauty.
Bawalah rasa ingin tahumu ke mana pun kamu pergi.|Take your curiosity wherever you go.
Hari yang sibuk pun bisa memberi ruang untuk satu kata baru.|Even a busy day can make room for one new word.
Cukup melangkah hari ini.|It is enough to take a step today.
Kamu sedang membuka dunia yang baru.|You are opening a new world.
Biarkan kata-kata membawamu lebih jauh.|Let words take you further.
Setiap pertemuan mengajarkan sesuatu.|Every encounter teaches us something.
Kopi hangat, hati tenang, satu kata baru.|Warm coffee, a calm heart, one new word.
Jalan menuju impianmu tidak harus lurus.|The road to your dream does not have to be straight.
Keberanian bisa tumbuh dari hal-hal kecil.|Courage can grow from small things.
Dari Irkutsk ke Indonesia, semuanya dimulai dengan rasa ingin tahu.|From Irkutsk to Indonesia, it all starts with curiosity.
Belajar hari ini adalah hadiah untuk dirimu di masa depan.|Learning today is a gift to your future self.
Kamu boleh beristirahat dan mulai lagi.|You can rest and start again.
Jangan bandingkan perjalananmu dengan perjalanan orang lain.|Don't compare your journey with anyone else's.
Satu kalimat sederhana bisa mempertemukan dua orang.|One simple sentence can bring two people together.
Nikmati setiap kata yang membuatmu tersenyum.|Enjoy every word that makes you smile.
Dunia ini penuh dengan suara yang belum kamu dengar.|The world is full of voices you have yet to hear.
Semakin banyak belajar, semakin banyak hal yang ingin kamu ketahui.|The more you learn, the more you want to know.
Laut memisahkan pulau, tetapi bahasa mempertemukan manusia.|The sea separates islands, but language brings people together.
Kamu tidak perlu sempurna untuk menyampaikan perasaan.|You don't need to be perfect to express your feelings.
Satu salam bisa menjadi awal persahabatan.|One greeting can be the beginning of a friendship.
Setiap kesalahan bisa mengajarimu sesuatu yang baru.|Every mistake can teach you something new.
Ada keindahan dalam keberagaman.|There is beauty in diversity.
Jadikan rasa ingin tahu sebagai teman perjalananmu.|Make curiosity your travelling companion.
Kamu semakin dekat dengan percakapan pertamamu.|You are getting closer to your first conversation.
Hari ini adalah kesempatan untuk mencoba lagi.|Today is a chance to try again.
Setiap hari membawa sesuatu yang bisa kamu pelajari.|Every day brings something you can learn.
Bahasa Indonesia akan membawamu pada banyak kisah baru.|Indonesian will lead you to many new stories.
Tidak ada kata yang terlalu kecil untuk dipelajari.|No word is too small to learn.
Semangat tumbuh saat kamu menikmati prosesnya.|Motivation grows when you enjoy the process.
Kenali budayanya, rasakan bahasanya.|Discover the culture, experience the language.
Suatu hari nanti, jalan-jalan di Indonesia akan terasa lebih akrab.|One day, travelling in Indonesia will feel more familiar.
Matahari terbit membawa awal yang baru.|Sunrise brings a new beginning.
Setiap kata baru membuat dunia sedikit lebih dekat.|Every new word brings the world a little closer.
Beri dirimu waktu untuk tumbuh.|Give yourself time to grow.
Satu langkah hari ini, satu kenangan esok hari.|One step today, one memory tomorrow.
Belajar bersama membuat perjalanan lebih menyenangkan.|Learning together makes the journey more enjoyable.
Keindahan suatu tempat juga hidup dalam bahasanya.|The beauty of a place also lives in its language.
Carilah cerita di balik kata-kata.|Look for the stories behind the words.
Kamu akan menemukan dirimu dalam bahasa yang baru.|You will discover yourself in a new language.
`.trim().split('\n').map(l=>l.split('|'))
const sourceLinks={
 w4:'https://whc.unesco.org/en/list/592/',w5:'https://whc.unesco.org/en/list/1194/',w6:'https://whc.unesco.org/en/list/1610/',w7:'https://whc.unesco.org/en/list/642/',w8:'https://whc.unesco.org/en/list/593/',w9:'https://whc.unesco.org/en/list/1671/',w10:'https://whc.unesco.org/en/list/609/',w11:'https://whc.unesco.org/en/list/955/',w12:'https://whc.unesco.org/en/list/1167/',w13:'https://whc.unesco.org/en/list/608/',w18:'https://whc.unesco.org/en/tentativelists/2003/',w20:'https://whc.unesco.org/en/tentativelists/2006/',w22:'https://whc.unesco.org/en/tentativelists/5462/',w23:'https://whc.unesco.org/en/tentativelists/5463/',w28:'https://whc.unesco.org/en/tentativelists/6011/',w31:'https://whc.unesco.org/en/tentativelists/6353/',w34:'https://whc.unesco.org/en/tentativelists/6826/',
 a0:'https://ich.unesco.org/en/RL/angklung-00393',a1:'https://ich.unesco.org/en/RL/gamelan-01607',a2:'https://ich.unesco.org/en/RL/wayang-kulit-javanese-and-balinese-shadow-puppet-theatre-00063',a3:'https://ich.unesco.org/en/RL/batik-indonesian-00170',a4:'https://ich.unesco.org/en/RL/pinisi-art-of-boatbuilding-in-south-sulawesi-01197',a5:'https://ich.unesco.org/en/RL/noken-multifunctional-knotted-or-woven-bag-handicraft-of-the-people-of-papua-00619',a6:'https://ich.unesco.org/en/RL/threegenres-of-traditional-dance-in-bali-00617',a7:'https://ich.unesco.org/en/USL/saman-dance-00509',a8:'https://ich.unesco.org/en/RL/indonesian-kris-00112',a9:'https://ich.unesco.org/en/RL/jamu-wellness-culture-01972',a10:'https://ich.unesco.org/en/RL/traditions-of-pencak-silat-01391',a11:'https://ich.unesco.org/en/RL/pantun-02274',a12:'https://ich.unesco.org/en/decisions/19.COM/7.B.26',
 e0:'https://indonesia.go.id/assets/upload/mediapublik/jpg2pdf_-_2021-08-10T145846_131.pdf#page=2',e1:'https://muspada.kemenbud.go.id/sejarah-sumpah-pemuda/',e2:'https://peraturan.go.id/files/kp33-2009.pdf#page=1',e3:'https://disdukcapil.klungkungkab.go.id/hari-kartini/',e4:'https://harlahpancasila.bpip.go.id/profil/',e5:'https://ditsmp.kemendikdasmen.go.id/berita/mengenal-sejarah-hari-pendidikan-nasional-dan-perjuangan-ki-hadjar-dewantara',e6:'https://bdkjakarta.kemenag.go.id/merawat-bahasa-ibu-sebuah-inspirasi-di-hari-bahasa-ibu-internasional/',e7:'https://jdih.mahkamahagung.go.id/index.php/tulisan-hukum-detail/menghapus-persepsi-yang-keliru-dalam-memaknai-hari-ibu-0IF',e8:'https://balaimedia.kemenbud.go.id/tajuk/lagunya-bangsa-indonesia---rncq0209/',e9:'https://www.indonesia.travel/gb/en/travel-ideas/culture/nyepi-balis-new-years-day-of-complete-silence',e10:'https://www.indonesia.travel/id/en/general-information/bahasa',e11:'https://www.indonesia.travel/us/en/travel-ideas/gastronomy/don-t-leave-indonesia-before-you-get-a-taste-of-these-12-favorite-local-foods'
}
const cultureFacts=`
w4|A mountain of stone|Borobudur in Central Java was built in the eighth and ninth centuries. Its Buddhist design takes visitors upwards through a series of terraces.|Candi ini sangat tua.|This temple is very old.
a0|Music made of bamboo|An angklung produces sound when its bamboo tubes are shaken. Each player can contribute a note to a melody.|Saya suka musik bambu.|I like bamboo music.
e11|Nasi goreng|Indonesian fried rice is typically made by frying cooked rice with seasonings and other ingredients. The name describes how the rice is cooked.|Saya mau nasi goreng.|I would like fried rice.
w10|Real dragons|The giant reptiles of Komodo National Park are native to this part of Indonesia. The volcanic island environment interests scientists.|Komodo ada di Indonesia.|Komodo dragons live in Indonesia.
a3|Patterns in wax|Indonesian batik uses wax to protect parts of the cloth while it is dyed. A cloth may go through several rounds of waxing and colouring.|Batik ini indah.|This batik is beautiful.
w5|Rice terraces with a purpose|Bali's subak system distributes water to rice fields through canals and shared management by farmers.|Sawahnya hijau.|The rice field is green.
a7|Dancing in a line|Saman comes from the Gayo people of Aceh. The dancers make rhythms together while sitting or kneeling close to one another.|Mereka menari bersama.|They dance together.
w9|A city with a symbolic axis|Yogyakarta's historic axis links the direction of Mount Merapi to the Indian Ocean, with the royal palace in the middle.|Istana ada di tengah kota.|The palace is in the city centre.
a5|A bag with many uses|Papuan noken are woven or knotted bags used for everyday activities, including carrying food and shopping.|Ini tas saya.|This is my bag.
e11|Soto, many ways|Soto is a family of Indonesian soups with regional variations. One version can have a light broth while another is rich and creamy.|Sotonya enak sekali.|The soto is very delicious.
w13|A rare rhino|Ujung Kulon protects the last wild population of the Javan rhinoceros, at the western end of Java.|Badak hidup di hutan.|Rhinos live in the forest.
a4|The art of building boats|Pinisi is associated with maritime craftsmanship in South Sulawesi. Families transmit their boatbuilding skills over generations.|Kapal itu besar.|That boat is big.
w7|Stories carved in stone|Prambanan's Hindu temple complex features carvings based on the Ramayana epic.|Ada cerita di dinding.|There is a story on the wall.
a1|The gamelan sound|Gamelan is an ensemble tradition in Indonesia, often featuring gongs and metallophones played together.|Suara musiknya merdu.|The music sounds beautiful.
w11|Snow and tropical seas|Lorentz National Park in Papua protects environments ranging from high mountain regions to tropical coastal waters.|Dari gunung ke laut.|From the mountains to the sea.
a9|Jamu tradition|Jamu is a traditional Indonesian herbal preparation with centuries of cultural history. Its ingredients and recipes vary.|Apa ini jamu?|Is this jamu?
w18|Four kings|Raja Ampat means four kings. Four of its large islands are Waigeo, Batanta, Salawati and Misool.|Saya ingin ke Raja Ampat.|I want to go to Raja Ampat.
e11|Vegetables with peanut sauce|Gado-gado combines vegetables and other ingredients with a savoury peanut dressing.|Saya suka sayur.|I like vegetables.
a2|Shadow stories|Wayang kulit performances use flat puppets and light to cast shadows on a screen while a puppeteer tells a story.|Saya menonton wayang.|I watch wayang.
w31|A garden for science|Bogor Botanical Gardens in West Java have a history going back to 1817. They are used for studying and conserving plants.|Banyak pohon di sini.|There are many trees here.
a10|Pencak and silat|Names and styles of this Indonesian martial art vary across the country. Traditions include movement, music and regional equipment.|Saya mau belajar silat.|I want to learn silat.
w12|Three great parks|Sumatra's UNESCO rainforest heritage comprises Gunung Leuser, Kerinci Seblat and Bukit Barisan Selatan National Parks.|Hutan ini luas.|This forest is vast.
e10|One language, many voices|Bahasa Indonesia connects people across a country with many regional languages. People may speak another language at home.|Kita bisa bicara bahasa Indonesia.|We can speak Indonesian.
w6|Railways and coal|Ombilin's historic mining landscape includes a system built to extract coal in Sumatra and move it to the coast.|Kereta membawa batu bara.|The train carries coal.
a6|Three kinds of dance|Balinese traditional dances include sacred, semi-sacred and community entertainment forms. The occasion helps determine which is performed.|Tari Bali sangat indah.|Balinese dance is very beautiful.
w22|Toraja houses|In South Sulawesi, the traditional settlements of Tana Toraja include family houses called tongkonan, alongside rice granaries.|Ini rumah adat.|This is a traditional house.
a11|A poem shared across borders|Pantun is a verse tradition found in Indonesia and neighbouring countries. It can express love, give advice or share feelings.|Saya suka puisi.|I like poetry.
w8|The distant human past|Fossil discoveries at Sangiran, Central Java, have contributed to research into early humans, including Homo erectus.|Saya belajar sejarah.|I study history.
e9|A quiet new year|Nyepi is the Balinese Hindu New Year, a day of silence and reflection. Its date follows the Saka calendar.|Hari ini tenang.|Today is peaceful.
a8|Kris and craftsmanship|The Indonesian kris is a traditional dagger whose blade and associated craftsmanship have cultural significance.|Ini benda bersejarah.|This is a historic object.
w20|An underwater world|Wakatobi in Southeast Sulawesi is a marine national park with coral reef ecosystems.|Lautnya sangat jernih.|The sea is very clear.
e1|A language of unity|At the 1928 Youth Congress, participants recognised a common Indonesian language as part of their vision of national unity.|Satu bahasa persatuan.|One language of unity.
a4|Coastal craftsmanship|Tana Beru and Bira are South Sulawesi centres associated with the pinisi boatbuilding tradition.|Orang bekerja di pantai.|People work on the coast.
w4|Circles and squares|Borobudur is arranged with square terraces below circular platforms, topped by a large stupa.|Bentuknya bulat.|Its shape is round.
a0|A musical team|Angklung ensembles often require players to listen closely and coordinate, since individual instruments produce particular pitches.|Kita bermain bersama.|We play together.
e11|Soto Betawi|Jakarta has a regional soup known as Soto Betawi, which may have a creamy broth.|Saya ingin mencoba soto.|I want to try soto.
w5|The idea of harmony|The cultural landscape of Bali reflects Tri Hita Karana, a philosophy connecting spiritual life, human relationships and nature.|Kita menjaga alam.|We protect nature.
a5|Natural materials|Noken makers in Papua traditionally use fibres from plants to create the bags by hand.|Ini dibuat dengan tangan.|This is made by hand.
w7|Three Hindu divinities|Prambanan has major shrines dedicated to Shiva, Vishnu and Brahma.|Ada banyak candi.|There are many temples.
a7|Rhythm without instruments|In Saman, performers can create intricate rhythms with claps and movements against their own bodies.|Tepuk tangan bersama!|Clap your hands together!
w12|An orangutan home|The forests of Sumatra include habitat for the Sumatran orangutan.|Orang utan tinggal di hutan.|Orangutans live in the forest.
e5|Education and a birthday|Indonesia's National Education Day commemorates the birth of educator Ki Hadjar Dewantara on 2 May 1889.|Pendidikan itu penting.|Education is important.
a3|Batik from generation to generation|Batik knowledge is passed down in families and communities, including choices of patterns and colours.|Saya belajar dari ibu.|I learn from my mother.
w9|A sultan's urban vision|Sultan Mangkubumi established Yogyakarta's historical axis in the eighteenth century.|Kotanya punya sejarah panjang.|The city has a long history.
a10|Regional differences|The name pencak is common in Java, whereas silat is widely used in West Sumatra.|Setiap daerah berbeda.|Every region is different.
w23|Stone and village life|Bawomataluo on Nias has an open ceremonial area with arranged stones among its traditional structures.|Desa ini menarik.|This village is interesting.
e2|A day for batik|Indonesia established National Batik Day on 2 October by presidential decision in 2009.|Saya memakai batik.|I wear batik.
a6|Costumes with meaning|Traditional Balinese dances can use decorated fabrics and gold-coloured ornaments as part of their costumes.|Bajunya bagus sekali.|The outfit is very nice.
w34|Megaliths in the highlands|Central Sulawesi's Lore Lindu area contains ancient stone jars and carved figures.|Batu ini sangat besar.|This stone is very big.
w11|A landscape of contrasts|Lorentz encompasses mountains, lowland wetlands and coastal habitats within a single protected landscape.|Alam Indonesia beragam.|Indonesia's nature is diverse.
e8|A day for Indonesian music|National Music Day on 9 March commemorates the birth of W. R. Supratman, composer of Indonesia's national anthem.|Saya mendengarkan lagu Indonesia.|I listen to Indonesian songs.
a12|The kebaya|Kebaya is a style of traditional blouse shared by communities in Indonesia and elsewhere in Southeast Asia.|Kebaya ini cantik.|This kebaya is beautiful.
w28|Semarang's old district|Kota Lama in Semarang preserves buildings and streets linked to the city's colonial-era trading history.|Mari jalan-jalan di kota lama.|Let's walk around the old town.
w31|Plants from many places|Bogor Botanical Gardens are a centre for conserving plant species outside their original habitats.|Tanaman ini berasal dari mana?|Where does this plant come from?
a11|Verse as a gentle lesson|Pantun can carry messages about kindness, humility and respect within a short poem.|Kita saling menghormati.|We respect one another.
w13|A volcanic landscape|The protected region of Ujung Kulon encompasses a reserve connected with Krakatoa's volcanic landscape.|Gunung api itu terkenal.|That volcano is famous.
e3|Kartini and education|Kartini Day on 21 April celebrates a woman remembered for advocating education and opportunities for women.|Perempuan berhak belajar.|Women have the right to learn.
w6|An industrial heritage site|Ombilin's infrastructure preserves evidence of Sumatra's coal industry from the late nineteenth and early twentieth centuries.|Ini stasiun lama.|This is an old station.
e7|Hari Ibu|Indonesia commemorates Mother's Day on 22 December. Its historical origin is associated with the Indonesian women's movement.|Selamat Hari Ibu!|Happy Mother's Day!
w22|Houses and granaries|Traditional Toraja villages include both residences and separate buildings used to store rice.|Padi disimpan di sini.|Rice is stored here.
w18|Islands in eastern Indonesia|Raja Ampat is an island group off the northwestern part of Papua, with a large surrounding marine environment.|Pulau ini kecil.|This island is small.
a2|The puppeteer's art|A wayang puppeteer coordinates voices, movement and the narrative during a traditional performance.|Ceritanya menarik.|The story is interesting.
e4|Hari Lahir Pancasila|Indonesia marks the birth of Pancasila on 1 June, remembering the speech on national principles delivered in 1945.|Kita hidup bersama.|We live together.
a9|Sharing family knowledge|The cultural practice of preparing jamu involves transmitting knowledge of herbs and preparations across generations.|Nenek tahu banyak hal.|Grandmother knows many things.
w12|A tiger's habitat|Sumatra's rainforests provide important habitat for the Sumatran tiger.|Harimau itu kuat.|That tiger is strong.
e6|Mother languages|International Mother Language Day on 21 February invites people in multilingual Indonesia to value their regional languages too.|Apa bahasa ibumu?|What is your mother tongue?
w20|Reefs beneath the surface|Wakatobi's underwater landscape includes coral reef slopes and deeper marine areas.|Ada ikan di laut.|There are fish in the sea.
w8|A window into geology|Sangiran's fossil-bearing deposits have helped researchers study the environment in which early humans lived.|Bumi punya sejarah.|Earth has a history.
a4|Life at sea|Pinisi boatbuilding is closely connected with navigation and maritime livelihoods in parts of South Sulawesi.|Kapal berlayar di laut.|The ship sails on the sea.
a1|Listening to one another|Gamelan musicians learn to coordinate interlocking parts, creating a shared musical texture.|Dengarkan musik ini.|Listen to this music.
`.trim().split('\n').map(l=>l.split('|'))
const fixedDays={
 '0221':['e6','International Mother Language Day','Indonesia’s many mother tongues are worth celebrating today.','Apa bahasa ibumu?','What is your mother tongue?'],
 '0309':['e8','National Music Day','A day to celebrate Indonesian music and remember W. R. Supratman.','Mari dengarkan musik Indonesia.','Let’s listen to Indonesian music.'],
 '0421':['e3','Kartini Day','Today honours R. A. Kartini and her advocacy for women’s education.','Selamat Hari Kartini!','Happy Kartini Day!'],
 '0502':['e5','National Education Day','Today marks the birth of Ki Hadjar Dewantara, an important figure in Indonesian education.','Selamat Hari Pendidikan Nasional!','Happy National Education Day!'],
 '0601':['e4','Pancasila Day','Today commemorates the 1945 speech associated with the birth of Indonesia’s national philosophy.','Selamat Hari Lahir Pancasila!','Happy Pancasila Day!'],
 '0817':['e0','Independence Day','Indonesia celebrates the proclamation of independence in 1945 every 17 August. Look out for the red and white flag.','Selamat Hari Kemerdekaan!','Happy Independence Day!'],
 '1002':['e2','National Batik Day','Today is Hari Batik Nasional, a celebration of Indonesia’s textile heritage.','Selamat Hari Batik Nasional!','Happy National Batik Day!'],
 '1028':['e1','Youth Pledge Day','Youth Pledge Day remembers the historic 1928 congress and its commitment to unity.','Selamat Hari Sumpah Pemuda!','Happy Youth Pledge Day!'],
 '1222':['e7','Mother’s Day','Hari Ibu in Indonesia has roots in the history of the women’s movement.','Selamat Hari Ibu!','Happy Mother’s Day!']
}
