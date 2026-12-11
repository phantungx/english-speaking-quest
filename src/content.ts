// Nội dung luyện tập do nhóm phát triển tự biên soạn theo các chủ đề chung của
// Chương trình GDPT 2018 môn Tiếng Anh (Our lives, Our society, Our environment, Our future).
// Không sao chép văn bản sách giáo khoa. IPA theo giọng Mỹ (en-US) để khớp giọng đọc mẫu và bộ chấm.
import { g10z2, g10z3 } from './zones10.ts';
import { g11z2, g11z3 } from './zones11.ts';
import { g12z2, g12z3 } from './zones12.ts';

export type Tune = 'rise' | 'fall';
export interface Item {
  text: string;          // câu/từ học sinh đọc; *từ* = từ nhấn mạnh, ‿ = nối âm (chỉ hiển thị)
  ipa?: string;
  vi: string;            // nghĩa tiếng Việt
  tune?: Tune;           // ngữ điệu cuối câu mong đợi
  focus: string[];       // nhóm âm/kỹ năng, dùng để gợi ý "âm cần cải thiện"
}
export interface Level {
  id: string;            // mã Level
  title: string;         // tên nhiệm vụ (tiếng Việt)
  titleEn: string;
  skill: string;         // loại bài luyện
  guide: string;         // hướng dẫn phát âm
  tip: string;           // lời nhắn của bạn đồng hành
  items: Item[];
  boss?: boolean;
}
export interface World {
  grade: 10 | 11 | 12;
  name: string; nameVi: string; goal: string;
  theme: { sea: string; land: string; accent: string; deep: string };
  topics: string[];
  levels: Level[];       // Khu vực 1
  zones: Level[][];      // zones[0] = levels; Khu vực 2, 3...
}

export const ZONES = [
  'Phonetic Starter', 'Word Explorer', 'Sentence Master',
  'Paragraph Challenge', 'Communication Adventure', 'Speaking Champion',
];

/** Plain text a student must read (markers removed). */
export const plain = (t: string) => t.replace(/[*‿]/g, (m) => (m === '‿' ? ' ' : '')).replace(/\s+/g, ' ').trim();

const g10: Level[] = [
  {
    id: 'F1-01', title: 'Nguyên âm ngắn và dài /ɪ/ – /iː/', titleEn: 'Short and long vowels', skill: 'Âm đơn (Sounds)',
    guide: '/ɪ/ ngắn, miệng thả lỏng, gần như "i" ngắn của tiếng Việt. /iː/ dài, kéo môi sang hai bên như khi cười và giữ âm lâu hơn.',
    tip: 'Hãy nói thật chậm cặp "ship – sheep" để nghe rõ độ dài khác nhau nhé!',
    items: [
      { text: 'ship', ipa: '/ʃɪp/', vi: 'con tàu', focus: ['/ɪ/'] },
      { text: 'sheep', ipa: '/ʃiːp/', vi: 'con cừu', focus: ['/iː/'] },
      { text: 'live', ipa: '/lɪv/', vi: 'sống', focus: ['/ɪ/', '/v/ cuối'] },
      { text: 'leave', ipa: '/liːv/', vi: 'rời đi', focus: ['/iː/', '/v/ cuối'] },
      { text: 'feel free', ipa: '/fiːl friː/', vi: 'cứ tự nhiên', focus: ['/iː/'] },
      { text: 'Please sit in this seat.', vi: 'Mời bạn ngồi vào ghế này.', tune: 'fall', focus: ['/ɪ/', '/iː/'] },
    ],
  },
  {
    id: 'F1-02', title: 'Phân biệt /æ/ – /e/', titleEn: 'Bad or bed?', skill: 'Cặp âm dễ nhầm (Minimal pairs)',
    guide: '/æ/ mở miệng rộng, hàm dưới hạ thấp, lưỡi thấp (giữa "a" và "e"). /e/ miệng mở vừa, giống "e" tiếng Việt.',
    tip: 'Đặt tay dưới cằm: nói "bad" thì cằm hạ xuống nhiều hơn "bed".',
    items: [
      { text: 'bad', ipa: '/bæd/', vi: 'tệ', focus: ['/æ/', '/d/ cuối'] },
      { text: 'bed', ipa: '/bed/', vi: 'cái giường', focus: ['/e/', '/d/ cuối'] },
      { text: 'man', ipa: '/mæn/', vi: 'người đàn ông', focus: ['/æ/'] },
      { text: 'men', ipa: '/men/', vi: 'những người đàn ông', focus: ['/e/'] },
      { text: 'family', ipa: '/ˈfæməli/', vi: 'gia đình', focus: ['/æ/', 'trọng âm'] },
      { text: 'My family has a cat and a pet rabbit.', vi: 'Gia đình tôi có một con mèo và một con thỏ cưng.', tune: 'fall', focus: ['/æ/', '/e/'] },
    ],
  },
  {
    id: 'F1-03', title: 'Âm cuối đuôi -ed: /t/ /d/ /ɪd/', titleEn: 'Final sounds: -ed endings', skill: 'Âm cuối (Final sounds)',
    guide: 'Người Việt hay bỏ âm cuối. Sau âm vô thanh (p, k, s, ʃ, tʃ, f) đọc /t/; sau /t/, /d/ đọc /ɪd/; còn lại đọc /d/. Bật nhẹ âm cuối ra thành tiếng.',
    tip: 'Đừng "nuốt" âm cuối! "washed" phải nghe được /t/ nhỏ ở cuối.',
    items: [
      { text: 'washed', ipa: '/wɑːʃt/', vi: 'đã rửa', focus: ['-ed /t/'] },
      { text: 'cleaned', ipa: '/kliːnd/', vi: 'đã dọn dẹp', focus: ['-ed /d/'] },
      { text: 'cooked', ipa: '/kʊkt/', vi: 'đã nấu', focus: ['-ed /t/'] },
      { text: 'decided', ipa: '/dɪˈsaɪdɪd/', vi: 'đã quyết định', focus: ['-ed /ɪd/'] },
      { text: 'helped my mom', ipa: '/helpt maɪ mɑːm/', vi: 'đã giúp mẹ', focus: ['-ed /t/'] },
      { text: 'I cleaned my room and washed the dishes.', vi: 'Tôi đã dọn phòng và rửa bát.', tune: 'fall', focus: ['-ed /t/', '-ed /d/'] },
    ],
  },
  {
    id: 'F1-04', title: 'Âm cuối đuôi -s/-es: /s/ /z/ /ɪz/', titleEn: 'Final sounds: -s endings', skill: 'Âm cuối (Final sounds)',
    guide: 'Sau âm vô thanh (p, t, k, f, θ) đọc /s/; sau s, z, ʃ, tʃ, dʒ đọc /ɪz/; còn lại đọc /z/ (rung cổ họng).',
    tip: 'Đặt tay lên cổ: âm /z/ cuối từ "cleans" sẽ làm cổ rung nhẹ.',
    items: [
      { text: 'cooks', ipa: '/kʊks/', vi: 'nấu ăn', focus: ['-s /s/'] },
      { text: 'cleans', ipa: '/kliːnz/', vi: 'dọn dẹp', focus: ['-s /z/'] },
      { text: 'washes', ipa: '/ˈwɑːʃɪz/', vi: 'giặt, rửa', focus: ['-es /ɪz/'] },
      { text: 'helps', ipa: '/helps/', vi: 'giúp đỡ', focus: ['-s /s/'] },
      { text: 'does the chores', ipa: '/dʌz ðə tʃɔːrz/', vi: 'làm việc nhà', focus: ['-s /z/'] },
      { text: 'She cooks dinner and he washes the clothes.', vi: 'Cô ấy nấu bữa tối còn anh ấy giặt quần áo.', tune: 'fall', focus: ['-s /s/', '-es /ɪz/'] },
    ],
  },
  {
    id: 'F1-05', title: 'Âm /θ/ và /ð/', titleEn: 'The "th" sounds', skill: 'Âm khó (Difficult sounds)',
    guide: 'Đặt đầu lưỡi nhẹ giữa hai hàm răng rồi đẩy hơi ra. /θ/ không rung (think), /ð/ có rung (mother). Không đọc thành "t", "th" hay "đ" tiếng Việt.',
    tip: 'Soi gương nhé: khi nói "think", em phải thấy đầu lưỡi ló ra một chút.',
    items: [
      { text: 'think', ipa: '/θɪŋk/', vi: 'nghĩ', focus: ['/θ/'] },
      { text: 'three', ipa: '/θriː/', vi: 'số ba', focus: ['/θ/'] },
      { text: 'mother', ipa: '/ˈmʌðər/', vi: 'mẹ', focus: ['/ð/'] },
      { text: 'together', ipa: '/təˈɡeðər/', vi: 'cùng nhau', focus: ['/ð/', 'trọng âm'] },
      { text: 'thank you', ipa: '/ˈθæŋk juː/', vi: 'cảm ơn bạn', focus: ['/θ/'] },
      { text: 'My father and mother think together.', vi: 'Bố và mẹ tôi cùng nhau suy nghĩ.', tune: 'fall', focus: ['/θ/', '/ð/'] },
    ],
  },
  {
    id: 'F1-06', title: 'Âm /ʃ/ – /tʃ/ – /dʒ/', titleEn: 'Share, chores, jobs', skill: 'Âm khó (Difficult sounds)',
    guide: '/ʃ/ chu môi, đẩy hơi liên tục ("sh"). /tʃ/ chặn hơi rồi bật ra ("ch" mạnh). /dʒ/ giống /tʃ/ nhưng rung cổ họng.',
    tip: '"share" là hơi chảy đều, còn "chair" là một tiếng bật. Thử so sánh nhé!',
    items: [
      { text: 'share', ipa: '/ʃer/', vi: 'chia sẻ', focus: ['/ʃ/'] },
      { text: 'chores', ipa: '/tʃɔːrz/', vi: 'việc nhà', focus: ['/tʃ/'] },
      { text: 'job', ipa: '/dʒɑːb/', vi: 'công việc', focus: ['/dʒ/'] },
      { text: 'kitchen', ipa: '/ˈkɪtʃən/', vi: 'nhà bếp', focus: ['/tʃ/'] },
      { text: 'change jobs', ipa: '/tʃeɪndʒ dʒɑːbz/', vi: 'đổi việc', focus: ['/tʃ/', '/dʒ/'] },
      { text: 'We share the chores in the kitchen.', vi: 'Chúng tôi chia nhau việc nhà trong bếp.', tune: 'fall', focus: ['/ʃ/', '/tʃ/'] },
    ],
  },
  {
    id: 'F1-07', title: 'Phụ âm ghép đầu từ', titleEn: 'Consonant clusters', skill: 'Âm đầu (Initial sounds)',
    guide: 'Đọc liền các phụ âm, không chèn nguyên âm vào giữa: "street" là /striːt/, không phải "sơ-tơ-rít".',
    tip: 'Nói nhanh và gọn phần đầu từ, giống như cả cụm phụ âm là một tiếng.',
    items: [
      { text: 'street', ipa: '/striːt/', vi: 'đường phố', focus: ['cụm phụ âm'] },
      { text: 'plastic', ipa: '/ˈplæstɪk/', vi: 'nhựa', focus: ['cụm phụ âm'] },
      { text: 'green', ipa: '/ɡriːn/', vi: 'xanh lá', focus: ['cụm phụ âm'] },
      { text: 'protect', ipa: '/prəˈtekt/', vi: 'bảo vệ', focus: ['cụm phụ âm', 'trọng âm'] },
      { text: 'clean streets', ipa: '/kliːn striːts/', vi: 'đường phố sạch', focus: ['cụm phụ âm'] },
      { text: 'Students bring plastic bottles to school.', vi: 'Học sinh mang chai nhựa đến trường.', tune: 'fall', focus: ['cụm phụ âm'] },
    ],
  },
  {
    id: 'F1-08', title: 'Trọng âm từ hai âm tiết', titleEn: 'Word stress: two syllables', skill: 'Trọng âm từ (Word stress)',
    guide: 'Âm tiết có trọng âm đọc to hơn, dài hơn và cao hơn. Đa số danh từ/tính từ 2 âm tiết nhấn âm đầu (MU-sic); nhiều động từ nhấn âm sau (en-JOY).',
    tip: 'Vỗ tay mạnh ở âm tiết được nhấn: MU-sic, per-FORM.',
    items: [
      { text: 'music', ipa: '/ˈmjuːzɪk/', vi: 'âm nhạc', focus: ['trọng âm'] },
      { text: 'concert', ipa: '/ˈkɑːnsərt/', vi: 'buổi hòa nhạc', focus: ['trọng âm'] },
      { text: 'perform', ipa: '/pərˈfɔːrm/', vi: 'biểu diễn', focus: ['trọng âm'] },
      { text: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', vi: 'thưởng thức', focus: ['trọng âm'] },
      { text: 'singer', ipa: '/ˈsɪŋər/', vi: 'ca sĩ', focus: ['trọng âm', '/ŋ/'] },
      { text: 'The singer will perform at the concert.', vi: 'Ca sĩ sẽ biểu diễn tại buổi hòa nhạc.', tune: 'fall', focus: ['trọng âm'] },
    ],
  },
  {
    id: 'F1-09', title: 'Trọng âm từ nhiều âm tiết', titleEn: 'Word stress: longer words', skill: 'Trọng âm từ (Word stress)',
    guide: 'Từ có đuôi -tion, -ic, -ity thường nhấn ngay âm tiết trước đuôi: in-VEN-tion. Âm tiết không nhấn đọc nhẹ, thường thành /ə/.',
    tip: 'Đọc to âm tiết được nhấn, các âm còn lại đọc nhẹ và nhanh.',
    items: [
      { text: 'invention', ipa: '/ɪnˈvenʃən/', vi: 'phát minh', focus: ['trọng âm'] },
      { text: 'community', ipa: '/kəˈmjuːnəti/', vi: 'cộng đồng', focus: ['trọng âm'] },
      { text: 'environment', ipa: '/ɪnˈvaɪrənmənt/', vi: 'môi trường', focus: ['trọng âm'] },
      { text: 'volunteer', ipa: '/ˌvɑːlənˈtɪr/', vi: 'tình nguyện viên', focus: ['trọng âm'] },
      { text: 'equality', ipa: '/iˈkwɑːləti/', vi: 'sự bình đẳng', focus: ['trọng âm'] },
      { text: 'Volunteers help the local community.', vi: 'Tình nguyện viên giúp đỡ cộng đồng địa phương.', tune: 'fall', focus: ['trọng âm'] },
    ],
  },
  {
    id: 'F1-10', boss: true, title: 'Thử thách Boss: Người giữ đảo', titleEn: 'Boss Challenge', skill: 'Tổng hợp (Review)',
    guide: 'Ôn tập toàn bộ Khu vực 1: nguyên âm, âm cuối, âm /θ/ /ð/, cụm phụ âm và trọng âm. Đọc rõ âm cuối, nhấn đúng trọng âm.',
    tip: 'Đây là thử thách cuối khu vực. Đọc chậm, rõ ràng là đủ để chiến thắng!',
    items: [
      { text: 'I think we should protect the environment.', vi: 'Tôi nghĩ chúng ta nên bảo vệ môi trường.', tune: 'fall', focus: ['/θ/', 'trọng âm'] },
      { text: 'My mother cooks and my father cleans.', vi: 'Mẹ tôi nấu ăn còn bố tôi dọn dẹp.', tune: 'fall', focus: ['/ð/', '-s /s/', '-s /z/'] },
      { text: 'Do you enjoy music?', vi: 'Bạn có thích âm nhạc không?', tune: 'rise', focus: ['trọng âm', 'ngữ điệu'] },
      { text: 'We recycled plastic bottles last week.', vi: 'Tuần trước chúng tôi đã tái chế chai nhựa.', tune: 'fall', focus: ['-ed /d/', 'cụm phụ âm'] },
      { text: 'Volunteers make the streets green and clean.', vi: 'Tình nguyện viên làm đường phố xanh và sạch.', tune: 'fall', focus: ['cụm phụ âm', '/iː/'] },
    ],
  },
];

const g11: Level[] = [
  {
    id: 'D1-01', title: 'Phân biệt /v/ – /w/ – /b/', titleEn: 'Very, west, best', skill: 'Âm khó (Difficult sounds)',
    guide: '/v/: răng trên chạm nhẹ môi dưới, rung cổ họng. /w/: chu tròn môi rồi mở ra, răng không chạm môi. /b/: hai môi khép rồi bật.',
    tip: 'Kiểm tra trong gương: nói "very" thì răng trên phải chạm môi dưới.',
    items: [
      { text: 'very', ipa: '/ˈveri/', vi: 'rất', focus: ['/v/'] },
      { text: 'west', ipa: '/west/', vi: 'phía tây', focus: ['/w/', 'cụm phụ âm'] },
      { text: 'vote', ipa: '/voʊt/', vi: 'bỏ phiếu', focus: ['/v/'] },
      { text: 'value', ipa: '/ˈvæljuː/', vi: 'giá trị', focus: ['/v/', 'trọng âm'] },
      { text: 'wise views', ipa: '/waɪz vjuːz/', vi: 'những quan điểm khôn ngoan', focus: ['/w/', '/v/'] },
      { text: 'We visit our village every weekend.', vi: 'Chúng tôi về thăm quê mỗi cuối tuần.', tune: 'fall', focus: ['/v/', '/w/'] },
    ],
  },
  {
    id: 'D1-02', title: 'Phân biệt /l/ – /n/ và /l/ cuối', titleEn: 'Light or night?', skill: 'Cặp âm dễ nhầm (Minimal pairs)',
    guide: '/l/: đầu lưỡi chạm lợi trên, hơi đi ra hai bên lưỡi, không đi qua mũi. /n/: hơi đi qua mũi. /l/ cuối từ (well, health) cần giữ lưỡi chạm lợi, đừng bỏ.',
    tip: 'Bịt mũi khi nói "light": nếu vẫn nói được rõ là em đã đọc đúng /l/.',
    items: [
      { text: 'light', ipa: '/laɪt/', vi: 'ánh sáng', focus: ['/l/'] },
      { text: 'night', ipa: '/naɪt/', vi: 'ban đêm', focus: ['/n/'] },
      { text: 'health', ipa: '/helθ/', vi: 'sức khỏe', focus: ['/l/ cuối', '/θ/'] },
      { text: 'lifestyle', ipa: '/ˈlaɪfstaɪl/', vi: 'lối sống', focus: ['/l/', '/l/ cuối'] },
      { text: 'live well', ipa: '/lɪv wel/', vi: 'sống tốt', focus: ['/l/', '/l/ cuối'] },
      { text: 'A long life needs a healthy lifestyle.', vi: 'Sống lâu cần một lối sống lành mạnh.', tune: 'fall', focus: ['/l/', '/n/'] },
    ],
  },
  {
    id: 'D1-03', title: 'Phân biệt /s/ – /ʃ/', titleEn: 'Sea or she?', skill: 'Cặp âm dễ nhầm (Minimal pairs)',
    guide: '/s/: môi dẹt, đầu lưỡi gần lợi trên, tiếng xì sắc. /ʃ/: chu tròn môi, lưỡi lùi về sau, tiếng "sh" trầm hơn.',
    tip: '"see" cười mỉm, "she" chu môi. Hai khẩu hình rất khác nhau đó!',
    items: [
      { text: 'see', ipa: '/siː/', vi: 'nhìn thấy', focus: ['/s/'] },
      { text: 'she', ipa: '/ʃiː/', vi: 'cô ấy', focus: ['/ʃ/'] },
      { text: 'save', ipa: '/seɪv/', vi: 'tiết kiệm, cứu', focus: ['/s/', '/v/ cuối'] },
      { text: 'shape', ipa: '/ʃeɪp/', vi: 'hình dáng, vóc dáng', focus: ['/ʃ/'] },
      { text: 'fresh salad', ipa: '/freʃ ˈsæləd/', vi: 'món salad tươi', focus: ['/ʃ/', '/s/'] },
      { text: 'She stays in shape by eating fresh food.', vi: 'Cô ấy giữ dáng nhờ ăn đồ tươi.', tune: 'fall', focus: ['/s/', '/ʃ/'] },
    ],
  },
  {
    id: 'D1-04', title: 'Âm /ʒ/ – /dʒ/ – /z/', titleEn: 'Usually, generation, zero', skill: 'Âm khó (Difficult sounds)',
    guide: '/ʒ/ giống /ʃ/ nhưng rung cổ họng (usually). /dʒ/ có tiếng bật (generation). /z/ như /s/ nhưng rung (zero).',
    tip: 'Âm /ʒ/ hiếm gặp: hãy kéo dài nó một chút "u-ʒʒʒ-ually".',
    items: [
      { text: 'usually', ipa: '/ˈjuːʒuəli/', vi: 'thường thường', focus: ['/ʒ/'] },
      { text: 'decision', ipa: '/dɪˈsɪʒən/', vi: 'quyết định', focus: ['/ʒ/', 'trọng âm'] },
      { text: 'generation', ipa: '/ˌdʒenəˈreɪʃən/', vi: 'thế hệ', focus: ['/dʒ/', 'trọng âm'] },
      { text: 'zero waste', ipa: '/ˈzɪroʊ weɪst/', vi: 'không rác thải', focus: ['/z/'] },
      { text: 'a big decision', ipa: '/ə bɪɡ dɪˈsɪʒən/', vi: 'một quyết định lớn', focus: ['/ʒ/'] },
      { text: 'Each generation usually has different values.', vi: 'Mỗi thế hệ thường có những giá trị khác nhau.', tune: 'fall', focus: ['/ʒ/', '/dʒ/'] },
    ],
  },
  {
    id: 'D1-05', title: 'Nguyên âm đôi', titleEn: 'Diphthongs /eɪ/ /aɪ/ /oʊ/ /aʊ/', skill: 'Âm đơn (Sounds)',
    guide: 'Nguyên âm đôi trượt từ âm này sang âm kia trong một nhịp: /eɪ/ (late), /aɪ/ (light), /oʊ/ (go), /aʊ/ (town). Đừng đọc thành một nguyên âm đơn.',
    tip: 'Nói chậm để cảm nhận miệng chuyển động: "t-a-ʊ-n" cho từ town.',
    items: [
      { text: 'late', ipa: '/leɪt/', vi: 'muộn', focus: ['/eɪ/'] },
      { text: 'fine', ipa: '/faɪn/', vi: 'ổn', focus: ['/aɪ/'] },
      { text: 'home', ipa: '/hoʊm/', vi: 'nhà', focus: ['/oʊ/'] },
      { text: 'town', ipa: '/taʊn/', vi: 'thị trấn', focus: ['/aʊ/'] },
      { text: 'go downtown', ipa: '/ɡoʊ ˌdaʊnˈtaʊn/', vi: 'đi vào trung tâm', focus: ['/oʊ/', '/aʊ/'] },
      { text: 'Our town is growing fast.', vi: 'Thị trấn của chúng tôi đang phát triển nhanh.', tune: 'fall', focus: ['/aʊ/', '/oʊ/'] },
    ],
  },
  {
    id: 'D1-06', title: 'Trọng âm từ nhiều âm tiết', titleEn: 'Stress in long words', skill: 'Trọng âm từ (Word stress)',
    guide: 'Đuôi -tion, -sion, -ic, -ity, -ial: nhấn âm tiết ngay trước đuôi (e-du-CA-tion, e-co-NO-mic, op-por-TU-ni-ty).',
    tip: 'Tìm đuôi từ trước, rồi nhấn âm tiết đứng ngay trước nó.',
    items: [
      { text: 'education', ipa: '/ˌedʒʊˈkeɪʃən/', vi: 'giáo dục', focus: ['trọng âm'] },
      { text: 'economic', ipa: '/ˌiːkəˈnɑːmɪk/', vi: 'thuộc kinh tế', focus: ['trọng âm'] },
      { text: 'opportunity', ipa: '/ˌɑːpərˈtuːnəti/', vi: 'cơ hội', focus: ['trọng âm'] },
      { text: 'independent', ipa: '/ˌɪndɪˈpendənt/', vi: 'độc lập', focus: ['trọng âm'] },
      { text: 'traditional', ipa: '/trəˈdɪʃənəl/', vi: 'truyền thống', focus: ['trọng âm'] },
      { text: 'Education gives young people more opportunities.', vi: 'Giáo dục mang lại cho người trẻ nhiều cơ hội hơn.', tune: 'fall', focus: ['trọng âm'] },
    ],
  },
  {
    id: 'D1-07', title: 'Trọng âm câu', titleEn: 'Sentence stress', skill: 'Trọng âm câu (Sentence stress)',
    guide: 'Từ mang nội dung (danh từ, động từ chính, tính từ, trạng từ) được nhấn. Từ chức năng (a, the, of, to, and) đọc nhẹ. Từ in đậm là từ cần nhấn.',
    tip: 'Đọc to các từ in đậm, lướt nhẹ các từ còn lại, câu sẽ có nhịp như bài hát.',
    items: [
      { text: 'My *grandparents* *live* in the *countryside*.', vi: 'Ông bà tôi sống ở nông thôn.', tune: 'fall', focus: ['trọng âm câu'] },
      { text: '*Cities* of the *future* will be *smart*.', vi: 'Các thành phố tương lai sẽ thông minh.', tune: 'fall', focus: ['trọng âm câu'] },
      { text: 'We *need* to *save* *energy* at *home*.', vi: 'Chúng ta cần tiết kiệm năng lượng ở nhà.', tune: 'fall', focus: ['trọng âm câu'] },
      { text: 'I *want* to *study* *abroad*.', vi: 'Tôi muốn đi du học.', tune: 'fall', focus: ['trọng âm câu'] },
      { text: '*Young* people *love* *new* *technology*.', vi: 'Người trẻ yêu thích công nghệ mới.', tune: 'fall', focus: ['trọng âm câu'] },
    ],
  },
  {
    id: 'D1-08', title: 'Nối âm phụ âm – nguyên âm', titleEn: 'Linking sounds', skill: 'Nối âm (Linking)',
    guide: 'Khi từ trước kết thúc bằng phụ âm và từ sau bắt đầu bằng nguyên âm, nối liền chúng: "turn‿it‿off" đọc như "tur-ni-toff". Dấu ‿ chỉ chỗ nối.',
    tip: 'Đọc cả cụm như một từ dài, không ngắt giữa các từ.',
    items: [
      { text: 'turn‿it‿off', ipa: '/tɜːr nɪ tɔːf/', vi: 'tắt nó đi', focus: ['nối âm'] },
      { text: 'look‿after', ipa: '/lʊ kæftər/', vi: 'chăm sóc', focus: ['nối âm'] },
      { text: 'an‿old‿house', ipa: '/ə noʊld haʊs/', vi: 'một ngôi nhà cổ', focus: ['nối âm'] },
      { text: 'pick‿it‿up', ipa: '/pɪ kɪ tʌp/', vi: 'nhặt nó lên', focus: ['nối âm'] },
      { text: 'Global warming‿is‿a big‿issue.', vi: 'Nóng lên toàn cầu là một vấn đề lớn.', tune: 'fall', focus: ['nối âm'] },
      { text: 'Please turn‿off‿all the lights.', vi: 'Hãy tắt hết đèn.', tune: 'fall', focus: ['nối âm'] },
    ],
  },
  {
    id: 'D1-09', title: 'Ngữ điệu câu hỏi và câu kể', titleEn: 'Intonation: questions and statements', skill: 'Ngữ điệu (Intonation)',
    guide: 'Câu hỏi Yes/No thường lên giọng ở cuối (↗). Câu hỏi có từ để hỏi (What, Where, Why…) và câu kể thường xuống giọng ở cuối (↘).',
    tip: 'Nghe mẫu và để ý giọng cuối câu đi lên hay đi xuống nhé.',
    items: [
      { text: 'Do you live in a big city?', vi: 'Bạn có sống ở thành phố lớn không?', tune: 'rise', focus: ['ngữ điệu'] },
      { text: 'Where do you want to study?', vi: 'Bạn muốn học ở đâu?', tune: 'fall', focus: ['ngữ điệu'] },
      { text: 'Is your town getting bigger?', vi: 'Thị trấn của bạn có đang lớn hơn không?', tune: 'rise', focus: ['ngữ điệu'] },
      { text: 'Why do you like this job?', vi: 'Tại sao bạn thích công việc này?', tune: 'fall', focus: ['ngữ điệu'] },
      { text: 'I want to become a doctor.', vi: 'Tôi muốn trở thành bác sĩ.', tune: 'fall', focus: ['ngữ điệu'] },
    ],
  },
  {
    id: 'D1-10', boss: true, title: 'Thử thách Boss: Người gác rừng', titleEn: 'Boss Challenge', skill: 'Tổng hợp (Review)',
    guide: 'Ôn tập Khu vực 1: âm khó, nguyên âm đôi, trọng âm từ và câu, nối âm, ngữ điệu.',
    tip: 'Nhớ nối âm và đổi giọng cuối câu hỏi. Em làm được!',
    items: [
      { text: 'Our *village* is *very* *different* from the *city*.', vi: 'Làng của chúng tôi rất khác thành phố.', tune: 'fall', focus: ['/v/', 'trọng âm câu'] },
      { text: 'Have you ever lived on your own?', vi: 'Bạn đã từng sống tự lập chưa?', tune: 'rise', focus: ['ngữ điệu', 'nối âm'] },
      { text: 'She usually makes her own decisions.', vi: 'Cô ấy thường tự đưa ra quyết định.', tune: 'fall', focus: ['/ʒ/', '/s/'] },
      { text: 'What can we do about global warming?', vi: 'Chúng ta có thể làm gì về nóng lên toàn cầu?', tune: 'fall', focus: ['ngữ điệu', 'nối âm'] },
      { text: 'Good education opens up new opportunities.', vi: 'Giáo dục tốt mở ra những cơ hội mới.', tune: 'fall', focus: ['trọng âm', 'nối âm'] },
    ],
  },
];

const g12: Level[] = [
  {
    id: 'M1-01', title: 'Cụm phụ âm cuối phức', titleEn: 'Complex final clusters', skill: 'Phát âm nâng cao (Advanced sounds)',
    guide: 'Đọc đủ mọi phụ âm cuối: texts /teksts/, months /mʌnθs/, asked /æskt/. Có thể đọc chậm lại ở cuối từ, nhưng không bỏ âm nào.',
    tip: 'Thử đọc "texts" ba lần, mỗi lần nhanh hơn một chút.',
    items: [
      { text: 'texts', ipa: '/teksts/', vi: 'các văn bản', focus: ['cụm phụ âm cuối'] },
      { text: 'months', ipa: '/mʌnθs/', vi: 'các tháng', focus: ['cụm phụ âm cuối', '/θ/'] },
      { text: 'asked', ipa: '/æskt/', vi: 'đã hỏi', focus: ['cụm phụ âm cuối', '-ed /t/'] },
      { text: 'risks', ipa: '/rɪsks/', vi: 'những rủi ro', focus: ['cụm phụ âm cuối'] },
      { text: 'world', ipa: '/wɜːrld/', vi: 'thế giới', focus: ['cụm phụ âm cuối', '/l/ cuối'] },
      { text: 'Experts asked about the risks of new tools.', vi: 'Các chuyên gia đã hỏi về rủi ro của công cụ mới.', tune: 'fall', focus: ['cụm phụ âm cuối'] },
    ],
  },
  {
    id: 'M1-02', title: 'Dạng yếu và âm /ə/', titleEn: 'Weak forms and schwa', skill: 'Nhịp điệu (Rhythm)',
    guide: 'Trong câu, các từ chức năng thường đọc yếu với /ə/: to /tə/, of /əv/, and /ən/, can /kən/, for /fər/. Đọc yếu giúp câu tự nhiên hơn.',
    tip: 'Đừng nhấn mọi từ như nhau. Hãy để "to", "of", "and" thật nhẹ.',
    items: [
      { text: 'a cup of tea', ipa: '/ə ˈkʌp əv ˈtiː/', vi: 'một tách trà', focus: ['dạng yếu'] },
      { text: 'fish and chips', ipa: '/ˈfɪʃ ən ˈtʃɪps/', vi: 'cá và khoai tây chiên', focus: ['dạng yếu'] },
      { text: 'I can swim.', ipa: '/aɪ kən ˈswɪm/', vi: 'Tôi biết bơi.', tune: 'fall', focus: ['dạng yếu'] },
      { text: 'a lot of people', ipa: '/ə ˈlɑːt əv ˈpiːpəl/', vi: 'rất nhiều người', focus: ['dạng yếu'] },
      { text: 'They want to work for a big company.', vi: 'Họ muốn làm việc cho một công ty lớn.', tune: 'fall', focus: ['dạng yếu', 'nhịp điệu'] },
      { text: 'Some of the students can speak three languages.', vi: 'Một số học sinh có thể nói ba ngôn ngữ.', tune: 'fall', focus: ['dạng yếu', '/θ/'] },
    ],
  },
  {
    id: 'M1-03', title: 'Đuôi -ed trong câu dài', titleEn: '-ed endings in context', skill: 'Âm cuối (Final sounds)',
    guide: 'Áp dụng quy tắc /t/ /d/ /ɪd/ trong câu dài và nối âm cuối -ed với nguyên âm phía sau: "worked‿abroad" đọc như "wor-ktə-broad".',
    tip: 'Đọc chậm trước, đảm bảo nghe được đủ các đuôi -ed, rồi tăng tốc.',
    items: [
      { text: 'graduated', ipa: '/ˈɡrædʒueɪtɪd/', vi: 'đã tốt nghiệp', focus: ['-ed /ɪd/'] },
      { text: 'worked abroad', ipa: '/wɜːrkt əˈbrɔːd/', vi: 'đã làm việc ở nước ngoài', focus: ['-ed /t/', 'nối âm'] },
      { text: 'returned home', ipa: '/rɪˈtɜːrnd hoʊm/', vi: 'đã trở về nhà', focus: ['-ed /d/'] },
      { text: 'She graduated, worked abroad and returned home.', vi: 'Cô ấy tốt nghiệp, làm việc ở nước ngoài rồi trở về quê.', tune: 'fall', focus: ['-ed /ɪd/', '-ed /t/', '-ed /d/'] },
      { text: 'He started a small business and helped many people.', vi: 'Anh ấy khởi nghiệp kinh doanh nhỏ và đã giúp nhiều người.', tune: 'fall', focus: ['-ed /ɪd/', '-ed /t/'] },
    ],
  },
  {
    id: 'M1-04', title: 'Trọng âm thay đổi theo từ loại', titleEn: 'Stress shift', skill: 'Trọng âm từ (Word stress)',
    guide: 'Một số từ đổi trọng âm theo từ loại: RE-cord (danh từ) – re-CORD (động từ). Trong họ từ, trọng âm cũng dịch chuyển: PHO-to-graph → pho-TO-gra-phy → pho-to-GRA-phic.',
    tip: 'Cùng mặt chữ nhưng khác trọng âm thì nghĩa cũng khác đó!',
    items: [
      { text: 'a record', ipa: '/ə ˈrekərd/', vi: 'một kỷ lục, bản ghi (danh từ)', focus: ['trọng âm'] },
      { text: 'to record', ipa: '/tə rɪˈkɔːrd/', vi: 'ghi lại (động từ)', focus: ['trọng âm'] },
      { text: 'photography', ipa: '/fəˈtɑːɡrəfi/', vi: 'nhiếp ảnh', focus: ['trọng âm'] },
      { text: 'economy', ipa: '/ɪˈkɑːnəmi/', vi: 'nền kinh tế', focus: ['trọng âm'] },
      { text: 'economic', ipa: '/ˌiːkəˈnɑːmɪk/', vi: 'thuộc kinh tế', focus: ['trọng âm'] },
      { text: 'They record every economic change.', vi: 'Họ ghi lại mọi thay đổi kinh tế.', tune: 'fall', focus: ['trọng âm'] },
    ],
  },
  {
    id: 'M1-05', title: 'Trọng âm từ ghép', titleEn: 'Compound stress', skill: 'Trọng âm từ (Word stress)',
    guide: 'Danh từ ghép thường nhấn phần đầu: WILD-life, NEWS-paper, WORK-place. Cụm tính từ + danh từ thường nhấn phần sau: green LIV-ing, mass ME-dia.',
    tip: 'Hãy để ý: "a GREEN-house" (nhà kính) khác "a green HOUSE" (ngôi nhà màu xanh).',
    items: [
      { text: 'wildlife', ipa: '/ˈwaɪldlaɪf/', vi: 'động vật hoang dã', focus: ['trọng âm'] },
      { text: 'newspaper', ipa: '/ˈnuːzpeɪpər/', vi: 'tờ báo', focus: ['trọng âm'] },
      { text: 'workplace', ipa: '/ˈwɜːrkpleɪs/', vi: 'nơi làm việc', focus: ['trọng âm'] },
      { text: 'mass media', ipa: '/ˌmæs ˈmiːdiə/', vi: 'truyền thông đại chúng', focus: ['trọng âm'] },
      { text: 'green living', ipa: '/ˌɡriːn ˈlɪvɪŋ/', vi: 'lối sống xanh', focus: ['trọng âm', '/ŋ/'] },
      { text: 'Wildlife conservation needs everyone’s help.', vi: 'Bảo tồn động vật hoang dã cần sự giúp đỡ của mọi người.', tune: 'fall', focus: ['trọng âm'] },
    ],
  },
  {
    id: 'M1-06', title: 'Nhịp điệu và trọng âm câu', titleEn: 'Rhythm and sentence stress', skill: 'Nhịp điệu (Rhythm)',
    guide: 'Tiếng Anh có nhịp theo trọng âm: khoảng cách giữa các từ in đậm gần đều nhau, các từ nhẹ ở giữa được đọc nhanh hơn.',
    tip: 'Gõ nhịp đều tay trên bàn, mỗi nhịp rơi vào một từ in đậm.',
    items: [
      { text: '*Cities* are *growing* *quickly*.', vi: 'Các thành phố đang phát triển nhanh.', tune: 'fall', focus: ['nhịp điệu', 'trọng âm câu'] },
      { text: 'The *cities* are *growing* *very* *quickly*.', vi: 'Các thành phố đang phát triển rất nhanh.', tune: 'fall', focus: ['nhịp điệu', 'trọng âm câu'] },
      { text: '*Robots* can *help* us at *work*.', vi: 'Robot có thể giúp chúng ta trong công việc.', tune: 'fall', focus: ['nhịp điệu'] },
      { text: '*Media* *shapes* the *way* we *think*.', vi: 'Truyền thông định hình cách chúng ta suy nghĩ.', tune: 'fall', focus: ['nhịp điệu', '/θ/'] },
      { text: 'A *good* *career* *needs* *lifelong* *learning*.', vi: 'Một sự nghiệp tốt cần học tập suốt đời.', tune: 'fall', focus: ['nhịp điệu'] },
    ],
  },
  {
    id: 'M1-07', title: 'Nối âm nâng cao', titleEn: 'Advanced linking', skill: 'Nối âm (Linking)',
    guide: 'Nguyên âm gặp nguyên âm sẽ chèn âm nối nhẹ: "I‿(j)agree", "go‿(w)out". Hai phụ âm giống nhau chỉ đọc một lần dài hơn: "next‿door" thường mất /t/.',
    tip: 'Đọc cả cụm trong một hơi, không có khoảng lặng giữa các từ.',
    items: [
      { text: 'I‿agree', ipa: '/aɪ jəˈɡriː/', vi: 'Tôi đồng ý', focus: ['nối âm'] },
      { text: 'go‿out', ipa: '/ɡoʊ waʊt/', vi: 'đi ra ngoài', focus: ['nối âm'] },
      { text: 'the‿end', ipa: '/ði jend/', vi: 'phần kết', focus: ['nối âm', '/ð/'] },
      { text: 'next‿door', ipa: '/neks dɔːr/', vi: 'nhà bên cạnh', focus: ['nối âm'] },
      { text: 'I‿agree‿that‿AI‿is‿useful.', vi: 'Tôi đồng ý rằng AI hữu ích.', tune: 'fall', focus: ['nối âm'] },
      { text: 'We often go‿out‿at the end‿of the week.', vi: 'Chúng tôi thường ra ngoài vào cuối tuần.', tune: 'fall', focus: ['nối âm'] },
    ],
  },
  {
    id: 'M1-08', title: 'Ngữ điệu nâng cao', titleEn: 'Choice and tag questions', skill: 'Ngữ điệu (Intonation)',
    guide: 'Câu hỏi lựa chọn: lên giọng ở lựa chọn đầu, xuống giọng ở lựa chọn cuối. Câu hỏi đuôi để xác nhận điều mình chắc chắn: xuống giọng ở đuôi.',
    tip: 'Câu hỏi đuôi xuống giọng nghĩa là "mình chắc rồi, bạn xác nhận giúp nhé".',
    items: [
      { text: 'Would you like tea or coffee?', vi: 'Bạn muốn uống trà hay cà phê?', tune: 'fall', focus: ['ngữ điệu'] },
      { text: 'Is AI a tool or a threat?', vi: 'AI là công cụ hay mối đe dọa?', tune: 'fall', focus: ['ngữ điệu'] },
      { text: 'It’s a great job, isn’t it?', vi: 'Đó là một công việc tuyệt vời, phải không?', tune: 'fall', focus: ['ngữ điệu'] },
      { text: 'Have you chosen your career path?', vi: 'Bạn đã chọn con đường sự nghiệp chưa?', tune: 'rise', focus: ['ngữ điệu'] },
      { text: 'What do you think about online news?', vi: 'Bạn nghĩ gì về tin tức trực tuyến?', tune: 'fall', focus: ['ngữ điệu', '/θ/'] },
    ],
  },
  {
    id: 'M1-09', title: 'Đọc diễn cảm đoạn văn ngắn', titleEn: 'Expressive reading', skill: 'Đọc đoạn văn (Paragraph reading)',
    guide: 'Ngắt nghỉ ở dấu phẩy và dấu chấm, nhấn các từ quan trọng, xuống giọng ở cuối mỗi câu kể. Giữ tốc độ vừa phải, đều đặn.',
    tip: 'Đọc thầm một lần trước khi ghi âm, đánh dấu chỗ cần ngắt nghỉ.',
    items: [
      { text: 'Learning does not stop when we leave school. Today, people can take online courses, read widely and learn new skills at any age.', vi: 'Việc học không dừng lại khi rời ghế nhà trường. Ngày nay, mọi người có thể học trực tuyến, đọc nhiều và học kỹ năng mới ở mọi lứa tuổi.', tune: 'fall', focus: ['ngắt nghỉ', 'nhịp điệu'] },
      { text: 'Green living starts with small habits. We can save water, use less plastic and walk instead of driving.', vi: 'Lối sống xanh bắt đầu từ những thói quen nhỏ. Chúng ta có thể tiết kiệm nước, dùng ít nhựa và đi bộ thay vì lái xe.', tune: 'fall', focus: ['ngắt nghỉ', 'cụm phụ âm'] },
      { text: 'Many young people admire those who never give up. Their life stories teach us that hard work can change our future.', vi: 'Nhiều bạn trẻ ngưỡng mộ những người không bao giờ bỏ cuộc. Câu chuyện của họ dạy ta rằng chăm chỉ có thể thay đổi tương lai.', tune: 'fall', focus: ['ngắt nghỉ', 'ngữ điệu'] },
    ],
  },
  {
    id: 'M1-10', boss: true, title: 'Thử thách Boss: Người canh núi lửa', titleEn: 'Boss Challenge', skill: 'Tổng hợp (Review)',
    guide: 'Ôn tập Khu vực 1: cụm phụ âm cuối, dạng yếu, trọng âm, nối âm, ngữ điệu và đọc diễn cảm.',
    tip: 'Thử thách cuối: đọc tự nhiên, rõ âm cuối và nhớ lên xuống giọng đúng chỗ.',
    items: [
      { text: 'In my opinion, artificial intelligence can help students learn faster.', vi: 'Theo tôi, trí tuệ nhân tạo có thể giúp học sinh học nhanh hơn.', tune: 'fall', focus: ['trọng âm', 'nhịp điệu'] },
      { text: 'Do you agree that the mass media affects young people?', vi: 'Bạn có đồng ý rằng truyền thông đại chúng ảnh hưởng đến giới trẻ không?', tune: 'rise', focus: ['ngữ điệu', 'nối âm'] },
      { text: 'Cities grow fast, so we must plan them carefully.', vi: 'Các thành phố phát triển nhanh nên chúng ta phải quy hoạch cẩn thận.', tune: 'fall', focus: ['cụm phụ âm cuối', 'nhịp điệu'] },
      { text: 'Wildlife is part of our world, isn’t it?', vi: 'Động vật hoang dã là một phần của thế giới chúng ta, phải không?', tune: 'fall', focus: ['ngữ điệu', 'cụm phụ âm cuối'] },
      { text: 'A multicultural world asks us to listen, respect and learn from each other.', vi: 'Một thế giới đa văn hóa đòi hỏi chúng ta lắng nghe, tôn trọng và học hỏi lẫn nhau.', tune: 'fall', focus: ['cụm phụ âm cuối', 'nối âm'] },
    ],
  },
];

export const WORLDS: Record<10 | 11 | 12, World> = {
  10: {
    grade: 10, name: 'Foundation World', nameVi: 'Thế giới Nền tảng', goal: 'Xây nền phát âm và giao tiếp',
    theme: { sea: '#1f8fb5', land: '#f1d79a', accent: '#ff7a3d', deep: '#0b3a52' },
    topics: ['Family life', 'Music', 'Community', 'Inventions', 'Gender equality', 'Environment'],
    levels: g10,
    zones: [g10, g10z2, g10z3],
  },
  11: {
    grade: 11, name: 'Discovery World', nameVi: 'Thế giới Khám phá', goal: 'Nâng cao phát âm, đọc và giao tiếp',
    theme: { sea: '#0f6e6a', land: '#9fcf7a', accent: '#ffb020', deep: '#08302e' },
    topics: ['Healthy life', 'Generation gap', 'Cities of the future', 'Global warming', 'Education options', 'Independence'],
    levels: g11,
    zones: [g11, g11z2, g11z3],
  },
  12: {
    grade: 12, name: 'Master World', nameVi: 'Thế giới Bậc thầy', goal: 'Nói tự nhiên, diễn cảm và thuyết phục',
    theme: { sea: '#7a2f2a', land: '#e9b872', accent: '#ffd23f', deep: '#2c0f0d' },
    topics: ['Life stories', 'Multicultural world', 'Green living', 'Urbanisation', 'Artificial intelligence', 'Lifelong learning'],
    levels: g12,
    zones: [g12, g12z2, g12z3],
  },
};

// Bài kiểm tra đầu vào: đọc từ, cụm từ, câu, đoạn văn ngắn (dùng chung cho cả ba khối).
export interface PlacementPart { title: string; titleEn: string; items: Item[] }
export const PLACEMENT: PlacementPart[] = [
  { title: 'Đọc từ', titleEn: 'Words', items: [
    { text: 'think', ipa: '/θɪŋk/', vi: 'nghĩ', focus: ['/θ/'] },
    { text: 'village', ipa: '/ˈvɪlɪdʒ/', vi: 'ngôi làng', focus: ['/v/', '/dʒ/'] },
    { text: 'environment', ipa: '/ɪnˈvaɪrənmənt/', vi: 'môi trường', focus: ['trọng âm'] },
  ] },
  { title: 'Đọc cụm từ', titleEn: 'Phrases', items: [
    { text: 'washed the dishes', ipa: '/wɑːʃt ðə ˈdɪʃɪz/', vi: 'đã rửa bát', focus: ['-ed /t/', '-es /ɪz/'] },
    { text: 'a healthy lifestyle', ipa: '/ə ˈhelθi ˈlaɪfstaɪl/', vi: 'lối sống lành mạnh', focus: ['/l/ cuối', '/θ/'] },
  ] },
  { title: 'Đọc câu', titleEn: 'Sentences', items: [
    { text: 'My brother usually walks to school.', vi: 'Anh trai tôi thường đi bộ đến trường.', tune: 'fall', focus: ['/ʒ/', '-s /s/', 'cụm phụ âm'] },
    { text: 'Do you want to study abroad?', vi: 'Bạn có muốn đi du học không?', tune: 'rise', focus: ['ngữ điệu', 'cụm phụ âm'] },
  ] },
  { title: 'Đọc đoạn văn ngắn', titleEn: 'Short paragraph', items: [
    { text: 'Our town is changing fast. There are new roads, shops and parks, but we still need more trees and cleaner air.', vi: 'Thị trấn của chúng tôi đang thay đổi nhanh. Có đường, cửa hàng và công viên mới, nhưng chúng tôi vẫn cần thêm cây xanh và không khí sạch hơn.', tune: 'fall', focus: ['ngắt nghỉ', 'cụm phụ âm', '/aʊ/'] },
  ] },
];

/** Tách từ để chấm: giữ dấu câu đi kèm để biết chỗ được phép ngắt nghỉ. */
export function tokenize(t: string): { word: string; shown: string; punct: boolean }[] {
  return plain(t).replace(/[’]/g, "'").split(' ').map((s) => ({ shown: s, word: s.toLowerCase().replace(/[^a-z']/g, ''), punct: /[,.?!;:]$/.test(s) })).filter((w) => w.word);
}
