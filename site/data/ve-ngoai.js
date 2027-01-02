G({
  id: 'g-ve-ngoai',
  vi: { name: 'Vẻ ngoài', note: 'Mắt người bị hút bởi sự khác biệt: to giữa nhỏ, đậm giữa nhạt, nổi giữa phẳng. Chữ, màu, viền và bóng đều là cách tạo khác biệt có chủ ý, để người xem biết nên nhìn vào đâu trước.' },
  en: { slug: 'look', name: 'Look', note: 'The eye is drawn to difference: big among small, dark among pale, raised among flat. Type, color, borders and shadows are all ways to create difference on purpose, so people know where to look first.' },
  terms: [
    {
      id: 'font-family', name: 'Font family',
      vi: {
        title: 'Phông chữ',
        def: 'Kiểu dáng của chữ: có chân hay không chân, tròn hay vuông, mềm hay cứng. Cùng một câu, đổi phông là đổi hẳn cảm giác.',
        root: 'Trang web không vẽ sẵn chữ, nó chỉ đưa ra một danh sách phông theo thứ tự ưu tiên. Trình duyệt lấy phông đầu tiên có trong máy hoặc tải về được, và dò theo từng ký tự: phông này thiếu chữ nào thì mượn chữ đó ở phông kế tiếp.',
        like: 'Cùng một lời mời, viết tay nắn nót nghe khác hẳn đánh máy.',
        when: 'Chọn chữ cho cả trang ngay từ đầu, hoặc khi chữ trông lạ, không giống bản thiết kế.',
        trap: 'Chọn phông không có đủ dấu tiếng Việt. Các chữ như ở, ệ, ữ bị mượn từ phông khác nên lạc kiểu ngay giữa một từ.',
        say: ['kiểu chữ', 'phông chữ', 'chữ nhìn cứng quá', 'chữ có dấu bị lệch kiểu', 'đổi sang chữ mềm hơn', 'chữ có chân', 'font chữ khác với bản thiết kế', 'typeface'],
        not: { 'font-weight': 'Font weight là độ đậm nhạt trong cùng một phông.', 'type-scale': 'Type scale là bộ cỡ chữ to nhỏ, không phải kiểu dáng.' },
        knobs: [['Kiểu chữ', ['không chân, đủ dấu tiếng Việt', 'có chân, đủ dấu tiếng Việt', 'phông có sẵn của máy, khỏi tải']], ['Số phông', ['một phông cho cả trang', 'một phông cho tiêu đề, một phông cho nội dung']]],
      },
      en: {
        title: 'Style of the letters',
        def: 'The shape of the letters: with or without small feet, round or square, soft or stiff. Same sentence, different font, different feeling.',
        root: 'A web page does not contain ready-drawn words. It gives a list of fonts in order of preference, and the browser takes the first one that is on the device or can be downloaded. It checks one character at a time, so a missing letter is borrowed from the next font on the list.',
        like: 'The same invitation feels different handwritten than typed.',
        when: 'Choosing the lettering for a whole site at the start, or when text does not look like the design.',
        trap: 'Picking a font that lacks the accents your language needs. Those letters are borrowed from another font and look odd in the middle of a word.',
        say: ['style of the letters', 'text looks too stiff', 'letters with little feet', 'accented letters look different', 'change the lettering', 'font does not match the design', 'typeface'],
        not: { 'font-weight': 'Font weight is how thick the strokes are within one font.', 'type-scale': 'A type scale is the set of text sizes, not the style.' },
        knobs: [['Style', ['sans serif, with every accent we need', 'serif, with every accent we need', 'the font already on the device, nothing to download']], ['How many', ['one font for the whole site', 'one for headings, one for body text']]],
      },
      src: [['MDN: font-family', 'https://developer.mozilla.org/en-US/docs/Web/CSS/font-family'], ['MDN: Web fonts', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Web_fonts']],
      demo: () => {
        const name = _('Tiệm bánh Mai', 'Mai’s Bakery');
        return `<div class="panel abs sign"><div class="name sel"><span class="t-hide">${name}</span><span class="t-show serif">${name}</span></div><span class="mute">${_('Mở cửa từ 7 giờ sáng', 'Open from 7 am')}</span></div>
        <div class="abs row pick"><span class="chip">Aa<i class="on t-hide"></i></span><span class="chip serif">Aa<i class="on t-show"></i></span><span class="chip mono">Aa</span></div>` + ptr(166, 162);
      },
      css: `.sign{left:50px;top:24px;width:220px;height:96px;display:grid;place-content:center;justify-items:center;gap:12px}.name{display:grid;justify-items:center;font-size:25px;line-height:1.2;font-weight:600;white-space:nowrap}.name>*{grid-area:1/1}.serif{font-family:"Times New Roman",Times,serif}.mono{font-family:ui-monospace,Menlo,Consolas,monospace}.pick{left:0;right:0;top:138px;justify-content:center}.chip{position:relative;width:48px;height:36px;display:grid;place-items:center;background:var(--d-bg);border:1px solid var(--d-line);border-radius:8px;font-size:17px}.on{position:absolute;inset:-1px;border:2px solid var(--d-ink);border-radius:8px}`,
    },
    {
      id: 'font-weight', name: 'Font weight',
      vi: {
        title: 'Độ đậm của chữ',
        def: 'Nét chữ dày hay mảnh. Chữ đậm nổi lên trước, chữ thường lùi lại phía sau.',
        root: 'Độ đậm được ghi bằng số, 400 là chữ thường và 700 là chữ đậm. Nhiều phông để mỗi mức trong một tệp riêng, nên nếu trang không có mức bạn đòi thì trình duyệt lấy tạm một mức gần đó. Vì thế có lúc đổi 400 thành 500 mà nhìn không thấy khác.',
        like: 'Đang nói đều giọng thì nhấn mạnh một từ. Người nghe nhớ đúng từ đó.',
        when: 'Làm nổi tổng tiền, tên người, tiêu đề mà không cần tăng cỡ chữ.',
        trap: 'In đậm quá nhiều chỗ. Khi cái gì cũng đậm thì không còn gì nổi bật.',
        say: ['chữ đậm', 'chữ mảnh quá khó đọc', 'in đậm tổng tiền', 'chữ nhạt quá không nổi', 'nét chữ dày hơn', 'bold', 'độ dày của chữ'],
        not: { 'type-scale': 'Type scale đổi cỡ to nhỏ, font weight đổi độ dày của nét.', contrast: 'Contrast là chênh lệch sáng tối giữa chữ và nền.' },
        knobs: [['Mức đậm', ['đậm vừa (600)', 'đậm (700)', 'chỉ nhỉnh hơn chữ thường (500)']], ['Áp dụng cho', ['chỉ thông tin quan trọng nhất', 'mọi tiêu đề và nhãn']]],
      },
      en: {
        title: 'How bold the text is',
        def: 'Whether the strokes are thick or thin. Bold text steps forward, regular text stays back.',
        root: 'Boldness is written as a number: 400 is regular, 700 is bold. Many fonts keep each level in its own file, so if the site does not have the one you ask for, the browser falls back to a nearby one. That is why changing 400 to 500 sometimes shows no difference.',
        like: 'Stressing one word in a calm sentence. That is the word people remember.',
        when: 'Making a total, a name or a heading stand out without a bigger size.',
        trap: 'Making too many things bold. When everything is bold, nothing stands out.',
        say: ['bold text', 'text too thin to read', 'make the total bold', 'thicker letters', 'text looks weak', 'semibold'],
        not: { 'type-scale': 'A type scale changes the size. Font weight changes how thick the strokes are.', contrast: 'Contrast is the light and dark difference between text and background.' },
        knobs: [['Boldness', ['semibold (600)', 'bold (700)', 'just a little above regular (500)']], ['Apply to', ['only the most important information', 'all headings and labels']]],
      },
      src: [['MDN: font-weight', 'https://developer.mozilla.org/en-US/docs/Web/CSS/font-weight'], ['Carbon: Typography', 'https://carbondesignsystem.com/elements/typography/overview/']],
      demo: () => {
        const total = `<span>${_('Tổng cộng', 'Total')}</span><span class="push">${_('380.000đ', '$38.00')}</span>`;
        return `<div class="panel abs bill"><span class="mute">${_('Hoá đơn 102', 'Receipt 102')}</span><div class="row"><span>${_('Áo khoác', 'Jacket')}</span><span class="push">${_('350.000đ', '$35.00')}</span></div><div class="row"><span>${_('Giao hàng', 'Shipping')}</span><span class="push">${_('30.000đ', '$3.00')}</span></div><i class="rule"></i><div class="sum sel"><div class="row t-hide">${total}</div><div class="row t-show heavy">${total}</div></div></div>`;
      },
      css: `.bill{left:60px;top:22px;width:200px;height:156px;padding:16px;display:grid;align-content:space-between;font-size:14px;font-weight:400}.rule{height:1px;background:var(--d-line)}.sum{display:grid}.sum>*{grid-area:1/1}.heavy{font-weight:600}`,
    },
    {
      id: 'type-scale', name: 'Type scale',
      vi: {
        title: 'Thang cỡ chữ',
        def: 'Bộ vài cỡ chữ định sẵn dùng cho cả sản phẩm: tiêu đề lớn, tiêu đề nhỏ, nội dung, chú thích.',
        root: 'Mắt chỉ nhận ra thứ bậc khi các cỡ chênh nhau đủ rõ. Vì vậy người ta chốt trước vài bậc, rồi mỗi loại chữ dùng đúng một bậc. Trang nào cũng lấy từ cùng một thang nên nhìn là một nhà.',
        like: 'Áo có size S, M, L. Ai cũng chọn trong mấy size đó, không may lẻ từng phân.',
        when: 'Bắt đầu dựng giao diện, hoặc khi mỗi trang một cỡ chữ khác nhau.',
        trap: 'Đặt các cỡ sát nhau như 15, 16, 17. Nhìn không ra bậc nào, chỉ thấy lộn xộn.',
        say: ['cỡ chữ không đều', 'chữ to nhỏ lộn xộn', 'tiêu đề chưa đủ to', 'mỗi trang một cỡ chữ', 'chữ nhỏ quá', 'bộ cỡ chữ', 'font size'],
        not: { 'visual-hierarchy': 'Visual hierarchy là thứ tự mắt nhìn. Type scale chỉ là một công cụ để tạo thứ tự đó.', 'font-weight': 'Font weight đổi độ đậm, không đổi cỡ.' },
        knobs: [['Số bậc', ['bốn cỡ: 28, 20, 16, 13', 'ba cỡ: 24, 16, 13', 'sáu cỡ, cho trang nhiều nội dung']], ['Trên điện thoại', ['thu nhỏ tiêu đề lớn, giữ cỡ nội dung', 'giữ nguyên mọi cỡ']]],
      },
      en: {
        title: 'Fixed set of text sizes',
        def: 'A few text sizes chosen in advance for the whole product: large heading, small heading, body text, caption.',
        root: 'The eye only sees rank when sizes differ clearly enough. So the steps are decided up front, and each kind of text uses exactly one of them. Every page picks from the same ladder, which makes them feel related.',
        like: 'Shirts come in S, M and L. Everyone picks from those instead of ordering odd sizes.',
        when: 'Starting a new interface, or when every page seems to use different text sizes.',
        trap: 'Choosing sizes that sit too close, like 15, 16 and 17. Nobody sees steps, only mess.',
        say: ['text sizes are inconsistent', 'heading is not big enough', 'text too small', 'every page has a different text size', 'set of font sizes', 'font size'],
        not: { 'visual-hierarchy': 'Visual hierarchy is the order the eye follows. A type scale is one tool for creating it.', 'font-weight': 'Font weight changes boldness, not size.' },
        knobs: [['Steps', ['four sizes: 28, 20, 16, 13', 'three sizes: 24, 16, 13', 'six sizes, for content-heavy pages']], ['On phones', ['shrink large headings, keep body size', 'keep every size the same']]],
      },
      src: [['web.dev: Typography', 'https://web.dev/learn/design/typography'], ['Carbon: Typography', 'https://carbondesignsystem.com/elements/typography/overview/']],
      demo: () => {
        const a = _('Cách pha trà ngon', 'How to brew tea'), b = _('Chọn lá và nước', 'Leaves and water'), c = _('Nước vừa sôi, để nguội một phút.', 'Boil, then let it cool a minute.');
        return `<div class="panel abs sheet"><div class="abs in t-hide flat"><span>${a}</span><span>${b}</span><span>${c}</span></div><div class="abs in t-show"><div class="steps sel"><b style="font-size:24px">${a}</b><b style="font-size:16px">${b}</b><span>${c}</span></div></div></div>
        <div class="abs nums mute t-show"><span>24</span><span>16</span><span>12</span></div>`;
      },
      css: `.sheet{left:20px;top:30px;width:246px;height:140px}.in{left:14px;top:20px}.in>*,.flat{white-space:nowrap}.steps{display:grid;gap:12px;line-height:1.2}.flat{display:grid;gap:14px;font-size:13.5px}.nums{left:278px;top:51px;display:grid;line-height:1.2;font-size:12px}.nums span{height:29px;display:grid;align-items:center;margin-bottom:5px}`,
    },
    {
      id: 'line-height', name: 'Line height',
      vi: {
        title: 'Độ cao của dòng chữ',
        def: 'Khoảng cách từ dòng chữ này xuống dòng chữ kế tiếp trong cùng một đoạn.',
        root: 'Mỗi dòng nằm trong một dải cao hơn chữ một chút, phần dư ra là khoảng thở. Đọc hết dòng, mắt phải quay về đúng đầu dòng sau, dải quá hẹp thì dễ nhảy nhầm. Nên ghi bằng số nhân như 1,5 để chữ to lên thì dải cũng to theo.',
        like: 'Vở kẻ ô ly: dòng kẻ thưa thì dấu và nét móc không đụng nhau.',
        when: 'Đoạn văn dài khó đọc, hoặc dấu tiếng Việt chạm vào dòng trên.',
        trap: 'Dùng một mức cho mọi thứ. Mức 1,5 dễ đọc ở đoạn văn nhưng thường làm tiêu đề lớn hai dòng trông rời rạc.',
        say: ['các dòng chữ dính sát nhau', 'khoảng cách giữa các dòng', 'đoạn văn chật khó đọc', 'dấu bị đụng dòng trên', 'giãn dòng', 'line spacing', 'leading'],
        not: { margin: 'Margin là khoảng cách giữa hai khối, như giữa hai đoạn văn.', padding: 'Padding là khoảng đệm từ chữ tới mép hộp.' },
        knobs: [['Đoạn văn', ['1,5 đến 1,6 lần cỡ chữ', '1,7 lần cỡ chữ, thoáng hơn']], ['Tiêu đề lớn', ['khoảng 1,2 đến 1,3 lần cỡ chữ', 'bằng với đoạn văn']]],
      },
      en: {
        title: 'Height of each text line',
        def: 'The distance from one line of text down to the next inside the same paragraph.',
        root: 'Each line sits in a strip slightly taller than the letters, and the extra is breathing room. At the end of a line the eye must jump back to the start of the next, and narrow strips make it easy to miss. Set it as a multiplier like 1.5, so the strip grows with the text.',
        like: 'Ruled paper: with wide rules, the tails of one line do not touch the tops of the next.',
        when: 'A long paragraph is tiring to read, or letters touch the line above.',
        trap: 'One value for everything. 1.5 reads well in a paragraph but often makes a large two-line heading fall apart.',
        say: ['lines are too close together', 'space between lines', 'paragraph looks cramped', 'text lines touching', 'line spacing', 'leading'],
        not: { margin: 'Margin is the distance between two blocks, such as two paragraphs.', padding: 'Padding is the space from the text to the edge of its box.' },
        knobs: [['Paragraphs', ['1.5 to 1.6 times the text size', '1.7 times the text size, more open']], ['Large headings', ['about 1.2 to 1.3 times the text size', 'same as paragraphs']]],
      },
      src: [['MDN: line-height', 'https://developer.mozilla.org/en-US/docs/Web/CSS/line-height'], ['W3C: Understanding Text Spacing', 'https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html']],
      demo: () => {
        const lines = _('Giữ bột trong tủ lạnh một|tiếng, rồi cán mỏng, gấp lại|và ủ thêm một lượt nữa để|vỏ bánh xốp từng lớp.', 'Chill the dough for one|hour, roll it out thinly,|fold it, then rest it again|so the pastry gets layers.').split('|');
        const text = cls => `<div class="abs para ${cls}">${lines.map((s, i) => `<div class="one">${s}${i === 1 ? '<i class="abs sel strip"></i>' : ''}</div>`).join('')}</div>`;
        return `<div class="panel abs sheet">${text('t-hide tight')}${text('t-show')}</div><span class="pill abs num t-hide">${_('1,0', '1.0')}</span><span class="pill abs num t-show">${_('1,6', '1.6')}</span>`;
      },
      css: `.sheet{left:26px;top:30px;width:232px;height:140px}.para{left:16px;top:20px;font-size:15px;line-height:1.6;white-space:nowrap}.tight{line-height:1}.one{position:relative}.strip{inset:5px 1px}.num{left:268px;top:80px}`,
    },
    {
      id: 'truncate', name: 'Truncate',
      vi: {
        title: 'Cắt chữ bằng dấu ba chấm',
        def: 'Chữ quá dài so với chỗ chứa thì bị cắt bớt, kết thúc bằng dấu "…".',
        root: 'Chỗ chứa có giới hạn, còn chữ do người dùng nhập thì dài bao nhiêu cũng có. Cách phổ biến là để trình duyệt chỉ vẽ phần vừa chỗ rồi đặt dấu ba chấm, còn câu đầy đủ vẫn nằm nguyên trong trang.',
        like: 'Gáy sách mỏng chỉ in được nửa tên. Muốn đọc đủ thì rút sách ra xem bìa.',
        when: 'Danh sách, bảng, thẻ sản phẩm: nơi mỗi dòng cần cao bằng nhau.',
        trap: 'Cắt mất phần để phân biệt. Hai dòng cùng hiện "Báo cáo doanh thu th…" thì không biết đâu là tháng 5, đâu là tháng 6.',
        say: ['chữ bị cắt có dấu ba chấm', 'tên dài quá tràn ra ngoài', 'chữ đè lên cột bên cạnh', 'rút gọn chữ', 'chỉ hiện hai dòng rồi ba chấm', 'ellipsis', 'line clamp'],
        not: { overflow: 'Overflow là chuyện nội dung lớn hơn hộp. Truncate là một cách xử lý riêng cho chữ.', accordion: 'Accordion giấu cả khối và có nút để mở ra.' },
        knobs: [['Số dòng', ['một dòng', 'tối đa hai dòng', 'không cắt, cho xuống dòng']], ['Xem đủ bằng cách', ['bấm vào để mở trang chi tiết', 'nút Xem thêm', 'rê chuột để hiện đủ, chỉ trên máy tính']]],
      },
      en: {
        title: 'Text cut off with dots',
        def: 'Text too long for its space is shortened and ends with "…".',
        root: 'The space is limited, but text typed by people can be any length. Usually the browser draws only what fits and adds the dots, while the full sentence is still there in the page.',
        like: 'A thin book spine that fits half the title. Pull the book out to read the cover.',
        when: 'Lists, tables and product cards, where every row should be the same height.',
        trap: 'Cutting the part that tells things apart. Two rows that both say "Revenue report for J…" could be June or July.',
        say: ['text cut off with three dots', 'long name spills out', 'text overlaps the next column', 'shorten long text', 'show two lines then dots', 'ellipsis', 'line clamp'],
        not: { overflow: 'Overflow is content being bigger than its box. Truncating is one way to handle that for text.', accordion: 'An accordion hides a whole block and has a button to open it.' },
        knobs: [['Lines', ['one line', 'two lines at most', 'do not cut, let it wrap']], ['Seeing it all', ['click to open the detail page', 'a Show more button', 'hover to show it all, computers only']]],
      },
      src: [['MDN: text-overflow', 'https://developer.mozilla.org/en-US/docs/Web/CSS/text-overflow'], ['MDN: line-clamp', 'https://developer.mozilla.org/en-US/docs/Web/CSS/line-clamp']],
      demo: () => {
        const long = _('Áo khoác gió chống nước có mũ rời', 'Waterproof rain jacket with hood');
        const row = (name, price) => `<div class="li"><i class="img pic1">${ic('image', 12)}</i>${name}<span class="push">${price}</span></div>`;
        return `<div class="panel abs list">${row(`<span>${_('Tất len', 'Wool socks')}</span>`, _('45.000', '$4.50'))}${row(`<div class="cellx sel"><span class="t-hide spill">${long}</span><span class="t-show dots">${long}</span></div>`, _('350.000', '$35.00'))}${row(`<span>${_('Mũ vải', 'Cotton cap')}</span>`, _('90.000', '$9.00'))}</div>`;
      },
      css: `.list{left:40px;top:30px;width:240px;height:140px;display:grid;padding:4px 12px}.li{display:flex;align-items:center;gap:12px;white-space:nowrap}.li+.li{border-top:1px solid var(--d-line)}.pic1{width:26px;height:26px}.cellx{display:grid;width:108px;font-size:13px}.cellx>*{grid-area:1/1;min-width:0}.dots{overflow:hidden;text-overflow:ellipsis}`,
    },
    {
      id: 'contrast', name: 'Contrast', rawColor: true,
      vi: {
        title: 'Độ tương phản chữ và nền',
        def: 'Chữ và nền chênh nhau bao nhiêu về độ sáng. Chênh ít thì chữ chìm vào nền, phải nheo mắt mới đọc được.',
        root: 'Nó đo được bằng một tỉ lệ, từ 1:1 (hai màu sáng như nhau) tới 21:1 (đen trên trắng). Chuẩn WCAG 2.2 mức AA đòi ít nhất 4,5:1 cho chữ thường, và 3:1 cho chữ lớn, tức từ khoảng 24px hoặc 18,5px in đậm. Tỉ lệ chỉ tính độ sáng, nên đỏ trên xanh lá trông khác màu mà vẫn có thể khó đọc.',
        like: 'Viết bút chì nhạt lên giấy trắng, ra nắng là không đọc nổi.',
        when: 'Chữ xám phụ, chữ gợi ý trong ô nhập, chữ đặt trên ảnh hoặc trên nút màu.',
        trap: 'Chọn xám nhạt cho thanh thoát rồi chỉ xem trên màn hình tốt. Người mắt kém hoặc đứng ngoài nắng sẽ không đọc được.',
        say: ['chữ nhạt quá khó đọc', 'chữ xám chìm vào nền', 'chữ trên ảnh không đọc được', 'chữ trắng trên nút vàng khó nhìn', 'phải nheo mắt mới thấy', 'tương phản', 'WCAG'],
        not: { opacity: 'Opacity là độ trong suốt. Giảm nó thường làm tương phản giảm theo.', 'font-weight': 'Font weight là độ dày của nét, không phải độ sáng của màu.' },
        knobs: [['Mức cần đạt', ['4,5:1 cho chữ thường, 3:1 cho chữ lớn (mức AA)', '7:1 cho chữ thường, 4,5:1 cho chữ lớn (mức AAA)']], ['Cách sửa', ['làm chữ đậm màu hơn, giữ nền', 'đổi màu nền, giữ chữ']]],
      },
      en: {
        title: 'Text against its background',
        def: 'How much text and background differ in brightness. With too little difference the text sinks in and you have to squint.',
        root: 'It is measured as a ratio, from 1:1 (two colors equally bright) to 21:1 (black on white). WCAG 2.2 level AA asks for at least 4.5:1 for normal text, and 3:1 for large text, meaning about 24px and up, or 18.5px and up in bold. Only brightness counts, so red on green can differ in color and still be hard to read.',
        like: 'Faint pencil on white paper. In sunlight you cannot read it.',
        when: 'Grey secondary text, hints inside fields, text on photos or colored buttons.',
        trap: 'Choosing pale grey because it looks elegant, then checking it only on a good screen. People with low vision, or standing in the sun, cannot read it.',
        say: ['text too light to read', 'grey text fades into background', 'cannot read text on the photo', 'white text on yellow button', 'have to squint', 'color contrast', 'WCAG'],
        not: { opacity: 'Opacity is see-through-ness. Lowering it usually lowers contrast too.', 'font-weight': 'Font weight is stroke thickness, not how light or dark the color is.' },
        knobs: [['Level to reach', ['4.5:1 for normal text, 3:1 for large text (level AA)', '7:1 for normal text, 4.5:1 for large text (level AAA)']], ['How to fix it', ['darken the text, keep the background', 'change the background, keep the text']]],
      },
      src: [['W3C: Understanding Contrast (Minimum)', 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html'], ['W3C: Understanding Contrast (Enhanced)', 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html']],
      demo: () => {
        const text = `<b>${_('Giờ mở cửa', 'Opening hours')}</b><span>${_('8:00 đến 21:00 mỗi ngày', '8 am to 9 pm every day')}</span>`;
        return `<div class="abs paper"><div class="words sel"><div class="t-hide pale">${text}</div><div class="t-show dark">${text}</div></div></div>
        <div class="abs meter"><i class="track"></i><i class="min"></i><span class="abs mute lab">${_('tối thiểu 4,5:1', 'minimum 4.5:1')}</span><i class="thumb t-move" style="--dx:73px"></i><b class="abs val t-hide" style="left:55px">${_('2,3:1', '2.3:1')}</b><b class="abs val t-show" style="left:128px">${_('7,0:1', '7.0:1')}</b></div>`;
      },
      css: `.paper{left:60px;top:20px;width:200px;height:88px;background:#fff;border:1px solid #dcdce2;border-radius:10px;display:grid;place-items:center}.words{display:grid;white-space:nowrap}.words>*{grid-area:1/1;display:grid;gap:5px;justify-items:center}.words b{font-size:17px}.pale{color:#aaa}.dark{color:#595959}.meter{left:60px;top:150px;width:200px}.track{height:4px;border-radius:2px;background:var(--d-mute);opacity:.45}.min{position:absolute;left:98px;top:-5px;width:2px;height:14px;background:var(--d-ink)}.lab{left:99px;top:14px;transform:translateX(-50%);white-space:nowrap;font-size:11px}.thumb{position:absolute;left:48px;top:-5px;width:14px;height:14px;border-radius:50%;background:var(--d-key);border:2px solid var(--d-bg)}.val{top:-26px;width:44px;margin-left:-22px;text-align:center;font-size:13px}`,
    },
    {
      id: 'accent-color', name: 'Accent color', rawColor: true,
      vi: {
        title: 'Màu nhấn',
        def: 'Một màu nổi, dùng rất ít, để chỉ vào thứ quan trọng nhất hoặc thứ bấm được.',
        root: 'Màu không tự nổi, nó nổi vì xung quanh không có màu đó. Khi phần lớn trang là trung tính và chỉ nút chính có màu, mắt tự tìm tới. Dùng nhất quán thì người xem học được rằng thấy màu này là bấm được.',
        like: 'Cả phòng mặc đồ xám, một người mặc áo cam. Bạn thấy người đó trước tiên.',
        when: 'Nút chính, mục đang chọn, đường link, ô đang nhập.',
        trap: 'Tô màu nhấn lên cả tiêu đề, viền và biểu tượng. Màu hết tác dụng chỉ đường và nút chính chìm mất.',
        say: ['màu nổi bật của trang', 'màu chủ đạo cho nút', 'nút chính không nổi', 'nhiều màu quá rối mắt', 'màu thương hiệu trên nút', 'màu điểm nhấn', 'primary color'],
        not: { 'color-palette': 'Color palette là toàn bộ bảng màu, màu nhấn chỉ là một nhóm trong đó.', gradient: 'Gradient là cách chuyển màu, còn màu nhấn là vai trò của một màu.' },
        knobs: [['Dùng cho', ['chỉ nút chính, link và mục đang chọn', 'chỉ một nút chính mỗi trang']], ['Màu', ['lấy đúng màu thương hiệu', 'chọn một màu đủ đậm để chữ trắng trên nút dễ đọc']]],
      },
      en: {
        title: 'The one color that stands out',
        def: 'A strong color used sparingly to point at the most important thing, or at what you can click.',
        root: 'A color does not stand out by itself. It stands out because nothing around it has that color. When most of the page is neutral and only the main button is colored, the eye goes there. Used consistently, it teaches people that this color means clickable.',
        like: 'A room full of grey suits and one orange coat. You see the coat first.',
        when: 'The main button, the selected item, links, the field being typed in.',
        trap: 'Putting it on headings, borders and icons as well. The color stops pointing anywhere and the main button gets lost.',
        say: ['the color that stands out', 'main button color', 'main button does not stand out', 'too many colors', 'brand color on buttons', 'highlight color', 'primary color'],
        not: { 'color-palette': 'The palette is the full set of colors. The accent is one part of it.', gradient: 'A gradient is a blend between colors. An accent is the job one color does.' },
        knobs: [['Used for', ['only the main button, links and the selected item', 'only one main button per page']], ['Color', ['exactly our brand color', 'a color dark enough for white button text to be readable']]],
      },
      src: [['Carbon: Color', 'https://carbondesignsystem.com/elements/color/overview/'], ['NN/g: Visual Hierarchy', 'https://www.nngroup.com/articles/visual-hierarchy-ux-definition/']],
      demo: () => {
        const btn = (a, b, c) => `<span class="btn ${a}">${_('In', 'Print')}</span><span class="btn ${b}">${_('Gửi', 'Send')}</span>${c}`;
        const main = `<span class="btn ac">${_('Nhận đơn', 'Accept order')}</span>`;
        const page = (loud, buttons) => `<div class="row"><i class="av ${loud}"></i><b class="${loud && 'tint'}" style="font-size:15px">${_('Đơn 102', 'Order 102')}</b></div><i class="ln ${loud}" style="width:200px"></i><i class="ln ${loud}" style="width:160px"></i><i class="ln" style="width:184px"></i><div class="row" style="margin-top:12px">${buttons}</div>`;
        return win(`<div class="stack"><div class="t-hide col">${page('ac', btn('ac', 'ac', main))}</div><div class="t-show col">${page('', btn('ghost', 'ghost', `<span class="sel">${main}</span>`))}</div></div>`);
      },
      css: `--ac:light-dark(#c2410c,#fb923c);.stack{display:grid}.stack>*{grid-area:1/1;gap:11px}.ac{background:var(--ac);color:light-dark(#fff,#1b1b1f)}.tint{color:var(--ac)}.row{gap:12px}`,
    },
    {
      id: 'color-palette', name: 'Color palette', rawColor: true,
      vi: {
        title: 'Bảng màu của sản phẩm',
        def: 'Danh sách màu được phép dùng, mỗi màu có vài mức từ nhạt tới đậm và có việc riêng.',
        root: 'Một giao diện cần nhiều sắc độ hơn bạn nghĩ: nền, viền, chữ phụ, chữ chính. Bảng màu chốt sẵn các mức đó, nên ai làm trang nào cũng chọn từ cùng một chỗ. Thường gồm màu trung tính, màu nhấn và màu trạng thái như đỏ cho lỗi, xanh lá cho thành công.',
        like: 'Tủ đồ chỉ giữ vài màu hợp nhau, sáng lấy bừa bộ nào cũng ăn khớp.',
        when: 'Trước khi dựng trang đầu tiên, hoặc khi thấy năm kiểu xám khác nhau trên cùng một màn hình.',
        trap: 'Chỉ chọn vài màu đẹp mà quên các mức xám. Khi làm thật, mỗi viền và mỗi dòng chữ phụ lại bị chế ra một màu mới.',
        say: ['bảng màu', 'bộ màu cho trang web', 'màu mỗi trang mỗi khác', 'màu không ăn nhập với nhau', 'nhiều kiểu xám khác nhau', 'phối màu', 'color scheme'],
        not: { 'accent-color': 'Accent color là màu nổi dùng ít, nằm trong bảng màu.', 'design-token': 'Design token là cái tên đặt cho từng giá trị để code gọi tới.' },
        knobs: [['Gồm những màu', ['xám nhiều mức, một màu nhấn, màu báo lỗi và thành công', 'thêm một màu phụ cho minh hoạ']], ['Tông xám', ['xám trung tính', 'xám hơi ấm', 'xám hơi xanh']]],
      },
      en: {
        title: 'The product’s set of colors',
        def: 'The list of allowed colors, each with a few steps from light to dark and its own job.',
        root: 'An interface needs more shades than you expect: background, border, secondary text, main text. The palette settles those steps once, so every page picks from the same place. It usually holds neutrals, an accent, and status colors such as red for errors and green for success.',
        like: 'A wardrobe with a few matching colors. Grab anything in the morning and it goes together.',
        when: 'Before building the first page, or when one screen shows five different greys.',
        trap: 'Choosing a few pretty colors and forgetting the greys. Then every border and every line of secondary text gets a newly invented color.',
        say: ['set of colors for the site', 'every page has different colors', 'colors do not match', 'too many different greys', 'color scheme', 'brand colors'],
        not: { 'accent-color': 'The accent is the strong color used sparingly. It is part of the palette.', 'design-token': 'A design token is the name given to each value so code can refer to it.' },
        knobs: [['What it includes', ['several greys, one accent, error and success colors', 'the same plus a second color for illustrations']], ['Grey tone', ['neutral grey', 'slightly warm grey', 'slightly blue grey']]],
      },
      src: [['USWDS: Color tokens', 'https://designsystem.digital.gov/design-tokens/color/overview/'], ['USWDS: Theme color tokens', 'https://designsystem.digital.gov/design-tokens/color/theme-tokens/']],
      demo: () => {
        const good = '#f4f4f6 #d4d4da #9a9aa4 #5c5c66 #1b1b1f #ffedd5 #fdba74 #f97316 #c2410c #7c2d12 #fee2e2 #d3312a #dcfce7 #157f47 #14532d'.split(' ');
        const bad = '#22d3ee #f9a8d4 #84cc16 #7c3aed #fde047 #a8a29e #ef4444 #93c5fd #64748b #d946ef #14b8a6 #b45309 #e5e7eb #4ade80 #1e3a8a'.split(' ');
        const chips = list => list.map(c => `<i style="background:${c}"></i>`).join('');
        const card = (bg, head, text, ok, key) => `<div class="abs card" style="background:${bg}"><b style="color:${head}">${_('Đơn 102', 'Order 102')}</b><span class="tagx" style="background:${ok[0]};color:${ok[1]}">${_('Đã trả tiền', 'Paid')}</span><i class="ln" style="width:92px;background:${text}"></i><i class="ln" style="width:70px;background:${text}"></i><span class="btn" style="background:${key};color:#fff">${_('Giao hàng', 'Ship it')}</span></div>`;
        return `<div class="abs set sel"><div class="chips t-hide">${chips(bad)}</div><div class="chips t-show">${chips(good)}</div></div>
        <div class="t-hide">${card('#fde047', '#7c3aed', '#22d3ee', ['#f9a8d4', '#1e3a8a'], '#ef4444')}</div><div class="t-show">${card('#fff', '#1b1b1f', '#d4d4da', ['#dcfce7', '#14532d'], '#c2410c')}</div>`;
      },
      css: `.set{left:24px;top:54px;display:grid}.chips{grid-area:1/1;display:grid;grid-template-columns:repeat(5,24px);gap:5px}.chips i{height:27px;border-radius:5px;box-shadow:inset 0 0 0 1px #0000001a}.card{left:186px;top:28px;width:112px;height:144px;border-radius:10px;padding:12px 10px;display:grid;justify-items:start;align-content:space-between;box-shadow:0 0 0 1px #0000001f}.card b{font-size:14px}.tagx{font-size:11px;font-weight:600;padding:2px 7px;border-radius:9px}`,
    },
    {
      id: 'design-token', name: 'Design token', rawColor: true,
      vi: {
        title: 'Tên gọi chung cho một giá trị',
        def: 'Một cái tên đại diện cho một màu, một cỡ chữ hay một khoảng cách, để mọi nơi gọi tên thay vì gõ lại con số.',
        root: 'Nếu mã màu bị gõ lại ở 200 chỗ, đổi màu là phải sửa 200 chỗ. Khi mọi chỗ cùng trỏ về một cái tên, bạn sửa giá trị ở một nơi và tất cả đổi theo. Giao diện tối cũng thường làm theo cách này: tên giữ nguyên, giá trị phía sau được thay.',
        like: 'Danh bạ điện thoại: bạn bấm gọi "Mẹ". Mẹ đổi số thì chỉ sửa một lần trong danh bạ.',
        when: 'Sản phẩm có từ vài trang trở lên, hoặc khi chuẩn bị làm giao diện tối.',
        trap: 'Đặt tên theo hình dáng như "xanh-dương". Mai mốt đổi thương hiệu sang cam thì cái tên nói sai. Nên đặt theo vai trò, như "màu-nút-chính".',
        say: ['đổi màu một chỗ mà cả trang đổi theo', 'sửa màu phải sửa từng nơi', 'biến màu', 'đặt tên cho màu', 'màu nút mỗi trang lệch nhau một chút', 'css variable', 'theme'],
        not: { token: 'Token trong AI là mẩu chữ mà mô hình đọc và tính tiền. Hai thứ chỉ trùng tên.', 'color-palette': 'Color palette là bộ màu. Design token là cái tên để code gọi, và có cả cho cỡ chữ, khoảng cách.', 'hard-code': 'Hard code là gõ thẳng giá trị vào từng chỗ, đúng điều mà token giúp tránh.' },
        knobs: [['Đặt tên theo', ['vai trò, như màu-nút-chính', 'cả hai lớp: màu gốc rồi tới vai trò']], ['Áp dụng cho', ['màu, cỡ chữ, khoảng cách, bo góc', 'chỉ màu trước']]],
      },
      en: {
        title: 'Shared name for a value',
        def: 'A name that stands for a color, a text size or a gap, so every place uses the name instead of retyping the number.',
        root: 'If a color code is typed in 200 places, changing it means 200 edits. When every place points to one name, you change the value once and everything follows. Dark mode is often built this way too: the names stay, the values behind them are swapped.',
        like: 'Your phone contacts: you call "Mom", not a number. When Mom’s number changes, you edit one entry.',
        when: 'Any product with more than a few pages, or before adding dark mode.',
        trap: 'Naming by appearance, like "blue". When the brand turns orange the name is a lie. Name the job instead, like "main-button-color".',
        say: ['change a color once and it changes everywhere', 'have to edit the color in every place', 'color variable', 'name for a color', 'buttons are slightly different on each page', 'css variable', 'theme'],
        not: { token: 'A token in AI is a piece of text the model reads and bills for. They only share the name.', 'color-palette': 'A palette is the set of colors. A design token is the name code uses, and it covers sizes and gaps too.', 'hard-code': 'Hard coding is typing the value directly in each place, which is what tokens help you avoid.' },
        knobs: [['Named by', ['the job, like main-button-color', 'two layers: raw color first, then the job']], ['Covers', ['colors, text sizes, spacing, corners', 'only colors for now']]],
      },
      src: [['Design Tokens Community Group: Format', 'https://www.designtokens.org/tr/drafts/format/'], ['Atlassian Design: Design tokens', 'https://atlassian.design/foundations/tokens/design-tokens']],
      demo: () => {
        const name = _('màu-chính', 'main-color');
        const all = (cls, c, hex) => `<div class="abs lay ${cls}" style="--c:${c}"><div class="abs row tk"><i class="dot"></i><div><b>${name}</b><span class="mute code">${hex}</span></div></div><span class="abs btn one">${_('Đặt hàng', 'Order now')}</span><span class="abs row two">${ic('star', 16)}${_('Yêu thích', 'Favorite')}</span><i class="abs sw three"></i></div>`;
        return `<div class="panel abs sel hold"></div><svg class="abs wires" width="60" height="140" viewBox="0 0 60 140" fill="none" stroke="var(--d-mute)" stroke-width="1.5"><path d="M0 70C34 70 22 14 58 14M0 70H58M0 70C34 70 22 126 58 126"/></svg>`
          + all('t-hide', '#c2410c', '#C2410C') + all('t-show', '#0f766e', '#0F766E');
      },
      css: `.lay{inset:0}.hold,.tk{left:22px;top:74px;width:134px;height:52px}.tk{padding:0 11px;gap:10px}.tk b{display:block;white-space:nowrap}.dot{width:26px;height:26px;border-radius:7px;background:var(--c);flex:none}.code{font:500 11px ui-monospace,Menlo,Consolas,monospace}.wires{left:162px;top:30px}.one{left:226px;top:31px;background:var(--c);color:#fff}.two{left:226px;top:91px;gap:6px;font-weight:600;white-space:nowrap}.two .ic{color:var(--c);fill:currentColor}.three{position:absolute;left:226px;top:147px;background:var(--c)}.three::before{background:#fff}`,
    },
    {
      id: 'dark-mode', name: 'Dark mode', rawColor: true,
      vi: {
        title: 'Giao diện nền tối',
        def: 'Cùng một giao diện nhưng nền tối, chữ sáng. Có thể tự theo cài đặt của máy hoặc bật bằng nút.',
        root: 'Máy cho trang web biết người dùng thích sáng hay tối, trang dựa vào đó để chọn bộ màu. Đây là một bộ màu thứ hai được chọn riêng chứ không phải đảo ngược màu: bóng đổ khó thấy trên nền tối nên lớp nổi phải sáng hơn, còn chữ thường để trắng ngà cho đỡ chói.',
        like: 'Bảng đồng hồ xe hơi về đêm: vẫn các con số đó, nhưng nền tối và chữ sáng vừa đủ.',
        when: 'Ứng dụng dùng lâu, dùng buổi tối, hoặc người dùng đã đặt máy ở chế độ tối.',
        trap: 'Chỉ đổi nền và chữ, quên logo, ảnh nền trắng và viền. Các mảng trắng còn sót lại chói lên giữa màn hình.',
        say: ['nền đen chữ trắng', 'chế độ ban đêm', 'giao diện tối', 'nút mặt trăng mặt trời', 'bật nền tối mà chữ bị mất', 'theo cài đặt của máy', 'dark theme'],
        not: { backdrop: 'Backdrop là lớp tối tạm thời sau hộp thoại, không phải bộ màu của trang.', 'design-token': 'Design token là cách đặt tên giá trị, nhờ đó việc đổi sang bộ màu tối dễ hơn.' },
        knobs: [['Khi nào bật', ['theo cài đặt của máy, có nút để đổi', 'chỉ theo cài đặt của máy', 'chỉ khi bấm nút']], ['Màu nền', ['xám rất đậm', 'đen hẳn']]],
      },
      en: {
        title: 'Dark version of the interface',
        def: 'The same interface with a dark background and light text. It can follow the device setting or be switched with a button.',
        root: 'The device tells the site whether the person prefers light or dark, and the site picks a set of colors to match. It is a second set chosen on purpose, not the first one inverted: shadows are hard to see on dark, so raised layers get lighter instead, and text is often off-white to reduce glare.',
        like: 'A car dashboard at night: the same numbers, on a dark panel, lit just enough.',
        when: 'Apps used for hours or in the evening, or people whose device is already set to dark.',
        trap: 'Changing only background and text, and forgetting logos, white images and borders. The leftover white patches glare in the middle of the screen.',
        say: ['black background white text', 'night mode', 'moon and sun button', 'text disappears in dark mode', 'follow my device setting', 'dark theme'],
        not: { backdrop: 'A backdrop is a temporary dark layer behind a dialog, not the colors of the page.', 'design-token': 'Design tokens are named values, which make switching to dark colors easier.' },
        knobs: [['When it turns on', ['follows the device, with a button to change it', 'only follows the device', 'only with a button']], ['Background', ['very dark grey', 'pure black']]],
      },
      src: [['MDN: prefers-color-scheme', 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme'], ['web.dev: prefers-color-scheme', 'https://web.dev/articles/prefers-color-scheme'], ['Atlassian Design: Elevation', 'https://atlassian.design/foundations/elevation']],
      demo: () => {
        const app = (cls, icon) => `<div class="abs app ${cls}"><div class="row"><b>${_('Tin nhắn', 'Messages')}</b><span class="push">${ic(icon, 16)}</span></div>${[['Lan', _('Mai gặp nhé', 'See you soon')], ['Huy', _('Gửi ảnh rồi', 'Photo sent')], ['Mai', _('Cảm ơn bạn', 'Thank you')]].map(([n, m]) => `<div class="msg"><i class="face">${n[0]}</i><div><b>${n}</b><span>${m}</span></div></div>`).join('')}</div>`;
        return `<div class="abs sel device"></div>${app('lt t-hide', 'sun')}${app('dk t-show', 'moon')}` + hand(209, 29);
      },
      css: `.device,.app{left:90px;top:10px;width:140px;height:180px;border-radius:16px}.app{padding:11px 10px;display:grid;align-content:space-between;border:1px solid}.app .row{padding:0 3px}.lt{background:#fff;color:#1b1b1f;border-color:#dcdce2;--m:#ededf1;--s:#5c5c66}.dk{background:#17171a;color:#ededf0;border-color:#4a4a54;--m:#2b2b31;--s:#b4b4be}.msg{display:flex;gap:8px;align-items:center;height:40px;padding:0 8px;border-radius:9px;background:var(--m);white-space:nowrap}.msg b{display:block;font-size:11.5px}.msg span{font-size:10.5px;color:var(--s)}.face{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:10px;font-weight:600;background:color-mix(in srgb,currentColor 18%,transparent)}`,
    },
    {
      id: 'border', name: 'Border',
      vi: {
        title: 'Đường viền quanh khối',
        def: 'Nét mảnh chạy quanh một khối để thấy nó bắt đầu và kết thúc ở đâu.',
        root: 'Viền nói với mắt rằng những thứ bên trong thuộc về nhau. Nó là một phần của khối và chiếm chỗ thật, nên viền dày thêm thì khối to ra hoặc phần ruột hẹp lại.',
        like: 'Hàng rào quanh nhà: nhìn là biết đất nhà ai tới đâu.',
        when: 'Ô nhập liệu, thẻ trên nền cùng màu, bảng số liệu.',
        trap: 'Chỉ thêm viền vào lúc rê chuột. Khối có thể to ra vài điểm ảnh, làm mọi thứ xung quanh giật nhẹ. Hãy để sẵn viền trong suốt rồi chỉ đổi màu.',
        say: ['đường viền', 'khung bao quanh', 'các ô dính vào nhau không phân biệt được', 'kẻ khung cho thẻ', 'viền đậm quá', 'rê chuột vào thì ô bị giật', 'stroke', 'outline'],
        not: { divider: 'Divider là một vạch ngăn giữa hai phần, không bao quanh.', focus: 'Khung focus hiện lên khi dùng bàn phím tới một nút, không phải viền cố định.', shadow: 'Shadow tách khối bằng cảm giác nổi, không có nét vẽ.' },
        knobs: [['Độ dày', ['1px', '2px']], ['Màu', ['xám nhạt, vừa đủ thấy', 'xám đậm, thấy rõ ranh giới', 'màu nhấn, chỉ cho mục đang chọn']]],
      },
      en: {
        title: 'Line around a block',
        def: 'A thin line around a block that shows where it starts and ends.',
        root: 'A border tells the eye that the things inside belong together. It is part of the block and takes up real space, so a thicker border makes the block bigger or the inside smaller.',
        like: 'A fence around a house. One look tells you whose land is whose.',
        when: 'Input fields, cards on a background of the same color, tables of numbers.',
        trap: 'Adding a border only on hover. The block can grow by a few pixels and make everything around it jump. Keep a transparent border there and change only its color.',
        say: ['line around the box', 'frame around a card', 'boxes blend into each other', 'outline is too thick', 'box jumps when I hover', 'stroke', 'outline'],
        not: { divider: 'A divider is a single line between two parts. It does not go around.', focus: 'A focus ring appears when the keyboard reaches a control. It is not a permanent border.', shadow: 'A shadow separates a block by making it look raised, without a drawn line.' },
        knobs: [['Thickness', ['1px', '2px']], ['Color', ['light grey, just visible', 'dark grey, a clear edge', 'accent color, only for the selected item']]],
      },
      src: [['MDN: border', 'https://developer.mozilla.org/en-US/docs/Web/CSS/border'], ['MDN: CSS box model', 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Introduction_to_the_CSS_box_model']],
      demo: () => {
        const people = [['Minh Anh', '0901 222'], ['Quốc Bảo', '0902 333'], ['Thu Hà', '0903 444'], ['Gia Huy', '0904 555']];
        return `<div class="panel abs wall">${people.map(([n, p], i) => `<div class="who ${i ? '' : 'sel'}"><i class="line t-show"></i><b>${n}</b><span class="mute">${p}</span></div>`).join('')}</div>`;
      },
      css: `.wall{left:30px;top:20px;width:260px;height:160px;padding:16px;display:grid;grid-template-columns:1fr 1fr;gap:16px}.who{padding:10px 12px;display:grid;align-content:center;gap:2px;white-space:nowrap}.line{position:absolute;inset:0;border:1.5px solid var(--d-mute);border-radius:6px}.who:not(.sel){position:relative}`,
    },
    {
      id: 'border-radius', name: 'Border radius',
      vi: {
        title: 'Độ bo tròn góc',
        def: 'Góc của khối được làm tròn nhiều hay ít. Số 0 là góc vuông, số càng lớn góc càng tròn.',
        root: 'Hãy tưởng tượng đặt một vòng tròn vào góc rồi gọt theo mép của nó. Con số chính là bán kính vòng tròn đó, nên 8px luôn tròn như nhau dù khối to hay nhỏ. Bo đến nửa chiều cao thì nút thành hình viên thuốc.',
        like: 'Mài cạnh bàn: mài ít thì vẫn còn góc, mài nhiều thì tròn hẳn.',
        when: 'Nút, thẻ, ô nhập, ảnh đại diện. Nên chốt vài mức dùng chung cho cả trang.',
        trap: 'Dùng phần trăm cho nút dài. Phần trăm tính theo cả chiều rộng lẫn chiều cao, nên 50% biến nút thành quả trứng. Muốn hình viên thuốc thì đặt số px thật lớn.',
        say: ['bo góc', 'góc tròn', 'nút tròn hai đầu', 'góc nhọn quá nhìn cứng', 'mỗi ô bo góc một kiểu', 'nút hình viên thuốc', 'rounded corners'],
        not: { border: 'Border là nét viền. Khối không có viền vẫn bo góc được.', 'aspect-ratio': 'Aspect ratio là tỉ lệ rộng cao của khối, không phải góc.' },
        knobs: [['Độ tròn', ['bo vừa, 8px', 'bo nhiều, 16px', 'vuông góc, 0px', 'tròn hai đầu như viên thuốc']], ['Áp dụng', ['nút, ô nhập và thẻ cùng một mức', 'thẻ bo nhiều hơn nút nằm bên trong']]],
      },
      en: {
        title: 'How round the corners are',
        def: 'How much the corners of a block are rounded. Zero is a square corner, and larger numbers are rounder.',
        root: 'Picture a circle pushed into the corner, then trim along its edge. The number is the radius of that circle, so 8px is the same curve on a small block or a big one. Round it to half the height and a button becomes a pill.',
        like: 'Sanding a table corner. Sand a little and it is still a corner, sand a lot and it is round.',
        when: 'Buttons, cards, fields, profile pictures. Settle on a few values for the whole site.',
        trap: 'Using a percentage on a wide button. Percentages follow both width and height, so 50% turns it into an egg. For a pill, use a very large px value.',
        say: ['rounded corners', 'corners too sharp', 'button with round ends', 'corners differ on each box', 'pill shaped button', 'curved edges'],
        not: { border: 'A border is the line. A block without one can still have round corners.', 'aspect-ratio': 'Aspect ratio is the width to height proportion, not the corners.' },
        knobs: [['Roundness', ['medium, 8px', 'very round, 16px', 'square, 0px', 'pill, fully round ends']], ['Applied to', ['the same value for buttons, fields and cards', 'cards rounder than the buttons inside them']]],
      },
      src: [['MDN: border-radius', 'https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius']],
      demo: () => `<div class="abs big t-hide"></div><div class="abs big round t-show"></div><div class="abs circ t-show"><i class="rad"></i><i class="ctr"></i><span class="abs small">40</span></div><div class="abs sel corner"></div>
        <div class="abs col kinds">${[0, 8, 99].map(r => `<div class="row"><span class="btn" style="border-radius:${r}px">${_('Mua', 'Buy')}</span><span class="mute">${r}</span></div>`).join('')}</div>`,
      css: `.big{left:32px;top:36px;width:150px;height:128px;background:var(--d-bg);border:2px solid var(--d-ink)}.round{border-radius:40px}.circ{left:32px;top:36px;width:80px;height:80px;border:1.5px dashed var(--d-mute);border-radius:50%}.rad{position:absolute;left:0;top:38px;width:39px;height:1.5px;background:var(--d-mute)}.ctr{position:absolute;left:36px;top:36px;width:5px;height:5px;border-radius:50%;background:var(--d-ink)}.circ span{left:15px;top:21px}.corner{left:32px;top:36px;width:44px;height:44px}.kinds{left:216px;top:44px;gap:17px}.kinds .btn{width:54px}`,
    },
    {
      id: 'shadow', name: 'Shadow',
      vi: {
        title: 'Bóng đổ',
        def: 'Vùng tối mờ quanh một khối, khiến nó trông như nổi lên khỏi mặt trang.',
        root: 'Màn hình phẳng không có độ cao, nên người ta mượn mẹo của ánh sáng: vật càng cao thì bóng càng rộng và càng nhoè. Bóng chỉ là hình vẽ, không chiếm chỗ và không đẩy thứ bên cạnh.',
        like: 'Tờ giấy nằm sát bàn hầu như không có bóng. Nhấc lên một chút là thấy bóng loang ra bên dưới.',
        when: 'Menu, hộp thoại, thẻ đang được kéo: những thứ thật sự nằm trên lớp khác.',
        trap: 'Cho mọi thẻ đổ bóng đậm. Cái gì cũng nổi thì không còn biết lớp nào ở trên, trang nhìn nặng và bẩn.',
        say: ['đổ bóng', 'viền mờ tối quanh hộp', 'thẻ nổi lên', 'menu bị chìm vào nền', 'bóng đậm quá nhìn bẩn', 'trông phẳng quá', 'drop shadow', 'elevation'],
        not: { border: 'Border là nét viền rõ ràng quanh khối.', backdrop: 'Backdrop là lớp tối phủ cả trang phía sau hộp thoại.', 'z-index': 'Z-index quyết định khối nào nằm trên. Shadow chỉ làm cho trông như vậy.' },
        knobs: [['Độ mạnh', ['nhẹ, mờ và rộng', 'rõ, cho menu và hộp thoại', 'không bóng, dùng viền mảnh']], ['Khi nào có', ['chỉ khối nằm trên lớp khác', 'nổi lên khi rê chuột']]],
      },
      en: {
        title: 'Soft shadow under a block',
        def: 'A soft dark area around a block that makes it look lifted off the page.',
        root: 'A flat screen has no height, so designers borrow a trick from light: the higher an object, the wider and softer its shadow. The shadow is only drawn. It takes no space and does not push anything beside it.',
        like: 'Paper lying on a desk has almost no shadow. Lift it a little and a soft one spreads below.',
        when: 'Menus, dialogs, a card being dragged: things that really are on another layer.',
        trap: 'Heavy shadows on every card. When everything floats, no layer reads as higher, and the page looks heavy and dirty.',
        say: ['soft dark edge around a box', 'card looks raised', 'menu blends into the page', 'shadow is too heavy', 'looks too flat', 'drop shadow', 'elevation'],
        not: { border: 'A border is a clear line around the block.', backdrop: 'A backdrop is a dark layer over the whole page behind a dialog.', 'z-index': 'Z-index decides which block is on top. A shadow only makes it look that way.' },
        knobs: [['Strength', ['light, soft and wide', 'clear, for menus and dialogs', 'none, a thin border instead']], ['When', ['only on blocks that sit on another layer', 'appears on hover']]],
      },
      src: [['MDN: box-shadow', 'https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow'], ['Atlassian Design: Elevation', 'https://atlassian.design/foundations/elevation']],
      demo: () => `<div class="abs floor"></div><div class="abs sel zone"></div><div class="abs note1"><i class="abs glow t-show"></i><div class="paper"><b>${_('Đơn 102', 'Order 102')}</b>${ln(76)}${ln(52)}</div></div>
        <div class="abs side"><i class="cast t-show"></i><i class="desk"></i><i class="slab t-move" style="--dy:-34px"></i></div><span class="abs mute cap a">${_('nhìn thẳng', 'from the front')}</span><span class="abs mute cap b">${_('nhìn ngang', 'from the side')}</span>`,
      css: `.floor{inset:0;background:light-dark(transparent,var(--d-line))}.zone{left:26px;top:28px;width:142px;height:122px}.note1{left:44px;top:42px;width:106px;height:82px}.glow{inset:0;border-radius:8px;box-shadow:0 10px 18px rgb(0 0 0/.38)}.paper{position:absolute;inset:0;border-radius:8px;background:var(--d-bg);border:1px solid var(--d-line);padding:12px;display:grid;align-content:space-between}.side{left:196px;top:50px;width:100px;height:80px}.desk{position:absolute;left:0;right:0;bottom:0;height:3px;border-radius:2px;background:var(--d-mute)}.slab{position:absolute;left:18px;bottom:3px;width:64px;height:7px;border-radius:2px;background:var(--d-key)}.cast{position:absolute;left:8px;bottom:-7px;width:84px;height:16px;border-radius:50%;background:rgb(0 0 0/.55);filter:blur(5px)}.cap{top:166px;width:120px;text-align:center;font-size:11px}.a{left:37px}.b{left:186px}`,
    },
    {
      id: 'gradient', name: 'Gradient', rawColor: true,
      vi: {
        title: 'Màu chuyển dần',
        def: 'Một vùng màu đổi từ từ từ màu này sang màu khác, không thấy ranh giới.',
        root: 'Bạn chỉ chọn vài điểm màu và một hướng, máy tự tính mọi màu nằm giữa. Trình duyệt coi kết quả là một tấm hình nó tự vẽ, nên không cần tệp ảnh và luôn vừa khít khối chứa nó.',
        like: 'Trời lúc hoàng hôn: từ cam sang tím mà không chỉ ra được chỗ nào đổi màu.',
        when: 'Nền đầu trang, lớp tối dần ở đáy ảnh để chữ trắng dễ đọc.',
        trap: 'Đặt chữ chạy ngang cả vùng chuyển màu. Đầu này đọc rõ, đầu kia chữ chìm vào nền. Phải kiểm tương phản ở chỗ tệ nhất.',
        say: ['màu chuyển dần', 'nền loang hai màu', 'nền từ xanh sang tím', 'ảnh tối dần ở dưới để đọc chữ', 'màu pha vào nhau', 'dải màu', 'chuyển sắc'],
        not: { blur: 'Blur làm nhoè thứ đã có sẵn, gradient tạo ra dải màu mới.', opacity: 'Opacity đều cho cả khối. Gradient có thể đậm ở một đầu và trong suốt ở đầu kia.' },
        knobs: [['Hướng', ['từ trên xuống', 'từ trái sang phải', 'chéo góc']], ['Màu', ['hai sắc độ gần nhau của cùng một màu', 'hai màu khác hẳn nhau', 'từ trong suốt sang đen, để đọc chữ trên ảnh']]],
      },
      en: {
        title: 'Colors that blend smoothly',
        def: 'An area that changes gradually from one color to another with no visible edge.',
        root: 'You choose a few color points and a direction, and the computer works out every color in between. The browser treats the result as an image it draws itself, so there is no picture file and it always fits its box.',
        like: 'The sky at sunset, orange turning purple, and you cannot point to where it changes.',
        when: 'The background at the top of a page, or a fade to dark at the bottom of a photo so white text is readable.',
        trap: 'Running text across the whole blend. It reads well at one end and sinks in at the other. Check contrast at the worst spot.',
        say: ['colors fading into each other', 'background with two colors', 'blue to purple background', 'photo gets darker at the bottom', 'color fade', 'color blend'],
        not: { blur: 'Blur smears what is already there. A gradient creates a new range of color.', opacity: 'Opacity is even across the block. A gradient can be solid at one end and clear at the other.' },
        knobs: [['Direction', ['top to bottom', 'left to right', 'corner to corner']], ['Colors', ['two close shades of the same color', 'two clearly different colors', 'clear to black, for text on photos']]],
      },
      src: [['MDN: linear-gradient()', 'https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient'], ['NN/g: Text over images', 'https://www.nngroup.com/articles/text-over-images/']],
      demo: () => `<div class="abs sel area"></div><div class="abs area flat"></div><div class="abs area mix t-show"></div><div class="abs area words"><b>${_('Trà đào mùa hè', 'Summer peach tea')}</b><span>${_('Bán đến hết tháng 8', 'Until the end of August')}</span></div>
        <div class="abs slot"><i class="flat"></i><i class="mix t-show"></i><i class="stop" style="left:-1px;background:#7c2d12"></i><i class="stop t-show" style="right:-1px;background:#fdba74;--dy:-14px"></i></div><span class="abs mute small" style="left:42px;top:172px">${_('màu đầu', 'first color')}</span><span class="abs mute small t-show" style="right:42px;top:172px">${_('màu cuối', 'last color')}</span>`,
      css: `.area{left:40px;top:22px;width:240px;height:100px;border-radius:10px}.flat{background:#7c2d12}.mix{background:linear-gradient(90deg,#7c2d12,#fdba74)}.words{display:grid;align-content:center;gap:3px;padding-left:16px;color:#fff}.words b{font-size:16px}.slot{left:40px;top:146px;width:240px;height:12px}.slot>i{position:absolute;inset:0;border-radius:6px}.slot>.stop{inset:auto;top:-4px;width:20px;height:20px;border-radius:50%;border:3px solid var(--d-bg);box-shadow:0 0 0 1.5px var(--d-ink)}`,
    },
    {
      id: 'opacity', name: 'Opacity',
      vi: {
        title: 'Độ trong suốt',
        def: 'Một khối nhìn xuyên qua được nhiều hay ít. 100% là đặc, 0% là không thấy gì.',
        root: 'Máy trộn màu của khối với màu nằm phía sau theo tỉ lệ bạn đặt. Nó áp lên cả khối, gồm chữ và ảnh bên trong. Ở mức 0% khối vẫn còn đó và vẫn nhận cú bấm, chỉ là không ai thấy.',
        like: 'Kính cửa sổ dán phim: phim càng nhạt càng thấy rõ bên ngoài.',
        when: 'Lớp phủ trên ảnh, hiệu ứng hiện dần, mục tạm thời không dùng được.',
        trap: 'Giảm opacity của cả thẻ chỉ để nền nhạt đi. Chữ bên trong cũng mờ theo và khó đọc. Hãy chỉ làm trong suốt màu nền.',
        say: ['làm mờ đi', 'nhìn xuyên qua được', 'khối trong suốt', 'chữ bị nhạt theo nền', 'thấy cả thứ phía sau', 'vô hình mà vẫn bấm trúng', 'độ mờ', 'transparent'],
        not: { blur: 'Blur làm nhoè nét, opacity làm nhìn xuyên qua.', disabled: 'Disabled là trạng thái bị khoá. Trông mờ chỉ là cách thể hiện, còn opacity không khoá nút.', fade: 'Fade là chuyển động đổi opacity theo thời gian.' },
        knobs: [['Mức', ['50%', '80%, chỉ hơi trong', '30%, rất nhạt']], ['Áp lên', ['chỉ màu nền, chữ giữ nguyên', 'cả khối']]],
      },
      en: {
        title: 'How see-through it is',
        def: 'How much you can see through a block. 100% is solid, 0% is invisible.',
        root: 'The computer mixes the block’s color with whatever is behind it, in the proportion you set. It applies to the whole block, including text and pictures inside. At 0% the block is still there and still catches clicks. You just cannot see it.',
        like: 'Tinted film on a window. The lighter the film, the more you see outside.',
        when: 'A layer over a photo, a fade-in effect, an item that is not available for now.',
        trap: 'Lowering the opacity of a whole card just to soften its background. The text fades too and gets hard to read. Make only the background color see-through.',
        say: ['make it see-through', 'faded block', 'text fades with the background', 'can see what is behind it', 'invisible but still clickable', 'transparency', 'transparent'],
        not: { blur: 'Blur smears the detail. Opacity lets you see through.', disabled: 'Disabled is a locked state. Looking faded is only how it is shown, and opacity does not lock a button.', fade: 'A fade is motion that changes opacity over time.' },
        knobs: [['Level', ['50%', '80%, only slightly see-through', '30%, very faint']], ['Applies to', ['only the background color, text stays solid', 'the whole block']]],
      },
      src: [['MDN: opacity', 'https://developer.mozilla.org/en-US/docs/Web/CSS/opacity']],
      demo: () => {
        const card = cls => `<div class="abs tile ${cls}"><b>${_('Trà đào', 'Peach tea')}</b><span>${_('45.000đ', '$4.50')}</span></div>`;
        return `<div class="abs stripes"></div><div class="abs sel spot"></div>${card('thin')}${card('t-hide')}
        <div class="abs slot"><i class="thumb t-move" style="--dx:-90px"></i></div><b class="abs pc t-hide">100%</b><b class="abs pc t-show">40%</b>`;
      },
      css: `.stripes{left:50px;top:18px;width:220px;height:118px;border-radius:10px;background:repeating-linear-gradient(45deg,var(--d-mute) 0 8px,var(--d-bg) 8px 20px)}.spot,.tile{left:100px;top:42px;width:120px;height:70px}.tile{border-radius:9px;background:var(--d-key);color:var(--d-onkey);display:grid;place-content:center;justify-items:center;gap:2px}.tile b{font-size:15px}.thin{opacity:.4}.slot{left:50px;top:164px;width:164px;height:4px;border-radius:2px;background:var(--d-mute)}.thumb{position:absolute;right:0;top:-6px;width:16px;height:16px;border-radius:50%;background:var(--d-key);border:2px solid var(--d-bg)}.pc{right:50px;top:157px;font-size:14px;line-height:18px}`,
    },
    {
      id: 'blur', name: 'Blur',
      vi: {
        title: 'Làm nhoè',
        def: 'Hình bị nhoè đi như nhìn qua kính mờ: còn thấy màu, không còn thấy chi tiết.',
        root: 'Mỗi điểm ảnh được trộn với các điểm xung quanh, trộn càng rộng càng nhoè. Có hai kiểu: làm nhoè chính khối đó, hoặc chỉ làm nhoè phần nằm sau một tấm nửa trong suốt để chữ trên tấm đó dễ đọc.',
        like: 'Cửa kính mờ phòng tắm: biết có người bên trong nhưng không thấy rõ là ai.',
        when: 'Thanh đầu trang nằm trên nội dung đang cuộn, nền sau hộp thoại.',
        trap: 'Dùng blur để giấu dữ liệu, như số điện thoại hay nội dung trả phí. Nó chỉ che mắt, chữ thật vẫn nằm trong trang và người biết cách sẽ đọc được. Thứ cần giấu thì đừng gửi xuống trang.',
        say: ['làm nhoè nền', 'nền kính mờ', 'hiệu ứng kính như iPhone', 'thanh trên cùng nhìn xuyên thấy mờ mờ', 'che mờ nội dung', 'glassmorphism', 'frosted glass'],
        not: { opacity: 'Opacity làm nhìn xuyên qua nhưng thứ phía sau vẫn sắc nét.', skeleton: 'Skeleton là các khối xám giữ chỗ khi đang tải, không phải nội dung bị nhoè.' },
        knobs: [['Làm nhoè cái gì', ['chỉ phần nằm sau tấm kính', 'chính tấm ảnh']], ['Độ nhoè', ['mạnh, không còn đọc được chữ phía sau', 'nhẹ, vẫn đoán ra hình']]],
      },
      en: {
        title: 'Out-of-focus effect',
        def: 'The picture goes soft, like looking through frosted glass: you see colors but no detail.',
        root: 'Each pixel is mixed with the pixels around it, and the wider the mix, the softer the result. There are two kinds: blurring the block itself, or blurring only what lies behind a half-clear panel so text on the panel stays readable.',
        like: 'A frosted bathroom window. You can tell someone is there, but not who.',
        when: 'A top bar over scrolling content, the background behind a dialog.',
        trap: 'Using blur to hide data, such as phone numbers or paid content. It only fools the eye. The real text is still in the page and someone who knows how can read it. If it must stay secret, do not send it to the page.',
        say: ['blurry background', 'frosted glass effect', 'glass look like iPhone', 'top bar you can half see through', 'hide content by blurring', 'glassmorphism'],
        not: { opacity: 'Opacity lets you see through, but what is behind stays sharp.', skeleton: 'A skeleton is grey placeholder blocks while loading, not blurred content.' },
        knobs: [['What gets blurred', ['only what is behind the glass panel', 'the image itself']], ['Strength', ['strong, text behind cannot be read', 'light, shapes can still be guessed']]],
      },
      src: [['MDN: blur()', 'https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/blur'], ['MDN: backdrop-filter', 'https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter'], ['NN/g: Glassmorphism', 'https://www.nngroup.com/articles/glassmorphism/']],
      demo: () => {
        const list = `<div class="feed">${[_('Áo khoác gió 350.000', 'Rain jacket $35.00'), _('Tất len 45.000', 'Wool socks $4.50'), _('Mũ vải 90.000', 'Cotton cap $9.00'), _('Khăn choàng 120.000', 'Scarf $12.00'), _('Găng tay 60.000', 'Gloves $6.00')].map(s => `<div class="row"><i class="blk"></i>${s}</div>`).join('')}</div>`;
        return `<div class="abs view">${list}<div class="abs frost t-show"><div class="soft">${list}</div><i class="abs veil"></i></div></div><div class="abs head sel"><b>${_('Cửa hàng', 'My shop')}</b><span class="push">${ic('search', 16)}</span></div>`;
      },
      css: `.view{left:50px;top:16px;width:220px;height:170px;border:1px solid var(--d-line);border-radius:12px;background:var(--d-bg);overflow:hidden}.feed{position:absolute;left:12px;top:6px;width:200px;display:grid;gap:8px;font-size:13px;white-space:nowrap}.blk{width:28px;height:28px;border-radius:6px;background:var(--d-mute)}.frost{left:0;right:0;top:0;height:42px;overflow:hidden;background:var(--d-bg);border-bottom:1px solid var(--d-line)}.soft{position:absolute;inset:0;filter:blur(7px)}.veil{inset:0;background:color-mix(in srgb,var(--d-bg) 55%,transparent)}.head{left:55px;top:21px;width:210px;height:33px;display:flex;align-items:center;padding:0 9px;font-size:16px}`,
    },
    {
      id: 'icon', name: 'Icon',
      vi: {
        title: 'Biểu tượng nhỏ',
        def: 'Hình vẽ nhỏ, đơn giản, đứng thay hoặc đứng cạnh chữ để nhận ra nhanh, như thùng rác hay kính lúp.',
        root: 'Mắt nhận ra hình quen nhanh hơn đọc chữ, nhưng chỉ khi hình đó thật sự quen. Các biểu tượng trong một bộ thường được vẽ trên cùng một ô lưới, cùng độ dày nét, nên đứng cạnh nhau mới thấy đều.',
        like: 'Biển báo giao thông: liếc qua là hiểu, miễn là bạn từng thấy biển đó.',
        when: 'Bên cạnh nhãn trong menu, trên nút hẹp, đánh dấu trạng thái.',
        trap: 'Chỉ để hình mà không có chữ. Ngoài vài hình quen như nhà, máy in, kính lúp, mỗi người sẽ đoán một kiểu.',
        say: ['hình nhỏ cạnh chữ', 'biểu tượng', 'ký hiệu trên nút', 'hình thùng rác', 'icon mỗi cái một kiểu', 'icon bị lệch so với chữ', 'không hiểu hình này nghĩa là gì', 'hình trái tim, hình giỏ hàng nhỏ xíu'],
        not: { svg: 'SVG là một loại tệp. Icon là hình nhỏ, và thường được lưu bằng SVG.', 'icon-button': 'Icon button là nút bấm chỉ có hình, còn icon chỉ là cái hình.', avatar: 'Avatar là ảnh đại diện của một người.' },
        knobs: [['Kiểu vẽ', ['nét mảnh, cả trang một bộ', 'tô đặc, cả trang một bộ']], ['Kích thước', ['16px cạnh chữ nhỏ', '20px cạnh chữ thường', '24px khi đứng riêng']], ['Chữ đi kèm', ['luôn có nhãn bên cạnh', 'chỉ hình, có chú thích khi rê chuột, chỉ trên máy tính']]],
      },
      en: {
        title: 'Small symbol',
        def: 'A small, simple drawing used instead of words or beside them for quick recognition, like a trash can or a magnifying glass.',
        root: 'The eye recognizes a familiar shape faster than it reads a word, but only if the shape really is familiar. Icons in one set are usually drawn on the same grid with the same stroke thickness, which is why they look even side by side.',
        like: 'Road signs. One glance is enough, as long as you have seen that sign before.',
        when: 'Beside labels in a menu, on narrow buttons, to mark a status.',
        trap: 'Showing the picture with no words. Apart from a few known ones, like home, print and search, everyone guesses something different.',
        say: ['small picture next to text', 'symbol on a button', 'trash can picture', 'icons do not match each other', 'icon not lined up with text', 'do not know what this picture means', 'little heart or cart symbol', 'tiny symbols in the menu'],
        not: { svg: 'SVG is a file type. An icon is a small picture, often saved as SVG.', 'icon-button': 'An icon button is a button showing only a picture. The icon is just the picture.', avatar: 'An avatar is the picture of a person.' },
        knobs: [['Style', ['thin lines, one set for the whole site', 'filled shapes, one set for the whole site']], ['Size', ['16px beside small text', '20px beside normal text', '24px on its own']], ['Words', ['always a label beside it', 'picture only, with a hint on hover, computers only']]],
      },
      src: [['NN/g: Icon Usability', 'https://www.nngroup.com/articles/icon-usability/'], ['Carbon: Icons', 'https://carbondesignsystem.com/elements/icons/usage/'], ['Lucide: Icon design guide', 'https://lucide.dev/contribute/icons/design-principles']],
      demo: () => `<svg class="abs beam t-show" width="60" height="120" viewBox="0 0 60 120"><path d="M0 0 60 72V96L0 120z" fill="var(--d-line)"/></svg><div class="panel abs list"><div class="item">${ic('edit', 16)}${_('Sửa', 'Edit')}</div><div class="item">${ic('copy', 16)}${_('Nhân bản', 'Duplicate')}</div><div class="item"><span class="sel">${ic('trash', 16)}</span>${_('Xoá', 'Delete')}</div></div>
        <div class="abs zoom t-show" style="--dx:40px;--s:.6"><svg class="abs" width="120" height="120" viewBox="0 0 24 24" stroke="var(--d-line)" stroke-width=".1">${Array.from({ length: 23 }, (x, i) => `<path d="M${i + 1} 0V24M0 ${i + 1}H24"/>`).join('')}</svg><div class="abs">${ic('trash', 120)}</div></div><span class="abs mute small lab t-show">${_('lưới 24 × 24 ô', '24 × 24 grid')}</span>`,
      css: `.list{left:184px;top:40px;width:120px;height:114px;padding:6px;display:grid}.list .item{height:auto;gap:12px;padding:0 10px}.beam{left:142px;top:31px;opacity:.6}.zoom{left:22px;top:31px;width:120px;height:120px;background:var(--d-bg);outline:1px solid var(--d-line)}.lab{left:22px;width:120px;text-align:center;top:160px}`,
    },
    {
      id: 'svg', name: 'SVG',
      vi: {
        title: 'Hình vẽ bằng nét, phóng to không vỡ',
        def: 'Một loại tệp hình phóng to bao nhiêu cũng nét, thường dùng cho logo và biểu tượng.',
        root: 'Ảnh thường như PNG, JPG lưu màu của từng ô vuông nhỏ, phóng to thì các ô lộ ra. SVG lưu lời chỉ dẫn vẽ: đường cong đi từ đâu tới đâu, tô màu gì. Phóng to thì máy tính lại và vẽ mới, nên mép luôn sắc.',
        like: 'Ảnh chụp cái bánh so với công thức làm bánh. Có công thức thì muốn làm cỡ nào cũng được.',
        when: 'Logo, biểu tượng, hình minh hoạ phẳng, biểu đồ.',
        trap: 'Dùng SVG cho ảnh chụp. Hàng vạn mảng màu làm tệp rất nặng. Ảnh chụp nên dùng JPG, WebP hoặc AVIF.',
        say: ['logo bị vỡ khi phóng to', 'hình bị mờ trên màn hình nét', 'biểu tượng bị rỗ', 'file logo phóng to không vỡ', 'hình vector', 'đổi màu icon bằng code', 'file .svg'],
        not: { icon: 'Icon là hình nhỏ có ý nghĩa. SVG là loại tệp thường dùng để lưu nó.', thumbnail: 'Thumbnail là bản thu nhỏ của một tấm ảnh, thường là ảnh điểm.' },
        knobs: [['Dùng cho', ['logo và mọi biểu tượng', 'cả hình minh hoạ lớn']], ['Màu', ['đổi theo màu chữ xung quanh', 'giữ nguyên màu trong tệp']]],
      },
      en: {
        title: 'Image that stays sharp at any size',
        def: 'A kind of image file that stays crisp however large you make it, often used for logos and icons.',
        root: 'Ordinary images such as PNG and JPG store the color of every tiny square, and enlarging them reveals the squares. An SVG stores drawing instructions: where a curve starts, where it ends, what to fill. When you enlarge it, the computer works them out again, so the edge is always sharp.',
        like: 'A photo of a cake versus the recipe. With the recipe you can bake it in any size.',
        when: 'Logos, icons, flat illustrations, charts.',
        trap: 'Using SVG for a photograph. Tens of thousands of color patches make the file very heavy. Use JPG, WebP or AVIF for photos.',
        say: ['logo looks blocky when enlarged', 'image blurry on a sharp screen', 'jagged icon', 'logo file that scales', 'vector image', 'change icon color in code', '.svg file'],
        not: { icon: 'An icon is a small picture with a meaning. SVG is the file type often used to store it.', thumbnail: 'A thumbnail is a small version of a picture, usually made of pixels.' },
        knobs: [['Used for', ['the logo and every icon', 'large illustrations as well']], ['Color', ['follows the text color around it', 'keeps the colors in the file']]],
      },
      src: [['MDN: SVG', 'https://developer.mozilla.org/en-US/docs/Web/SVG'], ['MDN: Vector graphics in HTML', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Including_vector_graphics_in_HTML']],
      demo: () => {
        const map = ['.XXX...XXX.', 'XXXXX.XXXXX', 'XXXXXXXXXXX', 'XXXXXXXXXXX', 'XXXXXXXXXXX', '.XXXXXXXXX.', '..XXXXXXX..', '...XXXXX...', '....XXX....', '.....X.....'];
        const dots = map.flatMap((r, y) => [...r].map((c, x) => c === 'X' ? `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>` : '')).join('');
        const knots = [[12, 20], [4, 9], [12, 8], [20, 9]].map(([x, y]) => `<rect x="${x - .5}" y="${y - .5}" width="1" height="1"/>`).join('');
        return `<div class="abs box" style="left:30px"><svg class="grow" width="96" height="88" viewBox="0 0 11 10" fill="var(--d-ink)">${dots}<path class="t-show" stroke="var(--d-bg)" stroke-width=".06" d="${map.map((x, i) => `M0 ${i}H11M${i + 1} 0V10`).join('')}"/></svg></div><div class="abs box sel" style="left:172px"><svg class="grow" width="96" height="88" viewBox="3.4 4 17.2 16.6" fill="var(--d-ink)"><path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/><g class="t-late" fill="var(--d-bg)" stroke="var(--d-ink)" stroke-width=".3">${knots}</g></svg></div>
        <div class="abs cap" style="left:30px"><b>PNG</b><span class="mute">${_('nhiều ô màu', 'colored squares')}</span></div><div class="abs cap" style="left:172px"><b>SVG</b><span class="mute">${_('nét vẽ', 'drawn curves')}</span></div>`;
      },
      css: `.box{top:20px;width:118px;height:118px;border-radius:9px;background:var(--d-bg);border:1px solid var(--d-line);display:grid;place-items:center}.grow{animation-name:svg-grow}.cap{top:150px;width:118px;display:grid;justify-items:center;white-space:nowrap}`,
      frames: `@keyframes svg-grow{0%,26%{transform:scale(.17)}40%,88%{transform:none}97%,to{transform:scale(.17)}}`,
    },
    {
      id: 'visual-hierarchy', name: 'Visual hierarchy',
      vi: {
        title: 'Thứ tự mắt nhìn',
        def: 'Cách sắp xếp to nhỏ, đậm nhạt, xa gần để người xem biết nhìn gì trước, gì sau.',
        root: 'Người ta lướt màn hình chứ ít khi đọc hết, và mắt dừng ở thứ khác biệt nhất. Thứ bậc là quyết định trước cái gì quan trọng nhất, rồi dùng cỡ chữ, màu và khoảng trống cho nó nổi lên, đồng thời cho phần còn lại lùi xuống.',
        like: 'Trang nhất tờ báo: tít lớn đọc trước, rồi tới đoạn dẫn, rồi mới tới bài.',
        when: 'Trang nhìn rối, không biết bắt đầu từ đâu, hoặc người dùng không thấy nút cần bấm.',
        trap: 'Thấy chưa nổi thì cứ phóng to thêm, cuối cùng cái gì cũng to. Muốn một thứ nổi lên, hãy làm những thứ khác nhỏ và nhạt đi.',
        say: ['nhìn rối không biết xem gì trước', 'mọi thứ nổi ngang nhau', 'nút quan trọng không thấy đâu', 'trang bị phẳng thiếu điểm nhấn', 'cần làm nổi bật giá tiền', 'thứ bậc thị giác', 'phân cấp thông tin'],
        not: { 'type-scale': 'Type scale là bộ cỡ chữ, một trong các công cụ tạo thứ bậc.', 'white-space': 'White space là khoảng trống, cũng là một công cụ để tách thứ quan trọng ra.', alignment: 'Alignment là xếp cho thẳng hàng, không nói cái nào quan trọng hơn.' },
        knobs: [['Nhìn thấy đầu tiên', ['tên và giá', 'nút hành động chính', 'hình ảnh']], ['Phần còn lại', ['nhỏ và nhạt hơn', 'giữ cỡ, chỉ nhạt màu đi']]],
      },
      en: {
        title: 'The order the eye follows',
        def: 'Arranging size, weight, color and spacing so people know what to look at first and what comes next.',
        root: 'People scan a screen and rarely read all of it, and the eye stops at whatever is most different. Hierarchy means deciding what matters most, then using size, color and space to bring it forward while the rest steps back.',
        like: 'A newspaper front page: big headline first, then the summary, then the story.',
        when: 'A page feels messy, there is no clear place to start, or people miss the button they need.',
        trap: 'Making things bigger each time they do not stand out, until everything is big. To lift one thing, make the others smaller and quieter.',
        say: ['page is messy, do not know where to look', 'everything stands out equally', 'people miss the important button', 'looks flat with no focus', 'make the price stand out', 'information hierarchy'],
        not: { 'type-scale': 'A type scale is a set of text sizes, one of the tools for building hierarchy.', 'white-space': 'White space is empty room, another tool for setting the important thing apart.', alignment: 'Alignment lines things up. It does not say which one matters more.' },
        knobs: [['Seen first', ['the name and price', 'the main action button', 'the image']], ['Everything else', ['smaller and quieter', 'same size, only paler']]],
      },
      src: [['NN/g: Visual Hierarchy', 'https://www.nngroup.com/articles/visual-hierarchy-ux-definition/']],
      demo: () => {
        const t = [_('Áo khoác gió', 'Rain jacket'), _('350.000đ', '$35.00'), _('Vải dù, có mũ, 3 màu', 'Nylon, hood, 3 colors'), _('Mua ngay', 'Buy now'), _('So sánh', 'Compare')];
        return `<div class="panel abs sel item1"></div><div class="abs item1 same t-hide">${t.map(s => `<span>${s}</span>`).join('')}</div>
        <div class="abs item1 t-show"><b style="font-size:20px">${t[0]}</b><b style="font-size:15px">${t[1]}</b><span class="mute small">${t[2]}</span><div class="row foot2"><span class="btn">${t[3]}</span><span class="mute small">${t[4]}</span></div></div>
        ${[[1, 43], [2, 76], [3, 139]].map(([n, y]) => `<i class="abs n t-late" style="top:${y}px">${n}</i>`).join('')}`;
      },
      css: `.item1{left:82px;top:22px;width:178px;height:156px;padding:16px;display:flex;flex-direction:column;gap:7px;white-space:nowrap}.same{gap:10px;color:var(--d-mute)}.foot2{margin-top:auto;gap:14px}.n{left:44px;width:20px;height:20px;border-radius:50%;background:var(--d-key);color:var(--d-onkey);display:grid;place-items:center;font-size:11px;font-weight:600}`,
    },
  ],
});
