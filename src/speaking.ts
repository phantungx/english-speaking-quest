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
}
export interface SpeakGrade {
  intro: string;
  tracks: Record<Track, { title: string; titleEn: string; note: string }>;
  topics: Topic[];
}

const s = (text: string, vi: string, focus: string[] = ['trôi chảy'], tune: Item['tune'] = 'fall'): Item => ({ text, vi, focus, tune });
const v = (text: string, vi: string, focus: string[] = ['trọng âm']): Item => ({ text, vi, focus });
const q = (text: string, vi: string, focus: string[] = ['ngữ điệu']): Item => ({ text, vi, focus, tune: 'rise' });

const T = (track: Track, id: string, title: string, titleEn: string, ask: string, ideas: string[], items: Item[], o: { guide?: string; tip?: string; boss?: boolean; talkSecs?: number } = {}): Topic => ({
  id, track, title, titleEn, ask, ideas, items,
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
      ], { tip: 'Câu đầu tiên quyết định ấn tượng: chào thầy cô thật tươi và rõ ràng nhé!' }),
    T('p1', `${p}2`, 'Sở thích, môn học, thể thao', 'Hobbies, subjects and sports', 'What do you like doing in your free time?',
      ['Sở thích', 'Môn học yêu thích và lý do', 'Môn thể thao yêu thích', 'Làm gì lúc rảnh, ước mơ'], [
        s('In my free time, I like reading books and listening to music.', 'Lúc rảnh em thích đọc sách và nghe nhạc.', ['/ŋ/', '-s /s/']),
        s('My favourite subject is English because it is useful and interesting.', 'Môn học em thích nhất là tiếng Anh vì nó hữu ích và thú vị.', ['/v/', 'trọng âm']),
        s('My favourite sport is badminton.', 'Môn thể thao em thích nhất là cầu lông.', ['/t/ cuối', 'trọng âm']),
        s('I often play it with my friends after school.', 'Em thường chơi với bạn bè sau giờ học.', ['/z/ cuối', '/l/ cuối']),
        s('At the weekend, I usually help my parents with the housework.', 'Cuối tuần em thường giúp bố mẹ làm việc nhà.', ['/h/', '-s /s/']),
        s(`In the future, I want to become ${dream}.`, `Sau này em muốn trở thành ${dreamVi}.`, ['trọng âm', 'ngắt nghỉ']),
      ], { tip: 'Mỗi ý nên thêm một lý do ngắn ("because...") để bài nói dài và hay hơn.' }),
    T('p1', `${p}4`, 'Sở trường và điểm mạnh', 'My talents and strengths', 'What are you good at?',
      ['Em giỏi môn gì, việc gì', 'Ví dụ cho thấy điều đó', 'Tính cách, điểm mạnh', 'Điều em muốn cải thiện'], [
        s(`I am good at ${m.talent}.`, `Em giỏi ${m.talentVi}.`, ['/ɡ/', 'nối âm']),
        s('I won a prize in a school competition last year.', 'Năm ngoái em đạt giải trong một cuộc thi ở trường.', ['/w/', '-ed']),
        s('My friends say that I am hard-working and friendly.', 'Bạn bè nói em chăm chỉ và thân thiện.', ['/h/', '-s /z/']),
        s('I am also good at working in a team.', 'Em cũng làm việc nhóm tốt.', ['/ŋ/', '/t/']),
        s('However, I need to be more confident when I speak English.', 'Tuy nhiên, em cần tự tin hơn khi nói tiếng Anh.', ['ngắt nghỉ', '/f/']),
      ], { tip: 'Nói sở trường kèm một ví dụ cụ thể (một giải thưởng, một việc em đã làm) thì thầy cô sẽ nhớ hơn.', talkSecs: 30 }),
    T('p1', `${p}5`, 'Ước mơ và dự định tương lai', 'My dream and future plans', 'What do you want to be in the future? Why?',
      ['Ước mơ nghề nghiệp', 'Vì sao em chọn nghề đó', 'Em sẽ học trường nào', 'Bây giờ em đang chuẩn bị gì'], [
        s(`My dream is to become ${dream}.`, `Ước mơ của em là trở thành ${dreamVi}.`, ['/m/', 'trọng âm']),
        s(`I want to do this job because ${m.why}.`, `Em muốn làm nghề này vì ${m.whyVi}.`, ['/ʤ/', 'ngắt nghỉ']),
        s(`After finishing high school, I hope to study at ${m.uni}.`, `Học xong cấp ba, em mong được học ở ${m.uniVi}.`, ['/ʃ/', 'trọng âm']),
        s(`To make my dream come true, I ${m.plan}.`, `Để thực hiện ước mơ, em ${m.planVi}.`, ['/tr/', 'nối âm']),
        s('I know it is not easy, but I will try my best.', 'Em biết không dễ, nhưng em sẽ cố gắng hết sức.', ['ngắt nghỉ', '/st/']),
      ], { tip: 'Ước mơ nên có lý do và kế hoạch cụ thể, đó là phần thầy cô hay hỏi thêm.', talkSecs: 30 }),
    T('p1', `${p}3`, 'Giới thiệu trọn vẹn', 'My one-minute introduction', `Introduce yourself in ${secs}.`,
      ['Chào hỏi và nói tên, lớp', 'Ngày sinh, nơi ở', 'Sở thích, môn học, thể thao', 'Sở trường, điểm mạnh', 'Ước mơ, lý do, dự định', 'Cảm ơn thầy cô'], [
        s(`Good morning, teachers. My name is Minh Anh, and I am ${age} years old.`, `Em chào thầy cô. Em tên là Minh Anh, năm nay ${age === 'fifteen' ? '15' : age === 'sixteen' ? '16' : '17'} tuổi.`, ['ngắt nghỉ']),
        s('I was born on the fifteenth of May, and I live with my family in Quang Tri.', 'Em sinh ngày 15 tháng 5 và sống cùng gia đình ở Quảng Trị.', ['/θ/', 'ngắt nghỉ']),
        s('My favourite subject is English, and my favourite sport is badminton.', 'Môn học yêu thích của em là tiếng Anh, môn thể thao yêu thích là cầu lông.', ['trọng âm', 'nối âm']),
        s('In my free time, I read books, listen to music and help my parents at home.', 'Lúc rảnh em đọc sách, nghe nhạc và giúp bố mẹ việc nhà.', ['-s /z/', 'ngắt nghỉ']),
        s(`I am good at ${m.talent}, and my friends say I am hard-working and friendly.`, `Em giỏi ${m.talentVi}, bạn bè nói em chăm chỉ và thân thiện.`, ['/ɡ/', 'ngắt nghỉ']),
        s(`My dream is to become ${dream} because ${m.why}.`, `Ước mơ của em là trở thành ${dreamVi} vì ${m.whyVi}.`, ['trọng âm', 'ngắt nghỉ']),
        s(`So now I ${m.plan}. Thank you for listening.`, `Vì vậy bây giờ em ${m.planVi}. Em cảm ơn thầy cô đã lắng nghe.`, ['/θ/', 'ngữ điệu']),
      ], { boss: true, talkSecs: 60, guide: 'Đây là bài giới thiệu trọn vẹn. Đọc liền mạch từng đoạn, rồi tự nói cả bài bằng thông tin thật của em trong khoảng 1 phút.', tip: 'Thử bấm giờ: nói đủ khoảng 1 phút là đạt yêu cầu phần 1 của đề thi!' }),
  ];
}


/* ---------------- Từ vựng chủ đề (đứng đầu mỗi chủ đề Phần 2) ---------------- */
const vocab = (track: Track, id: string, title: string, titleEn: string, ask: string, ideas: string[], items: Item[]) =>
  T(track, id, `Từ vựng: ${title}`, titleEn, ask, ideas, items, { guide: 'Đọc từng từ, cụm từ cho đúng trọng âm (âm tiết nhấn được đọc to, dài hơn) và bật rõ âm cuối. Thuộc các cụm này thì bài nói sẽ tự nhiên hơn.', tip: 'Thử đặt một câu với mỗi cụm từ ở phần Tự nói nhé!', talkSecs: 30 });

/* ---------------- Kỹ năng nói dùng chung cho mọi chủ đề ---------------- */
function skills(g: 10 | 11 | 12, topic: string, point1: string, point2: string): Topic[] {
  const p = `N${g}-K`;
  return [
    T('k', `${p}1`, 'Mở bài ấn tượng', 'Opening your talk', 'Start your talk about your exam topic.',
      ['Chào thầy cô', 'Nói tên chủ đề', 'Nói trước bài có mấy ý'], [
        s(`Today I would like to talk about ${topic}.`, `Hôm nay em xin nói về ${topic === 'green living' ? 'lối sống xanh' : 'chủ đề của em'}.`, ['ngắt nghỉ', 'trọng âm']),
        s('This topic is very interesting to me.', 'Chủ đề này rất thú vị với em.', ['/ð/', 'trọng âm']),
        s('There are two main points in my talk.', 'Bài nói của em có hai ý chính.', ['/ð/', 'cụm phụ âm']),
        s(`First, I will talk about ${point1}.`, 'Đầu tiên, em sẽ nói về ý thứ nhất.', ['cụm phụ âm', '/l/ cuối']),
        s(`Then, I will talk about ${point2}.`, 'Sau đó, em sẽ nói về ý thứ hai.', ['/ð/', '/l/ cuối']),
      ], { tip: 'Mở bài rõ ràng giúp thầy cô theo dõi bài nói của em dễ hơn.', talkSecs: 20 }),
    T('k', `${p}2`, 'Nêu ý kiến của em', 'Giving your opinion', 'What is your opinion about your exam topic?',
      ['In my opinion...', 'I believe that...', 'From my point of view...'], [
        s('In my opinion, this is a very important topic.', 'Theo em, đây là một chủ đề rất quan trọng.', ['trọng âm', '/p/']),
        s('I strongly believe that young people can make a difference.', 'Em tin chắc rằng người trẻ có thể tạo ra sự khác biệt.', ['cụm phụ âm', 'trọng âm']),
        s('From my point of view, everyone should take action.', 'Theo quan điểm của em, mọi người nên hành động.', ['/v/', '/ʃ/']),
        s('I agree that it is not easy, but it is possible.', 'Em đồng ý là không dễ, nhưng có thể làm được.', ['ngắt nghỉ', '/z/']),
        s('I am not completely sure, but I think so.', 'Em không hoàn toàn chắc, nhưng em nghĩ là vậy.', ['/θ/', 'ngữ điệu']),
      ], { talkSecs: 20 }),
    T('k', `${p}3`, 'Nối ý và đưa ví dụ', 'Linking ideas and giving examples', 'Give two reasons and one example for your opinion.',
      ['Firstly... Secondly...', 'In addition...', 'For example...', 'However... That is why...'], [
        s('Firstly, it is good for our health.', 'Thứ nhất, nó tốt cho sức khỏe của chúng ta.', ['/f/', '/θ/']),
        s('In addition, it helps us save money.', 'Ngoài ra, nó giúp chúng ta tiết kiệm tiền.', ['/ʃ/', 'nối âm']),
        s('For example, my family saves a lot every month.', 'Ví dụ, gia đình em tiết kiệm được nhiều mỗi tháng.', ['-s /z/', '/θ/']),
        s('However, some people do not care about it.', 'Tuy nhiên, một số người không quan tâm đến điều đó.', ['ngắt nghỉ', '/k/']),
        s('That is why we need to work together.', 'Đó là lý do chúng ta cần chung tay.', ['/ð/', '/w/']),
      ], { talkSecs: 30 }),
    T('k', `${p}4`, 'Khi chưa nghe rõ hoặc cần suy nghĩ', 'Asking again and buying time', 'Your teacher asks a question you did not hear clearly. What do you say?',
      ['Xin nhắc lại câu hỏi', 'Xin vài giây suy nghĩ', 'Hỏi lại cho chắc ý'], [
        q('Sorry, could you repeat the question, please?', 'Xin lỗi, thầy cô có thể nhắc lại câu hỏi được không ạ?'),
        s('That is an interesting question.', 'Đó là một câu hỏi thú vị.', ['/ð/', 'trọng âm']),
        s('Let me think for a moment.', 'Cho em suy nghĩ một chút ạ.', ['/θ/', 'cụm phụ âm']),
        q('Do you mean my home town?', 'Ý thầy cô là quê của em ạ?'),
        s('Well, I have never thought about it before, but I think it is a good idea.', 'Em chưa từng nghĩ về điều này, nhưng em nghĩ đó là ý hay.', ['/θ/', 'ngắt nghỉ']),
      ], { tip: 'Không nghe rõ thì cứ lịch sự hỏi lại, thầy cô đánh giá cao điều đó hơn là im lặng.', talkSecs: 15 }),
    T('k', `${p}5`, 'Kết bài gọn gàng', 'Closing your talk', 'Finish your talk about your exam topic.',
      ['In conclusion... / To sum up...', 'Nhắc lại ý chính', 'Cảm ơn thầy cô'], [
        s('In conclusion, I think it is very useful for everyone.', 'Tóm lại, em nghĩ điều này rất có ích cho mọi người.', ['/ʃ/', 'trọng âm']),
        s('To sum up, there are many benefits.', 'Tóm lại, có rất nhiều lợi ích.', ['/ʌ/', '-s /s/']),
        s('I hope we can all do something small every day.', 'Em mong mỗi chúng ta đều làm một việc nhỏ mỗi ngày.', ['/h/', 'nối âm']),
        s('That is all for my talk.', 'Bài nói của em đến đây là hết.', ['/ð/', '/ɔː/']),
        s('Thank you for listening.', 'Em cảm ơn thầy cô đã lắng nghe.', ['/θ/', '/ŋ/']),
      ], { talkSecs: 15 }),
  ];
}

/* ---------------- Câu hỏi thêm của thầy cô (hỏi nhanh, đáp gọn) ---------------- */
const qa = (id: string, title: string, titleEn: string, ask: string, items: Item[]) =>
  T('q', id, title, titleEn, ask, ['Trả lời ngắn, có một lý do', 'Dùng because hoặc so', 'Nhìn thầy cô và nói tự tin'], items,
    { guide: 'Câu hỏi Yes/No lên giọng ở cuối, câu hỏi có từ để hỏi (What, Why, How) xuống giọng. Câu trả lời ngắn gọn, có lý do.', tip: 'Thầy cô thường hỏi thêm một vài câu sau bài nói. Luyện phản xạ ở đây nhé!', talkSecs: 30 });
const wh = (text: string, vi: string): Item => ({ text, vi, focus: ['ngữ điệu'], tune: 'fall' });

/* ---------------- Khối 10 ---------------- */
const g10: Topic[] = [
  ...part1(10, 'fifteen', 'ten a one', 'an English teacher', 'giáo viên tiếng Anh', '1 minute'),
  vocab('a', 'N10-A0', 'Âm nhạc và truyền hình', 'Music and TV shows', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về chương trình em thích'], [
      v('music show and game show', 'chương trình âm nhạc và trò chơi truyền hình'),
      v('talented contestants', 'thí sinh tài năng'),
      v('famous judges', 'giám khảo nổi tiếng'),
      v('perform on stage', 'biểu diễn trên sân khấu'),
      v('vote for your favourite singer', 'bình chọn cho ca sĩ yêu thích'),
      v('entertaining and relaxing', 'giải trí và thư giãn'),
    ]),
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
      v('volunteer and community', 'tình nguyện viên và cộng đồng'),
      v('donate books and clothes', 'quyên góp sách và quần áo'),
      v('raise money for charity', 'gây quỹ từ thiện'),
      v('help the elderly', 'giúp đỡ người già'),
      v('people in remote areas', 'người dân vùng sâu vùng xa'),
      v('make a difference', 'tạo ra sự khác biệt'),
    ]),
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
  qa('N10-Q1', 'Hỏi nhanh về âm nhạc', 'Quick questions: music', 'Do you prefer music shows or game shows? Why?', [
    q('Do you prefer music shows or game shows?', 'Em thích chương trình âm nhạc hay trò chơi hơn?'),
    s('I prefer music shows because I love singing.', 'Em thích chương trình âm nhạc hơn vì em mê ca hát.'),
    wh('Who is your favourite singer?', 'Ca sĩ em yêu thích là ai?'),
    s('My favourite singer is Taylor Swift. Her songs are beautiful.', 'Ca sĩ em thích là Taylor Swift. Bài hát của cô ấy rất hay.'),
    q('Would you like to join a talent show?', 'Em có muốn tham gia một cuộc thi tài năng không?'),
    s('Yes, I would, but I need to practise a lot.', 'Có ạ, nhưng em cần luyện tập nhiều.'),
  ]),
  qa('N10-Q2', 'Hỏi nhanh về tình nguyện', 'Quick questions: volunteering', 'Would you like to do volunteer work in the summer? Why?', [
    q('Is there a volunteer club at your school?', 'Trường em có câu lạc bộ tình nguyện không?'),
    s('Yes, there is. It is called the Green Summer Club.', 'Có ạ. Câu lạc bộ tên là Mùa hè xanh.'),
    wh('What is the most useful volunteer activity?', 'Hoạt động tình nguyện nào hữu ích nhất?'),
    s('I think teaching poor children is the most useful.', 'Em nghĩ dạy học cho trẻ em nghèo là hữu ích nhất.'),
    wh('How do you feel after helping people?', 'Em cảm thấy thế nào sau khi giúp người khác?'),
    s('I feel happy and proud of myself.', 'Em thấy vui và tự hào về bản thân.'),
  ]),
  ...skills(10, 'the benefits of volunteering', 'volunteer activities', 'their benefits'),
];

/* ---------------- Khối 11 ---------------- */
const g11: Topic[] = [
  ...part1(11, 'sixteen', 'eleven a one', 'a software engineer', 'kỹ sư phần mềm', 'thirty seconds to one minute'),
  vocab('a', 'N11-A0', 'Thành phố tương lai', 'Cities of the future words', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về thành phố mơ ước'], [
      v('smart city', 'thành phố thông minh'),
      v('public transport', 'giao thông công cộng'),
      v('electric vehicles', 'phương tiện chạy điện'),
      v('green spaces and parks', 'không gian xanh và công viên'),
      v('artificial intelligence', 'trí tuệ nhân tạo'),
      v('a sustainable future', 'một tương lai bền vững'),
    ]),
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
  vocab('b', 'N11-B0', 'ASEAN và Việt Nam', 'ASEAN and Viet Nam words', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về chương trình giao lưu thanh niên'], [
      v('ASEAN member countries', 'các nước thành viên ASEAN'),
      v('cultural exchange', 'giao lưu văn hóa'),
      v('youth programme', 'chương trình thanh niên'),
      v('community work experience', 'kinh nghiệm làm việc cộng đồng'),
      v('teamwork skills', 'kỹ năng làm việc nhóm'),
      v('a confident speaker', 'người nói tự tin'),
    ]),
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
  qa('N11-Q1', 'Hỏi nhanh về thành phố tương lai', 'Quick questions: future cities', 'Would you like to live in a big city in the future? Why?', [
    q('Would you like to live in a big city in the future?', 'Sau này em có muốn sống ở thành phố lớn không?'),
    s('Yes, I would, because there are more chances to study and work.', 'Có ạ, vì ở đó có nhiều cơ hội học tập và làm việc hơn.'),
    wh('What is the biggest problem in cities today?', 'Vấn đề lớn nhất của các thành phố hiện nay là gì?'),
    s('I think traffic jams and air pollution are the biggest problems.', 'Em nghĩ tắc đường và ô nhiễm không khí là vấn đề lớn nhất.'),
    wh('How can AI make city life better?', 'AI có thể làm cuộc sống thành phố tốt hơn thế nào?'),
    s('It can control the traffic and help people save energy.', 'AI có thể điều khiển giao thông và giúp mọi người tiết kiệm năng lượng.'),
  ]),
  qa('N11-Q2', 'Hỏi nhanh về ASEAN', 'Quick questions: ASEAN', 'Which ASEAN country would you like to visit? Why?', [
    wh('How many countries are there in ASEAN?', 'ASEAN có bao nhiêu nước thành viên?'),
    s('There are ten member countries in ASEAN.', 'ASEAN có mười nước thành viên.'),
    wh('Which ASEAN country would you like to visit?', 'Em muốn đến thăm nước ASEAN nào?'),
    s('I would like to visit Thailand because the food is delicious.', 'Em muốn đến Thái Lan vì đồ ăn rất ngon.'),
    q('Would you like to join SSEAYP one day?', 'Em có muốn tham gia SSEAYP một ngày nào đó không?'),
    s('Yes, I would. It would be a wonderful experience.', 'Có ạ. Đó sẽ là một trải nghiệm tuyệt vời.'),
  ]),
  ...skills(11, 'the ideal city of the future', 'transport and buildings', 'AI technologies'),
];

/* ---------------- Khối 12 ---------------- */
const g12: Topic[] = [
  ...part1(12, 'seventeen', 'twelve a one', 'a doctor', 'bác sĩ', '1 minute'),
  vocab('a', 'N12-A0', 'Sống xanh', 'Green living words', 'Use three of these words in your own sentences.',
    ['Chọn 3 cụm từ', 'Mỗi cụm đặt một câu về thói quen xanh của em'], [
      v('a green lifestyle', 'lối sống xanh'),
      v('reduce, reuse and recycle', 'giảm thiểu, tái sử dụng, tái chế'),
      v('single use plastic', 'nhựa dùng một lần'),
      v('save energy and water', 'tiết kiệm năng lượng và nước'),
      v('renewable energy', 'năng lượng tái tạo'),
      v('protect the environment', 'bảo vệ môi trường'),
    ]),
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
      v('urbanisation', 'đô thị hóa'),
      v('rural and urban areas', 'nông thôn và thành thị'),
      v('job opportunities', 'cơ hội việc làm'),
      v('traffic congestion', 'tắc nghẽn giao thông'),
      v('living standards', 'mức sống'),
      v('overcrowded cities', 'thành phố quá đông đúc'),
    ]),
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
  qa('N12-Q1', 'Hỏi nhanh về sống xanh', 'Quick questions: green living', 'Is it difficult to live a green lifestyle? Why?', [
    q('Is it difficult to live a green lifestyle?', 'Sống xanh có khó không?'),
    s('No, it is not. We can start with small habits.', 'Không ạ. Chúng ta có thể bắt đầu từ những thói quen nhỏ.'),
    wh('What green habit do you want to start?', 'Em muốn bắt đầu thói quen xanh nào?'),
    s('I want to cycle to school instead of going by motorbike.', 'Em muốn đạp xe đến trường thay vì đi xe máy.'),
    wh('Why should students care about the environment?', 'Vì sao học sinh nên quan tâm đến môi trường?'),
    s('Because we will live on this planet in the future.', 'Vì chúng em sẽ sống trên hành tinh này trong tương lai.'),
  ]),
  qa('N12-Q2', 'Hỏi nhanh về đô thị hóa', 'Quick questions: urbanisation', 'Would you prefer to live in the countryside or in a city? Why?', [
    q('Would you prefer to live in the countryside or in a city?', 'Em thích sống ở nông thôn hay thành phố hơn?', ['ngữ điệu']),
    s('I would prefer to live in a city because it is more convenient.', 'Em thích sống ở thành phố hơn vì tiện lợi hơn.'),
    wh('Why do many young people move to big cities?', 'Vì sao nhiều người trẻ chuyển lên thành phố lớn?'),
    s('They move there to find better jobs and higher incomes.', 'Họ đến đó để tìm việc tốt hơn và thu nhập cao hơn.'),
    wh('What should we do to keep our town green?', 'Chúng ta nên làm gì để giữ thị trấn xanh?'),
    s('We should plant more trees and use public transport.', 'Chúng ta nên trồng thêm cây và dùng phương tiện công cộng.'),
  ]),
  ...skills(12, 'green living', 'my green habits', 'their benefits'),
];

export const SPEAKING: Record<10 | 11 | 12, SpeakGrade> = {
  10: {
    intro: 'Theo đề cương kiểm tra cuối kỳ I Tiếng Anh 10, năm học 2026-2027.',
    tracks: {
      p1: { title: 'Phần 1: Giới thiệu bản thân', titleEn: 'Introduce yourself', note: 'Tên, ngày sinh, sở thích, môn học, thể thao, nơi ở, thời gian rảnh.' },
      a: { title: 'Phần 2, chủ đề 1: Music', titleEn: 'A favourite TV music show or game show', note: 'Tên chương trình, mục đích, xem bao lâu một lần và với ai, vì sao thích.' },
      b: { title: 'Phần 2, chủ đề 2: For a better community', titleEn: 'Benefits of volunteering activities', note: 'Hoạt động tình nguyện, lý do, trải nghiệm của em, lợi ích.' },
      q: { title: 'Câu hỏi thêm của thầy cô', titleEn: 'Quick questions and answers', note: 'Thầy cô thường hỏi thêm vài câu ngắn sau bài nói. Luyện phản xạ hỏi và đáp.' },
      k: { title: 'Kỹ năng nói dùng chung', titleEn: 'Useful speaking skills', note: 'Mở bài, nêu ý kiến, nối ý, xin nhắc lại câu hỏi, kết bài. Dùng được cho mọi chủ đề.' },
    },
    topics: g10,
  },
  11: {
    intro: 'Theo đề cương kiểm tra cuối kỳ I Tiếng Anh 11, năm học 2026-2027.',
    tracks: {
      p1: { title: 'Phần 1: Giới thiệu bản thân', titleEn: 'Introduce yourself (30 seconds to 1 minute)', note: 'Tên, ngày sinh, sở thích, môn học, thể thao, nơi ở, thời gian rảnh.' },
      a: { title: 'Phần 2, chủ đề 1: Cities of the future', titleEn: 'The ideal city of the future', note: 'Quy mô, cách đi lại, nhà ở, ứng dụng AI.' },
      b: { title: 'Phần 2, chủ đề 2: ASEAN and Viet Nam', titleEn: 'Top two skills and experience for SSEAYP participants', note: 'Tiếng Anh, tự tin, làm việc nhóm, hiểu văn hóa, vấn đề ASEAN, kinh nghiệm cộng đồng.' },
      q: { title: 'Câu hỏi thêm của thầy cô', titleEn: 'Quick questions and answers', note: 'Thầy cô thường hỏi thêm vài câu ngắn sau bài nói. Luyện phản xạ hỏi và đáp.' },
      k: { title: 'Kỹ năng nói dùng chung', titleEn: 'Useful speaking skills', note: 'Mở bài, nêu ý kiến, nối ý, xin nhắc lại câu hỏi, kết bài. Dùng được cho mọi chủ đề.' },
    },
    topics: g11,
  },
  12: {
    intro: 'Theo đề cương kiểm tra cuối kỳ I Tiếng Anh 12, năm học 2026-2027.',
    tracks: {
      p1: { title: 'Phần 1: Giới thiệu bản thân', titleEn: 'Introduce yourself (1 minute)', note: 'Tên, ngày sinh, sở thích, môn học, thể thao, nơi ở, thời gian rảnh.' },
      a: { title: 'Phần 2, chủ đề 1: Green living', titleEn: 'Green habits and activities', note: 'Lối sống xanh, tiết kiệm điện nước, 3R, hoạt động xanh, lợi ích.' },
      b: { title: 'Phần 2, chủ đề 2: Urbanisation', titleEn: 'Urbanisation in your home town', note: 'Nơi em sống, thay đổi, mặt tốt, mặt chưa tốt, chính quyền đã làm gì.' },
      q: { title: 'Câu hỏi thêm của thầy cô', titleEn: 'Quick questions and answers', note: 'Thầy cô thường hỏi thêm vài câu ngắn sau bài nói. Luyện phản xạ hỏi và đáp.' },
      k: { title: 'Kỹ năng nói dùng chung', titleEn: 'Useful speaking skills', note: 'Mở bài, nêu ý kiến, nối ý, xin nhắc lại câu hỏi, kết bài. Dùng được cho mọi chủ đề.' },
    },
    topics: g12,
  },
};
export const ALL_TOPICS: Topic[] = [...g10, ...g11, ...g12];
