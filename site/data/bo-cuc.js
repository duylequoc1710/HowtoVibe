{
// Vùng gạch chéo = khoảng cách đang được đo; .tag = nhãn đo.
const hatch = `.hatch{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--sel) 38%,transparent) 0 1px,transparent 1px 6px),color-mix(in srgb,var(--sel) 12%,transparent)}.hatch.sel::after{inset:0}`;
const tag = `.tag{background:var(--sel);color:var(--d-bg);font-size:10.5px;font-weight:600;line-height:16px;padding:0 5px;border-radius:4px;white-space:nowrap}`;
G({
  id: 'g-bo-cuc',
  vi: { name: 'Bố cục', note: 'Trên màn hình, mọi thứ đều là những chiếc hộp. Bố cục là việc quyết định hộp nào nằm trong hộp nào, cách nhau bao xa, và xếp lại ra sao khi màn hình đổi cỡ.' },
  en: { slug: 'layout', name: 'Layout', note: 'Everything on a screen is a box. Layout decides which box sits inside which, how far apart they are, and how they rearrange when the screen changes size.' },
  terms: [
    {
      id: 'container', name: 'Container',
      vi: {
        title: 'Khung giữ nội dung',
        def: 'Khung vô hình bọc nội dung chính, không cho nó rộng quá một mức. Trên màn hình lớn, bạn thấy nội dung nằm gọn ở giữa và hai bên để trống.',
        root: 'Dòng chữ quá dài thì mắt khó tìm về đúng đầu dòng kế tiếp, nên người ta đặt bề rộng tối đa cho khung. Màn hình hẹp hơn mức đó thì khung co theo, rộng hơn thì phần dư chia đều sang hai bên.',
        like: 'Cột báo: tờ giấy rộng đến đâu thì mỗi cột chữ vẫn chỉ rộng vừa tầm mắt.',
        when: 'Hầu như trang nào cũng cần, nhất là khi mở trên màn hình máy tính lớn.',
        trap: 'Đặt bề rộng cố định thay vì bề rộng tối đa. Trên điện thoại, khung rộng hơn màn hình nên phải kéo ngang mới đọc hết.',
        say: ['nội dung dàn hết màn hình', 'chữ kéo dài quá', 'gom nội dung vào giữa', 'hai bên để trống', 'trang nhìn loãng trên màn hình to', 'giới hạn chiều rộng', 'khung bao ngoài', 'max width', 'wrapper'],
        not: { padding: 'Padding là khoảng đệm bên trong một hộp. Container là cái hộp giữ cả phần nội dung.', grid: 'Grid chia chỗ bên trong thành hàng và cột. Container chỉ giới hạn bề rộng bên ngoài.' },
        knobs: [['Rộng tối đa', ['khoảng 1200px cho trang nhiều mục', 'khoảng 700px cho bài viết để đọc', 'trải hết chiều ngang']], ['Trên điện thoại', ['chừa lề hai bên 16px', 'chừa lề hai bên 24px']]],
      },
      en: {
        title: 'Frame that holds the content',
        def: 'An invisible frame around the main content that stops it from getting too wide. On a large screen the content sits in the middle with empty space on both sides.',
        root: 'When a line of text is too long, the eye struggles to find the start of the next one, so the frame gets a maximum width. On a narrower screen it shrinks to fit. On a wider one the leftover space is split between the two sides.',
        like: 'A newspaper column: however wide the sheet is, each column stays comfortable to read.',
        when: 'On nearly every page, especially when it is opened on a big computer screen.',
        trap: 'Setting a fixed width instead of a maximum width. On a phone the frame is wider than the screen, so people must scroll sideways to read.',
        say: ['content stretches across the whole screen', 'lines of text are too long', 'keep everything in the middle', 'empty space on both sides', 'page looks spread out on a big monitor', 'limit the width', 'max width', 'wrapper'],
        not: { padding: 'Padding is the cushion inside one box. The container is the box that holds the whole content.', grid: 'A grid divides the inside into rows and columns. A container only limits the outer width.' },
        knobs: [['Maximum width', ['about 1200px for a page with many sections', 'about 700px for an article', 'the full width of the screen']], ['On phones', ['keep 16px free on each side', 'keep 24px free on each side']]],
      },
      src: [['Bootstrap: Containers', 'https://getbootstrap.com/docs/5.3/layout/containers/'], ['W3C: Understanding Visual Presentation', 'https://www.w3.org/WAI/WCAG21/Understanding/visual-presentation.html']],
      demo: () => win('', 'inset:22px 10px -12px')
        + `<div class="abs t-hide col" style="left:16px;right:16px;top:54px"><b>${_('Cách pha cà phê', 'How to brew coffee')}</b>${ln('100%')}${ln('100%')}${ln('98%')}${ln('100%')}${ln('99%')}${ln('60%')}</div>`
        + `<div class="abs t-show" style="left:85px;top:54px;--s:1.12"><div class="sel col" style="width:150px;height:140px"><b>${_('Cách pha cà phê', 'How to brew coffee')}</b>${ln('100%')}${ln('94%')}<div class="img" style="height:46px">${ic('image', 18)}</div>${ln('100%')}${ln('90%')}${ln('60%')}</div></div>`
        + [16, 245].map(x => `<div class="abs t-show side" style="left:${x}px"><i class="bar2"></i><span class="small mute">${_('trống', 'empty')}</span></div>`).join(''),
      css: `.side{width:59px;top:104px;display:grid;justify-items:center;gap:4px}.bar2{width:100%;height:7px;border:1px solid var(--d-mute);border-width:0 1px;background:linear-gradient(var(--d-mute),var(--d-mute)) center/100% 1px no-repeat}`,
    },
    {
      id: 'grid', name: 'Grid',
      vi: {
        title: 'Lưới hàng và cột',
        def: 'Các ô xếp thẳng hàng cả chiều ngang lẫn chiều dọc, như bảng ô vuông vô hình phía sau trang.',
        root: 'Người làm chia khung thành hàng và cột trước, rồi mới thả nội dung vào từng ô. Vì mọi thứ dùng chung một bộ đường kẻ nên ô hàng dưới luôn thẳng với ô hàng trên, và một món có thể chiếm nhiều ô.',
        like: 'Giấy kẻ ô: đường kẻ có sẵn, bạn chỉ chọn vẽ vào ô nào.',
        when: 'Danh sách sản phẩm, thư viện ảnh, trang tổng quan có nhiều khối số liệu.',
        trap: 'Cố định 4 cột cho mọi màn hình. Trên điện thoại mỗi cột hẹp đến mức chữ gãy thành từng từ.',
        say: ['xếp thành nhiều ô đều nhau', 'chia cột', 'ba sản phẩm một hàng', 'các ô không thẳng hàng', 'xếp như lưới ảnh', 'ô to ô nhỏ ghép lại', 'bố cục dạng lưới', 'bento'],
        not: { flexbox: 'Flexbox xếp theo một hàng hoặc một cột. Grid điều khiển cả hàng và cột cùng lúc.', table: 'Table là bảng dữ liệu để đọc và so sánh. Grid chỉ là cách sắp chỗ.' },
        knobs: [['Số cột', ['3 cột trên máy tính, 1 cột trên điện thoại', '4 cột trên máy tính, 2 cột trên điện thoại', 'tự chia, mỗi ô rộng ít nhất 200px']], ['Kích thước ô', ['các ô bằng nhau', 'ô nổi bật chiếm 2 cột']]],
      },
      en: {
        title: 'Rows and columns',
        def: 'Boxes that line up both across and down, as if an invisible sheet of squares sat behind the page.',
        root: 'The space is divided into rows and columns first, then content is placed into the cells. Everything shares the same set of lines, so a box in one row lines up with the box above it, and one item can span several cells.',
        like: 'Squared paper: the lines are already there and you choose which squares to fill.',
        when: 'Product lists, photo galleries, dashboards with many blocks of numbers.',
        trap: 'Forcing 4 columns on every screen. On a phone each column gets so narrow that text breaks after every word.',
        say: ['equal boxes in rows', 'split into columns', 'three products per row', 'boxes do not line up', 'layout like a photo gallery', 'big and small tiles together', 'grid layout', 'bento'],
        not: { flexbox: 'Flexbox arranges things along one row or one column. A grid controls rows and columns together.', table: 'A table holds data to read and compare. A grid is only a way to place things.' },
        knobs: [['Columns', ['3 on computers, 1 on phones', '4 on computers, 2 on phones', 'as many as fit, each at least 200px wide']], ['Box size', ['all the same', 'a featured box takes 2 columns']]],
      },
      src: [['MDN: Grid and other layout methods', 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods'], ['web.dev: Macro layouts', 'https://web.dev/learn/design/macro-layouts']],
      demo: () => [0, 1, 2].map(n => `<div class="abs t-show track" style="left:${50 + n * 80}px"><span class="small mute">${_('cột', 'col')} ${n + 1}</span></div>`).join('')
        + `<div class="abs t-show" style="left:50px;top:42px;z-index:2"><div class="sel" style="width:232px;height:142px"></div></div><div class="abs" style="left:50px;top:42px">${[
          [0, 0, 152, 18, 9, `<b>${_('Doanh thu', 'Revenue')}</b><svg width="130" height="28" viewBox="0 0 130 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M1 25 26 17l25 5 26-13 25 5L129 2"/></svg>`],
          [160, 0, 72, -14, 14, `${ic('cart', 16)}<b>${_('38 đơn', '38 orders')}</b>`],
          [0, 75, 72, 12, 8, `${ic('user', 16)}<b>${_('12 khách', '12 guests')}</b>`],
          [80, 75, 72, 9, -9, `${ic('star', 16)}<b>4,8</b>`.replace('4,8', _('4,8', '4.8'))],
          [160, 75, 72, -8, -13, `${ic('box', 16)}<b>${_('6 món', '6 items')}</b>`],
        ].map(([x, y, w, dx, dy, inner]) => `<div class="abs t-move" style="left:${x - dx}px;top:${y - dy}px;--dx:${dx}px;--dy:${dy}px"><div class="tile" style="width:${w}px">${inner}</div></div>`).join('')}</div>`,
      css: `.track{top:16px;width:72px;bottom:0;text-align:center;background:var(--d-fill);padding-top:2px}.tile{height:67px;padding:9px;background:var(--d-bg);border:1px solid var(--d-line);border-radius:8px;display:flex;flex-direction:column;justify-content:space-between;font-size:11.5px;white-space:nowrap}`,
    },
    {
      id: 'flexbox', name: 'Flexbox',
      vi: {
        title: 'Xếp một hàng co giãn',
        def: 'Các món nằm nối nhau trên một hàng hoặc một cột, tự co giãn hay giãn cách để vừa với chỗ có sẵn.',
        root: 'Trình duyệt xem mỗi món cần bao nhiêu chỗ, rồi lấy phần dư chia ra: cho một món giãn dài, hoặc cho khoảng cách giữa các món. Thiếu chỗ thì các món co lại, và chỉ xuống dòng nếu bạn cho phép.',
        like: 'Mấy người ngồi chung băng ghế dài: đông thì ngồi sát lại, vắng thì có người ngồi rộng ra.',
        when: 'Thanh đầu trang, dãy nút, một dòng gồm ảnh, tên và nút bấm.',
        trap: 'Quên cho phép xuống dòng. Màn hình hẹp thì các món bị ép méo hoặc tràn ra ngoài khung.',
        say: ['xếp các nút nằm ngang', 'cho nằm cùng một hàng', 'đẩy nút sang bên phải', 'ô tìm kiếm giãn hết chỗ trống', 'nút bị rớt xuống dòng', 'dàn đều các mục', 'flex', 'canh giữa theo hàng'],
        not: { grid: 'Grid giữ thẳng cả hàng lẫn cột. Flexbox chỉ lo từng hàng một.', gap: 'Gap là khoảng hở giữa các món. Flexbox là cách xếp các món đó.' },
        knobs: [['Hướng xếp', ['nằm ngang', 'xếp dọc']], ['Chỗ dư', ['cho một món giãn ra lấp đầy', 'đẩy các món ra hai đầu', 'gom hết vào giữa']], ['Khi thiếu chỗ', ['tự xuống dòng', 'vẫn một hàng, vuốt ngang để xem']]],
      },
      en: {
        title: 'Flexible row of items',
        def: 'Items sit next to each other in one row or one column, and stretch, shrink or spread out to fit the space.',
        root: 'The browser checks how much room each item needs, then shares out what is left: to an item that may stretch, or to the space between items. When room is short the items shrink, and they move to a new line only if you allow it.',
        like: 'People sharing a long bench: when it is crowded they squeeze up, when it is empty someone spreads out.',
        when: 'A header bar, a set of buttons, a line with a photo, a name and a button.',
        trap: 'Forgetting to allow a new line. On a narrow screen the items get squashed or spill out of the frame.',
        say: ['put the buttons side by side', 'keep them on one line', 'push the button to the right', 'search box should fill the rest', 'button drops to the next line', 'spread the items evenly', 'flex', 'center things in a row'],
        not: { grid: 'A grid keeps rows and columns lined up. Flexbox deals with one line at a time.', gap: 'Gap is the space between the items. Flexbox is how the items are arranged.' },
        knobs: [['Direction', ['side by side', 'stacked']], ['Leftover space', ['one item stretches to fill it', 'items pushed to both ends', 'everything gathered in the middle']], ['When space runs out', ['move to a new line', 'stay on one line and swipe sideways']]],
      },
      src: [['MDN: Basic concepts of flexbox', 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox']],
      demo: () => win(`<div style="height:34px"></div><div class="row" style="width:100%;margin-top:22px">${[1, 2, 3].map(() => `<div class="img" style="flex:1;height:62px">${ic('image', 16)}</div>`).join('')}</div>`)
        + `<div class="abs sel line" style="left:39px;top:57px"><span class="abs logo">${ic('home', 15)}</span><div class="abs find">${ic('search', 12)}${_('Tìm món', 'Search')}</div><div class="abs t-hide spare"></div><div class="abs t-move" style="left:128px;top:3px;--dx:58px"><span class="btn">${ic('cart', 12)}2</span></div></div>`
        + `<div class="abs t-hide small mute note" style="left:221px;width:60px">${_('chỗ dư', 'spare room')}</div><div class="abs t-show small mute note" style="left:80px;width:140px">${_('ô tìm giãn ra lấp đầy', 'search grows to fill it')}</div>`,
      css: `.line{width:242px;height:32px;background:var(--d-bg)}.logo{left:3px;top:3px;width:26px;height:26px;display:grid;place-items:center;border-radius:7px;background:var(--d-fill)}.find{left:37px;top:3px;width:142px;height:26px;padding:0 9px;display:flex;align-items:center;gap:6px;background:var(--d-fill);border-radius:7px;white-space:nowrap;clip-path:inset(0 round 7px);animation-name:flexbox-grow}.spare{left:186px;right:0;top:3px;height:26px;border:1px dashed var(--d-mute);border-radius:7px}.note{top:97px;text-align:center;white-space:nowrap}`,
      frames: `@keyframes flexbox-grow{0%,28%{clip-path:inset(0 58px 0 0 round 7px)}40%,88%{clip-path:inset(0 round 7px)}97%,to{clip-path:inset(0 58px 0 0 round 7px)}}`,
    },
    {
      id: 'padding', name: 'Padding',
      vi: {
        title: 'Khoảng đệm bên trong',
        def: 'Khoảng trống giữa nội dung và mép của chính cái hộp chứa nó.',
        root: 'Mỗi hộp có viền và có phần ruột, padding là lớp đệm nằm giữa hai thứ đó. Vì ở bên trong nên nó mang màu nền của hộp: tăng padding cho nút thì mảng màu của nút to ra theo.',
        like: 'Lớp xốp trong thùng hàng, nằm giữa món đồ và vách thùng.',
        when: 'Chữ dính sát viền, nút trông chật, hoặc muốn vùng bấm rộng hơn.',
        trap: 'Dùng padding để đẩy hai hộp xa nhau. Nền và viền của hộp cũng phình theo, trong khi thứ bạn cần là margin hoặc gap.',
        say: ['chữ bị dính sát mép', 'chữ sát viền quá', 'nút nhìn chật', 'nới bên trong ô ra', 'khoảng cách từ chữ tới viền', 'khung ôm sát chữ', 'đệm trong', 'lề trong'],
        not: { margin: 'Margin là khoảng trống bên ngoài viền, đẩy hộp khác ra xa.', gap: 'Gap là khoảng hở giữa các món nằm cạnh nhau.' },
        knobs: [['Độ rộng', ['16px đều bốn phía', '24px đều bốn phía', '8px trên dưới, 16px trái phải']], ['Áp dụng cho', ['tất cả hộp cùng loại', 'chỉ riêng hộp này']]],
      },
      en: {
        title: 'Space inside a box',
        def: 'The empty space between the content and the edge of the box that holds it.',
        root: 'Every box has an edge and something inside it, and padding is the cushion between the two. Because it is inside, it takes the background color of the box: add padding to a button and its colored area grows.',
        like: 'The foam in a parcel, between the item and the cardboard wall.',
        when: 'Text touches the border, a button looks cramped, or you want a larger area to click.',
        trap: 'Using padding to push two boxes apart. The background and border grow too, when what you need is margin or gap.',
        say: ['text touches the edge', 'text too close to the border', 'button looks cramped', 'more room inside the box', 'distance from text to border', 'frame hugs the text', 'inner spacing', 'inner margin'],
        not: { margin: 'Margin is the space outside the border that pushes other boxes away.', gap: 'Gap is the space between items that sit next to each other.' },
        knobs: [['Amount', ['16px on all sides', '24px on all sides', '8px top and bottom, 16px left and right']], ['Applies to', ['every box of this kind', 'only this box']]],
      },
      src: [['MDN: The box model', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model'], ['web.dev: Spacing', 'https://web.dev/learn/css/spacing']],
      demo: () => `<div class="abs t-hide edge" style="left:100px;top:66px;width:120px;height:68px"></div>
        <div class="abs t-show" style="left:72px;top:38px;--s:.72"><div class="sel edge" style="width:176px;height:124px"><div class="hatch fill"></div></div></div>
        <div class="abs core" style="left:101px;top:67px"><b>${_('Cà phê sữa', 'Iced latte')}</b><span class="mute">${_('Đá, ít ngọt', 'Less sugar')}</span><b>${_('35.000đ', '$3.50')}</b></div>
        ${[[147, 45], [147, 139], [73, 92], [222, 92]].map(([x, y]) => `<span class="abs t-show tag" style="left:${x}px;top:${y}px">28</span>`).join('')}`,
      css: hatch + tag + `.edge{background:var(--d-bg);border:1.5px solid var(--d-ink);border-radius:10px}.fill{position:absolute;inset:0;border-radius:8px}.core{width:118px;height:66px;background:var(--d-bg);border-radius:7px;display:flex;flex-direction:column;justify-content:space-between;font-size:14px}`,
    },
    {
      id: 'margin', name: 'Margin',
      vi: {
        title: 'Khoảng cách bên ngoài',
        def: 'Khoảng trống bao quanh phía ngoài một cái hộp, giữ các hộp khác không dính vào nó.',
        root: 'Margin nằm ngoài viền nên trong suốt, không mang màu nền của hộp. Khi hai khối xếp dọc theo kiểu mặc định của trang, margin của chúng gộp lại và lấy số lớn hơn, nên đặt 20 với 30 chỉ ra 30.',
        like: 'Khoảng đất chừa quanh ngôi nhà để không sát vách hàng xóm.',
        when: 'Hai khối dính vào nhau, hoặc muốn tách một phần ra khỏi phần trên nó.',
        trap: 'Đặt margin riêng cho từng món trong danh sách. Món cuối bị thừa một khoảng và các khoảng dễ lệch nhau, dùng gap gọn hơn.',
        say: ['hai khối dính vào nhau', 'cách ra một chút', 'khoảng cách giữa hai phần', 'đẩy khối này xuống', 'phần trên và phần dưới sát quá', 'lề ngoài', 'khoảng cách bên ngoài'],
        not: { padding: 'Padding ở bên trong viền và mang màu nền của hộp.', gap: 'Gap do khung cha đặt một lần cho mọi món bên trong. Margin là của riêng từng hộp.' },
        knobs: [['Khoảng cách', ['24px', '16px', '48px giữa các phần lớn']], ['Phía nào', ['chỉ phía dưới', 'cả trên và dưới', 'cả bốn phía']]],
      },
      en: {
        title: 'Space outside a box',
        def: 'The empty space around the outside of a box that keeps other boxes from touching it.',
        root: 'Margin sits outside the border, so it is see-through and never takes the background color of the box. When two blocks are stacked in normal page flow their margins merge and the larger one wins, so 20 and 30 give 30.',
        like: 'The strip of land left around a house so it does not touch the neighbours.',
        when: 'Two blocks are stuck together, or one section needs to stand apart from the one above.',
        trap: 'Giving each item in a list its own margin. The last one ends up with extra space and the distances drift apart. Gap is simpler.',
        say: ['two blocks are stuck together', 'move them apart a bit', 'space between two sections', 'push this block down', 'sections too close to each other', 'outer spacing', 'space around the box'],
        not: { padding: 'Padding is inside the border and takes the background of the box.', gap: 'Gap is set once by the parent for all items inside. Margin belongs to each box.' },
        knobs: [['Amount', ['24px', '16px', '48px between large sections']], ['Which side', ['only below', 'above and below', 'all four sides']]],
      },
      src: [['MDN: The box model', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model'], ['web.dev: Spacing', 'https://web.dev/learn/css/spacing']],
      demo: () => {
        const say = (who, a, b) => `<div class="msg"><i class="av">${who}</i><div class="col" style="gap:5px">${ln(a)}${ln(b)}</div></div>`;
        return `<div class="abs t-show hatch sel" style="left:36px;top:56px;width:248px;height:88px"></div>
        <div class="abs t-move" style="left:60px;top:40px;--dy:-24px">${say('A', 120, 84)}</div><div class="abs" style="left:60px;top:80px">${say('B', 96, 130)}</div><div class="abs t-move" style="left:60px;top:120px;--dy:24px">${say('C', 134, 70)}</div>
        ${[[147, 60], [147, 124], [38, 92], [264, 92]].map(([x, y]) => `<span class="abs t-show tag" style="left:${x}px;top:${y}px">24</span>`).join('')}`;
      },
      css: hatch + tag + `.tag{padding:0 3px}.msg{width:200px;height:40px;padding:0 10px;display:flex;align-items:center;gap:9px;background:var(--d-bg);border:1px solid var(--d-mute);border-radius:8px}`,
    },
    {
      id: 'gap', name: 'Gap',
      vi: {
        title: 'Khoảng hở giữa các món',
        def: 'Khoảng trống đều nhau giữa các món trong cùng một hàng, cột hoặc lưới.',
        root: 'Khung cha đặt một con số và số đó áp cho mọi khe giữa các món. Nó chỉ nằm ở giữa, không thêm vào hai đầu, nên thêm hay bớt món thì khoảng cách vẫn đều.',
        like: 'Khe ron giữa các viên gạch: thợ chọn một cỡ ron rồi dùng cho cả nền nhà.',
        when: 'Dãy nút, lưới sản phẩm, danh sách thẻ, các ô trong biểu mẫu.',
        trap: 'Vừa đặt gap vừa để margin cũ trên từng món. Hai khoảng cộng lại nên rộng hơn con số bạn đã yêu cầu.',
        say: ['các ô sát nhau quá', 'giãn đều các thẻ ra', 'khoảng cách giữa các nút', 'khe hở giữa các ảnh', 'khoảng cách không đều', 'mấy nút dính vào nhau', 'gutter'],
        not: { margin: 'Margin gắn vào từng hộp và có cả ở phía ngoài cùng.', padding: 'Padding là khoảng đệm từ nội dung tới viền của một hộp.' },
        knobs: [['Độ rộng', ['16px', '8px cho nút và nhãn nhỏ', '24px cho thẻ lớn']], ['Ngang và dọc', ['bằng nhau', 'dọc rộng hơn ngang']]],
      },
      en: {
        title: 'Even space between items',
        def: 'The equal empty space between items in the same row, column or grid.',
        root: 'The parent sets one number and it applies to every slot between items. It exists only in between and adds nothing at the two ends, so the spacing stays even when items are added or removed.',
        like: 'The grout between tiles: the tiler picks one width and uses it for the whole floor.',
        when: 'A set of buttons, a product grid, a list of cards, the fields of a form.',
        trap: 'Setting a gap while old margins are still on the items. The two add up, so the space is wider than you asked for.',
        say: ['boxes too close together', 'spread the cards evenly', 'space between buttons', 'space between photos', 'uneven spacing', 'buttons stuck to each other', 'gutter'],
        not: { margin: 'Margin belongs to each box and also applies on the outer sides.', padding: 'Padding is the cushion from the content to the edge of one box.' },
        knobs: [['Amount', ['16px', '8px for buttons and small labels', '24px for large cards']], ['Across and down', ['the same', 'more space down than across']]],
      },
      src: [['MDN: gap', 'https://developer.mozilla.org/en-US/docs/Web/CSS/gap'], ['web.dev: Spacing', 'https://web.dev/learn/css/spacing']],
      demo: () => {
        const card = (name, price) => `<div class="tile"><div class="img" style="height:56px">${ic('image', 18)}</div><b>${name}</b><span class="mute small">${price}</span></div>`;
        return `<div class="abs t-move" style="left:48px;top:36px;--dx:-24px">${card(_('Áo thun', 'T-shirt'), _('120k', '$12'))}</div><div class="abs" style="left:122px;top:36px">${card(_('Túi vải', 'Tote bag'), _('90k', '$9'))}</div><div class="abs t-move" style="left:196px;top:36px;--dx:24px">${card(_('Nón', 'Cap'), _('75k', '$7'))}</div>
        ${[98, 196].map(x => `<div class="abs t-show" style="left:${x}px;top:36px"><div class="hatch sel" style="width:24px;height:108px"></div></div><div class="abs t-show lab" style="left:${x - 18}px"><span class="tag">24px</span></div>`).join('')}`;
      },
      css: hatch + tag + `.tile{width:76px;height:108px;padding:6px;display:flex;flex-direction:column;gap:4px;background:var(--d-bg);border:1px solid var(--d-mute);border-radius:6px;white-space:nowrap;margin-right:-2px;width:74px}.lab{top:152px;width:60px;display:grid;justify-items:center}`,
    },
    {
      id: 'alignment', name: 'Alignment',
      vi: {
        title: 'Canh thẳng hàng',
        def: 'Các món cùng dựa vào một đường thẳng tưởng tượng, như mép trái, mép phải hoặc đường giữa.',
        root: 'Mắt tự nối các mép thẳng nhau thành một đường, nhờ vậy đọc lướt nhanh và thấy các món thuộc cùng một nhóm. Chỉ lệch vài pixel là đường đó gãy, trang trông cẩu thả dù khó chỉ ra vì sao.',
        like: 'Treo tranh trên tường: canh cùng một mép thì gọn, lệch một chút là thấy ngay.',
        when: 'Thấy trang lộn xộn, chữ và biểu tượng không ngang nhau, số tiền trong cột khó so sánh.',
        trap: 'Canh giữa đoạn văn dài. Đầu dòng nhảy chỗ liên tục nên mắt phải đi tìm từng dòng.',
        say: ['bị lệch hàng', 'chữ không thẳng với nút', 'canh giữa', 'canh trái canh phải', 'cái cao cái thấp', 'biểu tượng không ngang với chữ', 'các mép không bằng nhau', 'căn lề', 'dóng hàng'],
        not: { flexbox: 'Flexbox là cách xếp các món thành hàng. Alignment là các món dựa vào đường nào.', margin: 'Margin là khoảng cách giữa các hộp, không nói gì về việc chúng có thẳng nhau.' },
        knobs: [['Theo chiều ngang', ['thẳng mép trái', 'thẳng mép phải, hợp với số tiền', 'vào giữa']], ['Theo chiều dọc', ['ngang tâm với nhau', 'bằng mép trên', 'thẳng chân chữ']]],
      },
      en: {
        title: 'Lining things up',
        def: 'Items that share one imaginary straight line, such as a left edge, a right edge or a center line.',
        root: 'The eye joins matching edges into a line, which makes a page quick to scan and shows that items belong together. A shift of a few pixels breaks that line, and the page looks careless even if nobody can say why.',
        like: 'Hanging pictures on a wall: a shared edge looks tidy, and a small slip is noticed at once.',
        when: 'A page feels messy, text and icons are not level, or prices in a column are hard to compare.',
        trap: 'Centering a long paragraph. Every line starts in a different place, so the eye has to hunt for each one.',
        say: ['not lined up', 'text is not level with the button', 'center it', 'move to the left edge', 'one is higher than the other', 'icon not level with the text', 'edges do not match', 'align left', 'align right'],
        not: { flexbox: 'Flexbox puts items in a row. Alignment is which line they share.', margin: 'Margin is the distance between boxes. It does not say whether they line up.' },
        knobs: [['Across', ['left edges line up', 'right edges line up, good for prices', 'centered']], ['Up and down', ['centers level with each other', 'top edges level', 'text sits on the same line']]],
      },
      src: [['MDN: Overview of box alignment', 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_alignment/Overview'], ['U.S. Web Design System: Typography', 'https://designsystem.digital.gov/components/typography/']],
      demo: () => {
        const rows = [[_('Cà phê', 'Coffee'), _('35.000', '$3.50'), 0, 0], [_('Bánh mì', 'Sandwich'), _('120.000', '$12.00'), 14, 10], [_('Trà đào', 'Peach tea'), _('40.000', '$4.00'), 9, 26]];
        return `<div class="abs panel" style="left:62px;top:22px;width:196px;height:156px"></div><div class="abs b mute small" style="left:88px;top:34px">${_('Hoá đơn bàn 4', 'Bill, table 4')}</div>
        <div class="abs sel bill" style="left:88px;top:62px;width:144px;height:100px"></div>
        ${rows.map(([n, p, a, b], i) => { const y = 66 + i * 36; return `${a ? `<div class="abs hatch t-hide" style="left:88px;top:${y}px;width:${a}px;height:20px"></div>` : ''}${b ? `<div class="abs hatch t-hide" style="left:${232 - b}px;top:${y}px;width:${b}px;height:20px"></div>` : ''}
        <b class="abs t-move word" style="left:${88 + a}px;top:${y}px;--dx:${-a}px">${n}</b><b class="abs t-move word" style="right:${88 + b}px;top:${y}px;--dx:${b}px">${p}</b>`; }).join('')}
        <i class="abs t-show guide" style="left:85px"></i><i class="abs t-show guide" style="left:233.5px"></i>`;
      },
      css: hatch + `.bill::after{inset:0 -3px}.word{font-size:13px;line-height:20px;white-space:nowrap}.guide{top:10px;bottom:10px;width:0;border-left:1.5px dashed var(--sel);z-index:4}`,
    },
    {
      id: 'white-space', name: 'White space',
      vi: {
        title: 'Khoảng trống có chủ ý',
        def: 'Phần để trống quanh và giữa các nội dung. Không nhất thiết màu trắng, chỉ là chỗ không đặt gì.',
        root: 'Mắt gom những thứ gần nhau thành một nhóm và coi thứ đứng cách xa là chuyện khác. Vì vậy khoảng trống cũng làm việc: nó chia nhóm thay cho đường kẻ, và món đứng một mình giữa chỗ trống sẽ được nhìn trước.',
        like: 'Tủ kính tiệm trang sức chỉ bày một chiếc nhẫn, ai đi qua cũng nhìn đúng chiếc nhẫn đó.',
        when: 'Trang trông rối, chật, không biết nhìn vào đâu trước.',
        trap: 'Để trống đều khắp nơi. Tiêu đề cách đoạn của nó xa bằng cách đoạn khác thì người đọc không biết nó thuộc về đâu.',
        say: ['trang nhìn chật chội', 'nhiều thứ quá rối mắt', 'cho thoáng hơn', 'không có chỗ thở', 'nhìn vào không biết xem gì trước', 'nhồi nhét quá', 'khoảng trắng', 'negative space'],
        not: { padding: 'Padding là khoảng đệm đo được trong một hộp. White space là toàn bộ phần trống của trang.', divider: 'Divider chia nhóm bằng một đường kẻ, white space chia nhóm bằng chỗ trống.' },
        knobs: [['Mức độ thoáng', ['thoáng vừa, tách rõ từng nhóm', 'rất thoáng, mỗi màn hình một ý', 'gọn, dành cho bảng nhiều dữ liệu']], ['Tách nhóm', ['trong nhóm gần nhau, giữa các nhóm xa gấp đôi', 'thêm đường kẻ mảnh giữa các nhóm']]],
      },
      en: {
        title: 'Empty space on purpose',
        def: 'The empty areas around and between content. It does not have to be white, it is simply where nothing is placed.',
        root: 'The eye groups things that are close together and treats distant things as separate. So empty space does a job: it separates groups without a line, and an item standing alone in open space gets seen first.',
        like: 'A jeweller who puts a single ring in the window, so everyone who passes looks at that ring.',
        when: 'A page looks busy or cramped and you do not know where to look first.',
        trap: 'Using the same empty space everywhere. If a heading is as far from its own text as from the next section, readers cannot tell what it belongs to.',
        say: ['page looks cramped', 'too much going on', 'make it more airy', 'no room to breathe', 'do not know where to look first', 'too crowded', 'whitespace', 'negative space'],
        not: { padding: 'Padding is the measured cushion inside one box. White space is all the empty area of a page.', divider: 'A divider separates groups with a line, white space does it with emptiness.' },
        knobs: [['How airy', ['moderate, with clear groups', 'very open, one idea per screen', 'compact, for screens full of data']], ['Separating groups', ['close inside a group, twice as far between groups', 'add a thin line between groups']]],
      },
      src: [['NN/g: Proximity Principle', 'https://www.nngroup.com/articles/gestalt-proximity/']],
      demo: () => win('')
        + `<div class="abs t-hide" style="left:32px;top:47px;width:256px"><div class="busy">${[60, 84, 48].map(w => `<div>${ln(w)}${ln('100%')}${ln('80%')}<div class="img" style="height:26px">${ic('image', 12)}</div>${ln('90%')}${ln('70%')}</div>`).join('')}</div><div class="row" style="gap:3px;margin:4px 0"><b class="small">${_('Tiệm Nắng', 'Sunny Shop')}</b><div class="fld" style="height:20px;flex:1;padding:0 5px">${ic('search', 10)}</div><span class="btn" style="height:20px;padding:0 6px">${_('Tìm', 'Go')}</span><span class="pill">-20%</span></div><div class="busy">${[1, 2, 3].map(() => `<div><div class="img" style="height:22px">${ic('image', 12)}</div>${ln('100%')}${ln('60%')}${ln('86%')}</div>`).join('')}</div></div>`
        + `<div class="abs t-show" style="left:25px;top:43px"><div class="hatch sel" style="width:270px;height:157px"></div></div><div class="abs t-show tag" style="left:34px;top:52px">${_('khoảng trống', 'empty on purpose')}</div>`
        + `<div class="abs t-show solo"><b>${_('Tiệm Nắng', 'Sunny Shop')}</b><div class="fld" style="width:136px">${ic('search', 12)}<span class="mute">${_('Bạn tìm gì?', 'Looking for?')}</span></div></div>`,
      css: hatch + tag + `.hatch.sel::after{inset:0 0 2px}.busy{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}.busy>div{display:grid;gap:2px}.solo{left:85px;top:86px;width:150px;padding:7px;background:var(--d-bg);display:grid;justify-items:center;gap:6px;font-size:15px}.solo .fld{font-size:12px}`,
    },
    {
      id: 'sticky', name: 'Sticky',
      vi: {
        title: 'Cuộn tới thì dính lại',
        def: 'Một phần cuộn theo trang như bình thường, nhưng chạm mép màn hình (thường là mép trên) thì dính lại ở đó trong lúc nội dung tiếp tục trôi.',
        root: 'Nó vẫn có chỗ thật trong trang và vẫn giữ chỗ đó khi đang dính, nên nội dung bên dưới không bị giật. Nó chỉ dính trong phạm vi khung cha: cuộn hết khung cha thì nó trôi đi cùng.',
        like: 'Tên chữ cái trong danh bạ điện thoại: lướt hết vần A thì chữ B lên thay.',
        when: 'Tiêu đề cột của bảng dài, thanh mục lục, khung tóm tắt đơn hàng ở bên cạnh.',
        trap: 'Khung bọc ngoài bị đặt cắt phần tràn (overflow: hidden). Phần cần dính sẽ dính theo khung đó thay vì theo trang, nên trông như không chạy.',
        say: ['cuộn xuống thì dính trên đầu', 'tiêu đề bảng chạy mất khi cuộn', 'giữ dòng đầu khi kéo xuống', 'dính lại khi cuộn', 'ghim trên cùng khi cuộn', 'menu đi theo khi kéo trang', 'sticky header'],
        not: { 'fixed-position': 'Fixed đứng yên trên màn hình ngay từ đầu. Sticky nằm trong trang, cuộn tới mới dính.', navbar: 'Navbar là thanh menu. Sticky là cách một phần bám lại khi cuộn, navbar có thể dùng hoặc không.' },
        knobs: [['Dính ở', ['sát mép trên', 'ngay dưới thanh menu']], ['Khi đang dính', ['nền đặc, thêm bóng nhẹ', 'thu thấp lại cho đỡ chiếm chỗ', 'giữ nguyên như cũ']]],
      },
      en: {
        title: 'Sticks when you scroll to it',
        def: 'A part that scrolls with the page as usual, then stops at an edge of the screen, usually the top, and stays there while the rest keeps moving.',
        root: 'It has a real place in the page and keeps that place while stuck, so nothing below it jumps. It only sticks within its parent: once the parent has scrolled past, it leaves with it.',
        like: 'The letter headings in a phone contact list: when you pass the last A, the B takes over.',
        when: 'Column headings of a long table, a table of contents, an order summary at the side.',
        trap: 'A wrapper around it is set to cut off overflow (overflow: hidden). The part then sticks to that wrapper instead of the page, so it seems not to work.',
        say: ['stays at the top when I scroll', 'table heading disappears when scrolling', 'keep the first row visible', 'freeze the top row', 'pins to the top on scroll', 'menu follows me down the page', 'sticky header'],
        not: { 'fixed-position': 'Fixed stays put on the screen from the start. Sticky lives in the page and holds only once you scroll to it.', navbar: 'The navbar is the menu. Sticky is a way of holding on while scrolling, which a navbar may or may not use.' },
        knobs: [['Sticks to', ['the top edge', 'just below the menu bar']], ['While stuck', ['solid background with a light shadow', 'shrinks to take less room', 'stays exactly the same']]],
      },
      src: [['MDN: position', 'https://developer.mozilla.org/en-US/docs/Web/CSS/position'], ['NN/g: Sticky Headers', 'https://www.nngroup.com/articles/sticky-headers/']],
      demo: () => win(`<div class="abs clip"><div class="body"><div class="img" style="height:46px;margin-bottom:32px">${ic('image', 18)}</div>${[['Cà phê sữa', 'Iced latte', 35], ['Trà đào', 'Peach tea', 40], ['Nước cam', 'Orange juice', 38], ['Bánh mì', 'Sandwich', 25], ['Sữa chua', 'Yogurt', 20], ['Sinh tố bơ', 'Smoothie', 45], ['Bánh flan', 'Flan', 18], ['Trà gừng', 'Ginger tea', 30]].map(([v, e, p]) => `<div class="rowx"><span>${_(v, e)}</span><span>${_(p + 'k', '$' + (p / 10).toFixed(2))}</span></div>`).join('')}</div></div><i class="thumb"></i>`, 'inset:22px 40px -12px')
        + `<div class="abs head"><div class="sel rowx hd"><b>${_('Món', 'Item')}</b><b>${_('Giá', 'Price')}</b></div></div>`,
      css: `.clip{inset:0;overflow:hidden}.body{position:absolute;left:12px;right:18px;top:12px;transform:translateY(-116px);animation-name:sticky-scroll;animation-timing-function:linear}.rowx{height:26px;display:flex;align-items:center;justify-content:space-between;padding:0 10px;border-bottom:1px solid var(--d-line)}.head{left:53px;top:104px;width:208px;transform:translateY(-61px);animation-name:sticky-stick;animation-timing-function:linear}.hd{background:var(--d-fill);border:0;border-radius:4px}.thumb{position:absolute;right:5px;top:8px;width:4px;height:44px;border-radius:2px;background:var(--d-mute);transform:translateY(56px);animation-name:sticky-thumb;animation-timing-function:linear}`,
      frames: `@keyframes sticky-scroll{0%,16%{transform:none}48%,90%{transform:translateY(-116px)}98%,to{transform:none}}@keyframes sticky-stick{0%,16%{transform:none}32.8%,93.8%{transform:translateY(-61px)}98%,to{transform:none}}@keyframes sticky-thumb{0%,16%{transform:none}48%,90%{transform:translateY(56px)}98%,to{transform:none}}`,
    },
    {
      id: 'fixed-position', name: 'Fixed position',
      vi: {
        title: 'Đứng yên trên màn hình',
        def: 'Một món luôn nằm đúng một chỗ trên màn hình, trang có cuộn đi đâu nó cũng không nhúc nhích.',
        root: 'Món này được nhấc ra khỏi dòng chảy của trang và gắn vào khung nhìn. Trang không chừa chỗ cho nó nữa, nên nó dễ nằm đè lên một phần nội dung bên dưới.',
        like: 'Miếng dán trên kính xe: cảnh bên ngoài chạy qua, miếng dán vẫn ở chỗ cũ và che một góc nhìn.',
        when: 'Nút chat ở góc, thanh Mua ngay dưới đáy điện thoại, nút lên đầu trang.',
        trap: 'Quên chừa chỗ ở cuối trang. Món cố định che mất dòng cuối hoặc nút cuối, cuộn hết cỡ vẫn không thấy.',
        say: ['nút luôn nằm ở góc', 'cuộn vẫn đứng yên', 'nút nổi góc dưới bên phải', 'thanh mua hàng cố định ở đáy', 'nút che mất chữ', 'ghim cố định trên màn hình', 'floating', 'position fixed'],
        not: { sticky: 'Sticky cuộn theo trang trước, chạm mép mới dính. Fixed đứng yên ngay từ đầu.', fab: 'FAB là nút nổi cho việc chính. Fixed là cách giữ nó đứng yên một chỗ.' },
        knobs: [['Vị trí', ['góc dưới bên phải, cách mép 16px', 'sát đáy, rộng hết màn hình', 'sát mép trên']], ['Phần bị che', ['chừa thêm khoảng trống ở cuối trang', 'ẩn đi khi đang cuộn xuống']]],
      },
      en: {
        title: 'Stays put on the screen',
        def: 'Something that keeps the same spot on the screen and does not move, however far the page scrolls.',
        root: 'The item is lifted out of the page and attached to the visible window. The page no longer keeps a place for it, so it can cover a bit of the content underneath.',
        like: 'A sticker on a car window: the view rushes past, the sticker stays and hides one corner of it.',
        when: 'A chat button in the corner, a Buy now bar at the bottom of a phone, a back to top button.',
        trap: 'Leaving no spare room at the end of the page. The fixed item covers the last line or button, even when scrolled all the way down.',
        say: ['button always in the corner', 'does not move when I scroll', 'floating button bottom right', 'buy bar stuck at the bottom', 'button covers the text', 'pinned to the screen', 'floating', 'position fixed'],
        not: { sticky: 'Sticky scrolls with the page first and holds at the edge. Fixed stays put from the start.', fab: 'A FAB is a floating button for the main action. Fixed is how it is kept in place.' },
        knobs: [['Position', ['bottom right corner, 16px from the edges', 'along the bottom, full width', 'along the top edge']], ['What it covers', ['leave extra room at the end of the page', 'hide it while scrolling down']]],
      },
      src: [['MDN: position', 'https://developer.mozilla.org/en-US/docs/Web/CSS/position']],
      demo: () => phone(`<div class="feed">${[1, 2, 3, 4].map(n => `<div class="col" style="gap:6px"><div class="img" style="height:46px">${ic('image', 16)}</div>${ln('100%')}${ln(n % 2 ? '64%' : '82%')}</div>`).join('')}</div>`)
        + `<div class="abs" style="left:182px;top:149px"><span class="sel fabx">${ic('chat', 15)}</span></div>`
        + `<div class="abs side" style="left:8px;top:70px;width:78px;justify-items:end"><span class="moves">${ic('up', 16)}</span><span class="small mute">${_('trang trôi đi', 'page moves')}</span></div><div class="abs side" style="left:234px;top:146px;width:80px"><span class="small mute">${_('nút đứng yên<br>một chỗ', 'button stays<br>in place')}</span></div>`,
      css: `.feed{display:grid;gap:12px;transform:translateY(-110px);animation-name:fixed-position-scroll}.fabx{width:30px;height:30px;border-radius:50%;background:var(--d-key);color:var(--d-onkey);display:grid;place-items:center}.side{display:grid;gap:4px}.moves{animation-name:fixed-position-arrow}`,
      frames: `@keyframes fixed-position-scroll{0%,16%{transform:none}48%,88%{transform:translateY(-110px)}98%,to{transform:none}}@keyframes fixed-position-arrow{0%,16%{transform:none}48%{transform:translateY(-24px)}60%,to{transform:none}}`,
    },
    {
      id: 'z-index', name: 'Z-index',
      vi: {
        title: 'Thứ tự lớp trên dưới',
        def: 'Khi hai thứ nằm chồng lên nhau, đây là con số quyết định thứ nào ở trên, thứ nào bị che.',
        root: 'Ngoài ngang và dọc, màn hình còn có chiều thứ ba hướng về phía mắt bạn. Số lớn hơn thì gần mắt hơn, nhưng chỉ so được với các món trong cùng một nhóm lớp, và cả nhóm lên xuống cùng nhau.',
        like: 'Các tập giấy trên bàn: tờ trên cùng của tập dưới vẫn nằm dưới cả tập trên.',
        when: 'Menu xổ xuống bị ảnh che, popup chui ra sau thanh đầu trang.',
        trap: 'Tăng số lên 9999 mà vẫn bị che, vì nhóm chứa nó nằm ở lớp thấp. Cần nâng cả nhóm, hoặc đưa món đó ra ngoài nhóm.',
        say: ['menu bị ảnh che mất', 'popup nằm phía sau', 'cái này đè lên cái kia', 'đưa lên trên cùng', 'bị khuất sau thanh menu', 'hai thứ chồng lên nhau', 'lớp trên lớp dưới', 'z index'],
        not: { overflow: 'Overflow là nội dung tràn hoặc bị cắt ở mép khung, không phải bị món khác đè lên.', backdrop: 'Backdrop là một lớp phủ có thật. Z-index chỉ là số thứ tự của lớp.' },
        knobs: [['Thứ tự từ dưới lên', ['nội dung, thanh dính, menu xổ, hộp thoại, thông báo', 'chỉ đưa riêng món này lên trên']], ['Khi vẫn bị che', ['tìm nhóm lớp chứa nó và sửa ở đó', 'đưa nó ra lớp ngoài cùng của trang']]],
      },
      en: {
        title: 'What sits on top',
        def: 'When two things overlap, this number decides which one is on top and which one is covered.',
        root: 'Besides across and down, a screen has a third direction that points toward your eyes. A higher number is closer to you, but it is only compared within the same group of layers, and the whole group moves up or down together.',
        like: 'Piles of paper on a desk: the top sheet of the lower pile is still under the whole upper pile.',
        when: 'A dropdown is hidden by a picture, or a popup slips behind the header.',
        trap: 'Raising the number to 9999 and still being covered, because the group around it sits on a low layer. Raise the group, or move the item out of it.',
        say: ['menu hidden behind a picture', 'popup is behind the page', 'one thing covers another', 'bring it to the front', 'hidden behind the header', 'two things overlap', 'send to back', 'z index'],
        not: { overflow: 'Overflow is content spilling or cut at the edge of its box, not covered by something else.', backdrop: 'A backdrop is a real layer you can see. Z-index is only the order of a layer.' },
        knobs: [['Order from bottom to top', ['content, sticky bars, menus, dialogs, messages', 'only bring this one item up']], ['If still covered', ['find the group of layers it is in and fix it there', 'move it to the outermost layer of the page']]],
      },
      src: [['MDN: Stacking context', 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context'], ['MDN: z-index', 'https://developer.mozilla.org/en-US/docs/Web/CSS/z-index']],
      demo: () => {
        const list = n => `<div class="panel menu"><div class="item hot">${ic('box', 12)}${_('Áo', 'Shirts')}<span class="pill push">${_('lớp', 'layer')} ${n}</span></div><div class="item">${ic('box', 12)}${_('Quần', 'Pants')}</div><div class="item">${ic('box', 12)}${_('Giày dép', 'Shoes')}</div></div>`;
        return win(`<div class="row"><span class="btn ghost">${_('Danh mục', 'Categories')}${ic('down', 11)}</span><span class="mute">${_('Khuyến mãi', 'Sale')}</span></div>`)
          + `<div class="abs" style="left:39px;top:88px">${list(1)}</div><div class="abs img photo">${ic('image', 30)}<span class="pill">${_('lớp', 'layer')} 2</span></div><div class="abs t-show" style="left:39px;top:88px"><div class="sel">${list(3)}</div></div>`;
      },
      css: `.menu{width:138px;padding:4px}.photo{left:33px;right:33px;top:122px;bottom:0;border-radius:6px 6px 0 0;border:1px solid var(--d-line)}.photo .ic{transform:translateX(66px)}.photo .pill{position:absolute;right:8px;top:8px;background:var(--d-bg);color:var(--d-ink)}.item .pill{background:var(--d-key);color:var(--d-onkey)}`,
    },
    {
      id: 'overflow', name: 'Overflow',
      vi: {
        title: 'Nội dung tràn khỏi khung',
        def: 'Nội dung to hơn cái khung chứa nó nên lòi ra ngoài, bị cắt mất, hoặc phải cuộn mới xem hết.',
        root: 'Khung bình thường tự cao theo nội dung. Khi ai đó đặt cứng kích thước mà nội dung thì thay đổi, sớm muộn cũng có lúc không vừa. Mặc định trình duyệt cho nội dung lòi ra thay vì giấu đi, để không ai mất thông tin mà không hay biết.',
        like: 'Vali nhỏ mà đồ nhiều: hoặc để áo thò ra ngoài, hoặc cắt bớt, hoặc đổi cách xếp.',
        when: 'Tên khách quá dài, bản dịch dài hơn bản gốc, bảng rộng trên điện thoại, danh sách ngày càng nhiều.',
        trap: 'Giấu phần tràn cho đẹp mắt. Nút hoặc chữ nằm trong phần bị cắt biến mất mà không có dấu hiệu gì.',
        say: ['chữ tràn ra ngoài khung', 'nội dung bị cắt mất', 'chữ lòi ra khỏi ô', 'hiện thanh cuộn trong khung', 'trang bị kéo ngang được', 'danh sách dài quá khung', 'bể khung', 'vỡ khung'],
        not: { truncate: 'Truncate cắt chữ có chủ ý và để lại dấu ba chấm.', 'z-index': 'Z-index là bị món khác đè lên, không phải tràn khỏi khung.' },
        knobs: [['Khi nội dung quá dài', ['khung tự cao thêm', 'giữ khung, cuộn bên trong', 'cắt chữ và để dấu ba chấm']], ['Khi quá rộng', ['cho xuống dòng', 'cuộn ngang trong khung, trang đứng yên']]],
      },
      en: {
        title: 'Content too big for its box',
        def: 'Content is larger than the box that holds it, so it spills out, gets cut off, or needs scrolling to see.',
        root: 'A box normally grows with its content. Once someone fixes its size while the content keeps changing, sooner or later it will not fit. By default the browser lets it spill out rather than hide it, so nobody loses information without noticing.',
        like: 'A small suitcase with too many clothes: leave a sleeve sticking out, cut something, or pack differently.',
        when: 'A very long customer name, a translation longer than the original, a wide table on a phone, a list that keeps growing.',
        trap: 'Hiding the extra part to look tidy. A button or text inside the hidden part vanishes with no sign that it exists.',
        say: ['text spills out of the box', 'content is cut off', 'text sticks out of the frame', 'scrollbar inside a box', 'page scrolls sideways', 'list is too long for its box', 'broken layout', 'runs off the edge'],
        not: { truncate: 'Truncating cuts text on purpose and leaves three dots.', 'z-index': 'Z-index is about being covered by something else, not spilling out of a box.' },
        knobs: [['When content is too long', ['the box grows taller', 'keep the box and scroll inside', 'cut the text and show three dots']], ['When it is too wide', ['wrap to a new line', 'scroll sideways inside the box while the page stays still']]],
      },
      src: [['MDN: Overflowing content', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Overflow'], ['MDN: overflow', 'https://developer.mozilla.org/en-US/docs/Web/CSS/overflow']],
      demo: () => {
        const names = [_('Cà phê', 'Coffee'), _('Bánh mì', 'Sandwich'), _('Trà đào', 'Peach tea'), _('Nước cam', 'Juice'), _('Sữa chua', 'Yogurt')], li = n => `<div class="li">${n}</div>`;
        return `<div class="abs mute small cap" style="left:32px">${_('Tràn ra ngoài', 'Spills out')}</div><div class="abs mute small cap" style="left:178px">${_('Cuộn bên trong', 'Scrolls inside')}</div>
        <div class="abs boxx" style="left:32px">${names.slice(0, 3).map(li).join('')}</div><div class="abs t-show" style="left:33px;top:119px;--dy:-10px"><div class="sel spill">${names.slice(3).map(li).join('')}</div></div>
        <div class="abs boxx cut" style="left:178px"><div class="t-move" style="--dy:-48px">${names.map(li).join('')}</div><i class="t-move thumb" style="--dy:28px"></i></div>`;
      },
      css: `.cap{top:22px;width:110px;text-align:center}.boxx{top:44px;width:110px;height:76px;border:1.5px solid var(--d-ink);border-radius:6px;background:var(--d-bg)}.cut{overflow:hidden}.li{height:24px;line-height:24px;padding:0 10px;white-space:nowrap}.spill.sel::after{inset:2px -5px -5px}.spill{width:108px;color:var(--d-bad)}.thumb{position:absolute;right:4px;top:5px;width:4px;height:36px;border-radius:2px;background:var(--d-mute)}`,
    },
    {
      id: 'responsive', name: 'Responsive design',
      vi: {
        title: 'Tự xếp lại theo màn hình',
        def: 'Cùng một trang, cùng nội dung, nhưng tự sắp lại để vừa máy tính, máy tính bảng và điện thoại.',
        root: 'Chỉ có một trang duy nhất chứ không phải mỗi thiết bị một bản. Kích thước được viết theo tỉ lệ và theo điều kiện bề rộng, nên trình duyệt đo chỗ đang có rồi tự xếp: rộng thì chia cột, hẹp thì chồng dọc.',
        like: 'Nước đổ vào bình nào thì mang hình bình đó, vẫn là chừng ấy nước.',
        when: 'Mọi trang web công khai, vì bạn không biết người xem dùng máy gì.',
        trap: 'Chỉ thu nhỏ bản máy tính cho lọt điện thoại. Chữ bé tí và nút sát nhau, phải phóng to mới bấm được.',
        say: ['trên điện thoại bị vỡ', 'xem trên máy tính thì đẹp mà điện thoại thì xấu', 'tự co theo màn hình', 'phải zoom mới đọc được', 'ba cột thành một cột', 'tương thích điện thoại', 'mobile friendly', 'giao diện mobile'],
        not: { breakpoint: 'Breakpoint là mốc bề rộng mà bố cục đổi kiểu. Responsive là cả cách làm.', container: 'Container chỉ giới hạn bề rộng nội dung, không tự đổi cách xếp.' },
        knobs: [['Trên điện thoại', ['các cột chồng thành một cột', 'giữ hai cột, thu nhỏ ảnh', 'cho vuốt ngang qua các thẻ']], ['Menu trên điện thoại', ['gom vào nút ba gạch', 'chuyển xuống thanh dưới đáy']], ['Thiết kế trước cho', ['điện thoại', 'máy tính']]],
      },
      en: {
        title: 'Rearranges to fit the screen',
        def: 'One page with the same content that rearranges itself to fit computers, tablets and phones.',
        root: 'There is a single page, not one version per device. Sizes are written as proportions and as rules about width, so the browser measures the room it has and arranges things: columns when wide, a stack when narrow.',
        like: 'Water takes the shape of whatever jug you pour it into, and it is still the same water.',
        when: 'Any public website, because you cannot know what device people use.',
        trap: 'Just shrinking the computer version to fit a phone. Text is tiny, buttons crowd together, and people must zoom in to tap.',
        say: ['broken on my phone', 'fine on computer but ugly on phone', 'adjust to screen size', 'have to zoom in to read', 'three columns become one', 'works on mobile', 'mobile friendly', 'mobile version'],
        not: { breakpoint: 'A breakpoint is the width where the layout changes. Responsive is the whole approach.', container: 'A container only limits the content width. It does not rearrange anything.' },
        knobs: [['On phones', ['columns stack into one', 'keep two columns with smaller images', 'swipe sideways through the cards']], ['Menu on phones', ['behind a three-line button', 'moved to a bar at the bottom']], ['Design first for', ['phones', 'computers']]],
      },
      src: [['web.dev: Responsive web design basics', 'https://web.dev/articles/responsive-web-design-basics'], ['MDN: viewport meta tag', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport']],
      demo: () => {
        const from = [[24, 93], [76, 93], [128, 93]], to = [[238, 45], [238, 91], [238, 137]], tile = n => `<div class="img tile"><b>${n + 1}</b></div>`;
        return `<div class="abs desk"><div class="bar"><i></i><i></i><i></i></div></div><div class="abs row" style="left:24px;top:61px;width:150px">${ln(46)}${ln(20, 'margin-left:auto')}${ln(20)}</div><div class="abs sel" style="left:24px;top:93px;width:150px;height:40px">${from.map((p, n) => `<div class="abs" style="left:${n * 52}px">${tile(n)}</div>`).join('')}</div>
        <div class="abs mob"></div><div class="abs row" style="left:238px;top:29px;width:46px">${ln(22)}<span class="push">${ic('menu', 11)}</span></div><div class="abs sel" style="left:238px;top:45px;width:46px;height:132px">${from.map(([x, y], n) => `<div class="abs t-move" style="left:${x - 238}px;top:${y - 45}px;--dx:${to[n][0] - x}px;--dy:${to[n][1] - y}px">${tile(n)}</div>`).join('')}</div>
        <span class="abs mute" style="left:196px;top:104px">${ic('arrow', 18)}</span>`;
      },
      css: `.desk{left:12px;top:32px;width:174px;height:124px;background:var(--d-bg);border:1px solid var(--d-line);border-radius:8px}.mob{left:226px;top:14px;width:70px;height:174px;background:var(--d-bg);border:1px solid var(--d-line);border-radius:12px}.tile{width:46px;height:40px;color:var(--d-ink);font-size:14px}`,
    },
    {
      id: 'breakpoint', name: 'Breakpoint',
      vi: {
        title: 'Mốc bề rộng đổi bố cục',
        def: 'Bề rộng màn hình mà tại đó trang đổi cách xếp, ví dụ từ ba cột thành một cột.',
        root: 'Đây là một điều kiện: nếu chỗ hiển thị rộng từ mức này trở lên thì xếp kiểu này, không thì xếp kiểu kia. Mốc nên đặt ở chỗ nội dung bắt đầu trông chật hoặc loãng, không phải theo tên một mẫu điện thoại.',
        like: 'Bàn ăn kéo dài được: thêm đến người thứ bảy thì mở thêm tấm bàn, dưới số đó thì để gọn.',
        when: 'Kéo hẹp cửa sổ thấy bố cục nhảy kiểu, hoặc trang bị xấu ở một cỡ màn hình nhất định.',
        trap: 'Chỉ kiểm tra đúng hai cỡ, điện thoại và máy tính. Ở khoảng giữa, như máy tính bảng, bố cục dễ bị vỡ mà không ai biết.',
        say: ['thu nhỏ cửa sổ thì bố cục nhảy', 'từ bao nhiêu px thì thành một cột', 'trên ipad bị vỡ', 'ở cỡ màn hình vừa thì xấu', 'điểm đổi giao diện sang mobile', 'mốc màn hình', 'điểm gãy', 'media query'],
        not: { responsive: 'Responsive là cách làm trang tự thích nghi. Breakpoint là từng mốc cụ thể trong đó.', container: 'Container là mức rộng tối đa của nội dung, không phải mốc đổi kiểu.' },
        knobs: [['Mốc đổi', ['768px, dưới mức này là một cột', '640px và 1024px, tức ba kiểu xếp', 'đặt ở chỗ nội dung bắt đầu chật']], ['Điều thay đổi', ['số cột', 'số cột và cỡ chữ', 'số cột và kiểu menu']]],
      },
      en: {
        title: 'Width where the layout changes',
        def: 'The screen width at which a page switches its arrangement, for example from three columns to one.',
        root: 'It is a condition: if there is at least this much width, arrange it this way, otherwise that way. The point should be set where the content starts to look cramped or stretched, not by the name of a phone model.',
        like: 'An extendable table: at the seventh guest you add the extra leaf, below that you keep it small.',
        when: 'You narrow the window and the layout jumps, or a page looks bad at one particular size.',
        trap: 'Testing only two sizes, phone and computer. In between, on a tablet for example, the layout can break without anyone knowing.',
        say: ['layout jumps when I resize the window', 'at what width does it become one column', 'broken on ipad', 'looks bad on medium screens', 'point where it switches to mobile', 'screen size limit', 'media query'],
        not: { responsive: 'Responsive is the approach of making a page adapt. A breakpoint is one exact point in it.', container: 'A container is the maximum width of the content, not a point where things change.' },
        knobs: [['Switch at', ['768px, one column below it', '640px and 1024px, so three arrangements', 'wherever the content starts to feel cramped']], ['What changes', ['the number of columns', 'columns and text size', 'columns and the menu style']]],
      },
      src: [['web.dev: Responsive web design basics', 'https://web.dev/articles/responsive-web-design-basics'], ['Bootstrap: Breakpoints', 'https://getbootstrap.com/docs/5.3/layout/breakpoints/']],
      demo: () => `<i class="abs rule"></i><div class="abs view"><div class="t-move outer" style="--dx:-124px"><div class="t-move inner" style="--dx:124px">
          <div class="abs t-hide cols">${[1, 2, 3].map(n => `<div class="img"><b>${n}</b></div>`).join('')}</div><div class="abs t-show stack">${[1, 2, 3].map(n => `<div class="img"><b>${n}</b></div>`).join('')}</div>
        </div></div></div><div class="abs t-move grip" style="--dx:-124px">${ic('left', 10)}${ic('right', 10)}</div>
        <i class="abs mark"></i><div class="abs" style="left:176px;top:14px"><span class="sel tag">768px</span></div>
        <span class="abs small mute t-hide" style="left:230px;top:15px">${_('ba cột', '3 columns')}</span><span class="abs small mute t-show" style="left:100px;top:15px">${_('một cột', '1 column')}</span>`,
      css: tag + `.tag{display:block}.rule{left:24px;right:16px;top:42px;height:7px;background:repeating-linear-gradient(90deg,var(--d-mute) 0 1px,transparent 1px 12px)}.mark{left:197px;top:38px;bottom:8px;width:0;border-left:1.5px dashed var(--sel);z-index:2}.view{left:24px;top:56px;width:270px;height:132px;overflow:hidden;border-radius:8px 0 0 8px}.outer{position:absolute;left:10px;top:0;width:250px;height:132px;border:1.5px solid var(--d-mute);border-left:0;border-radius:0 8px 8px 0;background:var(--d-bg);overflow:hidden}.inner{position:absolute;inset:0}.view::before{content:"";position:absolute;inset:0 auto 0 0;width:10px;border:1.5px solid var(--d-mute);border-right:0;border-radius:8px 0 0 8px;background:var(--d-bg);z-index:2}.cols{left:2px;top:12px;width:234px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cols .img{height:104px}.stack{left:2px;top:12px;width:110px;display:grid;gap:7px}.stack .img{height:30px}.img{color:var(--d-ink);font-size:14px}.grip{left:271px;top:112px;width:24px;height:20px;border-radius:10px;background:var(--d-key);color:var(--d-onkey);display:flex;align-items:center;justify-content:center;z-index:3}`,
    },
    {
      id: 'aspect-ratio', name: 'Aspect ratio',
      vi: {
        title: 'Tỉ lệ ngang và cao',
        def: 'Quan hệ giữa bề ngang và chiều cao của một khung, viết như 16:9 hay 1:1. Khung to hay nhỏ thì dáng vẫn giữ nguyên.',
        root: 'Bạn không ghi cứng cả hai cạnh mà chỉ cho biết bề ngang và tỉ lệ, trình duyệt tự tính chiều cao. Nhờ vậy nó chừa đúng chỗ cho ảnh ngay cả khi ảnh chưa tải xong.',
        like: 'Phóng ảnh thẻ 3x4 thành 6x8: mỗi cạnh dài gấp đôi mà khuôn mặt không méo.',
        when: 'Ảnh sản phẩm cao thấp lộn xộn, video có dải đen, ảnh bị kéo méo.',
        trap: 'Ép ảnh vào khung khác tỉ lệ mà không nói cắt hay thu vừa. Mặc định ảnh bị kéo giãn cho đầy khung nên méo.',
        say: ['ảnh bị méo', 'ảnh bị kéo giãn', 'các ảnh cao thấp không đều', 'khung vuông', 'khung ngang như video youtube', 'khung dọc như story', 'có dải đen hai bên', '16:9', 'tỷ lệ khung hình'],
        not: { responsive: 'Responsive là cả trang tự xếp lại. Aspect ratio chỉ giữ dáng của một khung.', thumbnail: 'Thumbnail là ảnh nhỏ xem trước. Aspect ratio là dáng khung của ảnh đó.' },
        knobs: [['Tỉ lệ', ['1:1, khung vuông', '16:9, khung ngang cho video', '4:5, khung dọc']], ['Ảnh không khớp khung', ['cắt bớt phần thừa, lấy phần giữa', 'thu vừa cả ảnh, chấp nhận chừa lề']]],
      },
      en: {
        title: 'Width compared to height',
        def: 'How the width of a frame relates to its height, written like 16:9 or 1:1. The frame can be big or small and keeps the same shape.',
        root: 'Instead of fixing both sides, you give the width and the ratio, and the browser works out the height. That lets it keep the right space for an image even before the image has loaded.',
        like: 'Printing a 3x4 photo at 6x8: each side doubles, and the face is not distorted.',
        when: 'Product photos of uneven height, videos with black bars, images that look stretched.',
        trap: 'Forcing an image into a frame of another shape without saying crop or fit. By default it is stretched to fill the frame, so it looks distorted.',
        say: ['picture looks stretched', 'image is squashed', 'photos have different heights', 'square frame', 'wide like a youtube video', 'tall like a story', 'black bars on the sides', '16:9', 'image proportions'],
        not: { responsive: 'Responsive is the whole page rearranging. Aspect ratio only keeps the shape of one frame.', thumbnail: 'A thumbnail is a small preview image. Aspect ratio is the shape of its frame.' },
        knobs: [['Ratio', ['1:1, square', '16:9, wide for video', '4:5, tall']], ['If the image does not match', ['crop the extra and keep the middle', 'fit the whole image and accept empty edges']]],
      },
      src: [['MDN: aspect-ratio', 'https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio'], ['MDN: object-fit', 'https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit']],
      demo: () => `<div class="abs grow"><div class="sel cells">${ic('play', 26)}</div><b class="abs" style="left:0;right:0;top:-26px;text-align:center">16</b><b class="abs" style="left:-24px;top:35px">9</b></div>
        <div class="abs shapes">${[['1:1', 40, 40], ['4:5', 40, 50]].map(([n, w, h]) => `<div class="row"><i class="shape" style="width:${w}px;height:${h}px"></i><span class="mute">${n}</span></div>`).join('')}</div>`,
      css: `.grow{left:42px;top:58px;font-size:15px;transform-origin:0 100%;animation-name:aspect-ratio-grow}.cells{width:160px;height:90px;display:grid;place-items:center;color:var(--d-ink);background:linear-gradient(var(--d-line) 1px,transparent 1px) 0 0/10px 10px,linear-gradient(90deg,var(--d-line) 1px,transparent 1px) 0 0/10px 10px,var(--d-bg)}.shapes{left:236px;top:46px;display:grid;gap:14px}.shape{border:1.5px solid var(--d-mute);border-radius:3px;background:var(--d-bg)}`,
      frames: `@keyframes aspect-ratio-grow{0%,28%{transform:scale(.7)}42%,88%{transform:none}97%,to{transform:scale(.7)}}`,
    },
    {
      id: 'layout-shift', name: 'Layout shift',
      vi: {
        title: 'Trang bị nhảy khi tải',
        def: 'Đang đọc hoặc sắp bấm thì nội dung tự nhảy xuống vì có thứ khác vừa hiện ra phía trên.',
        root: 'Ảnh, quảng cáo và phông chữ thường tới sau phần chữ. Nếu trang không biết trước chúng cao bao nhiêu thì không chừa chỗ, đến lúc chúng xuất hiện thì mọi thứ bên dưới bị đẩy đi.',
        like: 'Đang xếp hàng thì có người chen lên trước, cả hàng phía sau phải lùi một bước.',
        when: 'Trang tin có quảng cáo, trang nhiều ảnh, thanh thông báo hiện muộn ở đầu trang.',
        trap: 'Chỉ thử trên mạng nhanh nên không thấy lỗi. Người dùng mạng chậm bấm nhầm vào quảng cáo vì nút vừa chạy đi.',
        say: ['trang bị giật khi tải', 'đang bấm thì nút chạy mất', 'nội dung tự nhảy xuống', 'bấm nhầm quảng cáo', 'ảnh hiện ra đẩy chữ xuống', 'chữ nhảy lung tung lúc mới mở', 'giật giao diện', 'CLS'],
        not: { skeleton: 'Skeleton là khung xám giữ chỗ lúc chờ, một cách để tránh layout shift.', transition: 'Transition là chuyển động có chủ ý sau một thao tác. Layout shift là nhảy ngoài ý muốn.' },
        knobs: [['Chừa chỗ trước', ['đặt sẵn tỉ lệ cho mọi ảnh và video', 'đặt chiều cao tối thiểu cho ô quảng cáo', 'hiện khung xám đúng kích thước']], ['Thông báo hiện muộn', ['nổi lên trên, không đẩy nội dung', 'chừa sẵn chỗ ở đầu trang']]],
      },
      en: {
        title: 'Page jumps while loading',
        def: 'You are reading or about to click, and the content jumps down because something else just appeared above it.',
        root: 'Images, ads and fonts often arrive after the text. If the page does not know their height in advance it keeps no room for them, so when they show up everything below gets pushed.',
        like: 'Someone cuts into a queue, and everyone behind has to take a step back.',
        when: 'News pages with ads, pages full of images, a notice that appears late at the top.',
        trap: 'Testing only on a fast connection and never seeing it. People on slow internet tap an ad by mistake because the button just moved.',
        say: ['page jumps when loading', 'button moves as I click', 'content moves down by itself', 'clicked the ad by mistake', 'image appears and pushes the text', 'text jumps around at first', 'page is jumpy', 'CLS'],
        not: { skeleton: 'A skeleton is a grey placeholder shown while waiting, one way to avoid layout shift.', transition: 'A transition is planned movement after an action. Layout shift is movement nobody wanted.' },
        knobs: [['Keep room in advance', ['set the ratio of every image and video', 'set a minimum height for ad slots', 'show a grey placeholder of the right size']], ['Late notices', ['float on top without pushing content', 'have room kept for them at the top']]],
      },
      src: [['web.dev: Cumulative Layout Shift', 'https://web.dev/articles/cls'], ['web.dev: Optimize CLS', 'https://web.dev/articles/optimize-cls']],
      demo: () => win('') + `<div class="abs t-show ad"><b>${_('Quảng cáo', 'Advertisement')}</b><span class="small mute">${_('vừa tải xong', 'just loaded')}</span></div>
        <div class="abs t-move" style="left:42px;top:58px;--dy:64px"><div class="sel art"><b>${_('Vé đi Đà Lạt', 'Ticket to Da Lat')}</b>${ln(130)}<span class="btn">${_('Xem vé', 'View ticket')}</span></div></div>
        <div class="abs t-show push2"><svg width="12" height="60" viewBox="0 0 12 60" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 1v57M1 53l5 5 5-5"/></svg><b class="small">${_('bị đẩy<br>xuống', 'pushed<br>down')}</b></div>` + ptr(78, 104),
      css: `.ad{left:36px;right:36px;top:52px;height:62px;border-radius:6px;background:var(--d-fill);display:grid;place-content:center;justify-items:center}.art{width:150px;height:62px;display:flex;flex-direction:column;align-items:start;gap:6px}.push2{left:212px;top:122px;display:flex;align-items:center;gap:8px;color:var(--sel)}`,
    },
    {
      id: 'above-the-fold', name: 'Above the fold',
      vi: {
        title: 'Phần thấy ngay khi mở',
        def: 'Phần trang hiện ra ngay khi vừa mở, chưa cần cuộn. Phần còn lại nằm dưới mép màn hình.',
        root: 'Người ta quyết định ở lại hay đi dựa trên thứ thấy đầu tiên, và chỉ cuộn khi có lý do. Mép này không cố định: mỗi màn hình cắt trang ở một chỗ khác nhau, nên chỉ ước chừng được.',
        like: 'Tờ báo gấp đôi trên sạp: người đi ngang chỉ thấy nửa trên. Tên gọi cũng từ nếp gấp đó mà ra.',
        when: 'Làm trang chủ, trang giới thiệu, trang quảng cáo sản phẩm.',
        trap: 'Nhồi mọi thứ lên trên vì sợ không ai cuộn. Người ta vẫn cuộn nếu phần đầu rõ ràng và hé cho thấy bên dưới còn nội dung.',
        say: ['phần đầu trang khi vừa mở', 'nút bị khuất phải cuộn mới thấy', 'màn hình đầu tiên', 'mở trang ra không thấy nút mua', 'đưa nút lên trên cho thấy ngay', 'ảnh đầu trang to quá che hết', 'first screen', 'nếp gấp'],
        not: { hero: 'Hero là khối giới thiệu lớn ở đầu trang. Above the fold là vùng nhìn thấy khi chưa cuộn, tuỳ màn hình.', 'landing-page': 'Landing page là cả một trang có một mục tiêu, không phải riêng phần trên của nó.' },
        knobs: [['Phải thấy ngay', ['một câu nói rõ trang này làm gì và nút chính', 'thêm ảnh sản phẩm', 'ô tìm kiếm']], ['Gợi ý còn nội dung', ['để phần sau ló lên một chút ở mép dưới', 'thêm mũi tên chỉ xuống']]],
      },
      en: {
        title: 'What shows before scrolling',
        def: 'The part of a page you see as soon as it opens, before any scrolling. The rest is below the edge of the screen.',
        root: 'People decide to stay or leave from what they see first, and scroll only when they have a reason. The edge is not fixed: every screen cuts the page at a different place, so it can only be estimated.',
        like: 'A folded newspaper on a stand: people walking by see only the top half. The name comes from that fold.',
        when: 'Working on a home page, an introduction page or a product promotion.',
        trap: 'Cramming everything at the top because nobody will scroll. People do scroll when the top is clear and hints that there is more below.',
        say: ['top part of the page when it opens', 'button hidden until I scroll', 'first screen', 'cannot see the buy button at first', 'move the button up so it shows right away', 'top image is too big', 'visible without scrolling', 'the fold'],
        not: { hero: 'A hero is the large intro block at the top. Above the fold is whatever is visible before scrolling, which depends on the screen.', 'landing-page': 'A landing page is a whole page with one goal, not only its top part.' },
        knobs: [['Must show at once', ['one sentence saying what this is, and the main button', 'a product photo as well', 'a search box']], ['Hint that there is more', ['let the next part peek in at the bottom', 'add an arrow pointing down']]],
      },
      src: [['NN/g: The Fold Manifesto', 'https://www.nngroup.com/articles/page-fold-manifesto/'], ['NN/g: Scrolling and Attention', 'https://www.nngroup.com/articles/scrolling-and-attention/']],
      demo: () => `<div class="abs sheet"><div class="abs img t-hide" style="left:12px;right:12px;top:54px;height:58px">${ic('image', 24)}</div><div class="abs img t-show" style="right:12px;top:14px;width:58px;height:92px">${ic('image', 20)}</div>
          <b class="abs" style="left:12px;top:14px;font-size:14px;line-height:1.25">${_('Học bơi<br>trong 10 buổi', 'Learn to swim<br>in 10 lessons')}</b><div class="abs t-move" style="left:12px;top:132px;--dy:-54px"><span class="btn">${_('Đăng ký', 'Sign up')}</span></div>
          <div class="below"></div><div class="abs col t-show more" style="left:12px;top:134px;width:166px">${ln('100%')}${ln('86%')}${ln('94%')}${ln('70%')}</div></div>
        <div class="abs sel" style="left:20px;top:12px;width:190px;height:116px"></div>
        <div class="abs lab" style="top:52px">${ic('eye', 14)}<span>${_('thấy ngay', 'seen at once')}</span></div><i class="abs foldx"></i><div class="abs lab mute" style="top:148px">${ic('down', 14)}<span>${_('phải cuộn', 'must scroll')}</span></div>`,
      css: `.more .ln{background:var(--d-line)}.sheet{left:20px;top:12px;width:190px;height:200px;background:var(--d-bg);border:1px solid var(--d-line);border-radius:6px 6px 0 0}.below{position:absolute;left:0;right:0;top:121px;bottom:0;background:var(--d-fill);opacity:.6}.foldx{left:216px;right:10px;top:132px;border-top:1.5px dashed var(--sel)}.lab{left:226px;display:grid;gap:3px;font-size:11.5px;white-space:nowrap}`,
    },
  ],
});
}
