// Luyện nói theo đề cương kiểm tra cuối kỳ I năm học 2026-2027 (Phần Nói) của Trường THPT Quảng Trị.
// Mỗi khối có 3 nhánh: Phần 1 (giới thiệu bản thân), Phần 2 chủ đề a, Phần 2 chủ đề b.
// Mỗi nhánh gồm các chủ đề nhỏ theo từng câu hỏi gợi ý của đề cương; nói đạt từ 60 điểm mới mở chủ đề sau.
// Câu trả lời mẫu do nhóm phát triển tự biên soạn để học sinh luyện đọc rồi tự trả lời theo ý mình.
import type { Level, Item } from './content';

export type Track = 'p1' | 'a' | 'b' | 'q' | 'k';
export interface Topic extends Level {
  track: Track;
  ask: string;        // câu hỏi trong đề cương để học sinh tự trả lời
  ideas: string[];    // gợi ý ý trả lời (tiếng Việt)
  talkSecs: number;   // thời lượng nên nói khi tự trả lời
  src?: string;       // bám mục nào của đề cương
}
export interface SpeakGrade {
  intro: string;
  tracks: Record<Track, { title: string; titleEn: string; note: string }>;
  topics: Topic[];
}

const s = (text: string, vi: string, focus: string[] = ['trôi chảy'], tune: Item['tune'] = 'fall'): Item => ({ text, vi, focus, tune });
const v = (text: string, vi: string, focus: string[] = ['trọng âm']): Item => ({ text, vi, focus });
const q = (text: string, vi: string, focus: string[] = ['ngữ điệu']): Item => ({ text, vi, focus, tune: 'rise' });

const T = (track: Track, id: string, title: string, titleEn: string, ask: string, ideas: string[], items: Item[], o: { guide?: string; tip?: string; boss?: boolean; talkSecs?: number; src?: string } = {}): Topic => ({
  id, track, title, titleEn, ask, ideas, items, src: o.src,
  skill: o.boss ? 'Nói trọn bài (Full talk)' : 'Luyện nói theo đề cương (Speaking test)',
  guide: o.guide ?? 'Đọc từng câu mẫu thật trôi chảy, ngắt hơi ở dấu phẩy, nhấn vào từ mang nghĩa chính. Sau đó tự trả lời câu hỏi bằng lời của em ở phần "Tự nói".',
  tip: o.tip ?? 'Đọc mẫu cho quen miệng rồi thay bằng thông tin thật của em nhé!',
  boss: o.boss, talkSecs: o.talkSecs ?? (o.boss ? 120 : 45),
});

/* ---------------- Phần 1: giới thiệu bản thân (dùng chung, đổi tuổi theo khối) ---------------- */
type Me = { talent: string; talentVi: string; why: string; whyVi: string; plan: string; planVi: string; uni: string; uniVi: string };
const ME: Record<10 | 11 | 12, Me> = {
  10: { talent: 'drawing', talentVi: 'vẽ', why: 'I love working with children and sharing what I know', whyVi: 'em thích làm việc với trẻ em và chia sẻ những gì mình biết', plan: 'practise speaking English every day', planVi: 'luyện nói tiếng Anh mỗi ngày', uni: 'a university of education', uniVi: 'một trường đại học sư phạm' },
  11: { talent: 'solving maths problems', talentVi: 'giải toán', why: 'I am interested in computers and new technology', whyVi: 'em thích máy tính và công nghệ mới', plan: 'learn to code in my free time', planVi: 'tự học lập trình lúc rảnh', uni: 'a university of technology', uniVi: 'một trường đại học công nghệ' },
  12: { talent: 'biology', talentVi: 'môn Sinh học', why: 'I want to help sick people and take care of my community', whyVi: 'em muốn giúp người bệnh và chăm sóc cộng đồng', plan: 'study hard for the graduation exam', planVi: 'học thật chăm cho kỳ thi tốt nghiệp', uni: 'a medical university', uniVi: 'một trường đại học y' },
};
function part1(g: 10 | 11 | 12, age: string, cls: string, dream: string, dreamVi: string, secs: string): Topic[] {
  const m = ME[g];
  const p = `N${g}-P`;
  return [
    T('p1', `${p}1`, 'Chào hỏi, thông tin, sở thích, ước mơ', 'Name, home, hobbies and dream', 'Can you introduce yourself?',
      ['Chào thầy cô', 'Họ tên, lớp', 'Ngày sinh, tuổi', 'Nơi ở, gia đình', 'Sở thích, sở trường', 'Ước mơ'], [
        s('Good morning, teachers.', 'Em chào thầy cô ạ.', ['/ɡ/', 'ngữ điệu']),
        s(`My name is Minh Anh, and I am in class ${cls}.`, `Em tên là Minh Anh, học lớp ${g}A1.`, ['/m/', 'ngắt nghỉ']),
        s('I was born on the fifteenth of May.', 'Em sinh ngày 15 tháng 5.', ['/θ/', '/b/']),
        s(`I am ${age} years old.`, `Em ${age === 'fifteen' ? '15' : age === 'sixteen' ? '16' : '17'} tuổi.`, ['/s/ cuối', '/z/ cuối']),
        s('I live with my family in Quang Tri.', 'Em sống cùng gia đình ở Quảng Trị.', ['/v/ cuối', '/l/']),
        s('There are four people in my family: my parents, my sister and me.', 'Nhà em có bốn người: bố mẹ, chị gái và em.', ['/ð/', '-s /s/']),
        s('In my free time, I like reading books and playing badminton.', 'Lúc rảnh em thích đọc sách và chơi cầu lông.', ['/ŋ/', '-s /s/']),
        s(`I am good at ${m.talent}, and I am a friendly person.`, `Em giỏi ${m.talentVi} và là người thân thiện.`, ['/ɡ/', 'nối âm']),
        s(`My dream is to become ${dream} in the future.`, `Ước mơ của em là sau này trở thành ${dreamVi}.`, ['/m/', 'trọng âm']),
      ], { src: `Khối ${g}, Phần 1: tên, lớp, ngày sinh, nơi ở, sở thích; thêm sở trường, ước mơ theo yêu cầu`, tip: 'Câu đầu tiên quyết định ấn tượng: chào thầy cô thật tươi và rõ ràng nhé!' }),
    T('p1', `${p}2`, 'Sở thích, môn học, thể thao', 'Hobbies, subjects and sports', 'What do you like doing in your free time?',
      ['Sở thích', 'Môn học yêu thích và lý do', 'Môn thể thao yêu thích', 'Làm gì lúc rảnh, ước mơ'], [
        s('In my free time, I like reading books and listening to music.', 'Lúc rảnh em thích đọc sách và nghe nhạc.', ['/ŋ/', '-s /s/']),
        s('My favourite subject is English because it is useful and interesting.', 'Môn học em thích nhất là tiếng Anh vì nó hữu ích và thú vị.', ['/v/', 'trọng âm']),
        s('My favourite sport is badminton.', 'Môn thể thao em thích nhất là cầu lông.', ['/t/ cuối', 'trọng âm']),
        s('I often play it with my friends after school.', 'Em thường chơi với bạn bè sau giờ học.', ['/z/ cuối', '/l/ cuối']),
        s('At the weekend, I usually help my parents with the housework.', 'Cuối tuần em thường giúp bố mẹ làm việc nhà.', ['/h/', '-s /s/']),
        s(`In the future, I want to become ${dream}.`, `Sau này em muốn trở thành ${dreamVi}.`, ['trọng âm', 'ngắt nghỉ']),
      ], { src: `Khối ${g}, Phần 1: sở thích, môn học yêu thích, môn thể thao yêu thích, thời gian rảnh`, tip: 'Mỗi ý nên thêm một lý do ngắn ("because...") để bài nói dài và hay hơn.' }),
    T('p1', `${p}4`, 'Sở trường và điểm mạnh', 'My talents and strengths', 'What are you good at?',
      ['Em giỏi môn gì, việc gì', 'Ví dụ cho thấy điều đó', 'Tính cách, điểm mạnh', 'Điều em muốn cải thiện'], [
        s(`I am good at ${m.talent}.`, `Em giỏi ${m.talentVi}.`, ['/ɡ/', 'nối âm']),
        s('I won a prize in a school competition last year.', 'Năm ngoái em đạt giải trong một cuộc thi ở trường.', ['/w/', '-ed']),
        s('My friends say that I am hard-working and friendly.', 'Bạn bè nói em chăm chỉ và thân thiện.', ['/h/', '-s /z/']),
        s('I am also good at working in a team.', 'Em cũng làm việc nhóm tốt.', ['/ŋ/', '/t/']),
        s('However, I need to be more confident when I speak English.', 'Tuy nhiên, em cần tự tin hơn khi nói tiếng Anh.', ['ngắt nghỉ', '/f/']),
      ], { src: `Khối ${g}, Phần 1: mục "…" (sở trường), bổ sung theo yêu cầu`, tip: 'Nói sở trường kèm một ví dụ cụ thể (một giải thưởng, một việc em đã làm) thì thầy cô sẽ nhớ hơn.', talkSecs: 30 }),
    T('p1', `${p}5`, 'Ước mơ và dự định tương lai', 'My dream and future plans', 'What do you want to be in the future? Why?',
      ['Ước mơ nghề nghiệp', 'Vì sao em chọn nghề đó', 'Em sẽ học trường nào', 'Bây giờ em đang chuẩn bị gì'], [
        s(`My dream is to become ${dream}.`, `Ước mơ của em là trở thành ${dreamVi}.`, ['/m/', 'trọng âm']),
        s(`I want to do this job because ${m.why}.`, `Em muốn làm nghề này vì ${m.whyVi}.`, ['/ʤ/', 'ngắt nghỉ']),
        s(`After finishing high school, I hope to study at ${m.uni}.`, `Học xong cấp ba, em mong được học ở ${m.uniVi}.`, ['/ʃ/', 'trọng âm']),
        s(`To make my dream come true, I ${m.plan}.`, `Để thực hiện ước mơ, em ${m.planVi}.`, ['/tr/', 'nối âm']),
        s('I know it is not easy, but I will try my best.', 'Em biết không dễ, nhưng em sẽ cố gắng hết sức.', ['ngắt nghỉ', '/st/']),
      ], { src: `Khối ${g}, Phần 1: mục "…" (ước mơ), bổ sung theo yêu cầu`, tip: 'Ước mơ nên có lý do và kế hoạch cụ thể, đó là phần thầy cô hay hỏi thêm.', talkSecs: 30 }),
    T('p1', `${p}3`, 'Giới thiệu trọn vẹn', 'My one-minute introduction', `Introduce yourself in ${secs}.`,
      ['Chào hỏi và nói tên, lớp', 'Ngày sinh, nơi ở', 'Sở thích, môn học, thể thao', 'Sở trường, điểm mạnh', 'Ước mơ, lý do, dự định', 'Cảm ơn thầy cô'], [
        s(`Good morning, teachers. My name is Minh Anh, and I am ${age} years old.`, `Em chào thầy cô. Em tên là Minh Anh, năm nay ${age === 'fifteen' ? '15' : age === 'sixteen' ? '16' : '17'} tuổi.`, ['ngắt nghỉ']),
        s('I was born on the fifteenth of May, and I live with my family in Quang Tri.', 'Em sinh ngày 15 tháng 5 và sống cùng gia đình ở Quảng Trị.', ['/θ/', 'ngắt nghỉ']),
        s('My favourite subject is English, and my favourite sport is badminton.', 'Môn học yêu thích của em là tiếng Anh, môn thể thao yêu thích là cầu lông.', ['trọng âm', 'nối âm']),
        s('In my free time, I read books, listen to music and help my parents at home.', 'Lúc rảnh em đọc sách, nghe nhạc và giúp bố mẹ việc nhà.', ['-s /z/', 'ngắt nghỉ']),
        s(`I am good at ${m.talent}, and my friends say I am hard-working and friendly.`, `Em giỏi ${m.talentVi}, bạn bè nói em chăm chỉ và thân thiện.`, ['/ɡ/', 'ngắt nghỉ']),
        s(`My dream is to become ${dream} because ${m.why}.`, `Ước mơ của em là trở thành ${dreamVi} vì ${m.whyVi}.`, ['trọng âm', 'ngắt nghỉ']),
        s(`So now I ${m.plan}. Thank you for listening.`, `Vì vậy bây giờ em ${m.planVi}. Em cảm ơn thầy cô đã lắng nghe.`, ['/θ/', 'ngữ điệu']),
      ], { src: `Khối ${g}, Phần 1: giới thiệu bản thân trong ${secs}`, boss: true, talkSecs: 60, guide: 'Đây là bài giới thiệu trọn vẹn. Đọc liền mạch từng đoạn, rồi tự nói cả bài bằng thông tin thật của em trong khoảng 1 phút.', tip: 'Thử bấm giờ: nói đủ khoảng 1 phút là đạt yêu cầu phần 1 của đề thi!' }),
  ];
}


/* ---------------- Từ vựng chủ đề (đứng đầu mỗi chủ đề Phần 2) ---------------- */
const vocab = (track: Track, id: string, title: string, titleEn: string, ask: string, ideas: string[], items: Item[], src?: string) =>
  T(track, id, `Từ vựng: ${title}`, titleEn, ask, ideas, items, { src, guide: 'Đọc từng từ, cụm từ cho đúng trọng âm (âm tiết nhấn được đọc to, dài hơn) và bật rõ âm cuối. Thuộc các cụm này thì bài nói sẽ tự nhiên hơn.', tip: 'Thử đặt một câu với mỗi cụm từ ở phần Tự nói nhé!', talkSecs: 30 });

/* ---------------- Kỹ năng nói, gắn với chủ đề Phần 2 của đề cương từng khối ---------------- */
type SkillSet = { src: string; open: [string, string, string, string]; openVi: string; opinion: Item[]; link: Item[]; mean: [string, string]; close: Item[] };
function skills(g: 10 | 11 | 12, k: SkillSet): Topic[] {
  const p = `N${g}-K`, [topic, reason, p1, p2] = k.open;
  return [
    T('k', `${p}1`, 'Mở bài ấn tượng', 'Opening your talk', 'Start your talk about your exam topic.',
      ['Chào thầy cô', 'Nói tên chủ đề trong đề cương', 'Nói trước bài có mấy ý'], [
        s('Good morning, teachers.', 'Em chào thầy cô ạ.', ['/ɡ/', 'ngữ điệu']),
        s(`Today I would like to talk about ${topic}.`, `Hôm nay em xin nói về ${k.openVi}.`, ['ngắt nghỉ', 'trọng âm']),
        s(reason, 'Đây là chủ đề em rất quan tâm.', ['/ð/', 'trọng âm']),
        s(`First, I will talk about ${p1}.`, 'Đầu tiên, em sẽ nói ý thứ nhất.', ['cụm phụ âm', '/l/ cuối']),
        s(`Then, I will talk about ${p2}.`, 'Sau đó, em sẽ nói ý thứ hai.', ['/ð/', '/l/ cuối']),
      ], { src: k.src, tip: 'Mở bài nói đúng tên chủ đề trong đề cương giúp thầy cô theo dõi bài nói của em dễ hơn.', talkSecs: 20 }),
    T('k', `${p}2`, 'Nêu ý kiến của em', 'Giving your opinion', 'What is your opinion about your exam topic?',
      ['In my opinion...', 'I strongly believe that...', 'From my point of view...'], k.opinion, { src: k.src, talkSecs: 25 }),
    T('k', `${p}3`, 'Nối ý và đưa ví dụ', 'Linking ideas and giving examples', 'Give two reasons and one example for your opinion.',
      ['Firstly... In addition...', 'For example...', 'However... That is why...'], k.link, { src: k.src, talkSecs: 30 }),
    T('k', `${p}4`, 'Khi chưa nghe rõ hoặc cần suy nghĩ', 'Asking again and buying time', 'Your teacher asks a question you did not hear clearly. What do you say?',
      ['Xin nhắc lại câu hỏi', 'Xin vài giây suy nghĩ', 'Hỏi lại cho chắc ý'], [
        q('Sorry, could you repeat the question, please?', 'Xin lỗi, thầy cô có thể nhắc lại câu hỏi được không ạ?'),
        s('That is an interesting question.', 'Đó là một câu hỏi thú vị.', ['/ð/', 'trọng âm']),
        s('Let me think for a moment.', 'Cho em suy nghĩ một chút ạ.', ['/θ/', 'cụm phụ âm']),
        q(k.mean[0], k.mean[1]),
        s('Well, I have never thought about it before, but I think it is a good idea.', 'Em chưa từng nghĩ về điều này, nhưng em nghĩ đó là ý hay.', ['/θ/', 'ngắt nghỉ']),
      ], { src: k.src, tip: 'Không nghe rõ thì cứ lịch sự hỏi lại, thầy cô đánh giá cao điều đó hơn là im lặng.', talkSecs: 15 }),
    T('k', `${p}5`, 'Kết bài gọn gàng', 'Closing your talk', 'Finish your talk about your exam topic.',
      ['In conclusion... / To sum up...', 'Nhắc lại ý chính', 'Cảm ơn thầy cô'], k.close, { src: k.src, talkSecs: 15 }),
  ];
}

/* ---------------- Câu hỏi thêm của thầy cô (hỏi nhanh, đáp gọn) ---------------- */
const qa = (id: string, title: string, titleEn: string, ask: string, items: Item[], src: string) =>
  T('q', id, title, titleEn, ask, ['Câu hỏi lấy đúng từ câu hỏi gợi ý của đề cương', 'Trả lời ngắn, có một lý do', 'Nhìn thầy cô và nói tự tin'], items,
    { src, guide: 'Câu hỏi Yes/No lên giọng ở cuối, câu hỏi có từ để hỏi (What, Why, How) xuống giọng. Câu trả lời ngắn gọn, có lý do.', tip: 'Thầy cô thường hỏi thêm một vài câu sau bài nói. Luyện phản xạ ở đây nhé!', talkSecs: 30 });
const wh = (text: string, vi: string): Item => ({ text, vi, focus: ['ngữ điệu'], tune: 'fall' });

/* ---------------- Khối 10 ---------------- */
const g10: Topic[] = [
  ...part1(10, 'fifteen', 'ten a one', 'an English teacher', 'giáo viên tiếng Anh', '1 minute'),
  vocab('a', 'N10-A0', 'Âm nhạc và truyền hình', 'Music and TV shows', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về chương trình em thích'], [
      v('a TV music show or game show', 'chương trình âm nhạc hoặc trò chơi truyền hình'),
      v('the name of the show', 'tên chương trình'),
      v('the aim of the show', 'mục đích của chương trình'),
      v('find talented young singers', 'tìm ra ca sĩ trẻ tài năng'),
      v('watch it every week with my family', 'xem mỗi tuần cùng gia đình'),
      v('entertaining and relaxing', 'giải trí và thư giãn'),
    ], 'Khối 10, Phần 2, chủ đề 1 (Music): tên chương trình, mục đích, xem bao lâu và với ai, vì sao thích'),
  T('a', 'N10-A1', 'Tên chương trình', 'The name of the show', 'What is the name of the show?',
    ['Tên chương trình âm nhạc hoặc trò chơi truyền hình', 'Chiếu trên kênh nào, khi nào', 'Ai là giám khảo hoặc người dẫn'], [
      s('One of my favourite TV music shows is The Voice.', 'Một trong những chương trình âm nhạc em thích nhất là Giọng hát Việt.', ['/v/', '/ɔɪ/']),
      s('It is a singing competition for young people.', 'Đó là một cuộc thi hát dành cho người trẻ.', ['/ŋ/', 'trọng âm']),
      s('It is on television every Saturday evening.', 'Chương trình phát trên truyền hình mỗi tối thứ Bảy.', ['/v/', 'trọng âm']),
      s('The judges are famous singers and musicians.', 'Giám khảo là các ca sĩ và nhạc sĩ nổi tiếng.', ['/dʒ/', '-s /z/']),
      s('The host is funny and friendly.', 'Người dẫn chương trình hài hước và thân thiện.', ['/h/', 'cụm phụ âm']),
    ], { tip: 'Em thích chương trình nào nhất? Nghĩ sẵn tên chương trình thật của em nhé.' }),
  T('a', 'N10-A2', 'Mục đích của chương trình', 'The aim of the show', 'What is the aim of the show?',
    ['Tìm kiếm tài năng', 'Tạo cơ hội cho người trẻ', 'Mang âm nhạc hay đến khán giả'], [
      s('The aim of the show is to find talented young singers.', 'Mục đích của chương trình là tìm ra những ca sĩ trẻ tài năng.', ['/eɪ/', 'trọng âm']),
      s('It gives young people a chance to follow their dreams.', 'Chương trình cho người trẻ cơ hội theo đuổi ước mơ.', ['/tʃ/', '-s /z/']),
      s('It also brings good music to the audience.', 'Nó cũng mang âm nhạc hay đến khán giả.', ['cụm phụ âm', '/z/']),
      s('Many winners have become famous artists.', 'Nhiều người thắng cuộc đã trở thành nghệ sĩ nổi tiếng.', ['-s /s/', 'cụm phụ âm']),
      q('Have you ever watched a music competition?', 'Bạn đã bao giờ xem một cuộc thi âm nhạc chưa?'),
    ]),
  T('a', 'N10-A3', 'Xem bao lâu một lần, xem với ai', 'How often and with whom', 'How often do you watch it? Who do you watch it with?',
    ['Mỗi tuần, mỗi tối...', 'Xem cùng gia đình hay bạn bè', 'Xem trên ti vi hay trên mạng'], [
      s('I watch it every week with my family.', 'Em xem mỗi tuần cùng gia đình.', ['/w/', '/tʃ/']),
      s('We usually watch it together after dinner.', 'Nhà em thường xem cùng nhau sau bữa tối.', ['/ð/', 'nối âm']),
      s('Sometimes I watch it online with my best friends.', 'Thỉnh thoảng em xem trên mạng với các bạn thân.', ['cụm phụ âm', '-s /z/']),
      s('My parents love the old songs on the show.', 'Bố mẹ em thích những bài hát cũ trong chương trình.', ['-s /z/', '/ʌ/']),
      s('We often vote for our favourite singer.', 'Nhà em thường bình chọn cho ca sĩ mình yêu thích.', ['/v/', '/ɔː/']),
    ]),
  T('a', 'N10-A4', 'Vì sao em thích chương trình', 'Why I like it', 'Why do you like it?',
    ['Màn trình diễn hay', 'Thí sinh tài năng, chăm chỉ', 'Giúp thư giãn', 'Học được nhiều về âm nhạc'], [
      s('I like it because the performances are amazing.', 'Em thích vì các tiết mục rất tuyệt vời.', ['trọng âm', '-s /ɪz/']),
      s('The contestants are very talented and hard-working.', 'Các thí sinh rất tài năng và chăm chỉ.', ['-ed /ɪd/', 'cụm phụ âm']),
      s('The show helps me relax after a long day at school.', 'Chương trình giúp em thư giãn sau một ngày dài ở trường.', ['cụm phụ âm', '/ks/']),
      s('I can also learn a lot about music and singing.', 'Em cũng học được nhiều điều về âm nhạc và ca hát.', ['/ŋ/', '/l/ cuối']),
      s('Watching it together brings my family closer.', 'Cùng xem giúp gia đình em gắn bó hơn.', ['/ð/', 'cụm phụ âm']),
    ]),
  T('a', 'N10-A5', 'Nói trọn chủ đề Âm nhạc', 'Full talk: my favourite show', 'Talk about one of your favourite TV music shows or game shows.',
    ['Tên chương trình', 'Mục đích', 'Xem bao lâu một lần, với ai', 'Vì sao thích'], [
      s('Today I would like to talk about my favourite TV music show, The Voice.', 'Hôm nay em xin nói về chương trình âm nhạc em yêu thích, Giọng hát Việt.', ['ngắt nghỉ', 'trọng âm']),
      s('The aim of the show is to find talented singers and give them a chance to follow their dreams.', 'Mục đích là tìm ca sĩ tài năng và cho họ cơ hội theo đuổi ước mơ.', ['ngắt nghỉ', '/tʃ/']),
      s('I watch it every Saturday evening with my family after dinner.', 'Em xem vào mỗi tối thứ Bảy cùng gia đình sau bữa tối.', ['nối âm', '/v/']),
      s('I like it because the performances are amazing and it helps me relax.', 'Em thích vì tiết mục rất hay và giúp em thư giãn.', ['ngắt nghỉ', 'cụm phụ âm']),
      s('That is why it is my favourite show. Thank you for listening.', 'Đó là lý do đây là chương trình em yêu thích nhất. Em cảm ơn thầy cô.', ['/ð/', 'ngữ điệu']),
    ], { boss: true }),
  vocab('b', 'N10-B0', 'Tình nguyện vì cộng đồng', 'Volunteering words', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về hoạt động tình nguyện'], [
      v('volunteer activities', 'hoạt động tình nguyện'),
      v('help the community', 'giúp đỡ cộng đồng'),
      v('do volunteer work', 'làm công việc tình nguyện'),
      v('collect rubbish and give gifts', 'nhặt rác và tặng quà'),
      v('the benefits of volunteering', 'lợi ích của hoạt động tình nguyện'),
      v('learn new skills and make new friends', 'học kỹ năng mới và kết bạn mới'),
    ], 'Khối 10, Phần 2, chủ đề 2 (For a better community): hoạt động tình nguyện, vì sao làm, đã từng làm chưa, lợi ích'),
  T('b', 'N10-B1', 'Các hoạt động tình nguyện', 'Volunteer activities', 'What volunteer activities can people do to help the community?',
    ['Dọn rác, trồng cây', 'Quyên góp sách vở, quần áo', 'Dạy học cho trẻ em vùng khó khăn', 'Giúp người già, người neo đơn'], [
      s('volunteer work', 'công việc tình nguyện', ['trọng âm', '/v/']),
      s('People can clean up the beach and plant trees.', 'Mọi người có thể dọn sạch bãi biển và trồng cây.', ['cụm phụ âm', '/iː/']),
      s('We can donate books and clothes to poor children.', 'Chúng ta có thể quyên góp sách và quần áo cho trẻ em nghèo.', ['-s /s/', '-s /z/']),
      s('Some students teach children in remote areas.', 'Một số học sinh dạy trẻ em ở vùng xa.', ['cụm phụ âm', '/tʃ/']),
      s('Others visit and help old people who live alone.', 'Những người khác đến thăm và giúp người già sống một mình.', ['/v/', 'nối âm']),
    ], { tip: 'Trường em từng tổ chức hoạt động tình nguyện nào? Nhớ lại để kể nhé.' }),
  T('b', 'N10-B2', 'Vì sao mọi người làm tình nguyện', 'Why people volunteer', 'Why do people do volunteer work?',
    ['Giúp người khó khăn', 'Làm cộng đồng tốt đẹp hơn', 'Có thêm trải nghiệm, kết bạn'], [
      s('People do volunteer work to help others in need.', 'Mọi người làm tình nguyện để giúp những người cần giúp đỡ.', ['/d/ cuối', '-s /z/']),
      s('They want to make their community a better place.', 'Họ muốn làm cho cộng đồng tốt đẹp hơn.', ['/ð/', 'trọng âm']),
      s('Some people volunteer to gain new experience.', 'Một số người tình nguyện để có thêm trải nghiệm.', ['trọng âm', '/ɪə/']),
      s('Volunteering is also a good way to make new friends.', 'Tình nguyện cũng là cách tốt để kết bạn mới.', ['/ŋ/', '-s /z/']),
      q('Would you like to join a volunteer club?', 'Bạn có muốn tham gia câu lạc bộ tình nguyện không?'),
    ]),
  T('b', 'N10-B3', 'Em đã từng làm tình nguyện', 'My volunteer experience', 'Have you ever done volunteer work before?',
    ['Làm khi nào, ở đâu, với ai', 'Đã làm những việc gì', 'Cảm xúc của em'], [
      s('Last summer, I joined a volunteer group at my school.', 'Hè năm ngoái em tham gia một nhóm tình nguyện ở trường.', ['-ed /d/', 'cụm phụ âm']),
      s('We collected rubbish along the river.', 'Chúng em nhặt rác dọc bờ sông.', ['-ed /ɪd/', '/r/']),
      s('We also gave gifts to poor children in our village.', 'Chúng em còn tặng quà cho trẻ em nghèo trong làng.', ['-s /s/', '/dʒ/']),
      s('It was hard work, but I felt really happy.', 'Công việc vất vả nhưng em thấy rất vui.', ['/t/ cuối', 'ngắt nghỉ']),
      s('I will join more activities next year.', 'Năm sau em sẽ tham gia nhiều hoạt động hơn.', ['cụm phụ âm', '-s /z/']),
    ]),
  T('b', 'N10-B4', 'Lợi ích của tình nguyện', 'Benefits of volunteering', 'What benefits can you get from volunteer work?',
    ['Học kỹ năng mới', 'Làm việc nhóm, giao tiếp', 'Tự tin, có trách nhiệm', 'Thấy hạnh phúc khi giúp người'], [
      s('Volunteering helps us develop many useful skills.', 'Tình nguyện giúp chúng ta phát triển nhiều kỹ năng hữu ích.', ['cụm phụ âm', 'trọng âm']),
      s('We can learn to work in a team and communicate better.', 'Ta học cách làm việc nhóm và giao tiếp tốt hơn.', ['trọng âm', '/k/ cuối']),
      s('It makes us more confident and responsible.', 'Nó giúp ta tự tin và có trách nhiệm hơn.', ['trọng âm', '/s/']),
      s('We also understand the difficulties of other people.', 'Ta cũng hiểu những khó khăn của người khác.', ['trọng âm', '/ð/']),
      s('Most importantly, we feel happy when we help others.', 'Quan trọng nhất, ta thấy hạnh phúc khi giúp người khác.', ['trọng âm', '/h/']),
    ]),
  T('b', 'N10-B5', 'Nói trọn chủ đề Tình nguyện', 'Full talk: benefits of volunteering', 'Talk about the benefits of volunteering activities.',
    ['Các hoạt động tình nguyện', 'Vì sao mọi người làm tình nguyện', 'Trải nghiệm của em', 'Lợi ích'], [
      s('Today I would like to talk about the benefits of volunteering activities.', 'Hôm nay em xin nói về lợi ích của hoạt động tình nguyện.', ['ngắt nghỉ', 'trọng âm']),
      s('People can clean up the environment, donate clothes or teach poor children.', 'Mọi người có thể làm sạch môi trường, quyên góp quần áo hay dạy trẻ em nghèo.', ['ngắt nghỉ', 'cụm phụ âm']),
      s('Last summer, I joined my school volunteer group and collected rubbish along the river.', 'Hè năm ngoái em tham gia nhóm tình nguyện của trường và nhặt rác dọc bờ sông.', ['-ed /d/', '-ed /ɪd/']),
      s('Volunteering helps us learn new skills and become more confident and responsible.', 'Tình nguyện giúp ta học kỹ năng mới, tự tin và có trách nhiệm hơn.', ['trọng âm', 'cụm phụ âm']),
      s('Most of all, it makes us happy to help others. Thank you for listening.', 'Trên hết, giúp người khác làm ta hạnh phúc. Em cảm ơn thầy cô.', ['ngữ điệu', '/θ/']),
    ], { boss: true }),
  qa('N10-Q1', 'Hỏi nhanh về chương trình em thích', 'Quick questions: my favourite show', 'Answer the teacher\'s quick questions about your favourite show.', [
    wh('What is the name of the show?', 'Chương trình tên là gì?'),
    s('It is called The Voice.', 'Chương trình tên là Giọng hát Việt.', ['/v/', '/ɔɪ/']),
    wh('What is the aim of the show?', 'Mục đích của chương trình là gì?'),
    s('It aims to find talented young singers.', 'Chương trình nhằm tìm ra những ca sĩ trẻ tài năng.', ['/eɪ/', '-s /z/']),
    wh('How often do you watch it? Who do you watch it with?', 'Em xem bao lâu một lần? Em xem với ai?'),
    s('I watch it every week with my family.', 'Em xem mỗi tuần cùng gia đình.', ['/w/', '/tʃ/']),
  ], 'Khối 10, Phần 2, chủ đề 1: câu hỏi gợi ý 1, 2, 3'),
  qa('N10-Q2', 'Hỏi nhanh về tình nguyện', 'Quick questions: volunteering', 'Answer the teacher\'s quick questions about volunteer work.', [
    wh('Why do people do volunteer work?', 'Vì sao mọi người làm tình nguyện?'),
    s('Because they want to help the community.', 'Vì họ muốn giúp đỡ cộng đồng.', ['/k/', '/j/']),
    q('Have you ever done volunteer work before?', 'Em đã từng làm tình nguyện chưa?'),
    s('Yes, I have. Last summer, I collected rubbish along the river.', 'Rồi ạ. Hè năm ngoái em nhặt rác dọc bờ sông.', ['-ed /ɪd/', '/r/']),
    wh('What benefits can you get from volunteer work?', 'Em nhận được lợi ích gì từ công việc tình nguyện?'),
    s('I can learn new skills and make new friends.', 'Em học được kỹ năng mới và có thêm bạn mới.', ['-s /z/', 'cụm phụ âm']),
  ], 'Khối 10, Phần 2, chủ đề 2: câu hỏi gợi ý 2, 3, 4'),
  ...skills(10, {
    src: 'Khối 10, Phần 2: Music và For a better community',
    open: ['my favourite TV music show, The Voice', 'I watch this show every week, so I know it very well.', 'the aim of the show', 'why I like it'],
    openVi: 'chương trình âm nhạc em yêu thích, Giọng hát Việt',
    opinion: [
      s('In my opinion, volunteer work is very important.', 'Theo em, công việc tình nguyện rất quan trọng.', ['trọng âm', '/p/']),
      s('I strongly believe that young people can help the community.', 'Em tin chắc rằng người trẻ có thể giúp đỡ cộng đồng.', ['cụm phụ âm', 'trọng âm']),
      s('From my point of view, every student should do volunteer work.', 'Theo quan điểm của em, học sinh nào cũng nên làm tình nguyện.', ['/v/', '/dʒ/']),
      s('I agree that it is not easy, but it is very useful.', 'Em đồng ý là không dễ, nhưng rất hữu ích.', ['ngắt nghỉ', '/z/']),
    ],
    link: [
      s('Firstly, volunteer work helps people in need.', 'Thứ nhất, công việc tình nguyện giúp những người khó khăn.', ['/f/', '-s /s/']),
      s('In addition, we can learn new skills and make new friends.', 'Ngoài ra, chúng ta học được kỹ năng mới và có thêm bạn mới.', ['/ʃ/', 'nối âm']),
      s('For example, last summer I collected rubbish along the river.', 'Ví dụ, hè năm ngoái em nhặt rác dọc bờ sông.', ['-ed /ɪd/', '/r/']),
      s('However, some students think they are too busy.', 'Tuy nhiên, một số bạn nghĩ mình quá bận.', ['ngắt nghỉ', '/θ/']),
      s('That is why schools should organise more volunteer activities.', 'Vì vậy trường nên tổ chức thêm hoạt động tình nguyện.', ['/ð/', '-s /z/']),
    ],
    mean: ['Do you mean my favourite music show?', 'Ý thầy cô là chương trình âm nhạc em thích ạ?'],
    close: [
      s('In conclusion, volunteer work is good for the community and for us.', 'Tóm lại, công việc tình nguyện tốt cho cộng đồng và cho chính chúng ta.', ['/ʃ/', 'trọng âm']),
      s('To sum up, there are many benefits of volunteering activities.', 'Tóm lại, hoạt động tình nguyện có rất nhiều lợi ích.', ['/ʌ/', '-s /s/']),
      s('I hope more students will join volunteer activities.', 'Em mong sẽ có nhiều bạn tham gia hoạt động tình nguyện hơn.', ['/h/', '/dʒ/']),
      s('That is all for my talk. Thank you for listening.', 'Bài nói của em đến đây là hết. Em cảm ơn thầy cô đã lắng nghe.', ['/θ/', '/ŋ/']),
    ],
  }),
];

/* ---------------- Khối 11 ---------------- */
const g11: Topic[] = [
  ...part1(11, 'sixteen', 'eleven a one', 'a software engineer', 'kỹ sư phần mềm', 'thirty seconds to one minute'),
  vocab('a', 'N11-A0', 'Thành phố tương lai', 'Cities of the future words', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về thành phố lý tưởng'], [
      v('the ideal city of the future', 'thành phố lý tưởng trong tương lai'),
      v('not too big and not too crowded', 'không quá lớn, không quá đông'),
      v('travel by electric buses and trains', 'đi lại bằng xe buýt và tàu điện'),
      v('driverless taxis and flying cars', 'taxi không người lái và ô tô bay'),
      v('smart and eco-friendly buildings', 'tòa nhà thông minh, thân thiện môi trường'),
      v('use AI technologies', 'sử dụng công nghệ AI'),
    ], 'Khối 11, Phần 2a (Cities of the future): thành phố lớn cỡ nào, đi lại thế nào, nhà ở kiểu gì, dùng AI thế nào'),
  T('a', 'N11-A1', 'Thành phố lớn hay nhỏ', 'How big will it be?', 'How big will the ideal city of the future be?',
    ['Không quá lớn', 'Nhiều công viên, cây xanh', 'Ít người ở trung tâm, không đông đúc'], [
      s('In my opinion, the ideal city of the future will not be too big.', 'Theo em, thành phố lý tưởng trong tương lai sẽ không quá lớn.', ['trọng âm', '/tʃ/']),
      s('It will have a lot of parks and green spaces.', 'Nó sẽ có nhiều công viên và không gian xanh.', ['-s /s/', '-s /ɪz/']),
      s('The streets will be wide, clean and quiet.', 'Đường phố sẽ rộng, sạch và yên tĩnh.', ['cụm phụ âm', '/kw/']),
      s('There will not be too many people in the city centre.', 'Trung tâm thành phố sẽ không quá đông người.', ['/ð/', 'trọng âm']),
      q('Would you like to live in a smart city?', 'Bạn có muốn sống ở một thành phố thông minh không?'),
    ], { tip: 'Hãy tưởng tượng thành phố mơ ước của em năm 2050 trông thế nào!' }),
  T('a', 'N11-A2', 'Đi lại bằng phương tiện gì', 'How will people travel?', 'How will people travel?',
    ['Xe buýt điện, tàu điện', 'Ô tô tự lái, ô tô bay', 'Đi bộ, đi xe đạp'], [
      s('People will travel by electric buses and trains.', 'Mọi người sẽ đi lại bằng xe buýt và tàu điện.', ['/tr/', '-s /ɪz/']),
      s('There will be driverless taxis and even flying cars.', 'Sẽ có taxi không người lái và cả ô tô bay.', ['/dr/', '/ŋ/']),
      s('Many people will walk or ride bikes to work.', 'Nhiều người sẽ đi bộ hoặc đạp xe đi làm.', ['-s /s/', '/w/']),
      s('There will be no traffic jams and less air pollution.', 'Sẽ không có tắc đường và ít ô nhiễm không khí hơn.', ['/dʒ/', '/ʃ/']),
      s('Public transport will be fast, cheap and safe.', 'Phương tiện công cộng sẽ nhanh, rẻ và an toàn.', ['cụm phụ âm', '/tʃ/']),
    ]),
  T('a', 'N11-A3', 'Những tòa nhà người dân sẽ ở', 'What kind of buildings?', 'What kind of buildings will people live in?',
    ['Nhà thông minh, thân thiện với môi trường', 'Mái nhà xanh, pin mặt trời', 'Dùng năng lượng tái tạo'], [
      s('People will live in smart and environmentally friendly buildings.', 'Mọi người sẽ sống trong những tòa nhà thông minh và thân thiện với môi trường.', ['trọng âm', 'cụm phụ âm']),
      s('There will be green roofs and solar panels on every building.', 'Mỗi tòa nhà sẽ có mái nhà xanh và tấm pin mặt trời.', ['-s /s/', '-s /z/']),
      s('The buildings will use renewable energy.', 'Các tòa nhà sẽ dùng năng lượng tái tạo.', ['trọng âm', '/dʒ/']),
      s('Smart homes will save electricity and water.', 'Nhà thông minh sẽ tiết kiệm điện và nước.', ['/s/', 'trọng âm']),
      s('Each building will have a garden for the community.', 'Mỗi tòa nhà sẽ có một khu vườn chung cho cộng đồng.', ['/tʃ/', 'trọng âm']),
    ]),
  T('a', 'N11-A4', 'Công nghệ AI trong thành phố', 'Using AI technologies', 'Will people use AI technologies? If yes, how will they use them?',
    ['Có, dùng hằng ngày', 'Robot làm việc nhà', 'AI điều khiển giao thông', 'AI hỗ trợ bác sĩ, học tập'], [
      s('Yes, people will use AI technologies in their daily lives.', 'Có, mọi người sẽ dùng công nghệ AI trong cuộc sống hằng ngày.', ['trọng âm', '-s /z/']),
      s('Smart robots will do the housework for us.', 'Robot thông minh sẽ làm việc nhà giúp chúng ta.', ['/r/', '-s /s/']),
      s('AI will control the traffic lights to reduce traffic jams.', 'AI sẽ điều khiển đèn giao thông để giảm tắc đường.', ['cụm phụ âm', '/dʒ/']),
      s('Doctors will use AI to find diseases early.', 'Bác sĩ sẽ dùng AI để phát hiện bệnh sớm.', ['-s /ɪz/', '/z/']),
      s('Students will learn with AI teachers at home.', 'Học sinh sẽ học cùng giáo viên AI ở nhà.', ['cụm phụ âm', '/tʃ/']),
    ]),
  T('a', 'N11-A5', 'Nói trọn chủ đề Thành phố tương lai', 'Full talk: the ideal city of the future', 'Talk about the ideal city of the future.',
    ['Quy mô thành phố', 'Cách đi lại', 'Nhà ở', 'Ứng dụng AI'], [
      s('Today I would like to talk about my ideal city of the future.', 'Hôm nay em xin nói về thành phố lý tưởng trong tương lai của em.', ['ngắt nghỉ', 'trọng âm']),
      s('It will not be too big, and it will have a lot of parks and green spaces.', 'Nó sẽ không quá lớn và có nhiều công viên, không gian xanh.', ['ngắt nghỉ', '-s /ɪz/']),
      s('People will travel by electric buses, driverless taxis or bikes.', 'Mọi người sẽ đi bằng xe buýt điện, taxi không người lái hoặc xe đạp.', ['cụm phụ âm', '/dr/']),
      s('They will live in smart buildings with solar panels and green roofs.', 'Họ sẽ sống trong tòa nhà thông minh có pin mặt trời và mái nhà xanh.', ['-s /z/', 'nối âm']),
      s('AI will help us control traffic, do housework and find diseases early. Thank you for listening.', 'AI sẽ giúp điều khiển giao thông, làm việc nhà và phát hiện bệnh sớm. Em cảm ơn thầy cô.', ['ngắt nghỉ', 'ngữ điệu']),
    ], { boss: true }),
  vocab('b', 'N11-B0', 'Kỹ năng cho SSEAYP', 'SSEAYP skills words', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về kỹ năng em thấy quan trọng nhất'], [
      v('current issues in ASEAN countries', 'các vấn đề hiện nay ở các nước ASEAN'),
      v('community work experience', 'kinh nghiệm làm việc cộng đồng'),
      v('speaking good English', 'nói tiếng Anh tốt'),
      v('being confident speakers', 'là người nói tự tin'),
      v('teamwork skills', 'kỹ năng làm việc nhóm'),
      v('understanding different cultures', 'hiểu các nền văn hóa khác nhau'),
    ], 'Khối 11, Phần 2b (ASEAN and Viet Nam): đúng 6 ý gợi ý về kỹ năng và kinh nghiệm cho người tham gia SSEAYP'),
  T('b', 'N11-B1', 'Chương trình SSEAYP là gì', 'What is SSEAYP?', 'What do you know about SSEAYP?',
    ['Chương trình Tàu thanh niên Đông Nam Á và Nhật Bản', 'Thanh niên các nước ASEAN và Nhật Bản', 'Cùng đi tàu, giao lưu văn hóa'], [
      s('SSEAYP stands for the Ship for Southeast Asian and Japanese Youth Programme.', 'SSEAYP là Chương trình Tàu thanh niên Đông Nam Á và Nhật Bản.', ['/θ/', 'trọng âm']),
      s('Young people from ASEAN countries and Japan travel together on a ship.', 'Thanh niên các nước ASEAN và Nhật Bản cùng đi trên một con tàu.', ['/dʒ/', '/ʃ/']),
      s('They take part in many cultural and social activities.', 'Họ tham gia nhiều hoạt động văn hóa và xã hội.', ['/tʃ/', '/ʃ/']),
      s('It is a great chance to learn about other countries.', 'Đó là cơ hội tuyệt vời để tìm hiểu các nước khác.', ['/tʃ/', '-s /z/']),
      q('Would you like to join this programme?', 'Bạn có muốn tham gia chương trình này không?'),
    ], { tip: 'Đề cương hỏi hai kỹ năng, kinh nghiệm quan trọng nhất. Các chủ đề sau giúp em chọn và giải thích.' }),
  T('b', 'N11-B2', 'Nói tiếng Anh tốt, tự tin', 'Good English and confidence', 'Why are speaking good English and being a confident speaker important?',
    ['Tiếng Anh là ngôn ngữ chung', 'Chia sẻ ý kiến, kết bạn', 'Tự tin giới thiệu về Việt Nam'], [
      s('I think speaking good English is the most important skill.', 'Em nghĩ nói tiếng Anh tốt là kỹ năng quan trọng nhất.', ['trọng âm', '/ŋ/']),
      s('English is the common language among the participants.', 'Tiếng Anh là ngôn ngữ chung giữa các thành viên.', ['trọng âm', '/ŋɡw/']),
      s('It helps them share ideas and make friends easily.', 'Nó giúp họ chia sẻ ý tưởng và kết bạn dễ dàng.', ['/ʃ/', '-s /z/']),
      s('Confident speakers can present their country well.', 'Người nói tự tin có thể giới thiệu đất nước mình thật tốt.', ['trọng âm', '/z/']),
      s('They can tell the world about the culture of Viet Nam.', 'Họ có thể kể với thế giới về văn hóa Việt Nam.', ['/ð/', '/tʃ/']),
    ]),
  T('b', 'N11-B3', 'Làm việc nhóm, hiểu các nền văn hóa', 'Teamwork and cultures', 'Why are teamwork skills and understanding different cultures important?',
    ['Sống, làm việc cùng nhau nhiều tuần', 'Tôn trọng khác biệt văn hóa', 'Tránh hiểu lầm'], [
      s('Teamwork skills are also very important.', 'Kỹ năng làm việc nhóm cũng rất quan trọng.', ['cụm phụ âm', 'trọng âm']),
      s('The participants live and work together for many weeks.', 'Các thành viên sống và làm việc cùng nhau nhiều tuần.', ['-s /s/', '/ð/']),
      s('Understanding different cultures helps them respect each other.', 'Hiểu các nền văn hóa khác nhau giúp họ tôn trọng lẫn nhau.', ['trọng âm', '/tʃ/']),
      s('It also helps them avoid misunderstandings.', 'Nó cũng giúp họ tránh hiểu lầm.', ['trọng âm', '-s /z/']),
      s('Good teamwork makes every activity more successful.', 'Làm việc nhóm tốt giúp mọi hoạt động thành công hơn.', ['cụm phụ âm', 'trọng âm']),
    ]),
  T('b', 'N11-B4', 'Hiểu vấn đề ASEAN, kinh nghiệm cộng đồng', 'ASEAN issues and community work', 'Why are understanding ASEAN issues and community work experience useful?',
    ['Hiểu vấn đề hiện nay của các nước ASEAN', 'Có kinh nghiệm làm việc cộng đồng', 'Đóng góp ý tưởng thiết thực'], [
      s('Participants should understand the current issues in ASEAN countries.', 'Thành viên nên hiểu các vấn đề hiện nay của các nước ASEAN.', ['trọng âm', '/ʃ/']),
      s('For example, they can discuss climate change and poverty.', 'Ví dụ, họ có thể thảo luận về biến đổi khí hậu và nghèo đói.', ['cụm phụ âm', '/dʒ/']),
      s('Community work experience is useful too.', 'Kinh nghiệm làm việc cộng đồng cũng hữu ích.', ['trọng âm', '/ɪə/']),
      s('It shows that they care about other people.', 'Nó cho thấy họ quan tâm đến người khác.', ['/ʃ/', '/ð/']),
      s('They can share practical ideas to help their communities.', 'Họ có thể chia sẻ ý tưởng thiết thực giúp cộng đồng mình.', ['/ʃ/', '-s /z/']),
    ]),
  T('b', 'N11-B5', 'Nói trọn chủ đề Hai kỹ năng hàng đầu', 'Full talk: top two skills for SSEAYP', 'Talk about the top two skills and experience for SSEAYP participants.',
    ['Giới thiệu chương trình', 'Kỹ năng thứ nhất và lý do', 'Kỹ năng thứ hai và lý do', 'Kết luận'], [
      s('Today I would like to talk about the top two skills for SSEAYP participants.', 'Hôm nay em xin nói về hai kỹ năng hàng đầu cho thành viên SSEAYP.', ['ngắt nghỉ', 'trọng âm']),
      s('In this programme, young people from ASEAN countries and Japan travel together on a ship.', 'Trong chương trình này, thanh niên ASEAN và Nhật Bản cùng đi trên một con tàu.', ['ngắt nghỉ', '/ʃ/']),
      s('First, speaking good English is important because it is their common language.', 'Thứ nhất, nói tiếng Anh tốt rất quan trọng vì đó là ngôn ngữ chung.', ['ngắt nghỉ', 'trọng âm']),
      s('Second, teamwork skills help them live and work well with people from different cultures.', 'Thứ hai, kỹ năng làm việc nhóm giúp họ sống và làm việc tốt với người từ nhiều nền văn hóa.', ['ngắt nghỉ', 'cụm phụ âm']),
      s('With these two skills, they will have a wonderful journey. Thank you for listening.', 'Với hai kỹ năng này, họ sẽ có một chuyến đi tuyệt vời. Em cảm ơn thầy cô.', ['/ð/', 'ngữ điệu']),
    ], { boss: true }),
  qa('N11-Q1', 'Hỏi nhanh về thành phố tương lai', 'Quick questions: the ideal city', 'Answer the teacher\'s quick questions about the ideal city of the future.', [
    wh('How big will it be?', 'Thành phố sẽ lớn cỡ nào?'),
    s('It will not be too big, and it will have a lot of parks.', 'Thành phố sẽ không quá lớn và có nhiều công viên.', ['/b/', '-s /s/']),
    wh('How will people travel?', 'Mọi người sẽ đi lại thế nào?'),
    s('People will travel by electric buses and trains.', 'Mọi người sẽ đi lại bằng xe buýt và tàu điện.', ['/tr/', '-s /ɪz/']),
    q('Will people use AI technologies?', 'Mọi người có dùng công nghệ AI không?'),
    s('Yes, they will. AI will control the traffic and help people at home.', 'Có ạ. AI sẽ điều khiển giao thông và giúp mọi người ở nhà.', ['/tr/', 'ngắt nghỉ']),
  ], 'Khối 11, Phần 2a: câu hỏi gợi ý 1, 2, 4'),
  qa('N11-Q2', 'Hỏi nhanh về SSEAYP', 'Quick questions: SSEAYP', 'Answer the teacher\'s quick questions about SSEAYP skills.', [
    wh('What is SSEAYP?', 'SSEAYP là gì?'),
    s('It is a programme for young people from ASEAN countries and Japan.', 'Đó là chương trình dành cho thanh niên các nước ASEAN và Nhật Bản.', ['/dʒ/', '-s /z/']),
    wh('What are the top two skills for SSEAYP participants?', 'Hai kỹ năng quan trọng nhất với người tham gia SSEAYP là gì?'),
    s('I think they are speaking good English and having teamwork skills.', 'Em nghĩ đó là nói tiếng Anh tốt và có kỹ năng làm việc nhóm.', ['/ŋ/', '-s /s/']),
    wh('Why is understanding different cultures important?', 'Vì sao hiểu các nền văn hóa khác nhau lại quan trọng?'),
    s('Because participants live and work together on the ship.', 'Vì người tham gia sống và làm việc cùng nhau trên tàu.', ['/ʃ/', '-s /s/']),
  ], 'Khối 11, Phần 2b: các ý speaking good English, teamwork skills, understanding different cultures'),
  ...skills(11, {
    src: 'Khối 11, Phần 2: Cities of the future và ASEAN and Viet Nam',
    open: ['the ideal city of the future', 'I often think about what my city will look like in the future.', 'how people will travel', 'how people will use AI technologies'],
    openVi: 'thành phố lý tưởng trong tương lai',
    opinion: [
      s('In my opinion, speaking good English is the most important skill for SSEAYP.', 'Theo em, nói tiếng Anh tốt là kỹ năng quan trọng nhất cho SSEAYP.', ['trọng âm', '/ŋ/']),
      s('I strongly believe that teamwork skills are also very important.', 'Em tin chắc rằng kỹ năng làm việc nhóm cũng rất quan trọng.', ['cụm phụ âm', '-s /z/']),
      s('From my point of view, participants should understand different cultures.', 'Theo quan điểm của em, người tham gia nên hiểu các nền văn hóa khác nhau.', ['/v/', '/tʃ/']),
      s('I agree that being a confident speaker is not easy, but it is possible.', 'Em đồng ý là trở thành người nói tự tin không dễ, nhưng làm được.', ['ngắt nghỉ', '/f/']),
    ],
    link: [
      s('Firstly, people will travel by electric buses and trains.', 'Thứ nhất, mọi người sẽ đi lại bằng xe buýt và tàu điện.', ['/tr/', '-s /ɪz/']),
      s('In addition, they will live in smart and eco-friendly buildings.', 'Ngoài ra, họ sẽ sống trong tòa nhà thông minh, thân thiện môi trường.', ['/l/', '-s /z/']),
      s('For example, smart homes will use solar energy.', 'Ví dụ, nhà thông minh sẽ dùng năng lượng mặt trời.', ['/z/', '/dʒ/']),
      s('However, the city may become very crowded.', 'Tuy nhiên, thành phố có thể trở nên rất đông đúc.', ['ngắt nghỉ', '/kr/']),
      s('That is why we need good public transport.', 'Vì vậy chúng ta cần giao thông công cộng tốt.', ['/ð/', 'cụm phụ âm']),
    ],
    mean: ['Do you mean the city of the future?', 'Ý thầy cô là thành phố tương lai ạ?'],
    close: [
      s('In conclusion, the ideal city of the future will be smart and green.', 'Tóm lại, thành phố lý tưởng trong tương lai sẽ thông minh và xanh.', ['/ʃ/', 'trọng âm']),
      s('To sum up, AI technologies will make city life easier.', 'Tóm lại, công nghệ AI sẽ làm cuộc sống thành phố dễ dàng hơn.', ['/ʌ/', '-s /z/']),
      s('I hope I can live in a city like that one day.', 'Em mong một ngày nào đó được sống ở thành phố như vậy.', ['/h/', '/l/']),
      s('That is all for my talk. Thank you for listening.', 'Bài nói của em đến đây là hết. Em cảm ơn thầy cô đã lắng nghe.', ['/θ/', '/ŋ/']),
    ],
  }),
];

/* ---------------- Khối 12 ---------------- */
const g12: Topic[] = [
  ...part1(12, 'seventeen', 'twelve a one', 'a doctor', 'bác sĩ', '1 minute'),
  vocab('a', 'N12-A0', 'Sống xanh', 'Green living words', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về thói quen xanh của em'], [
      v('a green lifestyle', 'lối sống xanh'),
      v('save electricity and water', 'tiết kiệm điện và nước'),
      v('reduce, reuse and recycle waste', 'giảm thiểu, tái sử dụng, tái chế rác thải'),
      v('green activities at school', 'hoạt động xanh ở trường'),
      v('in my neighbourhood', 'ở khu phố em'),
      v('benefit people and the environment', 'có lợi cho con người và môi trường'),
    ], 'Khối 12, Phần 2a (Green living): từ khóa của 5 câu hỏi gợi ý'),
  T('a', 'N12-A1', 'Lối sống xanh là gì', 'What does a green lifestyle mean?', 'What does a green lifestyle mean to you?',
    ['Sống hài hòa với thiên nhiên', 'Bảo vệ môi trường hằng ngày', 'Tiết kiệm tài nguyên'], [
      s('To me, a green lifestyle means living in harmony with nature.', 'Với em, lối sống xanh là sống hài hòa với thiên nhiên.', ['trọng âm', '/tʃ/']),
      s('It means we protect the environment in our daily lives.', 'Nghĩa là chúng ta bảo vệ môi trường trong cuộc sống hằng ngày.', ['trọng âm', '-s /z/']),
      s('We try to save energy and natural resources.', 'Chúng ta cố gắng tiết kiệm năng lượng và tài nguyên thiên nhiên.', ['/dʒ/', '-s /ɪz/']),
      s('We also produce less waste and pollution.', 'Chúng ta cũng thải ra ít rác và ô nhiễm hơn.', ['/s/ cuối', '/ʃ/']),
      s('Small actions can make a big difference.', 'Những hành động nhỏ có thể tạo nên khác biệt lớn.', ['cụm phụ âm', 'trọng âm']),
    ], { tip: 'Ở nhà em đã làm được những việc "xanh" nào? Ghi nhớ để kể ở các chủ đề sau.' }),
  T('a', 'N12-A2', 'Tiết kiệm điện và nước ở nhà', 'Saving electricity and water', 'What do you do at home to save electricity and water?',
    ['Tắt đèn, rút phích cắm', 'Tắm nhanh, khóa vòi nước', 'Dùng thiết bị tiết kiệm điện'], [
      s('I always turn off the lights when I leave a room.', 'Em luôn tắt đèn khi ra khỏi phòng.', ['-s /s/', '/v/ cuối']),
      s('I unplug electrical devices when I am not using them.', 'Em rút phích cắm thiết bị điện khi không dùng.', ['-s /ɪz/', 'cụm phụ âm']),
      s('I take short showers to save water.', 'Em tắm nhanh để tiết kiệm nước.', ['/ʃ/', '-s /z/']),
      s('I turn off the tap while I am brushing my teeth.', 'Em khóa vòi nước khi đánh răng.', ['/θ/', '/ʃ/']),
      s('My family uses energy saving light bulbs.', 'Gia đình em dùng bóng đèn tiết kiệm điện.', ['-s /z/', '/dʒ/']),
    ]),
  T('a', 'N12-A3', 'Giảm thiểu, tái sử dụng, tái chế', 'Reduce, reuse and recycle', 'How do you reduce, reuse and recycle waste?',
    ['Mang chai nước, túi vải', 'Tái sử dụng giấy, hộp nhựa', 'Phân loại rác để tái chế'], [
      s('I bring my own bottle and shopping bag.', 'Em mang chai nước và túi đi chợ của riêng mình.', ['/ŋ/', '/ɡ/ cuối']),
      s('I say no to plastic straws and single use cups.', 'Em nói không với ống hút nhựa và cốc dùng một lần.', ['cụm phụ âm', '-s /s/']),
      s('I reuse old paper and plastic boxes.', 'Em tái sử dụng giấy cũ và hộp nhựa.', ['/z/', '-s /ɪz/']),
      s('We sort our rubbish into different bins for recycling.', 'Nhà em phân loại rác vào các thùng khác nhau để tái chế.', ['-s /z/', 'trọng âm']),
      s('Old clothes are given to people in need.', 'Quần áo cũ được tặng cho người cần.', ['/ð/', '-s /z/']),
    ]),
  T('a', 'N12-A4', 'Hoạt động xanh ở trường, nơi em sống', 'Green activities around me', 'What green activities are there at your school or in your neighbourhood?',
    ['Ngày dọn vệ sinh, trồng cây', 'Thu gom giấy vụn, chai nhựa', 'Câu lạc bộ môi trường'], [
      s('My school has a cleanup day every month.', 'Trường em có ngày dọn vệ sinh hằng tháng.', ['/θ/', 'cụm phụ âm']),
      s('Students plant trees and collect waste around the school.', 'Học sinh trồng cây và thu gom rác quanh trường.', ['cụm phụ âm', '/st/']),
      s('Our green club collects old paper and plastic bottles.', 'Câu lạc bộ xanh của trường thu gom giấy cũ và chai nhựa.', ['-s /s/', '-s /z/']),
      s('In my neighbourhood, people keep the streets clean and green.', 'Ở khu phố em, mọi người giữ đường phố sạch và xanh.', ['/b/', 'cụm phụ âm']),
      s('Every spring, we join a tree planting festival.', 'Mỗi mùa xuân, chúng em tham gia Tết trồng cây.', ['/spr/', '/ŋ/']),
    ]),
  T('a', 'N12-A5', 'Lợi ích của lối sống xanh', 'Benefits of a greener lifestyle', 'How does a greener lifestyle benefit people and the environment?',
    ['Không khí, nước sạch hơn', 'Tiết kiệm tiền', 'Sống khỏe hơn', 'Giảm biến đổi khí hậu'], [
      s('A greener lifestyle makes the air and water cleaner.', 'Lối sống xanh giúp không khí và nước sạch hơn.', ['trọng âm', '/ɡr/']),
      s('Families can save money on electricity and water bills.', 'Các gia đình tiết kiệm được tiền điện, nước.', ['-s /z/', 'trọng âm']),
      s('People become healthier and happier.', 'Mọi người khỏe mạnh và vui vẻ hơn.', ['/θ/', '/h/']),
      s('It also helps reduce climate change.', 'Nó cũng giúp giảm biến đổi khí hậu.', ['/tʃ/', '/dʒ/']),
      s('Our children will have a better planet to live on.', 'Con cháu chúng ta sẽ có một hành tinh tốt đẹp hơn để sống.', ['/tʃ/', '/v/']),
    ]),
  T('a', 'N12-A6', 'Nói trọn chủ đề Sống xanh', 'Full talk: my green habits', 'Talk about green habits and activities you often do to promote a greener lifestyle.',
    ['Lối sống xanh là gì', 'Tiết kiệm điện, nước', 'Giảm thiểu, tái sử dụng, tái chế', 'Hoạt động xanh ở trường, khu phố', 'Lợi ích'], [
      s('Today I would like to talk about my green habits.', 'Hôm nay em xin nói về những thói quen xanh của em.', ['ngắt nghỉ', '-s /s/']),
      s('To me, a green lifestyle means living in harmony with nature.', 'Với em, lối sống xanh là sống hài hòa với thiên nhiên.', ['trọng âm', 'ngắt nghỉ']),
      s('At home, I turn off the lights, unplug devices and take short showers.', 'Ở nhà, em tắt đèn, rút phích cắm và tắm nhanh.', ['ngắt nghỉ', '-s /ɪz/']),
      s('I bring my own bottle, reuse old paper and sort rubbish for recycling.', 'Em mang chai nước riêng, tái sử dụng giấy cũ và phân loại rác để tái chế.', ['ngắt nghỉ', 'trọng âm']),
      s('A greener lifestyle keeps us healthy and protects our planet. Thank you for listening.', 'Lối sống xanh giúp ta khỏe mạnh và bảo vệ hành tinh. Em cảm ơn thầy cô.', ['ngữ điệu', 'cụm phụ âm']),
    ], { boss: true }),
  vocab('b', 'N12-B0', 'Đô thị hóa', 'Urbanisation words', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về quê em'], [
      v('urbanisation in my home town', 'đô thị hóa ở quê em'),
      v('a village, a small town, or a big city', 'làng, thị trấn hay thành phố lớn'),
      v('changed over the past ten years', 'thay đổi trong mười năm qua'),
      v('good for the local people', 'tốt cho người dân địa phương'),
      v('bad for the local people', 'không tốt cho người dân địa phương'),
      v('the local government', 'chính quyền địa phương'),
    ], 'Khối 12, Phần 2b (Urbanisation): từ khóa của 5 câu hỏi gợi ý'),
  T('b', 'N12-B1', 'Em sống ở làng, thị trấn hay thành phố', 'Where I live', 'Do you live in a village, a small town, or a big city?',
    ['Nơi em sống', 'Đặc điểm: yên bình, đông vui...', 'Điều em thích ở đó'], [
      s('I live in a small town in Quang Tri province.', 'Em sống ở một thị trấn nhỏ thuộc tỉnh Quảng Trị.', ['/v/ cuối', 'cụm phụ âm']),
      s('It is quiet and peaceful.', 'Nơi đây yên tĩnh và thanh bình.', ['/kw/', '/f/']),
      s('The people here are friendly and hard-working.', 'Người dân ở đây thân thiện và chăm chỉ.', ['cụm phụ âm', '/h/']),
      s('There is a beautiful river near my house.', 'Gần nhà em có một dòng sông đẹp.', ['/ð/', '/v/']),
      q('Do you prefer living in a town or a city?', 'Bạn thích sống ở thị trấn hay thành phố hơn?'),
    ], { tip: 'Thay "small town" bằng nơi em sống thật: a village, a small town hay a big city.' }),
  T('b', 'N12-B2', 'Quê em thay đổi thế nào', 'How my home town has changed', 'How has your home town changed over the past ten years?',
    ['Đường sá, nhà cửa mới', 'Nhiều cửa hàng, siêu thị', 'Dân số tăng'], [
      s('Over the past ten years, my home town has changed a lot.', 'Mười năm qua, quê em đã thay đổi rất nhiều.', ['/tʃ/', '-ed /d/']),
      s('Many new roads and buildings have been built.', 'Nhiều con đường và tòa nhà mới đã được xây.', ['-s /z/', '/lt/']),
      s('There are more shops, supermarkets and cafes now.', 'Bây giờ có nhiều cửa hàng, siêu thị và quán cà phê hơn.', ['-s /s/', '-s /z/']),
      s('More people have moved here to live and work.', 'Nhiều người đã chuyển đến đây sống và làm việc.', ['-ed /d/', '/v/']),
      s('The town is becoming busier every year.', 'Thị trấn ngày càng nhộn nhịp hơn.', ['/z/', 'trọng âm']),
    ]),
  T('b', 'N12-B3', 'Những thay đổi tốt', 'Good changes', 'Which of the changes are good for the local people?',
    ['Việc làm, thu nhập cao hơn', 'Trường học, bệnh viện hiện đại', 'Đi lại thuận tiện'], [
      s('People have better jobs and higher incomes.', 'Người dân có việc làm tốt hơn và thu nhập cao hơn.', ['-s /z/', 'trọng âm']),
      s('Children can study in modern schools.', 'Trẻ em được học ở những ngôi trường hiện đại.', ['/tʃ/', '-s /z/']),
      s('Hospitals and health services have improved.', 'Bệnh viện và dịch vụ y tế đã tốt hơn.', ['/θ/', '-ed /d/']),
      s('Travelling is easier with new roads and bridges.', 'Đi lại dễ dàng hơn nhờ đường và cầu mới.', ['-s /ɪz/', '/dʒ/']),
      s('Life is more convenient than before.', 'Cuộc sống tiện lợi hơn trước.', ['trọng âm', '/v/']),
    ]),
  T('b', 'N12-B4', 'Những thay đổi chưa tốt', 'Bad changes', 'Which of the changes are bad for the local people?',
    ['Giao thông đông, ồn ào', 'Không khí ô nhiễm hơn', 'Mất cây xanh', 'Giá nhà tăng'], [
      s('However, there is more traffic and noise.', 'Tuy nhiên, giao thông đông hơn và ồn ào hơn.', ['/z/', 'ngắt nghỉ']),
      s('The air is more polluted than before.', 'Không khí ô nhiễm hơn trước.', ['-ed /ɪd/', '/ð/']),
      s('Some green areas have disappeared.', 'Một số khu vực cây xanh đã biến mất.', ['-ed /d/', 'trọng âm']),
      s('House prices have gone up quickly.', 'Giá nhà tăng nhanh.', ['-s /ɪz/', '/kw/']),
      s('Some old traditions are slowly being forgotten.', 'Một số truyền thống xưa đang dần bị lãng quên.', ['/ʃ/', 'trọng âm']),
    ]),
  T('b', 'N12-B5', 'Chính quyền địa phương đã làm gì', 'What the local government has done', 'What has the local government done to make your home town a better place to live in?',
    ['Xây công viên, trồng cây', 'Cải thiện giao thông công cộng, đèn đường', 'Khuyến khích giữ vệ sinh'], [
      s('The local government has built new parks and planted more trees.', 'Chính quyền địa phương đã xây công viên mới và trồng thêm cây.', ['-ed /ɪd/', '-s /s/']),
      s('They have improved public transport and street lights.', 'Họ đã cải thiện giao thông công cộng và đèn đường.', ['-ed /d/', 'cụm phụ âm']),
      s('They have also widened many roads.', 'Họ cũng đã mở rộng nhiều con đường.', ['-ed /d/', '-s /z/']),
      s('They encourage people to keep the streets clean.', 'Họ khuyến khích người dân giữ đường phố sạch sẽ.', ['/dʒ/', 'cụm phụ âm']),
      s('I hope my home town will become greener and smarter.', 'Em mong quê em sẽ ngày càng xanh hơn và thông minh hơn.', ['/h/', 'trọng âm']),
    ]),
  T('b', 'N12-B6', 'Nói trọn chủ đề Đô thị hóa', 'Full talk: urbanisation in my home town', 'Talk about urbanisation in your home town.',
    ['Nơi em sống', 'Thay đổi trong mười năm', 'Thay đổi tốt', 'Thay đổi chưa tốt', 'Chính quyền đã làm gì'], [
      s('Today I would like to talk about urbanisation in my home town.', 'Hôm nay em xin nói về đô thị hóa ở quê em.', ['trọng âm', 'ngắt nghỉ']),
      s('I live in a small town, and over the past ten years it has changed a lot.', 'Em sống ở một thị trấn nhỏ, mười năm qua nơi đây đã thay đổi nhiều.', ['ngắt nghỉ', '-ed /d/']),
      s('People have better jobs, modern schools and good hospitals.', 'Người dân có việc làm tốt hơn, trường học hiện đại và bệnh viện tốt.', ['-s /z/', 'ngắt nghỉ']),
      s('However, there is more traffic, noise and air pollution.', 'Tuy nhiên, giao thông, tiếng ồn và ô nhiễm không khí tăng lên.', ['ngắt nghỉ', '/ʃ/']),
      s('The local government has built new parks and improved public transport. Thank you for listening.', 'Chính quyền đã xây công viên mới và cải thiện giao thông công cộng. Em cảm ơn thầy cô.', ['-ed /d/', 'ngữ điệu']),
    ], { boss: true }),
  qa('N12-Q1', 'Hỏi nhanh về sống xanh', 'Quick questions: green living', 'Answer the teacher\'s quick questions about green living.', [
    wh('What does a green lifestyle mean to you?', 'Lối sống xanh có nghĩa là gì với em?'),
    s('It means living in a way that protects the environment.', 'Đó là sống theo cách bảo vệ môi trường.', ['/v/', 'trọng âm']),
    wh('How do you reduce, reuse and recycle waste?', 'Em giảm thiểu, tái sử dụng, tái chế rác thải thế nào?'),
    s('I bring my own bag and bottle, and I sort my rubbish.', 'Em mang túi và bình nước riêng, và phân loại rác.', ['/b/', '/ɔː/']),
    wh('How does a greener lifestyle benefit people and the environment?', 'Lối sống xanh hơn có lợi gì cho con người và môi trường?'),
    s('It keeps the air clean and helps us save money.', 'Nó giữ không khí trong lành và giúp tiết kiệm tiền.', ['/kl/', '/s/']),
  ], 'Khối 12, Phần 2a: câu hỏi gợi ý 1, 3, 5'),
  qa('N12-Q2', 'Hỏi nhanh về đô thị hóa', 'Quick questions: urbanisation', 'Answer the teacher\'s quick questions about your home town.', [
    wh('Do you live in a village, a small town, or a big city?', 'Em sống ở làng, thị trấn hay thành phố lớn?'),
    s('I live in a small town in Quang Tri province.', 'Em sống ở một thị trấn nhỏ thuộc tỉnh Quảng Trị.', ['/v/ cuối', 'cụm phụ âm']),
    wh('How has your home town changed over the past ten years?', 'Quê em đã thay đổi thế nào trong mười năm qua?'),
    s('There are more roads, shops and factories now.', 'Bây giờ có nhiều đường sá, cửa hàng và nhà máy hơn.', ['-s /z/', '/ð/']),
    wh('What has the local government done to make it a better place?', 'Chính quyền địa phương đã làm gì để nơi đó tốt hơn?'),
    s('They have built new parks, schools and a hospital.', 'Họ đã xây công viên, trường học và một bệnh viện mới.', ['-s /s/', '/b/']),
  ], 'Khối 12, Phần 2b: câu hỏi gợi ý 1, 2, 5'),
  ...skills(12, {
    src: 'Khối 12, Phần 2: Green living và Urbanisation',
    open: ['green habits and activities I often do to promote a greener lifestyle', 'I try to live a green lifestyle every day.', 'how I save electricity and water', 'how a greener lifestyle benefits people and the environment'],
    openVi: 'những thói quen và hoạt động xanh em thường làm',
    opinion: [
      s('In my opinion, urbanisation brings many good changes to my home town.', 'Theo em, đô thị hóa mang lại nhiều thay đổi tốt cho quê em.', ['trọng âm', '/tʃ/']),
      s('I strongly believe that the local people have better jobs now.', 'Em tin chắc rằng người dân địa phương giờ có việc làm tốt hơn.', ['cụm phụ âm', '/dʒ/']),
      s('From my point of view, traffic is the biggest problem.', 'Theo quan điểm của em, giao thông là vấn đề lớn nhất.', ['/v/', '/tr/']),
      s('I agree that the town is more crowded, but life is more convenient.', 'Em đồng ý là thị trấn đông đúc hơn, nhưng cuộc sống tiện lợi hơn.', ['ngắt nghỉ', '/kr/']),
    ],
    link: [
      s('Firstly, I turn off the lights when I leave a room.', 'Thứ nhất, em tắt đèn khi ra khỏi phòng.', ['/f/', '-s /s/']),
      s('In addition, I take short showers to save water.', 'Ngoài ra, em tắm nhanh để tiết kiệm nước.', ['/ʃ/', '-s /z/']),
      s('For example, I reuse plastic bottles as flower pots.', 'Ví dụ, em dùng lại chai nhựa làm chậu hoa.', ['/z/', '-s /s/']),
      s('However, some people still use a lot of plastic bags.', 'Tuy nhiên, nhiều người vẫn dùng rất nhiều túi nilon.', ['ngắt nghỉ', '-s /z/']),
      s('That is why we should all change our habits.', 'Vì vậy tất cả chúng ta nên thay đổi thói quen.', ['/ð/', '/tʃ/']),
    ],
    mean: ['Do you mean my home town?', 'Ý thầy cô là quê của em ạ?'],
    close: [
      s('In conclusion, a greener lifestyle benefits people and the environment.', 'Tóm lại, lối sống xanh hơn có lợi cho con người và môi trường.', ['/ʃ/', 'trọng âm']),
      s('To sum up, small green habits can make a big difference.', 'Tóm lại, những thói quen xanh nhỏ có thể tạo ra khác biệt lớn.', ['/ʌ/', '-s /z/']),
      s('I hope everyone will live a greener life.', 'Em mong mọi người đều sống xanh hơn.', ['/h/', '/v/']),
      s('That is all for my talk. Thank you for listening.', 'Bài nói của em đến đây là hết. Em cảm ơn thầy cô đã lắng nghe.', ['/θ/', '/ŋ/']),
    ],
  }),
];

/* Gắn mục đề cương cho các chủ đề Phần 2 lấy thẳng từ câu hỏi gợi ý */
for (const [g, list] of [[10, g10], [11, g11], [12, g12]] as const)
  for (const t of list) if (!t.src && (t.track === 'a' || t.track === 'b'))
    t.src = `Khối ${g}, Phần 2${t.track}: ${t.boss ? 'đề bài' : 'câu hỏi gợi ý'} "${t.ask}"`;

export const SPEAKING: Record<10 | 11 | 12, SpeakGrade> = {
  10: {
    intro: 'Theo đề cương kiểm tra cuối kỳ I Tiếng Anh 10, năm học 2026-2027.',
    tracks: {
      p1: { title: 'Phần 1: Giới thiệu bản thân', titleEn: 'Introduce yourself', note: 'Tên, ngày sinh, sở thích, môn học, thể thao, nơi ở, thời gian rảnh.' },
      a: { title: 'Phần 2, chủ đề 1: Music', titleEn: 'A favourite TV music show or game show', note: 'Tên chương trình, mục đích, xem bao lâu một lần và với ai, vì sao thích.' },
      b: { title: 'Phần 2, chủ đề 2: For a better community', titleEn: 'Benefits of volunteering activities', note: 'Hoạt động tình nguyện, lý do, trải nghiệm của em, lợi ích.' },
      q: { title: 'Câu hỏi thêm của thầy cô', titleEn: 'Quick questions and answers', note: 'Câu hỏi lấy đúng từ câu hỏi gợi ý của đề cương, hỏi nhanh và đáp gọn như lúc thầy cô hỏi thêm.' },
      k: { title: 'Kỹ năng nói dùng chung', titleEn: 'Useful speaking skills', note: 'Mở bài, nêu ý kiến, nối ý, xin nhắc lại câu hỏi, kết bài, viết theo đúng hai chủ đề Phần 2 của đề cương.' },
    },
    topics: g10,
  },
  11: {
    intro: 'Theo đề cương kiểm tra cuối kỳ I Tiếng Anh 11, năm học 2026-2027.',
    tracks: {
      p1: { title: 'Phần 1: Giới thiệu bản thân', titleEn: 'Introduce yourself (30 seconds to 1 minute)', note: 'Tên, ngày sinh, sở thích, môn học, thể thao, nơi ở, thời gian rảnh.' },
      a: { title: 'Phần 2, chủ đề 1: Cities of the future', titleEn: 'The ideal city of the future', note: 'Quy mô, cách đi lại, nhà ở, ứng dụng AI.' },
      b: { title: 'Phần 2, chủ đề 2: ASEAN and Viet Nam', titleEn: 'Top two skills and experience for SSEAYP participants', note: 'Tiếng Anh, tự tin, làm việc nhóm, hiểu văn hóa, vấn đề ASEAN, kinh nghiệm cộng đồng.' },
      q: { title: 'Câu hỏi thêm của thầy cô', titleEn: 'Quick questions and answers', note: 'Câu hỏi lấy đúng từ câu hỏi gợi ý của đề cương, hỏi nhanh và đáp gọn như lúc thầy cô hỏi thêm.' },
      k: { title: 'Kỹ năng nói dùng chung', titleEn: 'Useful speaking skills', note: 'Mở bài, nêu ý kiến, nối ý, xin nhắc lại câu hỏi, kết bài, viết theo đúng hai chủ đề Phần 2 của đề cương.' },
    },
    topics: g11,
  },
  12: {
    intro: 'Theo đề cương kiểm tra cuối kỳ I Tiếng Anh 12, năm học 2026-2027.',
    tracks: {
      p1: { title: 'Phần 1: Giới thiệu bản thân', titleEn: 'Introduce yourself (1 minute)', note: 'Tên, ngày sinh, sở thích, môn học, thể thao, nơi ở, thời gian rảnh.' },
      a: { title: 'Phần 2, chủ đề 1: Green living', titleEn: 'Green habits and activities', note: 'Lối sống xanh, tiết kiệm điện nước, 3R, hoạt động xanh, lợi ích.' },
      b: { title: 'Phần 2, chủ đề 2: Urbanisation', titleEn: 'Urbanisation in your home town', note: 'Nơi em sống, thay đổi, mặt tốt, mặt chưa tốt, chính quyền đã làm gì.' },
      q: { title: 'Câu hỏi thêm của thầy cô', titleEn: 'Quick questions and answers', note: 'Câu hỏi lấy đúng từ câu hỏi gợi ý của đề cương, hỏi nhanh và đáp gọn như lúc thầy cô hỏi thêm.' },
      k: { title: 'Kỹ năng nói dùng chung', titleEn: 'Useful speaking skills', note: 'Mở bài, nêu ý kiến, nối ý, xin nhắc lại câu hỏi, kết bài, viết theo đúng hai chủ đề Phần 2 của đề cương.' },
    },
    topics: g12,
  },
};
export const ALL_TOPICS: Topic[] = [...g10, ...g11, ...g12];
