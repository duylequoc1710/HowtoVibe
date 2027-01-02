// Vị trí của lò xo sau t giây (0 = chỗ thả, 1 = đích): dao động tắt dần, dùng chung cho đồ thị và keyframes của mục "spring".
const springAt = t => 1 - Math.exp(-3 * t) * (Math.cos(9.54 * t) + .314 * Math.sin(9.54 * t));

G({
  id: 'g-chuyen-dong',
  vi: { name: 'Chuyển động và cử chỉ', note: 'Chuyển động sinh ra để trả lời câu "nó từ đâu tới, vừa đổi thành gì", và tả nó chỉ cần ba điều: cái gì đổi, trong bao lâu, nhanh chậm ra sao. Cử chỉ thì ngược lại: ngón tay chuyển động để ra lệnh cho máy.' },
  en: { slug: 'motion-and-gestures', name: 'Motion and gestures', note: 'Motion shows where a thing came from and what it turned into, and three facts describe it: what changes, how long it takes, and how its speed varies. Gestures go the other way: your finger moves to tell the device what to do.' },
  terms: [
    {
      id: 'transition', name: 'Transition',
      vi: {
        title: 'Chuyển dần giữa hai trạng thái',
        def: 'Khi một thứ đổi màu, đổi chỗ hoặc đổi cỡ, nó đổi từ từ thay vì nhảy phắt sang trạng thái mới.',
        root: 'Người viết code chỉ khai báo trạng thái đầu, trạng thái cuối và thời gian. Máy tự vẽ các hình ở giữa, thường khoảng 60 hình mỗi giây, nên mắt bạn theo kịp cái gì vừa biến thành cái gì.',
        like: 'Đèn có núm vặn sáng dần, so với công tắc bật cái là sáng choang.',
        when: 'Nút đổi màu khi rê chuột, công tắc gạt, hộp mở ra đóng lại.',
        trap: 'Bật cho mọi thuộc tính cùng lúc. Những thứ không định cho động, như kích thước hay vị trí, cũng trôi theo và trang trông lờ đờ.',
        say: ['đổi trạng thái bị giật cục', 'nhảy phắt sang màu khác', 'muốn nó đổi từ từ', 'chuyển mượt hơn', 'hiệu ứng chuyển đổi', 'bấm vào thì đổi cái rụp', 'animation khi đổi màu'],
        not: { easing: 'Easing là nhịp nhanh chậm bên trong một transition.', duration: 'Duration là transition kéo dài bao lâu.', microinteraction: 'Microinteraction là cả một phản hồi nhỏ trọn vẹn, có thể dùng transition bên trong.' },
        knobs: [['Thứ được đổi', ['chỉ màu nền và độ mờ', 'chỉ vị trí', 'cả màu và vị trí']], ['Thời gian', ['khoảng 0,15 giây', 'khoảng 0,3 giây']], ['Người đã bật giảm chuyển động', ['đổi ngay, không chạy hiệu ứng', 'chỉ mờ dần, không di chuyển']]],
      },
      en: {
        title: 'Gradual change between two states',
        def: 'When something changes color, place or size, it changes little by little instead of jumping to the new state.',
        root: 'The developer only states the start, the end and the time. The computer draws the pictures in between, usually about 60 a second, so your eye can follow what turned into what.',
        like: 'A dimmer that brightens a lamp slowly, compared with a switch that snaps it on.',
        when: 'A button changing color on hover, a switch flipping, a box opening and closing.',
        trap: 'Turning it on for every property at once. Things never meant to move, such as size or position, start drifting too and the page feels sluggish.',
        say: ['change is too abrupt', 'it jumps to the new color', 'make it change gradually', 'make it smoother', 'smooth effect when switching', 'it snaps when I click', 'animate the color change'],
        not: { easing: 'Easing is how the speed varies inside a transition.', duration: 'Duration is how long the transition lasts.', microinteraction: 'A microinteraction is a whole small piece of feedback. It may use transitions inside.' },
        knobs: [['What changes', ['only background color and opacity', 'only position', 'both color and position']], ['Time', ['about 0.15 seconds', 'about 0.3 seconds']], ['For people who turned on reduced motion', ['switch at once, no effect', 'fade only, no movement']]],
      },
      src: [['MDN: Using CSS transitions', 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions'], ['web.dev: Transitions', 'https://web.dev/learn/css/transitions']],
      demo: () => [['cut', _('Đổi phắt', 'Jumps'), 'M1 33H40V4H106'], ['glide', _('Đổi dần', 'Glides'), 'M1 33H26C48 33 48 4 70 4H106']].map(([k, label, path], i) => `<div class="panel abs ${k}" style="left:${16 + i * 150}px;top:18px"><b>${label}</b>
        <div class="${i ? 'sel' : ''} track"><span class="lit"></span>${i ? '<span class="gh" style="left:4px;--o:10%"></span><span class="gh" style="left:16px;--o:20%"></span><span class="gh" style="left:29px;--o:34%"></span>' : '<span class="gh dash" style="left:4px"></span>'}<span class="knob"></span></div>
        <svg width="106" height="37" viewBox="0 0 106 37" fill="none"><path d="M0 36.5H106" stroke="var(--d-line)"/><path d="${path}" stroke="var(--d-ink)" stroke-width="2"/></svg><span class="mute small">${_('thời gian →', 'time →')}</span></div>`).join(''),
      css: `.panel{width:138px;height:164px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 0}.track{width:88px;height:48px;border-radius:24px;background:var(--d-fill);flex:none;margin:2px 0 6px}
        .lit{position:absolute;inset:0;border-radius:24px;background:var(--d-key)}.knob,.gh{position:absolute;top:4px;left:44px;width:40px;height:40px;border-radius:50%}.knob{background:var(--d-bg);box-shadow:0 1px 4px var(--d-shade)}
        .gh{background:color-mix(in srgb,var(--d-onkey) var(--o,0%),transparent);animation-name:transition-trail}.dash{border:1.5px dashed var(--d-mute)}
        .cut .track{position:relative}.cut .lit{animation-name:transition-lit-cut}.cut .knob{animation-name:transition-knob-cut}.glide .lit{animation-name:transition-lit;animation-timing-function:ease-in-out}.glide .knob{animation-name:transition-knob;animation-timing-function:ease-in-out}`,
      frames: `@keyframes transition-lit-cut{0%,28%{opacity:0}28.01%,90%{opacity:1}90.01%,to{opacity:0}}@keyframes transition-knob-cut{0%,28%{transform:translateX(-40px)}28.01%,90%{transform:none}90.01%,to{transform:translateX(-40px)}}
        @keyframes transition-lit{0%,28%{opacity:0}46%,84%{opacity:1}98%,to{opacity:0}}@keyframes transition-knob{0%,28%{transform:translateX(-40px)}46%,84%{transform:none}98%,to{transform:translateX(-40px)}}@keyframes transition-trail{0%,28%{opacity:0}42%,82%{opacity:1}88%,to{opacity:0}}`,
    },
    {
      id: 'fade', name: 'Fade',
      vi: {
        title: 'Hiện dần, mờ dần',
        def: 'Một thứ rõ dần lên hoặc nhạt dần đi ngay tại chỗ, không di chuyển và không đổi cỡ.',
        root: 'Thứ duy nhất thay đổi là độ trong suốt, chạy từ 0% (không thấy) tới 100% (thấy rõ). Vì không có gì di chuyển nên đây là một trong những hiệu ứng nhẹ nhàng nhất, thường được dùng thay cho trượt hay phóng to khi người dùng ngại chuyển động.',
        like: 'Hơi nước trên gương tan dần, hình bạn rõ lên mà không ai xê dịch.',
        when: 'Thông báo hiện ra, đổi ảnh này sang ảnh khác, lớp nền tối sau hộp thoại.',
        trap: 'Mờ hẳn rồi nhưng vẫn còn nằm đó. Nó vô hình mà vẫn chặn cú bấm, người dùng bấm mãi không được nút bên dưới.',
        say: ['hiện ra từ từ', 'mờ dần rồi mất', 'rõ dần lên', 'hiện lên đột ngột quá', 'fade in fade out', 'làm nó tan biến nhẹ nhàng', 'hiện tại chỗ, không chạy'],
        not: { opacity: 'Opacity là mức trong suốt đứng yên. Fade là lúc mức đó đang thay đổi.', slide: 'Slide có di chuyển, fade thì đứng yên tại chỗ.', 'scroll-reveal': 'Scroll reveal nói về lúc nào hiện: khi cuộn tới. Nó thường dùng fade.' },
        knobs: [['Kiểu', ['hiện dần khi vào, mờ dần khi ra', 'chỉ hiện dần, khi ra thì mất ngay']], ['Thời gian', ['khoảng 0,15 giây', 'khoảng 0,3 giây']]],
      },
      en: {
        title: 'Appearing or vanishing gradually',
        def: 'Something becomes clearer or fainter right where it is, without moving or changing size.',
        root: 'The only thing changing is how see-through it is, from 0% (invisible) to 100% (solid). Nothing travels, so this is one of the gentlest effects, and often the replacement for sliding or zooming when someone is sensitive to motion.',
        like: 'Steam clearing from a mirror: your reflection gets sharper though nobody has moved.',
        when: 'A message appearing, one photo replacing another, the dark layer behind a dialog.',
        trap: 'Fading something out completely but leaving it in place. It is invisible yet still catches clicks, so the button underneath seems dead.',
        say: ['appear slowly', 'fade away', 'becomes visible gradually', 'it shows up too suddenly', 'fade in fade out', 'make it dissolve', 'appear in place without moving'],
        not: { opacity: 'Opacity is a fixed level of see-through. A fade is that level changing.', slide: 'A slide travels. A fade stays in place.', 'scroll-reveal': 'Scroll reveal is about when it appears: as you scroll to it. It often uses a fade.' },
        knobs: [['Style', ['fade in when entering, fade out when leaving', 'fade in only, leave at once']], ['Time', ['about 0.15 seconds', 'about 0.3 seconds']]],
      },
      src: [['MDN: opacity', 'https://developer.mozilla.org/en-US/docs/Web/CSS/opacity'], ['MDN: prefers-reduced-motion', 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion']],
      demo: () => { const card = `${ic('check', 16)}<div><b>${_('Đã nhận đơn', 'Order received')}</b><span class="mute small">${_('Giao vào thứ Sáu', 'Arriving Friday')}</span></div>`;
        return `<div class="abs sel spot"><div class="panel row card in">${card}</div></div>` + [0, 25, 50, 75, 100].map((p, i) => `<div class="abs step" style="left:${36 + i * 52}px"><div class="panel mini" style="opacity:${p / 100}">${ic('check', 14)}</div><span class="small">${p}%</span></div>`).join('') + '<i class="abs mark"></i>'; },
      css: `.spot{left:70px;top:22px;width:180px;height:70px}.card{height:100%;gap:12px;padding:0 16px}.card span{display:block;margin-top:2px}.in{animation-name:fade-in;animation-timing-function:linear}
        .step{top:122px;width:40px;text-align:center;border-radius:9px}.step::before{content:"";position:absolute;inset:0 0 auto;height:34px;border:1px dashed var(--d-mute);border-radius:7px;opacity:.6}.mini{height:34px;padding:0;display:grid;place-items:center;border-radius:7px;margin-bottom:5px;box-shadow:none;border-color:var(--d-ink)}
        .mark{left:244px;top:178px;width:40px;height:3px;border-radius:2px;background:var(--d-ink);animation-name:fade-mark;animation-timing-function:linear}`,
      frames: `@keyframes fade-in{0%,22%{opacity:0}52%,84%{opacity:1}96%,to{opacity:0}}@keyframes fade-mark{0%,22%{transform:translateX(-208px)}52%,84%{transform:none}96%,to{transform:translateX(-208px)}}`,
    },
    {
      id: 'slide', name: 'Slide',
      vi: {
        title: 'Trượt vào từ một phía',
        def: 'Một tấm bảng hoặc cả màn hình trượt vào từ một cạnh, rồi trượt ra khi đóng.',
        root: 'Hướng trượt mang thông tin: trang mới vào từ bên phải nghĩa là đi tiếp, trượt ngược lại nghĩa là quay về. Thực chất máy đặt sẵn tấm bảng ở ngoài khung nhìn rồi dời nó vào chỗ.',
        like: 'Cửa lùa: nhìn nó chạy về phía nào là biết phải kéo ngược phía nào để đóng.',
        when: 'Chuyển sang trang chi tiết trên điện thoại, mở ngăn kéo, đổi ảnh trong băng chuyền.',
        trap: 'Vào từ bên phải nhưng lúc đóng lại biến mất sang trái. Người dùng mất cảm giác nó nằm ở đâu.',
        say: ['trượt vào từ bên phải', 'chạy từ dưới lên', 'trang mới đẩy trang cũ đi', 'hiệu ứng trượt', 'lướt ngang sang màn khác', 'trượt sai hướng khi quay lại', 'slide in'],
        not: { fade: 'Fade hiện tại chỗ, không đi đâu cả.', swipe: 'Swipe là ngón tay vuốt. Slide là thứ trên màn hình trượt, có thể do vuốt hoặc do bấm.', drawer: 'Drawer là tấm bảng. Slide là cách nó đi vào.' },
        knobs: [['Hướng vào', ['từ bên phải', 'từ dưới lên', 'từ trên xuống']], ['Khi đóng', ['trượt ngược về đúng cạnh đã vào', 'mờ dần tại chỗ']], ['Người đã bật giảm chuyển động', ['thay bằng mờ dần', 'hiện ngay']]],
      },
      en: {
        title: 'Moving in from one side',
        def: 'A panel or a whole screen moves in from an edge, then moves out again when closed.',
        root: 'The direction carries meaning: a new page arriving from the right says "forward", and the reverse says "back". Underneath, the panel is placed outside the visible area first, then shifted into position.',
        like: 'A sliding door: you see which way it went, so you know which way to pull it back.',
        when: 'Opening a detail page on a phone, opening a drawer, changing pictures in a carousel.',
        trap: 'Coming in from the right but leaving to the left. People lose their sense of where it lives.',
        say: ['comes in from the right', 'moves up from the bottom', 'new page pushes the old one away', 'slide effect', 'moves sideways to the next screen', 'slides the wrong way when going back', 'slide in'],
        not: { fade: 'A fade appears in place and goes nowhere.', swipe: 'A swipe is your finger moving. A slide is the thing on screen moving, after a swipe or a tap.', drawer: 'The drawer is the panel. The slide is how it comes in.' },
        knobs: [['Comes from', ['the right', 'the bottom', 'the top']], ['When closing', ['slides back to the edge it came from', 'fades out in place']], ['For people who turned on reduced motion', ['use a fade instead', 'show it at once']]],
      },
      src: [['NN/g: Animation in UX', 'https://www.nngroup.com/articles/animation-purpose-ux/'], ['MDN: translate', 'https://developer.mozilla.org/en-US/docs/Web/CSS/translate']],
      demo: () => `<div class="abs from"><span>${ic('back', 24)}</span><span class="mute small">${_('Chờ sẵn ở ngoài màn hình', 'Waiting off screen')}</span></div>`
        + phone(`<div class="old col"><b>${_('Sản phẩm', 'Products')}</b>${[0, 1, 2, 3].map(i => `<div class="row"><div class="img" style="width:26px;height:26px">${ic('image', 12)}</div>${ln(50 - i * 6)}</div>`).join('')}</div><div class="new"><div class="sel"><div class="row">${ic('left', 14)}<b>${_('Áo khoác', 'Jacket')}</b></div><div class="img" style="height:62px">${ic('image', 20)}</div>${ln('100%')}${ln('64%')}<span class="btn" style="margin-top:auto">${_('Mua', 'Buy')}</span></div></div>`, 'left:46px')
        + '<i class="hand tap" style="left:92px;top:93px"></i>',
      css: `.old{animation-name:slide-old;gap:9px}.new{position:absolute;inset:0;background:var(--d-bg);padding:11px;animation-name:slide-new}.new .sel{height:100%;display:flex;flex-direction:column;gap:8px;padding:6px 4px 4px}
        .from{left:181px;top:21px;width:102px;height:158px;border:1.5px dashed var(--d-mute);border-radius:9px;display:grid;place-content:center;justify-items:center;gap:8px;text-align:center;padding:0 12px;z-index:0}.tap{opacity:0;animation-name:slide-tap}`,
      frames: `@keyframes slide-new{0%,26%{transform:translateX(124px)}42%,86%{transform:none}96%,to{transform:translateX(124px)}}@keyframes slide-old{0%,26%{transform:none}42%,86%{transform:translateX(-36px)}96%,to{transform:none}}@keyframes slide-tap{0%,8%{opacity:0;transform:scale(1.5)}16%{opacity:1;transform:none}22%{opacity:1;transform:scale(.8)}28%,to{opacity:0;transform:none}}`,
    },
    {
      id: 'scale', name: 'Scale',
      vi: {
        title: 'Phóng to, thu nhỏ',
        def: 'Một thứ lớn lên hoặc nhỏ lại quanh một điểm, thường là tâm của nó.',
        root: 'Máy nhân hình đã vẽ lên một hệ số, ví dụ 1,6 lần, chứ không sắp xếp lại trang. Vì vậy chữ và viền bên trong to theo, còn những thứ xung quanh đứng yên và có thể bị che.',
        like: 'Đưa kính lúp lên một tấm ảnh trong album: tấm đó to ra, các tấm bên cạnh không bị xê đi.',
        when: 'Nút lún xuống khi bấm, ảnh to lên khi rê chuột, hộp thoại nở ra lúc mở.',
        trap: 'Cho nở từ 0% hoặc phóng quá tay. Mắt thấy như có thứ lao vào mặt, và ảnh nhỏ bị phóng lớn thì mờ.',
        say: ['to lên khi rê chuột vào', 'phóng to ra', 'nhỏ lại khi bấm', 'nở ra từ giữa', 'thu nhỏ rồi biến mất', 'zoom nhẹ', 'to lên đè cả ô bên cạnh'],
        not: { 'pinch-zoom': 'Pinch zoom là hai ngón tay phóng to nội dung. Scale là hiệu ứng do giao diện tự làm.', fade: 'Fade đổi độ trong suốt, không đổi cỡ.', 'shared-element': 'Shared element vừa đổi cỡ vừa đi từ màn này sang màn kia.' },
        knobs: [['Mức phóng', ['rất nhẹ, khoảng 1,03 lần', 'thấy rõ, khoảng 1,1 lần', 'thu lại còn khoảng 0,97 lần khi bấm']], ['Nở ra từ', ['chính giữa', 'góc gần nút vừa bấm']]],
      },
      en: {
        title: 'Growing or shrinking',
        def: 'Something gets bigger or smaller around a point, usually its own center.',
        root: 'The computer multiplies the drawn picture by a factor, say 1.6, without rearranging the page. So text and borders inside grow too, while the neighbors stay put and may get covered.',
        like: 'Holding a magnifier over one photo in an album: that photo looks bigger, and the others do not move aside.',
        when: 'A button sinking when pressed, a photo growing on hover, a dialog expanding as it opens.',
        trap: 'Starting from 0% or growing too much. It feels like something flying at your face, and a small image blown up turns blurry.',
        say: ['gets bigger on hover', 'grows larger', 'shrinks when clicked', 'expands from the center', 'shrinks and disappears', 'slight zoom', 'grows over the item next to it'],
        not: { 'pinch-zoom': 'Pinch zoom is two fingers enlarging content. Scale is an effect the interface plays by itself.', fade: 'A fade changes how see-through it is, not its size.', 'shared-element': 'A shared element changes size and travels from one screen to the next.' },
        knobs: [['Amount', ['very slight, about 1.03 times', 'noticeable, about 1.1 times', 'shrink to about 0.97 times when pressed']], ['Grows from', ['the center', 'the corner nearest the button pressed']]],
      },
      src: [['MDN: scale', 'https://developer.mozilla.org/en-US/docs/Web/CSS/scale'], ['MDN: prefers-reduced-motion', 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion']],
      demo: () => ['image', 'image'].map((n, i) => `<div class="panel abs side" style="left:${i ? 212 : 36}px">${ic(n, 26)}</div>`).join('')
        + `<div class="abs big"><div class="panel sel">${ic('image', 42)}<span class="small out">160%</span></div></div><div class="abs was"><span class="small">100%</span></div>` + ptr(174, 118),
      css: `.panel{padding:0;display:grid;place-items:center;color:var(--d-mute)}.side{top:64px;width:72px;height:72px}.big{left:102px;top:42px;animation-name:scale-grow}.big .panel{width:116px;height:116px}.out{position:absolute;left:7px;top:4px;color:var(--d-ink);animation-name:scale-was}
        .was{left:124px;top:64px;width:72px;height:72px;border:1.5px dashed var(--d-mute);border-radius:6px;animation-name:scale-was}.was span{position:absolute;left:5px;top:2px;color:var(--d-mute)}`,
      frames: `@keyframes scale-grow{0%,28%{transform:scale(.6207)}44%,88%{transform:none}97%,to{transform:scale(.6207)}}@keyframes scale-was{0%,32%{opacity:0}42%,86%{opacity:1}92%,to{opacity:0}}`,
    },
    {
      id: 'duration', name: 'Duration',
      vi: {
        title: 'Thời gian chạy hiệu ứng',
        def: 'Một chuyển động kéo dài bao lâu từ lúc bắt đầu đến lúc dừng.',
        root: 'Mắt cần một chút thời gian để kịp thấy, nhưng người dùng đang chờ để làm việc tiếp. Vì vậy hầu hết chuyển động giao diện nằm trong khoảng 0,1 đến 0,5 giây: thứ nhỏ thì ngắn, thứ lớn hoặc đi xa thì dài hơn. Trong code, đơn vị thường là ms, 1000 ms bằng 1 giây.',
        like: 'Cửa thang máy: đóng sầm thì giật mình, đóng chậm rề thì ai cũng sốt ruột.',
        when: 'Mỗi khi mô tả một hiệu ứng thấy nhanh quá hoặc chậm quá.',
        trap: 'Chọn thời gian lúc xem thử một lần thấy đẹp. Người dùng gặp nó mấy chục lần mỗi ngày nên nửa giây thừa cũng thành bực mình.',
        say: ['hiệu ứng chạy chậm quá', 'mở menu lề mề', 'nhanh quá không kịp thấy', 'chờ nó chạy xong mới bấm được', 'tốc độ hiệu ứng', 'cho nó lẹ hơn', '200ms hay 300ms'],
        not: { easing: 'Duration là tổng thời gian. Easing là chia nhanh chậm trong khoảng thời gian đó.', 'loading-spinner': 'Spinner quay vì máy đang bận thật. Duration là thời gian do người thiết kế tự đặt.' },
        knobs: [['Thời gian', ['khoảng 0,1 giây, cho nút và công tắc', 'khoảng 0,2 đến 0,3 giây, cho menu và hộp thoại', 'khoảng 0,4 giây, cho tấm bảng lớn']], ['Lúc đóng', ['nhanh hơn lúc mở một chút', 'bằng lúc mở']]],
      },
      en: {
        title: 'How long the effect takes',
        def: 'The time a movement takes from start to stop.',
        root: 'The eye needs a moment to notice, but people are waiting to get on with their work. So most interface motion lasts about 0.1 to 0.5 seconds: short for small things, longer for large ones or long distances. Code usually counts in ms, and 1000 ms is 1 second.',
        like: 'Elevator doors: if they slam you jump, and if they crawl everyone gets impatient.',
        when: 'Whenever an effect feels too fast or too slow and you need to say so.',
        trap: 'Picking the time because it looked lovely once in a preview. Users meet it dozens of times a day, so an extra half second becomes annoying.',
        say: ['animation is too slow', 'menu takes forever to open', 'too fast to notice', 'have to wait for it to finish', 'animation speed', 'make it quicker', '200ms or 300ms'],
        not: { easing: 'Duration is the total time. Easing is how speed is spread across that time.', 'loading-spinner': 'A spinner turns because the system is really busy. Duration is a time the designer chose.' },
        knobs: [['Time', ['about 0.1 seconds, for buttons and switches', 'about 0.2 to 0.3 seconds, for menus and dialogs', 'about 0.4 seconds, for large panels']], ['When closing', ['slightly faster than opening', 'same as opening']]],
      },
      src: [['NN/g: Animation Duration', 'https://www.nngroup.com/articles/animation-duration/'], ['MDN: transition-duration', 'https://developer.mozilla.org/en-US/docs/Web/CSS/transition-duration']],
      demo: () => [['fast', _('0,2 giây', '0.2 seconds'), _('gọn', 'snappy'), 22], ['slow', _('1,2 giây', '1.2 seconds'), _('lề mề', 'sluggish'), 132]].map(([k, time, feel, w], i) => `<div class="abs ${k}" style="left:${18 + i * 152}px;top:16px;width:132px"><div class="mini"><div class="col bg">${ln('90%')}${ln('100%')}${ln('70%')}${ln('86%')}</div><div class="menu col"><div class="row">${ic('home', 11)}${ln(28)}</div><div class="row">${ic('cart', 11)}${ln(22)}</div><div class="row">${ic('user', 11)}${ln(30)}</div></div></div>
        <div class="bar2 sel"><i style="width:${w}px"></i></div><div class="row"><b>${time}</b><span class="mute small push">${feel}</span></div></div>`).join(''),
      css: `.mini{position:relative;height:98px;border:1px solid var(--d-line);border-radius:9px;background:var(--d-bg);overflow:hidden}.bg{padding:14px 12px;gap:10px}.menu{position:absolute;inset:0 auto 0 0;width:70px;padding:14px 10px;gap:14px;background:var(--d-bg);border-right:1px solid var(--d-line);box-shadow:4px 0 14px -6px var(--d-shade)}
        .bar2{height:12px;background:var(--d-fill);margin:18px 0 13px}.bar2 i{height:100%;background:var(--d-key);transform-origin:0 0}.menu{animation-timing-function:ease-in-out}.bar2 i{animation-timing-function:linear}
        .fast .menu{animation-name:duration-menu-fast}.slow .menu{animation-name:duration-menu-slow}.fast .bar2 i{animation-name:duration-bar-fast}.slow .bar2 i{animation-name:duration-bar-slow}`,
      frames: ['fast', 'slow'].map((k, i) => `@keyframes duration-menu-${k}{0%,28%{transform:translateX(-80px)}${i ? 52 : 32}%,90%{transform:none}95%,to{transform:translateX(-80px)}}@keyframes duration-bar-${k}{0%,28%{transform:scaleX(0)}${i ? 52 : 32}%,90%{transform:none;opacity:1}95%{transform:none;opacity:0}95.01%,to{transform:scaleX(0);opacity:1}}`).join(''),
    },
    {
      id: 'easing', name: 'Easing',
      vi: {
        title: 'Nhịp nhanh chậm của chuyển động',
        def: 'Cách tốc độ thay đổi trên đường đi: đều đều từ đầu đến cuối, hay lao nhanh rồi chậm dần khi tới nơi.',
        root: 'Ngoài đời đồ vật có sức nặng nên ít khi chạy đều tăm tắp hay dừng khựng, vì vậy chuyển động đều trông như máy. Easing là một đường cong: tới từng thời điểm thì đã đi được bao xa. Cùng quãng đường, cùng thời gian, chỉ đổi đường cong là cảm giác khác hẳn.',
        like: 'Hai xe buýt cùng rời bến và tới trạm cùng lúc: xe này rà phanh êm, xe kia chạy đều rồi dừng khựng.',
        when: 'Mọi chuyển động đều có easing, kể cả khi không ai chọn. Nhắc tới nó khi thấy hiệu ứng cứng hoặc khựng.',
        trap: 'Dùng kiểu khởi động chậm (ease-in) cho thứ vừa bấm mở. Nó ì ra ở đầu nên bị tưởng là máy lag, dù tổng thời gian không đổi.',
        say: ['chuyển động cứng như máy', 'dừng khựng lại', 'muốn chậm dần khi tới nơi', 'lúc đầu nhanh lúc sau chậm', 'chuyển động không tự nhiên', 'đường cong chuyển động', 'ease in ease out', 'cubic bezier'],
        not: { duration: 'Duration là đi mất bao lâu. Easing là nhanh ở đoạn nào, chậm ở đoạn nào.', spring: 'Spring lố qua đích rồi mới dừng. Easing thường gặp thì tới đích là thôi.' },
        knobs: [['Nhịp', ['nhanh rồi chậm dần (ease-out), cho thứ đi vào', 'chậm rồi nhanh dần (ease-in), cho thứ rời màn hình', 'chậm hai đầu (ease-in-out), cho thứ đổi chỗ', 'đều đều (linear), cho vòng quay và dải chữ chạy']]],
      },
      en: {
        title: 'How speed changes along the way',
        def: 'The way speed varies during a movement: even all the way, or fast at first and slowing down on arrival.',
        root: 'Real objects have weight, so they rarely move at a perfectly even speed or stop dead, which is why even motion looks robotic. Easing is a curve that says how far along you are at each moment. Same distance, same time, different curve, completely different feel.',
        like: 'Two buses leave and arrive together: one brakes gently into the stop, the other keeps an even speed and stops with a jolt.',
        when: 'Every movement has an easing, even if nobody chose one. Mention it when an effect feels stiff or jerky.',
        trap: 'Using a slow start (ease-in) for something you just clicked open. It hesitates at first, so people think the app is lagging even though the total time is the same.',
        say: ['movement feels robotic', 'stops with a jerk', 'slow down as it arrives', 'fast at first then slow', 'motion does not feel natural', 'animation curve', 'ease in ease out', 'cubic bezier'],
        not: { duration: 'Duration is how long the trip takes. Easing is which part is fast and which is slow.', spring: 'A spring goes past the target before it stops. Common easings simply arrive.' },
        knobs: [['Pace', ['fast then slowing (ease-out), for things coming in', 'slow then speeding up (ease-in), for things leaving', 'slow at both ends (ease-in-out), for things changing place', 'even (linear), for spinners and running text']]],
      },
      src: [['web.dev: The basics of easing', 'https://web.dev/articles/the-basics-of-easing'], ['MDN: easing-function', 'https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function']],
      // Bóng mờ là vị trí ở 0, 20, 40, 60, 80% thời gian của cubic-bezier(0,0,.2,1)
      demo: () => [['lin', 'Linear', _('đều đều', 'even speed'), 'M0 46L62 0', [0, 35.6, 71.2, 106.8, 142.4]], ['out', 'Ease-out', _('nhanh rồi chậm dần', 'fast, then slows'), 'M0 46C0 46 12.4 0 62 0', [0, 89, 134.4, 160.6, 174]]].map(([k, name, feel, path, at], i) => `<div class="abs ${k}" style="left:12px;top:${16 + i * 90}px;width:296px;height:78px"><b>${name}</b> <span class="mute small">${feel}</span><i class="rail2"></i>${at.map(x => `<i class="gh" style="left:${x}px"></i>`).join('')}<div class="chip">${ic('mail', 15)}</div>
        <div class="sel graph"><svg width="62" height="46" viewBox="0 0 62 46" fill="none" style="overflow:visible"><path d="M0 0V46H62" stroke="var(--d-line)"/><path d="${path}" stroke="var(--d-ink)" stroke-width="2"/></svg><div class="gx"><i class="gy"></i></div></div></div>`).join(''),
      css: `.rail2{position:absolute;left:0;top:61px;width:206px;height:1px;background:var(--d-line)}.gh,.chip{position:absolute;top:28px;width:28px;height:28px;border-radius:7px}.gh{border:1.5px solid color-mix(in srgb,var(--d-mute) 60%,transparent)}.chip{left:178px;background:var(--d-key);color:var(--d-onkey);display:grid;place-items:center}
        .graph{position:absolute;right:0;top:8px;padding:8px;background:var(--d-bg)}.graph svg{display:block}.gx{position:absolute;right:8px;top:8px}.gy{position:absolute;width:9px;height:9px;margin:-4.5px;border-radius:50%;background:var(--d-ink);border:1.5px solid var(--d-bg)}
        .chip{animation-name:easing-go}.gx{animation-name:easing-time}.gy{animation-name:easing-far}.gx,.lin .chip,.lin .gy{animation-timing-function:linear}.out .chip,.out .gy{animation-timing-function:cubic-bezier(0,0,.2,1)}`,
      frames: `@keyframes easing-go{0%,24%{transform:translateX(-178px);opacity:1}54%,88%{transform:none;opacity:1}93%{transform:none;opacity:0}93.01%{transform:translateX(-178px);opacity:0}98%,to{transform:translateX(-178px);opacity:1}}@keyframes easing-time{0%,24%{transform:translateX(-62px)}54%,93%{transform:none}93.01%,to{transform:translateX(-62px)}}@keyframes easing-far{0%,24%{transform:translateY(46px)}54%,93%{transform:none}93.01%,to{transform:translateY(46px)}}`,
    },
    {
      id: 'stagger', name: 'Stagger',
      vi: {
        title: 'Hiện lần lượt từng cái',
        def: 'Nhiều thứ giống nhau xuất hiện cái trước cái sau, mỗi cái trễ hơn một chút, thay vì hiện cùng lúc.',
        root: 'Tất cả đều chạy cùng một hiệu ứng, chỉ lệch giờ bắt đầu. Sự lệch đó dẫn mắt đi theo thứ tự đọc và khiến cả nhóm trông như một dòng chảy thay vì một khối đập vào mắt.',
        like: 'Quân cờ domino: quân nào cũng ngã y như nhau, chỉ là ngã sau quân trước một nhịp.',
        when: 'Danh sách, lưới thẻ hoặc các mục menu khi vừa mở ra.',
        trap: 'Danh sách dài mà vẫn cộng dồn độ trễ. 40 dòng, mỗi dòng trễ 0,1 giây, thì dòng cuối phải chờ gần 4 giây mới hiện.',
        say: ['hiện lần lượt từng dòng', 'cái trước cái sau', 'các thẻ hiện nối đuôi nhau', 'không hiện cùng một lúc', 'hiệu ứng domino', 'chạy so le', 'dòng cuối hiện chậm quá'],
        not: { 'scroll-reveal': 'Scroll reveal chờ bạn cuộn tới. Stagger chờ cái đứng trước nó.', skeleton: 'Skeleton giữ chỗ khi dữ liệu chưa về. Stagger là hiệu ứng khi dữ liệu đã có.', duration: 'Duration là mỗi cái chạy bao lâu. Stagger là cái sau trễ hơn cái trước bao nhiêu.' },
        knobs: [['Độ trễ giữa hai cái', ['ngắn, khoảng 0,05 giây', 'thấy rõ, khoảng 0,1 giây']], ['Danh sách dài', ['chỉ so le vài cái đầu, còn lại hiện cùng lúc', 'so le tất cả']]],
      },
      en: {
        title: 'Appearing one after another',
        def: 'Several similar items appear in turn, each a little later than the one before, instead of all together.',
        root: 'They all play the same effect and only their start times differ. That offset leads the eye in reading order and makes the group feel like a flow, not a block that hits you at once.',
        like: 'Dominoes: every piece falls the same way, just one beat after the piece before it.',
        when: 'A list, a grid of cards or the lines of a menu as it opens.',
        trap: 'Letting the delays add up in a long list. With 40 rows and 0.1 seconds each, the last row waits almost 4 seconds to appear.',
        say: ['rows appear one by one', 'one after the other', 'cards come in like a chain', 'not all at the same time', 'domino effect', 'cascade', 'last item shows up too late'],
        not: { 'scroll-reveal': 'Scroll reveal waits for you to scroll there. Stagger waits for the item before it.', skeleton: 'A skeleton holds the place while data is missing. Stagger is an effect once the data is there.', duration: 'Duration is how long each item moves. Stagger is how much later the next one starts.' },
        knobs: [['Delay between items', ['short, about 0.05 seconds', 'noticeable, about 0.1 seconds']], ['Long lists', ['stagger only the first few, show the rest together', 'stagger every item']]],
      },
      src: [['Motion: stagger', 'https://motion.dev/docs/stagger'], ['GSAP: Staggers', 'https://gsap.com/resources/getting-started/Staggers/']],
      demo: () => { const each = f => [0, 1, 2, 3].map(f).join('');
        return `<div class="panel abs list"><b>${_('Đơn mới', 'New orders')}</b><div class="sel col">${each(i => `<div class="r one" style="--n:${i}"><i class="av">${ic('box', 11)}</i>${_('Đơn', 'Order')} 10${i + 2}<span class="push">${ln([26, 34, 22, 30][i])}</span></div>`)}</div></div>
        <div class="abs when"><b class="small mute">${_('Lúc bắt đầu', 'Start times')}</b>${each(i => `<i class="lane" style="top:${30 + i * 32}px"></i><i class="go one" style="top:${25 + i * 32}px;left:${i * 20}px;--n:${i}"></i>`)}</div>`; },
      css: `.list{left:18px;top:12px;width:164px;height:176px;padding:12px}.list .col{gap:6px;margin-top:12px}.r{white-space:nowrap;display:flex;align-items:center;gap:8px;height:26px;padding:0 6px;border-radius:6px;background:var(--d-bg);box-shadow:inset 0 0 0 1px var(--d-line)}
        .when{left:202px;top:24px;width:104px;height:164px}.lane{position:absolute;left:0;right:0;height:1px;background:var(--d-line)}.go{position:absolute;width:42px;height:11px;border-radius:3px;background:var(--d-key);transform-origin:0 50%}
        .one{animation-delay:calc(var(--n)*.4s);animation-fill-mode:backwards}.r{animation-name:stagger-in}.go{animation-name:stagger-bar;animation-timing-function:linear}`,
      frames: `@keyframes stagger-in{0%,24%{opacity:0;transform:translateY(12px)}34%,70%{opacity:1;transform:none}75%,to{opacity:0;transform:none}}@keyframes stagger-bar{0%,24%{transform:scaleX(0);opacity:1}34%,70%{transform:none;opacity:1}75%,to{transform:none;opacity:0}}`,
    },
    {
      id: 'spring', name: 'Spring animation',
      vi: {
        title: 'Chuyển động nảy như lò xo',
        def: 'Một thứ lao tới, đi lố qua đích một chút, bật lại rồi mới đứng yên.',
        root: 'Thay vì đi theo một đường cong vẽ sẵn, máy tính theo vật lý: lò xo kéo về đích, lực cản hãm dần. Độ cứng và lực cản quyết định nảy nhiều hay ít. Khi ngón tay đang kéo mà thả ra, lò xo có thể nối tiếp đúng tốc độ đang có nên trông rất thật.',
        like: 'Cửa bản lề lò xo: đẩy rồi buông, nó lắc qua lắc lại vài nhịp nhỏ dần rồi khép đúng chỗ.',
        when: 'Thả một thứ vừa kéo, bật công tắc, nút thích, thẻ rơi vào chỗ.',
        trap: 'Cho mọi thứ nảy tưng tưng. Hộp báo lỗi hay màn hình thanh toán mà nhún nhảy thì trông thiếu nghiêm túc, và mắt phải chờ nó đứng yên mới đọc được.',
        say: ['nảy lên nảy xuống', 'đi lố rồi bật lại', 'tưng tưng như lò xo', 'chuyển động có độ đàn hồi', 'nhún một cái rồi dừng', 'bounce', 'nảy nhiều quá chóng mặt'],
        not: { easing: 'Easing thường gặp tới đích là dừng. Spring đi lố rồi mới quay về.', microinteraction: 'Microinteraction là phản hồi nhỏ khi bấm. Spring là một kiểu chuyển động có thể dùng trong đó.' },
        knobs: [['Độ nảy', ['lố rất nhẹ một lần', 'nảy vui, thấy rõ hai ba nhịp', 'không lố, chỉ êm']], ['Người đã bật giảm chuyển động', ['tới thẳng đích, không nảy', 'thay bằng mờ dần']]],
      },
      en: {
        title: 'Bouncy movement like a spring',
        def: 'Something rushes in, goes slightly past its target, swings back and then settles.',
        root: 'Instead of following a fixed curve, the computer works out simple physics: a spring pulls toward the target while resistance slows it down. Stiffness and resistance decide how bouncy it is. When you let go of something mid-drag, a spring can carry on at the speed it already had, so it feels real.',
        like: 'A spring-hinged swing door: push it and let go, and it swings back and forth less each time until it rests closed.',
        when: 'Letting go of something you dragged, flipping a switch, a like button, a card dropping into place.',
        trap: 'Making everything bounce. An error box or payment screen that jiggles looks unserious, and the eye has to wait for it to stop before reading.',
        say: ['bounces up and down', 'goes too far and comes back', 'springy', 'elastic movement', 'wobbles then stops', 'bounce', 'too much bouncing'],
        not: { easing: 'Common easings stop at the target. A spring goes past it and returns.', microinteraction: 'A microinteraction is a small response to a tap. A spring is one kind of motion it may use.' },
        knobs: [['Bounciness', ['one very slight overshoot', 'playful, two or three visible bounces', 'no overshoot, only soft']], ['For people who turned on reduced motion', ['go straight to the target, no bounce', 'use a fade instead']]],
      },
      src: [['Android Developers: Spring animation', 'https://developer.android.com/develop/ui/views/animations/spring-animation'], ['Josh W. Comeau: Spring physics', 'https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/']],
      demo: () => `<i class="abs goal"></i><span class="abs small mute" style="right:14px;top:117px">${_('đích', 'target')}</span><div class="abs start"></div>
        <svg class="abs" style="left:150px;top:0" width="140" height="200" fill="none"><path d="${Array.from({ length: 65 }, (x, i) => `${i ? 'L' : 'M'}${(i * 140 / 64).toFixed(1)} ${(42 + 70 * springAt(i / 40)).toFixed(1)}`).join('')}" stroke="var(--d-mute)" stroke-width="2"/></svg><span class="abs small mute" style="left:150px;top:22px">${_('lố qua, bật lại, rồi yên', 'over, back, then still')}</span>
        <div class="abs time"><i class="dot"></i></div><div class="abs drop"><div class="panel sel row">${ic('bell', 14)}<b>${_('Đơn mới', 'New order')}</b></div></div>`,
      css: `.goal{left:12px;right:12px;top:112px;border-top:1.5px dashed var(--d-mute)}.start{left:22px;top:20px;width:108px;height:44px;border:1.5px dashed var(--d-line);border-radius:9px}.drop{left:22px;top:90px}.drop .panel{width:108px;height:44px;padding:0 11px}
        .time{left:290px;top:112px;animation-name:spring-time}.dot{width:12px;height:12px;margin:-6px;border-radius:50%;background:var(--d-ink)}.dot,.drop{animation-name:spring-drop}.time,.dot,.drop{animation-timing-function:linear}`,
      frames: `@keyframes spring-drop{0%,24%{transform:translateY(-70px);opacity:1}${Array.from({ length: 32 }, (x, i) => `${25 + i}%{transform:translateY(${(70 * (springAt((i + 1) / 20) - 1)).toFixed(1)}px)}`).join('')}57%,88%{transform:none;opacity:1}93%{transform:none;opacity:0}93.01%{transform:translateY(-70px);opacity:0}98%,to{transform:translateY(-70px);opacity:1}}@keyframes spring-time{0%,24%{transform:translateX(-140px)}56%,93%{transform:none}93.01%,to{transform:translateX(-140px)}}`,
    },
    {
      id: 'parallax', name: 'Parallax',
      vi: {
        title: 'Các lớp trôi nhanh chậm khác nhau',
        def: 'Khi cuộn trang, lớp phía sau trôi chậm còn lớp phía trước trôi nhanh, tạo cảm giác có chiều sâu.',
        root: 'Mắt người đoán xa gần nhờ tốc độ: vật ở gần lướt qua nhanh, vật ở xa gần như đứng yên. Trang web vốn phẳng, chỉ cần cho mỗi lớp trôi một tốc độ là não tự hiểu thành xa gần.',
        like: 'Ngồi trên tàu nhìn ra cửa sổ: cột điện vụt qua, dãy núi xa đi theo chầm chậm.',
        when: 'Trang giới thiệu, trang kể chuyện, ảnh lớn ở đầu trang.',
        trap: 'Dùng cho trang người ta vào để làm việc. Chữ và nền trôi lệch nhau gây khó đọc, có người chóng mặt thật, nên phải tắt khi máy đang bật "Giảm chuyển động" (prefers-reduced-motion).',
        say: ['nền trôi chậm hơn chữ khi cuộn', 'cuộn thấy có chiều sâu', 'hiệu ứng 3D khi kéo trang', 'ảnh nền đứng yên còn chữ chạy', 'các lớp chạy lệch nhau', 'cuộn trang bị chóng mặt'],
        not: { 'scroll-reveal': 'Scroll reveal làm nội dung hiện ra khi cuộn tới. Parallax là các lớp trôi khác tốc độ.', 'fixed-position': 'Fixed position đứng yên hẳn khi cuộn. Parallax vẫn trôi, chỉ là chậm hơn.' },
        knobs: [['Mức lệch', ['rất nhẹ, chỉ nền chậm hơn một chút', 'rõ, ba lớp ba tốc độ']], ['Người đã bật giảm chuyển động', ['tắt hẳn, mọi lớp cuộn như nhau', 'thay bằng ảnh tĩnh']]],
      },
      en: {
        title: 'Layers moving at different speeds',
        def: 'As you scroll, the back layer drifts slowly while the front layer moves fast, which gives a sense of depth.',
        root: 'Our eyes judge distance partly by speed: near things rush past, far things barely move. A web page is flat, but give each layer its own speed and the brain reads it as near and far.',
        like: 'Looking out of a train window: poles whip past while the distant mountains drift along.',
        when: 'Showcase pages, storytelling pages, the large picture at the top of a page.',
        trap: 'Using it on pages people visit to get work done. Text and background drifting apart are hard to read and make some people truly dizzy, so switch it off when the device asks for reduced motion (prefers-reduced-motion).',
        say: ['background moves slower than text', 'depth when scrolling', '3D effect on scroll', 'picture stays while text moves', 'layers move at different speeds', 'scrolling makes me dizzy'],
        not: { 'scroll-reveal': 'Scroll reveal makes content appear when you reach it. Parallax is layers moving at different speeds.', 'fixed-position': 'A fixed element does not move at all on scroll. Parallax still moves, just slower.' },
        knobs: [['Strength', ['very slight, only the background lags a little', 'clear, three layers at three speeds']], ['For people who turned on reduced motion', ['turn it off, all layers scroll together', 'use a still picture instead']]],
      },
      src: [['NN/g: Parallax-Scrolling Usability', 'https://www.nngroup.com/articles/parallax-usability/'], ['MDN: prefers-reduced-motion', 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion']],
      demo: () => `<div class="abs sel scene"><div class="view"><svg class="ly" style="--y:-8px" width="194" height="260" fill="none"><circle cx="94" cy="44" r="13" fill="var(--d-bg)" stroke="var(--d-mute)" stroke-width="1.5"/></svg>
        <svg class="ly" style="--y:-26px" width="194" height="260"><path d="M-10 150 44 84 84 130 140 58 204 140V260H-10z" fill="var(--d-line)"/></svg>
        <svg class="ly" style="--y:-72px" width="194" height="320"><path d="M0 146C40 126 70 128 104 142S170 152 194 136V320H0z" fill="var(--d-mute)"/><path d="M34 138l11-28 11 28zM54 136l8-20 8 20z" fill="var(--d-ink)"/><path d="M0 176H194V320H0z" fill="var(--d-bg)"/></svg>
        <div class="ly abs words" style="--y:-72px"><b>${_('Tour Đà Lạt', 'Mountain tour')}</b>${ln(150)}${ln(120)}${ln(140)}</div></div></div>
        <div class="abs far3">${[[_('Xa', 'Far'), 8], [_('Giữa', 'Mid'), 26], [_('Gần', 'Near'), 72]].map(([name, h]) => `<div><svg width="14" height="${h + 6}" fill="none" stroke="var(--d-ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 ${h + 4}V3M3 7l4-4 4 4"/></svg><span class="small">${name}</span></div>`).join('')}</div><span class="abs small mute" style="left:226px;top:138px;width:88px">${_('Cùng một lần cuộn, đi xa gần khác nhau', 'One scroll, three distances')}</span>`,
      css: `.scene{left:16px;top:14px;width:196px;height:172px}.view{position:absolute;inset:0;overflow:hidden;border:1px solid var(--d-line);border-radius:8px;background:var(--d-fill)}.ly{position:absolute;left:0;top:0;transform:translateY(var(--y));animation-name:parallax-scroll;animation-timing-function:ease-in-out}.words{top:186px;left:14px;display:flex;flex-direction:column;gap:8px}
        .far3{left:226px;top:30px;height:100px;display:flex;align-items:end;gap:6px}.far3 div{width:25px;display:grid;justify-items:center;gap:4px}`,
      frames: `@keyframes parallax-scroll{0%,22%{transform:none}50%,80%{transform:translateY(var(--y))}98%,to{transform:none}}`,
    },
    {
      id: 'scroll-reveal', name: 'Scroll reveal',
      vi: {
        title: 'Cuộn tới đâu hiện tới đó',
        def: 'Nội dung ẩn sẵn, khi bạn cuộn tới gần thì nó mới hiện dần hoặc trồi lên.',
        root: 'Trang canh xem một phần đã lọt vào khung nhìn chưa, vừa lọt vào thì cho chạy hiệu ứng. Chỗ của phần đó vẫn được chừa sẵn, chỉ là nó đang trong suốt.',
        like: 'Đèn hành lang cảm ứng: bạn bước tới đoạn nào thì đoạn đó sáng.',
        when: 'Trang giới thiệu dài, muốn dẫn người xem qua từng ý.',
        trap: 'Giấu hết nội dung rồi chờ hiệu ứng. Nếu đoạn code đó lỗi thì trang trắng trơn, còn người cuộn nhanh thì phải chờ từng khối. Người đã bật giảm chuyển động nên thấy nội dung ngay.',
        say: ['cuộn xuống mới hiện ra', 'nội dung trồi lên khi kéo trang', 'hiện dần khi cuộn tới', 'kéo xuống thấy khoảng trắng rồi chữ mới hiện', 'hiệu ứng khi cuộn', 'animate on scroll', 'cuộn nhanh thì trang trống'],
        not: { 'lazy-load': 'Lazy load hoãn tải dữ liệu cho nhẹ. Scroll reveal chỉ hoãn việc hiện ra, nội dung thường đã tải rồi.', parallax: 'Parallax là các lớp trôi lệch tốc độ suốt lúc cuộn.', 'infinite-scroll': 'Infinite scroll tải thêm nội dung mới khi tới cuối trang.' },
        knobs: [['Cách hiện', ['mờ dần và trồi lên một chút', 'chỉ mờ dần']], ['Số lần', ['chỉ chạy lần đầu', 'chạy lại mỗi lần cuộn tới']], ['Người đã bật giảm chuyển động', ['hiện sẵn, không chạy hiệu ứng', 'chỉ mờ dần']]],
      },
      en: {
        title: 'Appears as you scroll to it',
        def: 'Content starts hidden, then fades in or rises into place when you scroll near it.',
        root: 'The page watches whether a section has entered the visible area, and plays the effect the moment it does. Its space is reserved all along. It is just invisible until then.',
        like: 'Motion-sensing hallway lights: each stretch lights up as you walk into it.',
        when: 'Long showcase pages that lead the reader through one idea at a time.',
        trap: 'Hiding everything until the effect runs. If that code fails the page is blank, and fast scrollers have to wait for each block. People with reduced motion on should see the content right away.',
        say: ['shows up when I scroll down', 'content rises while scrolling', 'fades in on scroll', 'blank space and then text appears', 'scroll effect', 'animate on scroll', 'page is empty when I scroll fast'],
        not: { 'lazy-load': 'Lazy load delays downloading to keep the page light. Scroll reveal only delays showing, and the content is usually already there.', parallax: 'Parallax is layers drifting at different speeds during the whole scroll.', 'infinite-scroll': 'Infinite scroll fetches more content when you reach the end.' },
        knobs: [['How it appears', ['fades in and rises slightly', 'only fades in']], ['How often', ['only the first time', 'every time it is scrolled into view']], ['For people who turned on reduced motion', ['already visible, no effect', 'fade only']]],
      },
      src: [['MDN: Intersection Observer API', 'https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API'], ['MDN: prefers-reduced-motion', 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion']],
      demo: () => { const card = (y, name, inner) => `<div class="slot" style="top:${y}px">${inner ? `<div class="${inner}"><div class="panel row ${inner === 'now' ? 'sel' : ''}"><div class="img">${ic('image', 15)}</div><div><b>${name}</b>${ln(80)}</div></div></div>` : `<span class="mute small">${name}</span>`}</div>`;
        return `<div class="abs glassy"></div><div class="abs clip"><div class="roll">${card(6, _('Phòng đôi', 'Double room'), 'was')}${card(70, _('Phòng gia đình', 'Family room'), 'was')}${card(134, _('Phòng nhìn ra biển', 'Sea view room'), 'now')}${card(198, _('Chưa tới, vẫn đang ẩn', 'Not reached, still hidden'))}</div></div><i class="abs edge"></i><span class="abs small mute" style="left:238px;top:104px;width:76px">${_('Mép dưới màn hình', 'Bottom of the screen')}</span>`; },
      css: `.glassy{left:16px;top:12px;width:210px;height:128px;border:1.5px solid var(--d-mute);border-radius:9px;background:var(--d-bg)}.clip{left:18px;top:14px;width:206px;height:186px;overflow:hidden}.roll{transform:translateY(-68px);animation-name:scroll-reveal-roll;animation-timing-function:ease-in-out}
        .slot{position:absolute;left:12px;width:182px;height:50px;border:1.5px dashed var(--d-mute);border-radius:9px;display:grid;place-items:center}.slot .was,.slot .now{position:absolute;inset:-1.5px}.slot .panel{height:100%;padding:0 9px;box-shadow:none}.slot .img{width:34px;height:34px}.slot .ln{margin-top:5px}
        .edge{left:16px;right:8px;top:139px;border-top:1.5px dashed var(--d-mute)}.now{animation-name:scroll-reveal-in}`,
      frames: `@keyframes scroll-reveal-roll{0%,20%{transform:none}40%,86%{transform:translateY(-68px)}97%,to{transform:none}}@keyframes scroll-reveal-in{0%,37%{opacity:0;transform:translateY(22px)}50%,84%{opacity:1;transform:none}90%,to{opacity:0;transform:none}}`,
    },
    {
      id: 'shared-element', name: 'Shared element transition',
      vi: {
        title: 'Ảnh nhỏ nối liền thành ảnh lớn',
        def: 'Bấm vào một món trong danh sách, ảnh của nó bay và lớn dần thành ảnh đầu trang chi tiết, thay vì cả màn hình đổi phắt.',
        root: 'Thật ra thường là hai ảnh ở hai màn hình. Máy ghi lại vị trí và cỡ của ảnh ở màn cũ, rồi ở màn mới, và vẽ đoạn biến đổi ở giữa. Nhìn liền một mạch nên bạn biết chắc trang mới là của đúng món vừa bấm.',
        like: 'Trong phim, máy quay bám theo một nhân vật từ phòng này sang phòng kia nên bạn không hỏi "đây là ai".',
        when: 'Từ lưới ảnh sang trang chi tiết, từ thanh phát nhạc nhỏ mở thành toàn màn hình.',
        trap: 'Hai ảnh khác tỉ lệ hoặc khác cách cắt. Lúc bay ảnh dễ bị bóp méo rồi giật một cái khi tới nơi.',
        say: ['ảnh nhỏ bay lên thành ảnh lớn', 'bấm vào thẻ thì nó mở rộng thành trang', 'chuyển trang mà ảnh vẫn liền mạch', 'ảnh phóng từ danh sách ra trang chi tiết', 'hero animation', 'view transition', 'morph'],
        not: { lightbox: 'Lightbox phủ ảnh lớn lên trang cũ. Shared element đưa ảnh sang hẳn màn mới.', scale: 'Scale chỉ đổi cỡ tại chỗ.', slide: 'Slide đẩy cả trang vào, không nối riêng món nào.' },
        knobs: [['Phần được nối', ['chỉ ảnh', 'ảnh và tên', 'cả khung thẻ']], ['Phần còn lại', ['mờ dần sang nội dung mới', 'trượt lên sau khi ảnh tới nơi']], ['Khi quay lại', ['ảnh thu về đúng chỗ cũ', 'mờ dần về danh sách']]],
      },
      en: {
        title: 'Small picture becomes the big one',
        def: 'Tap an item in a list and its picture travels and grows into the header of the detail page, instead of the whole screen swapping at once.',
        root: 'There are usually two pictures on two screens. The system records where and how big the picture is on the old screen and on the new one, then draws the change in between. It looks unbroken, so you know the new page belongs to the item you tapped.',
        like: 'In a film, the camera follows one character from room to room, so you never ask who this is.',
        when: 'From a photo grid to a detail page, from a small music bar to the full player.',
        trap: 'Two pictures with different shapes or cropping. The image can get squashed on the way and jump when it lands.',
        say: ['small image flies into the big one', 'card expands into a page', 'picture stays connected between pages', 'image grows from the list into the detail page', 'hero animation', 'view transition', 'morph'],
        not: { lightbox: 'A lightbox lays the big image over the old page. A shared element carries the image to a new screen.', scale: 'Scale only changes size in place.', slide: 'A slide moves the whole page in and links no single item.' },
        knobs: [['What is connected', ['only the picture', 'the picture and the name', 'the whole card']], ['Everything else', ['fades to the new content', 'slides up once the picture lands']], ['Going back', ['the picture shrinks back to its old spot', 'fades back to the list']]],
      },
      src: [['MDN: View Transition API', 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API'], ['Android Developers: Shared elements', 'https://developer.android.com/develop/ui/compose/animation/shared-elements']],
      demo: () => phone('') + `<div class="abs list">${[28, 62, 96, 130].map((y, i) => `<div class="abs" style="left:0;top:${y - 28}px"><div class="img" style="width:34px;height:24px;${i === 3 ? 'visibility:hidden' : ''}">${ic('image', 11)}</div></div><div class="abs" style="left:42px;top:${y - 22}px">${ln([54, 44, 58, 50][i])}${ln(28, 'margin-top:5px')}</div>`).join('')}</div>
        <div class="abs detail"><b>${_('Áo khoác gió', 'Rain jacket')}</b><div class="abs" style="left:42px;top:26px">${ln(60)}${ln(48, 'margin-top:6px')}${ln(54, 'margin-top:6px')}</div></div><i class="abs was"></i>
        <div class="abs fly"><div class="sel"><div class="img">${ic('image', 33)}</div></div></div><i class="hand tap" style="left:160px;top:144px"></i>
        <span class="abs small mute" style="left:8px;top:128px;width:84px;text-align:right">${_('Chỗ của ảnh nhỏ lúc nãy', 'Where the small picture was')}</span><span class="abs small mute" style="left:232px;top:46px;width:80px">${_('Lớn dần thành ảnh đầu trang', 'Grows into the page header')}</span>`,
      css: `.fly,.list{left:109px;top:28px}.fly{transform-origin:0 0;animation-name:shared-element-fly;z-index:4}.fly .img{width:102px;height:72px}.list{opacity:0;animation-name:shared-element-list}.detail{left:109px;top:108px;animation-name:shared-element-detail}
        .was{left:109px;top:130px;width:34px;height:24px;border:1.5px dashed var(--d-mute);border-radius:4px;animation-name:shared-element-detail}.tap{opacity:0;animation-name:shared-element-tap}`,
      frames: `@keyframes shared-element-fly{0%,28%{transform:translateY(102px) scale(.3333)}46%,86%{transform:none}98%,to{transform:translateY(102px) scale(.3333)}}@keyframes shared-element-list{0%,28%{opacity:1}36%,90%{opacity:0}98%,to{opacity:1}}@keyframes shared-element-detail{0%,38%{opacity:0}48%,84%{opacity:1}90%,to{opacity:0}}@keyframes shared-element-tap{0%,8%{opacity:0;transform:scale(1.5)}16%{opacity:1;transform:none}23%{opacity:1;transform:scale(.8)}30%,to{opacity:0;transform:none}}`,
    },
    {
      id: 'marquee', name: 'Marquee',
      vi: {
        title: 'Dải chữ chạy ngang liên tục',
        def: 'Một dòng chữ hoặc hàng logo chạy ngang mãi không dừng, hết thì lặp lại.',
        root: 'Nội dung dài hơn khung nên được cho chạy qua khung, giống băng chuyền. Để không thấy chỗ nối, người ta đặt nhiều bản y hệt nối đuôi nhau rồi lặng lẽ đưa về đầu đúng lúc bản sau thế chỗ bản trước.',
        like: 'Bảng đèn chữ chạy trước cửa tiệm.',
        when: 'Dải logo khách hàng, dòng khuyến mãi, bảng giá chạy. Hợp với thứ lướt qua cũng được.',
        trap: 'Đưa thông tin cần đọc kỹ vào chữ chạy. Người đọc chậm không theo kịp, và chữ tự chạy quá 5 giây mà không có cách dừng là vi phạm chuẩn tiếp cận WCAG. Nên đứng yên khi máy bật giảm chuyển động.',
        say: ['chữ chạy ngang', 'dòng chữ chạy trên đầu trang', 'hàng logo chạy liên tục', 'chạy hết rồi lặp lại', 'chữ chạy nhanh quá đọc không kịp', 'bảng tin chạy', 'ticker'],
        not: { carousel: 'Carousel dừng ở từng tấm và có nút qua lại. Marquee chạy đều không dừng.', banner: 'Banner là dải thông báo đứng yên.' },
        knobs: [['Tốc độ', ['chậm, đọc được thoải mái', 'vừa, chỉ để lướt qua']], ['Dừng lại', ['có nút dừng, và tạm dừng khi rê chuột vào', 'chỉ có nút dừng']], ['Người đã bật giảm chuyển động', ['đứng yên, xuống dòng để thấy hết', 'đứng yên, vuốt ngang để xem']]],
      },
      en: {
        title: 'Strip of text that keeps running',
        def: 'A line of text or a row of logos moves sideways without stopping, and starts over when it runs out.',
        root: 'The content is longer than its frame, so it is pulled through like a conveyor belt. To hide the seam, identical copies are placed end to end, then quietly reset at the exact moment one copy takes the place of the other.',
        like: 'The scrolling light sign in a shop window.',
        when: 'Client logos, a promotion line, running prices. Good for things that are fine to skim.',
        trap: 'Putting must-read information in it. Slow readers cannot keep up, and text that runs by itself for more than 5 seconds with no way to stop it fails the WCAG accessibility standard. It should stand still when reduced motion is on.',
        say: ['running text', 'text moving across the top', 'logos that keep scrolling', 'loops forever', 'text moves too fast to read', 'news ticker', 'ticker'],
        not: { carousel: 'A carousel stops at each slide and has buttons. A marquee runs evenly without stopping.', banner: 'A banner is a message strip that stays still.' },
        knobs: [['Speed', ['slow, comfortable to read', 'medium, only for skimming']], ['Stopping', ['a pause button, and it pauses on hover', 'only a pause button']], ['For people who turned on reduced motion', ['stand still and wrap so everything shows', 'stand still, swipe sideways to see more']]],
      },
      src: [['W3C WCAG: Pause, Stop, Hide', 'https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html'], ['MDN: marquee', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/marquee']],
      demo: () => { const part = [_('Miễn phí giao hàng', 'Free delivery'), _('Đổi trả trong 7 ngày', '7-day returns'), _('Giảm 20% cuối tuần', '20% off this weekend')].map(s => `<span>${s}</span>${ic('star', 11)}`).join(''), run = `<div class="run">${part.repeat(3)}</div>`;
        return `<div class="abs out">${run}</div>` + win(`<div style="height:26px"></div><div class="row" style="width:100%;gap:12px"><div class="img" style="width:74px;height:62px">${ic('image', 20)}</div><div class="col">${ln(84)}${ln(64)}<span class="btn">${_('Mua', 'Buy')}</span></div></div>`, 'inset:16px 52px 20px')
        + `<div class="abs sel strip"><div class="in">${run}</div></div><span class="abs mute" style="left:16px;top:100px">${ic('back', 20)}</span>`; },
      css: `.out,.strip{top:47px;height:28px}.out{left:0;opacity:.38}.strip{left:60px;width:200px}.in{position:absolute;inset:0;overflow:hidden;background:var(--d-key);color:var(--d-onkey);border-radius:4px}.in .run{margin-left:-60px}
        .run{display:flex;align-items:center;width:max-content;height:28px;white-space:nowrap;font-weight:600;animation-name:marquee-run;animation-timing-function:linear}.run>*{margin-right:14px}`,
      frames: `@keyframes marquee-run{to{transform:translateX(-33.3333%)}}`,
    },
    {
      id: 'microinteraction', name: 'Microinteraction',
      vi: {
        title: 'Phản hồi nhỏ khi bấm',
        def: 'Một thay đổi nhỏ gọn đáp lại đúng một hành động, như bấm tim thì tim đầy lên và số tăng thêm một.',
        root: 'Màn hình phẳng không cho cảm giác "đã bấm trúng" như nút thật, nên giao diện phải tự đáp lại. Mỗi lần như vậy là một cặp: một thứ kích hoạt và một phản hồi thấy được ngay.',
        like: 'Bấm nút thang máy thì đèn quanh nút sáng, bạn biết nó đã nhận nên thôi bấm.',
        when: 'Nút thích, nút sao chép đổi thành dấu tích, công tắc, thêm vào giỏ hàng.',
        trap: 'Biến việc nhỏ thành màn trình diễn. Bấm tim mà pháo hoa cả màn hình thì lần đầu vui, lần thứ mười chỉ thấy vướng.',
        say: ['bấm vào mà không thấy gì xảy ra', 'bấm tim thì tim nảy lên', 'hiệu ứng nhỏ khi bấm', 'nút sao chép hiện dấu tích', 'cần có phản hồi khi bấm', 'làm cho nút có cảm giác sống động', 'hiệu ứng thả tim'],
        not: { pressed: 'Pressed chỉ là vẻ ngoài lúc đang đè nút. Microinteraction là cả đoạn phản hồi sau đó.', toast: 'Toast là lời báo ở góc màn hình. Microinteraction diễn ra ngay trên thứ vừa bấm.', transition: 'Transition là cách đổi dần. Microinteraction là cả câu chuyện nhỏ dùng nó.' },
        knobs: [['Phản hồi', ['đổi hình và nảy nhẹ', 'chỉ đổi hình', 'đổi hình, kèm rung nhẹ trên điện thoại']], ['Bấm lại lần nữa', ['trở về như cũ', 'không cho bấm lại']]],
      },
      en: {
        title: 'Small response to an action',
        def: 'A tiny change that answers one action, such as a heart filling in and the count going up by one when you tap it.',
        root: 'A flat screen cannot give you the click of a real button, so the interface has to answer by itself. Each one is a pair: a trigger, and feedback you can see right away.',
        like: 'You press an elevator button and its ring lights up, so you know it heard you and stop pressing.',
        when: 'A like button, a copy button turning into a check mark, a switch, adding to a cart.',
        trap: 'Turning a small act into a show. Fireworks for a like are fun once, and in the way by the tenth time.',
        say: ['nothing seems to happen when I click', 'heart pops when I tap it', 'small effect on click', 'copy button shows a check mark', 'needs feedback when pressed', 'make the button feel alive', 'like animation'],
        not: { pressed: 'Pressed is only how a button looks while held down. A microinteraction is the whole response.', toast: 'A toast is a message in the corner. A microinteraction happens right on the thing you tapped.', transition: 'A transition is a gradual change. A microinteraction is the small story that uses it.' },
        knobs: [['Response', ['changes shape with a light bounce', 'only changes shape', 'changes shape, with a light buzz on phones']], ['Tapping again', ['goes back to how it was', 'cannot be tapped again']]],
      },
      src: [['NN/g: Microinteractions', 'https://www.nngroup.com/articles/microinteractions/'], ['MDN: prefers-reduced-motion', 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion']],
      demo: () => `<div class="panel abs post"><div class="img">${ic('image', 28)}</div><div class="row deeds"><div class="sel like"><div class="heart">${ic('heart', 30)}<span class="full">${ic('heart', 30)}</span><svg class="rays" width="60" height="60" viewBox="-30 -30 60 60" stroke="var(--d-ink)" stroke-width="2" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0-21V-26" transform="rotate(${a})"/>`).join('')}</svg></div><div class="num"><b class="old">128</b><b class="new">129</b></div></div><span class="push mute">${ic('chat', 20)}</span><span class="mute">${ic('link', 20)}</span></div></div><i class="hand tap" style="left:99px;top:138px"></i>`,
      css: `.post{left:52px;top:12px;width:216px;height:176px;padding:10px}.post .img{height:80px}.deeds{height:72px;padding:0 6px}.like{display:flex;align-items:center;gap:16px;height:54px;padding:0 10px 0 16px}.heart{position:relative;width:30px;height:30px}.full,.rays{position:absolute;left:0;top:0}.full .ic{fill:currentColor}.rays{left:-15px;top:-15px}
        .num{position:relative;width:32px;height:40px;font-size:17px}.num b{position:absolute;left:0;top:9px}.num .old{transform:translateY(-17px) scale(.65);transform-origin:0 50%;opacity:.55;text-decoration:line-through;animation-name:microinteraction-old}.num .new{animation-name:microinteraction-new}
        .full{animation-name:microinteraction-pop;animation-timing-function:ease-out}.rays{animation-name:microinteraction-rays}.tap{opacity:0;animation-name:microinteraction-tap}`,
      frames: `@keyframes microinteraction-pop{0%,28%{opacity:0;transform:scale(.3)}30%{opacity:1}34%{transform:scale(1.35)}38%{transform:scale(.9)}42%,90%{opacity:1;transform:none}96%,to{opacity:0;transform:none}}@keyframes microinteraction-rays{0%,30%{opacity:0;transform:scale(.5)}40%,86%{opacity:1;transform:none}92%,to{opacity:0;transform:none}}
        @keyframes microinteraction-old{0%,30%{transform:none;opacity:1;text-decoration-color:transparent}40%,90%{transform:translateY(-17px) scale(.65);opacity:.55}97%,to{transform:none;opacity:1;text-decoration-color:transparent}}@keyframes microinteraction-new{0%,30%{opacity:0;transform:translateY(14px)}40%,88%{opacity:1;transform:none}93%,to{opacity:0;transform:translateY(14px)}}@keyframes microinteraction-tap{0%,8%{opacity:0;transform:scale(1.5)}18%{opacity:1;transform:none}26%{opacity:1;transform:scale(.8)}34%,to{opacity:0;transform:scale(1.2)}}`,
    },
    {
      id: 'drag-and-drop', name: 'Drag and drop',
      vi: {
        title: 'Kéo rồi thả sang chỗ khác',
        def: 'Nhấn giữ một món, kéo nó đi rồi thả vào chỗ mới, để sắp xếp lại hoặc chuyển sang nhóm khác.',
        root: 'Máy theo dõi ba lúc: nhấc lên, đang kéo và thả ra. Trong lúc kéo nó liên tục xem con trỏ đang ở trên ô nào để tô sáng ô nhận được. Chỉ đến lúc thả thì thay đổi mới thật sự xảy ra.',
        like: 'Gỡ tờ giấy nhớ ở cột này dán sang cột kia trên bảng trắng.',
        when: 'Bảng công việc, đổi thứ tự danh sách, thả tệp vào để tải lên.',
        trap: 'Chỉ cho kéo thả mà không có cách khác. Người dùng bàn phím, người run tay hoặc đang dùng điện thoại nhỏ sẽ kẹt, nên cần thêm nút chuyển hoặc menu.',
        say: ['kéo thẻ sang cột khác', 'giữ chuột rồi kéo', 'kéo để đổi thứ tự', 'thả vào ô thì không ăn', 'kéo file vào trang', 'không biết thả ở đâu', 'sắp xếp bằng cách kéo'],
        not: { kanban: 'Kanban là bảng nhiều cột. Kéo thả là cách chuyển thẻ trong bảng đó.', swipe: 'Swipe là vuốt nhanh một cái, không chọn điểm thả.', 'long-press': 'Trên điện thoại thường phải nhấn giữ trước thì mới nhấc món lên để kéo được.' },
        knobs: [['Nhấc bằng', ['bấm giữ bất kỳ chỗ nào trên thẻ', 'chỉ nắm được ở biểu tượng sáu chấm']], ['Chỗ sẽ thả', ['hiện khung nét đứt đúng vị trí', 'hiện một vạch ngang giữa hai món']], ['Cách khác để chuyển', ['menu "Chuyển sang" trên mỗi thẻ', 'nút lên và xuống']]],
      },
      en: {
        title: 'Pick up, move, let go',
        def: 'Hold an item, pull it somewhere else and let go, to reorder things or move them to another group.',
        root: 'The system follows three moments: picked up, being dragged, and dropped. While you drag, it keeps checking which spot is under the pointer and highlights the ones that accept the item. The real change happens only when you let go.',
        like: 'Peeling a sticky note off one column of a whiteboard and sticking it on another.',
        when: 'Task boards, reordering a list, dropping a file to upload it.',
        trap: 'Offering drag and drop as the only way. Keyboard users, people with shaky hands and anyone on a small phone get stuck, so add a move button or menu.',
        say: ['move a card to another column', 'hold the mouse and pull', 'drag to reorder', 'dropping it does nothing', 'drag a file onto the page', 'no idea where to drop it', 'sort by dragging'],
        not: { kanban: 'A kanban is the board with columns. Drag and drop is how cards move on it.', swipe: 'A swipe is one quick stroke with no chosen landing spot.', 'long-press': 'On phones you usually need to press and hold first before an item lifts.' },
        knobs: [['Pick up by', ['holding anywhere on the card', 'only the six-dot handle']], ['Landing spot', ['a dashed frame in the exact place', 'a line between two items']], ['Another way to move', ['a "Move to" menu on each card', 'up and down buttons']]],
      },
      src: [['NN/g: Drag-and-Drop', 'https://www.nngroup.com/articles/drag-drop/'], ['W3C WCAG: Dragging Movements', 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html']],
      demo: () => [_('Đang làm', 'Doing'), _('Xong', 'Done')].map((name, i) => `<div class="panel abs colm" style="left:${18 + i * 150}px"><b>${name}</b></div>`).join('')
        + [[28, 46, _('Gọi khách', 'Call client')], [178, 46, _('Báo giá', 'Send quote')]].map(([x, y, s]) => `<div class="abs card" style="left:${x}px;top:${y}px">${s}</div>`).join('')
        + `<div class="abs card gone" style="left:28px;top:94px"></div><div class="abs card gone slot" style="left:178px;top:94px"></div><span class="abs mute" style="left:152px;top:106px">${ic('arrow', 16)}</span><div class="abs carry"><div class="card sel">${ic('drag', 12)}${_('Chụp ảnh áo', 'Take photos')}</div>${ptr(98, 27, 'animation-name:none')}</div>`,
      css: `.colm{top:14px;width:134px;height:172px}.card{display:flex;align-items:center;gap:6px;width:114px;height:40px;padding:0 9px;border:1px solid var(--d-line);border-radius:7px;background:var(--d-bg);white-space:nowrap}.gone{border:1.5px dashed var(--d-mute);background:none}.slot{background:var(--d-fill);animation-name:drag-and-drop-slot}
        .carry{left:178px;top:94px;z-index:4;animation-name:drag-and-drop-carry;animation-timing-function:ease-in-out}.carry .card{box-shadow:0 8px 18px -8px var(--d-shade)}`,
      frames: `@keyframes drag-and-drop-carry{0%,16%{transform:translateX(-150px);opacity:1}22%{transform:translate(-150px,-5px) rotate(-3deg)}44%{transform:translate(0,-5px) rotate(-3deg)}50%,88%{transform:none;opacity:1}93%{transform:none;opacity:0}93.01%{transform:translateX(-150px);opacity:0}98%,to{transform:translateX(-150px);opacity:1}}@keyframes drag-and-drop-slot{0%,28%{opacity:0}34%,92%{opacity:1}96%,to{opacity:0}}`,
    },
    {
      id: 'swipe', name: 'Swipe',
      vi: {
        title: 'Vuốt ngang bằng ngón tay',
        def: 'Đặt ngón tay lên màn hình rồi vuốt nhanh sang một bên, để lộ nút ẩn, đổi ảnh hoặc quay lại.',
        root: 'Máy đo ngón tay đi về hướng nào, bao xa và nhanh cỡ nào. Đủ xa hoặc đủ nhanh thì tính là vuốt, chưa đủ thì mọi thứ trở về chỗ cũ. Nội dung chạy theo ngón tay nên có cảm giác đang đẩy đồ thật.',
        like: 'Đẩy tờ giấy trên mặt bàn sang bên để thấy thứ nằm bên dưới.',
        when: 'Xoá hoặc lưu trữ một thư trên điện thoại, lướt ảnh, vuốt từ mép màn hình để quay lại.',
        trap: 'Giấu chức năng chỉ sau cú vuốt. Không có dấu hiệu gì nên nhiều người không biết, và vuốt ngang còn dễ đụng với cử chỉ quay lại của điện thoại.',
        say: ['vuốt sang trái để xoá', 'quẹt ngang', 'gạt qua bên', 'vuốt để đổi ảnh', 'vuốt dòng thì hiện nút xoá', 'lướt ngang bằng tay', 'vuốt nhầm bị quay lại trang trước'],
        not: { slide: 'Slide là thứ trên màn hình trượt đi. Swipe là động tác của ngón tay.', 'drag-and-drop': 'Kéo thả là mang một món tới đúng chỗ rồi thả. Swipe chỉ cần hướng.', 'pull-to-refresh': 'Kéo để làm mới là kéo xuống khi đang ở đầu danh sách.' },
        knobs: [['Hướng vuốt', ['sang trái', 'sang phải', 'cả hai, mỗi bên một việc']], ['Kết quả', ['hiện nút để bấm xác nhận', 'làm luôn, có nút Hoàn tác']], ['Cách khác', ['thêm nút ba chấm trên mỗi dòng', 'thêm nút trong trang chi tiết']]],
      },
      en: {
        title: 'Quick sideways stroke of a finger',
        def: 'Put a finger on the screen and stroke quickly to one side, to reveal a hidden button, change a picture or go back.',
        root: 'The device measures which way the finger went, how far and how fast. Far enough or fast enough counts as a swipe, otherwise everything returns to its place. The content follows the finger, so it feels like pushing a real object.',
        like: 'Pushing a sheet of paper aside on a desk to see what lies under it.',
        when: 'Deleting or archiving an email on a phone, browsing photos, going back from the screen edge.',
        trap: 'Hiding a feature behind a swipe only. Nothing hints at it, so many people never find it, and sideways swipes easily clash with the phone\'s own back gesture.',
        say: ['swipe left to delete', 'flick sideways', 'push the row aside', 'swipe to change photo', 'delete button appears when I swipe a row', 'slide with my finger', 'goes back by accident when I swipe'],
        not: { slide: 'A slide is the thing on screen moving. A swipe is what your finger does.', 'drag-and-drop': 'Drag and drop carries an item to an exact spot. A swipe only needs a direction.', 'pull-to-refresh': 'Pull to refresh is pulling down at the top of a list.' },
        knobs: [['Direction', ['to the left', 'to the right', 'both, with a different action each way']], ['Result', ['shows a button to confirm', 'acts at once, with Undo']], ['Another way', ['add a three-dot button on each row', 'add a button on the detail page']]],
      },
      src: [['NN/g: Contextual Swipe', 'https://www.nngroup.com/articles/contextual-swipe/'], ['Android Developers: Swipe to dismiss', 'https://developer.android.com/develop/ui/compose/touch-input/user-interactions/swipe-to-dismiss']],
      demo: () => { const mail = (a, w) => `<i class="av">${a}</i><div>${ln(w)}${ln(w - 14, 'margin-top:5px')}</div>`;
        return phone(`<b>${_('Hộp thư', 'Inbox')}</b><div class="mail">${mail('L', 62)}</div><div class="mail"></div><div class="mail">${mail('H', 54)}</div><div class="mail">${mail('T', 66)}</div>`)
        + `<div class="abs sel line"><div class="cut2"><span class="del">${ic('trash', 16)}</span><div class="mail front">${mail('N', 58)}</div></div></div><i class="abs trail"></i><i class="abs from"></i>` + hand(152, 109, 'animation-name:swipe-hand;z-index:9')
        + `<span class="abs small mute" style="left:232px;top:90px;width:80px">${_('Vuốt sang trái thì lộ nút xoá', 'Swipe left to reveal delete')}</span>`; },
      css: `.mail{display:flex;align-items:center;gap:7px;height:32px;flex:none}.line{left:104px;top:87px;width:112px;height:34px}.cut2{position:absolute;inset:0;overflow:hidden}.del{position:absolute;inset:0 0 0 auto;width:42px;background:var(--d-bad);color:var(--d-bg);display:grid;place-items:center}
        .front{position:absolute;inset:0;height:34px;padding-left:4px;background:var(--d-bg);transform:translateX(-42px);animation-name:swipe-row}.trail{left:152px;top:104px;width:52px;height:10px;border-radius:5px;background:linear-gradient(90deg,color-mix(in srgb,var(--d-ink) 38%,transparent),transparent);transform-origin:100% 50%;z-index:8;animation-name:swipe-trail}.from{left:194px;top:99px;width:20px;height:20px;border-radius:50%;border:1.5px dashed var(--d-bg);z-index:8;animation-name:swipe-trail-dot}`,
      frames: `@keyframes swipe-hand{0%{opacity:0;transform:translateX(52px) scale(1.5)}14%{opacity:1;transform:translateX(52px)}22%{transform:translateX(52px) scale(.85)}40%{transform:scale(.85)}48%,84%{opacity:1;transform:none}92%,to{opacity:0;transform:none}}@keyframes swipe-row{0%,22%{transform:none}40%,88%{transform:translateX(-42px)}97%,to{transform:none}}
        @keyframes swipe-trail{0%,22%{transform:scaleX(0);opacity:1}40%,80%{transform:none;opacity:1}88%,to{transform:none;opacity:0}}@keyframes swipe-trail-dot{0%,32%{opacity:0}40%,80%{opacity:1}88%,to{opacity:0}}`,
    },
    {
      id: 'long-press', name: 'Long press',
      vi: {
        title: 'Nhấn giữ một lúc',
        def: 'Chạm vào một thứ và giữ yên ngón tay, chừng nửa giây sau thì hiện menu hoặc món đó được nhấc lên.',
        root: 'Màn hình cảm ứng không có chuột phải, nên thời gian giữ được dùng để phân biệt hai ý định. Máy bấm giờ từ lúc ngón tay chạm: nhấc sớm là bấm thường, đủ lâu mà không xê dịch thì là nhấn giữ.',
        like: 'Nút nguồn điện thoại: bấm nhanh thì tắt màn hình, giữ lâu thì ra việc khác.',
        when: 'Trả lời hoặc thu hồi tin nhắn, chọn nhiều ảnh, sắp xếp lại biểu tượng.',
        trap: 'Chỉ đặt một chức năng quan trọng sau cú nhấn giữ. Không nhìn thấy thì không ai đoán ra.',
        say: ['nhấn giữ để hiện menu', 'đè tay lâu lên tin nhắn', 'giữ một lúc mới hiện', 'bấm lâu', 'chạm và giữ', 'giữ nút để ghi âm', 'chuột phải trên điện thoại'],
        not: { 'context-menu': 'Context menu là danh sách hiện ra. Long press là động tác gọi nó trên điện thoại.', pressed: 'Pressed là vẻ ngoài của nút ngay khi vừa chạm. Long press cần giữ đủ lâu.', 'drag-and-drop': 'Kéo thả trên điện thoại hay bắt đầu bằng nhấn giữ, sau đó mới kéo.' },
        knobs: [['Giữ bao lâu', ['theo mặc định của máy, khoảng 0,4 đến 0,5 giây', 'lâu hơn, khoảng 1 giây, cho việc nguy hiểm']], ['Báo đã nhận', ['rung nhẹ và món đó phồng lên', 'chỉ hiện menu']], ['Cách khác', ['thêm nút ba chấm', 'thêm nút Chọn ở đầu trang']]],
      },
      en: {
        title: 'Touch and hold',
        def: 'Touch something and keep your finger still, and after about half a second a menu opens or the item lifts up.',
        root: 'A touch screen has no right mouse button, so time is used to tell two intentions apart. The device starts counting when the finger lands: lift early and it is a tap, stay still long enough and it is a long press.',
        like: 'A phone\'s power button: a quick press turns the screen off, a long one does something else.',
        when: 'Replying to or unsending a message, selecting several photos, rearranging icons.',
        trap: 'Putting an important feature only behind a long press. Nothing shows it is there, so nobody guesses.',
        say: ['hold to open a menu', 'keep my finger on a message', 'appears only after holding', 'press for a long time', 'touch and hold', 'hold the button to record', 'right click on a phone'],
        not: { 'context-menu': 'The context menu is the list that appears. A long press is the gesture that calls it on a phone.', pressed: 'Pressed is how a button looks the moment you touch it. A long press needs enough time.', 'drag-and-drop': 'Dragging on a phone often starts with a long press, then the pull.' },
        knobs: [['How long', ['the device default, about 0.4 to 0.5 seconds', 'longer, about 1 second, for risky actions']], ['Sign that it worked', ['a light buzz and the item swells', 'only the menu opens']], ['Another way', ['add a three-dot button', 'add a Select button at the top']]],
      },
      src: [['Android Developers: Tap and press', 'https://developer.android.com/develop/ui/compose/touch-input/pointer-input/tap-and-press'], ['Flutter: kLongPressTimeout', 'https://api.flutter.dev/flutter/gestures/kLongPressTimeout-constant.html'], ['Android source: ViewConfiguration', 'https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/core/java/android/view/ViewConfiguration.java']],
      demo: () => phone(`<div class="say2">${ln(48)}</div><div class="say2 me">${_('3 giờ nhé', 'At 3 pm?')}</div>`)
        + `<div class="abs sel ring"><svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke-width="4"><circle cx="22" cy="22" r="19" stroke="var(--d-bg)"/><circle cx="22" cy="22" r="19" stroke="var(--d-fill)"/><circle class="fill" cx="22" cy="22" r="19" stroke="var(--d-ink)" pathLength="100" stroke-dasharray="100" transform="rotate(-90 22 22)"/></svg></div>` + hand(196, 72, 'animation-name:long-press-hand')
        + `<div class="abs t-show" style="left:106px;top:106px;--dy:-6px;--s:.9"><div class="panel" style="width:108px;padding:4px"><div class="item">${ic('undo', 12)}${_('Trả lời', 'Reply')}</div><div class="item">${ic('copy', 12)}${_('Sao chép', 'Copy')}</div><div class="item">${ic('trash', 12)}${_('Thu hồi', 'Unsend')}</div></div></div>
        <span class="abs small mute" style="left:232px;top:58px;width:80px">${_('Giữ yên đủ lâu, vòng đầy thì menu mở', 'Hold still until the ring is full')}</span>`,
      css: `.say2{align-self:start;background:var(--d-fill);border-radius:10px;padding:8px;white-space:nowrap;font-size:11px}.me{align-self:end;margin-top:2px;padding:7px 48px 7px 9px}.ring{left:174px;top:50px;width:44px;height:44px;animation-name:long-press-ring}.ring svg{display:block}.fill{animation-name:long-press-fill;animation-timing-function:linear}`,
      frames: `@keyframes long-press-hand{0%{opacity:0;transform:scale(1.5)}9%{opacity:1;transform:none}12%,38%{transform:scale(.85)}44%,82%{opacity:1;transform:none}90%,to{opacity:0;transform:scale(1.4)}}@keyframes long-press-ring{0%,9%{opacity:0}12%,84%{opacity:1}90%,to{opacity:0}}@keyframes long-press-fill{0%,12%{stroke-dashoffset:100}30%,to{stroke-dashoffset:0}}`,
    },
    {
      id: 'pull-to-refresh', name: 'Pull to refresh',
      vi: {
        title: 'Kéo xuống để tải mới',
        def: 'Đang ở đầu danh sách, kéo tiếp xuống thì vòng xoay hiện ra và nội dung mới được tải về.',
        root: 'Khi đã ở đầu danh sách thì kéo xuống nữa là vô nghĩa, nên cử chỉ thừa đó được giao một việc có ích. Kéo quá một mức nhất định thì máy mới đi hỏi dữ liệu mới, nhiều ứng dụng còn chờ bạn thả tay. Kéo chưa tới mức đó thì danh sách bật về.',
        like: 'Kéo dây giật chuông: phải kéo đủ sâu chuông mới kêu.',
        when: 'Hộp thư, bảng tin, danh sách đơn hàng trên điện thoại, thứ mới nhất nằm trên cùng.',
        trap: 'Tải xong mà không báo có gì mới hay không, người dùng cứ kéo đi kéo lại. Trên web còn dễ đụng tính năng sẵn có của trình duyệt, thành tải lại cả trang.',
        say: ['kéo xuống để làm mới', 'vuốt xuống ở đầu danh sách', 'kéo rồi thả thì vòng xoay hiện', 'tải lại danh sách trên điện thoại', 'kéo mãi không thấy gì mới', 'refresh bằng tay', 'kéo xuống bị tải lại cả trang'],
        not: { 'infinite-scroll': 'Infinite scroll tải thêm nội dung cũ hơn ở cuối. Kéo để làm mới lấy thứ mới nhất ở đầu.', 'loading-spinner': 'Spinner là vòng xoay báo đang bận. Ở đây nó hiện ra vì cú kéo.', realtime: 'Realtime là nội dung tự cập nhật, không cần kéo.' },
        knobs: [['Khi tải xong', ['thêm mục mới lên đầu, báo có bao nhiêu mục', 'chỉ thay danh sách']], ['Cách khác', ['thêm nút Làm mới', 'tự cập nhật sau mỗi phút']]],
      },
      en: {
        title: 'Pull down to load new items',
        def: 'At the top of a list, pull down further and a spinner appears while new content loads.',
        root: 'Once you are at the top, pulling down has nothing left to scroll, so that spare gesture was given a useful job. Only past a certain point does the app ask for new data, and many apps also wait until you let go. Pull less and the list springs back.',
        like: 'A pull-cord bell: you have to pull far enough before it rings.',
        when: 'Inboxes, feeds and order lists on phones, where the newest item sits on top.',
        trap: 'Finishing without saying whether anything is new, so people keep pulling. On the web it also clashes with the browser\'s own version, which reloads the whole page.',
        say: ['pull down to update', 'swipe down at the top of the list', 'spinner appears when I pull and let go', 'reload a list on my phone', 'pull but nothing new shows', 'refresh by hand', 'whole page reloads when I pull down', 'drag the list down to get new posts'],
        not: { 'infinite-scroll': 'Infinite scroll loads older items at the end. Pull to refresh gets the newest at the top.', 'loading-spinner': 'The spinner is the turning circle that says busy. Here the pull made it appear.', realtime: 'Realtime content updates by itself, no pulling needed.' },
        knobs: [['When it finishes', ['add new items on top and say how many', 'only replace the list']], ['Another way', ['add a Refresh button', 'update by itself every minute']]],
      },
      src: [['Android Developers: Pull to refresh', 'https://developer.android.com/develop/ui/compose/components/pull-to-refresh'], ['MDN: overscroll-behavior', 'https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior']],
      demo: () => { const row = (n, w) => `<div class="ord"><i class="av">${ic('box', 11)}</i><b>${_('Đơn', 'Order')} ${n}</b><span class="push">${ln(w)}</span></div>`;
        return phone(`<b class="head">${_('Đơn hàng', 'Orders')}</b><div class="pull">${row(104, 14)}${row(103, 18)}${row(102, 12)}${row(101, 16)}</div>`)
        + `<div class="abs sel gap"><span class="t-spin">${ic('refresh', 17)}</span></div><div class="abs fresh">${row(105, 16)}</div><i class="abs from"></i><i class="abs trail"></i>` + hand(160, 156, 'animation-name:pull-to-refresh-hand')
        + `<span class="abs small mute" style="left:232px;top:48px;width:80px">${_('Kéo quá mức này thì tải mới', 'Pull past here to load new items')}</span>`; },
      css: `.head{position:relative;z-index:2}.ord{display:flex;align-items:center;gap:7px;height:34px;border-bottom:1px solid var(--d-line);font-size:11px;white-space:nowrap}.pull{transform:translateY(36px);animation-name:pull-to-refresh-list}
        .gap{left:108px;top:54px;width:104px;height:24px;display:grid;place-items:center;animation-name:pull-to-refresh-gap}.fresh{left:108px;top:49px;width:104px;opacity:0;animation-name:pull-to-refresh-new}
        .trail{left:155px;top:106px;width:10px;height:50px;border-radius:5px;background:linear-gradient(transparent,color-mix(in srgb,var(--d-ink) 38%,transparent));transform-origin:50% 0;animation-name:pull-to-refresh-trail}.from{left:150px;top:96px;width:20px;height:20px;border-radius:50%;border:1.5px dashed var(--d-mute);animation-name:pull-to-refresh-from}`,
      frames: `@keyframes pull-to-refresh-list{0%,16%{transform:none}34%,90%{transform:translateY(36px)}98%,to{transform:none}}@keyframes pull-to-refresh-gap{0%,24%{opacity:0}32%,60%{opacity:1}65%,to{opacity:0}}@keyframes pull-to-refresh-new{0%,64%{opacity:0}69%,89%{opacity:1}93%,to{opacity:0}}
        @keyframes pull-to-refresh-hand{0%{opacity:0;transform:translateY(-50px) scale(1.5)}10%{opacity:1;transform:translateY(-50px)}16%{transform:translateY(-50px) scale(.85)}34%,42%{opacity:1;transform:scale(.85)}49%,to{opacity:0;transform:scale(1.4)}}@keyframes pull-to-refresh-trail{0%,16%{transform:scaleY(0);opacity:1}34%,42%{transform:none;opacity:1}49%,to{transform:none;opacity:0}}@keyframes pull-to-refresh-from{0%,22%{opacity:0}30%,42%{opacity:1}49%,to{opacity:0}}`,
    },
    {
      id: 'pinch-zoom', name: 'Pinch to zoom',
      vi: {
        title: 'Chụm mở hai ngón để phóng to',
        def: 'Đặt hai ngón tay lên màn hình rồi mở ra để phóng to, chụm lại để thu nhỏ.',
        root: 'Máy đo khoảng cách giữa hai ngón. Khoảng cách tăng gấp đôi thì hình cũng to gấp đôi, và điểm nằm giữa hai ngón được giữ yên, nên bạn phóng đúng vào chỗ mình muốn xem.',
        like: 'Kéo căng một miếng cao su bằng hai tay, hình in trên đó giãn ra theo.',
        when: 'Bản đồ, ảnh, tài liệu PDF, sơ đồ lớn trên điện thoại.',
        trap: 'Khoá phóng to trên cả trang để giao diện trông gọn. Người mắt kém mất một cách quan trọng để đọc chữ nhỏ. Cũng nên có nút cộng trừ cho người chỉ dùng được một ngón.',
        say: ['dùng hai ngón tay phóng to', 'chụm hai ngón để thu nhỏ', 'banh ảnh ra xem cho rõ', 'phóng to bản đồ', 'trang không cho phóng to', 'kéo hai ngón tay ra xa nhau', 'zoom bằng tay'],
        not: { scale: 'Scale là hiệu ứng giao diện tự chạy. Pinch zoom do hai ngón tay điều khiển từng chút.', lightbox: 'Lightbox mở ảnh lớn bằng một cú bấm. Bên trong đó thường cho chụm mở để xem kỹ hơn.', swipe: 'Swipe dùng một ngón và chỉ cần hướng.' },
        knobs: [['Mức phóng tối đa', ['3 lần', '5 lần']], ['Cách khác', ['nút cộng và trừ ở góc', 'chạm hai lần để phóng to', 'cả hai cách trên']]],
      },
      en: {
        title: 'Spread two fingers to enlarge',
        def: 'Put two fingers on the screen and spread them to zoom in, or bring them together to zoom out.',
        root: 'The device measures the distance between your fingers. Double the distance and the picture doubles in size, while the point between your fingers stays put, so you zoom into exactly the spot you care about.',
        like: 'Stretching a rubber sheet with both hands: the picture printed on it stretches too.',
        when: 'Maps, photos, PDF documents and large diagrams on a phone.',
        trap: 'Blocking zoom on the whole page to keep the layout tidy. People with low vision lose an important way to read small text. Plus and minus buttons also help anyone who can only use one finger.',
        say: ['use two fingers to enlarge', 'pinch to make it smaller', 'spread the photo to see it better', 'zoom in on the map', 'page will not let me zoom', 'move two fingers apart', 'zoom with my hand'],
        not: { scale: 'Scale is an effect the interface plays by itself. Pinch zoom is controlled bit by bit by two fingers.', lightbox: 'A lightbox opens a big image with one tap. Inside it, pinching often lets you look closer.', swipe: 'A swipe uses one finger and only needs a direction.' },
        knobs: [['Maximum zoom', ['3 times', '5 times']], ['Another way', ['plus and minus buttons in the corner', 'double tap to zoom in', 'both of these']]],
      },
      src: [['MDN: Pinch zoom gestures', 'https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events/Pinch_zoom_gestures'], ['W3C WCAG: Pointer Gestures', 'https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html']],
      demo: () => phone('') + `<div class="abs sel area"><div class="map"><svg width="102" height="158" viewBox="-51 -79 102 158" fill="none"><path d="M-51-40H51M-51 4H51M-51 46H51M-30-79V79M10-79V79M38-79V79" stroke="var(--d-bg)" stroke-width="5"/><path d="M-51 70 51-64" stroke="var(--d-bg)" stroke-width="8"/><rect x="-24" y="-33" width="28" height="30" rx="2" fill="var(--d-line)"/><rect x="15" y="10" width="18" height="30" rx="2" fill="var(--d-line)"/><path d="M0 1S-6-5-6-10a6 6 0 0 1 12 0C6-5 0 1 0 1z" fill="var(--d-ink)"/><circle cy="-10" r="2.2" fill="var(--d-bg)"/></svg></div></div>
        <svg class="abs paths" width="320" height="200" fill="none" stroke="var(--d-ink)" stroke-width="1.5" stroke-dasharray="3 3"><circle cx="144" cy="116" r="9"/><circle cx="176" cy="84" r="9"/><path d="M137 123 126 134M183 77 194 66"/></svg>` + hand(120, 140, 'animation-name:pinch-zoom-a') + hand(200, 60, 'animation-name:pinch-zoom-b')
        + `<span class="abs small mute" style="left:8px;top:124px;width:82px;text-align:right">${_('Hai ngón mở rộng ra', 'Fingers spread apart')}</span><span class="abs small mute" style="left:232px;top:86px;width:80px">${_('Hình to lên theo đúng tỉ lệ', 'The map grows by the same ratio')}</span>`,
      css: `.area{left:109px;top:21px;width:102px;height:158px}.map{position:absolute;inset:0;overflow:hidden;border-radius:8px;background:var(--d-fill)}.map svg{display:block;transform:scale(2.5);animation-name:pinch-zoom-map}.paths{left:0;top:0;z-index:5;animation-name:pinch-zoom-paths}.map svg,.hand{animation-timing-function:ease-in-out}`,
      frames: `@keyframes pinch-zoom-map{0%,22%{transform:none}46%,86%{transform:scale(2.5)}98%,to{transform:none}}@keyframes pinch-zoom-paths{0%,34%{opacity:0}46%,82%{opacity:1}88%,to{opacity:0}}@keyframes pinch-zoom-a{0%{opacity:0;transform:translate(24px,-24px)}12%,22%{opacity:1;transform:translate(24px,-24px)}46%,84%{opacity:1;transform:none}90%,to{opacity:0;transform:none}}@keyframes pinch-zoom-b{0%{opacity:0;transform:translate(-24px,24px)}12%,22%{opacity:1;transform:translate(-24px,24px)}46%,84%{opacity:1;transform:none}90%,to{opacity:0;transform:none}}`,
    },
  ],
});
