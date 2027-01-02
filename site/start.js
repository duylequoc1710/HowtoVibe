// Trang "Mới bắt đầu?": mục có sẵn xếp theo đường đi của một sản phẩm. Chỉ đoạn chọn công cụ (tool) là chữ dạy mới, nguồn ở src.
// id là địa chỉ tiếng Anh, slug là địa chỉ tiếng Việt: đã chia sẻ thì không đổi.
const START = {
  id: 'start-here',
  path: [
    ['vibe-coding', 'mvp', 'prompt', 'acceptance-criteria'],
    ['ai-agent', 'plan-mode', 'repository', 'commit', 'frontend', 'backend', 'database'],
    ['bug', 'debugging', 'regression'],
    ['environment-variable', 'deploy', 'domain-hosting', 'rollback'],
    ['leaked-secret', 'authorization', 'backup'],
  ],
  vi: {
    slug: 'moi-bat-dau', name: 'Mới bắt đầu?', lead: 'Đi từ ý tưởng tới lúc có người dùng',
    def: 'Năm chặng từ ý tưởng tới lúc có người dùng, mỗi chặng vài từ nên biết. Đọc lần lượt, hoặc mở đúng chặng bạn đang đứng.',
    tool: 'Nên dùng công cụ nào?',
    pick: ['<b>Công cụ dựng ngay trên trình duyệt.</b> Bạn tả trong khung chat, công cụ viết code, và thường đưa được trang lên mạng ngay tại đó. Hợp khi bạn muốn sớm thấy bản đầu mà không phải cài gì.', '<b>Công cụ làm việc trên thư mục dự án ở máy bạn.</b> AI đọc và sửa thẳng các file, chạy lệnh ngay trên máy. Hợp khi bạn đã có sẵn dự án, hoặc muốn giữ file ở máy mình. Đổi lại, bạn phải cài đặt và tự lo nhiều bước hơn. File nằm ở máy bạn, nhưng phần AI đọc thường vẫn được gửi tới hãng làm AI.', 'Có công cụ làm được cả hai cách. Trước khi chọn, tìm câu trả lời cho ba câu này:'],
    asks: ['Lấy code ra được không, bằng cách tải về hay nối với GitHub (nơi giữ code trên mạng), và có phải trả tiền mới lấy được không? Lấy ra được thì sau này dễ đổi công cụ hơn. Hỏi thêm cách lấy dữ liệu, vì code thường không kèm dữ liệu khách.', 'Tính tiền thế nào, và hết lượt thì chuyện gì xảy ra? Có nơi trừ cùng một khoản cho cả việc dựng lẫn việc chạy ứng dụng, hết khoản đó thì ứng dụng đang chạy cũng có thể bị tạm dừng.', 'Đưa lên rồi thì trang chạy ở đâu: công cụ đó lo luôn, hay bạn phải tự tìm chỗ?'],
    end: 'Còn phân vân thì thử cùng một ý tưởng nhỏ, với dữ liệu giả, trên hai công cụ rồi giữ cái bạn thấy dễ theo hơn. Trang này không khuyên dùng hãng nào, các tên dưới đây chỉ là nguồn để đối chiếu.',
    steps: [['Ý tưởng', 'Chốt bạn làm cho ai, bản đầu có gì và thế nào là xong, rồi mới nhờ AI.'], ['Dựng', 'Biết AI đang sửa gì, bản nào đã lưu, và sản phẩm gồm những phần nào.'], ['Sửa', 'Lỗi là chuyện thường. Tìm ra nguyên nhân trước, sửa sau.'], ['Đưa lên mạng', 'Từ lúc chỉ mình bạn xem được tới lúc người khác mở được, kèm đường lùi khi bản mới hỏng. Xem chặng 5 trước khi đưa dữ liệu thật lên.'], ['Giữ an toàn', 'Ba chuyện nên xem trước khi có khách thật. Đây chưa phải là tất cả, nhưng bỏ sót thì thiệt hại lớn.']],
    say: ['mới bắt đầu', 'người mới', 'bắt đầu từ đâu', 'nên bắt đầu từ đâu', 'nên dùng công cụ nào để bắt đầu', 'nên dùng công cụ nào', 'nên dùng AI nào để làm web', 'chưa biết gì thì học gì trước', 'chưa biết gì về lập trình', 'có ý tưởng mà không biết làm sao', 'muốn làm web mà không biết lập trình', 'muốn làm app thì bắt đầu thế nào', 'các bước làm một trang web', 'lộ trình cho người mới'],
  },
  en: {
    name: 'New here?', lead: 'Go from an idea to your first users',
    def: 'Five stages from an idea to real users, with a few words worth knowing at each one. Read in order, or open the stage you are at.',
    tool: 'Which tool should I use?',
    pick: ['<b>Tools that build in the browser.</b> You describe what you want in a chat, the tool writes the code, and it can often put the site online from the same place. Good when you want to see a first version soon without installing anything.', '<b>Tools that work on a project folder on your computer.</b> The AI reads and edits the files directly and runs commands on your machine. Good when you already have a project, or want the files on your own computer. In return, you install things and look after more steps yourself. The files stay on your computer, but what the AI reads is usually still sent to the AI company.', 'Some tools can work both ways. Before you choose, find the answer to these three questions:'],
    asks: ['Can you take the code out, by downloading it or connecting to GitHub (an online home for code), and do you have to pay for that? If you can, changing tools later is easier. Ask how to get your data out too, since code usually does not include customer data.', 'How does it charge, and what happens when you run out? Some tools use one balance for both building the app and running it, so when it runs out the live app may be paused too.', 'Once published, where does the site run: does the tool take care of it, or do you have to find a place yourself?'],
    end: 'Still unsure? Try the same small idea, with made-up data, in two tools and keep the one you find easier to follow. This page does not recommend any company. The names below are only sources to check against.',
    steps: [['Idea', 'Settle who it is for, what the first version has and what counts as done, then ask the AI.'], ['Build', 'Know what the AI is changing, which version is saved, and which parts the product is made of.'], ['Fix', 'Bugs are normal. Find the cause first, then fix.'], ['Put it online', 'Go from a site only you can see to one others can open, with a way back when a new version breaks. Read stage 5 before putting real data online.'], ['Keep it safe', 'Three things to look at before you have real customers. This is not everything, but missing one can do serious damage.']],
    say: ['new here', 'beginner', 'getting started', 'where do I start', 'how do I start', 'which tool should I use to start', 'which AI tool should I use', 'best tool for beginners', 'I know nothing about coding', 'I have an idea but do not know how to build it', 'build a website without coding', 'how to start making an app', 'steps to make a website', 'roadmap for beginners'],
  },
  src: [['Claude Code: Overview', 'https://code.claude.com/docs/en/overview'], ['Claude Code: Data usage', 'https://code.claude.com/docs/en/data-usage'], ['Codex CLI', 'https://learn.chatgpt.com/docs/codex/cli'], ['Lovable: Credits and usage', 'https://docs.lovable.dev/introduction/credits-and-usage'], ['Lovable: GitHub', 'https://docs.lovable.dev/integrations/github'], ['Replit: Agent', 'https://docs.replit.com/core-concepts/agent']],
};
// Đọc tên như một mục để ô tìm dùng chung được.
Object.defineProperty(START, 'name', { get: () => START[LANG].name });
