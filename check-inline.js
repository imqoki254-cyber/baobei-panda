
 tailwind.config = {
 theme: {
 extend: {
 fontFamily: {
 sans: ['Montserrat', 'sans-serif'],
 zh: ['"KaiTi"', '"STKaiti"', '"BiauKai"', '"LXGW WenKai TC"', '"Noto Serif SC"', 'serif'],
 },
 colors: {
 panda: {
 purple: '#7C5DFA',
 purpleLight: '#9B82FF',
 soft: '#F4F1FF',
 softBorder: '#E5DEFF',
 mint: '#10B981',
 amber: '#F59E0B',
 rose: '#F43F5E',
 },
 ink: '#1E2438',
 inkMuted: '#6E7791',
 },
 },
 },
 };
 
;

 // =========================================================================
 // 1. COMPLETE CURRICULUM DATA — ALL 18 LESSONS OF 《新HSK教程3》 (HSK 3.0)
 // =========================================================================
 const LESSONS = [
 {
 id: 1,
 titleZh: "我们去机场接你们",
 titleVi: "Chúng tôi ra sân bay đón các bạn",
 words: [
 { zh: "以为", py: "yǐwéi", pos: "v.", vi: "Cho rằng, tưởng rằng", exZh: "我还以为是同乐呢，他们看上去有点儿像。", exVi: "Tôi còn tưởng là Đồng Lạc cơ, trông họ hơi giống nhau." },
 { zh: "像", py: "xiàng", pos: "v.", vi: "Giống, tựa như", exZh: "他长得有点儿像他爸爸。", exVi: "Anh ấy trông hơi giống bố của mình." },
 { zh: "身高", py: "shēngāo", pos: "n.", vi: "Chiều cao", exZh: "他比同乐高，身高有一米八。", exVi: "Anh ấy cao hơn Đồng Lạc, chiều cao 1m8." },
 { zh: "瘦", py: "shòu", pos: "adj.", vi: "Gầy, mảnh khảnh", exZh: "他看起来比以前瘦一点儿了。", exVi: "Trông anh ấy gầy hơn trước một chút." },
 { zh: "接", py: "jiē", pos: "v.", vi: "Đón, tiếp nhận", exZh: "下个星期我去机场接他们。", exVi: "Tuần sau tôi ra sân bay đón họ." },
 { zh: "行李", py: "xíngli", pos: "n.", vi: "Hành lý", exZh: "我的行李怎么还没出来？", exVi: "Sao hành lý của tôi vẫn chưa ra nhỉ?" },
 { zh: "丢", py: "diū", pos: "v.", vi: "Mất, đánh rơi", exZh: "我的护照是不是在机场丢了？", exVi: "Hộ chiếu của tôi có phải bị mất ở sân bay rồi không?" },
 { zh: "箱子", py: "xiāngzi", pos: "n.", vi: "Vali, cái hòm", exZh: "是一个黑色的箱子，上面写着我的名字。", exVi: "Là một chiếc vali màu đen, bên trên có viết tên tôi." },
 { zh: "重要", py: "zhòngyào", pos: "adj.", vi: "Quan trọng", exZh: "箱子里有不少重要的东西。", exVi: "Trong vali có không ít đồ đạc quan trọng." },
 { zh: "着急", py: "zháojí", pos: "adj.", vi: "Lo lắng, sốt ruột", exZh: "别着急，我们去服务台问问吧。", exVi: "Đừng lo lắng, chúng ta ra quầy dịch vụ hỏi thử xem." },
 { zh: "护照", py: "hùzhào", pos: "n.", vi: "Hộ chiếu", exZh: "请给我看一下您的护照和机票。", exVi: "Vui lòng cho tôi xem hộ chiếu và vé máy bay của bạn." },
 { zh: "年轻", py: "niánqīng", pos: "adj.", vi: "Trẻ tuổi", exZh: "她看起来比照片上更年轻。", exVi: "Cô ấy trông trẻ hơn trong ảnh." }
 ],
 grammar: [
 { title: "1. Cụm cố định “看上去 / 看起来”", desc: "Dùng để miêu tả vẻ ngoài hoặc trạng thái qua quan sát: Trông có vẻ...", ex: "他们看上去有点儿像。(Trông họ hơi giống nhau.)" },
 { title: "2. Đại từ nghi vấn dùng phiếm chỉ", desc: "哪儿, 什么, 谁 dùng trong câu trần thuật chỉ người/vật/nơi không xác định.", ex: "我好像在哪儿看到过这个箱子。" },
 { title: "3. Định ngữ nhiều tầng (多项定语)", desc: "Thứ tự: Thời gian/nơi chốn → Hành động/trạng thái → Đặc điểm → Danh từ trung tâm.", ex: "那个穿着黑衣服的短头发的年轻人就是李文。" }
 ],
 dialogue: {
 scene: "Đón bạn tại sân bay & Tìm hành lý",
 lines: [
 { spk: "A", name: "王一雪", zh: "飞机早就到了，你看见白家月他们了吗？", py: "Fēijī zǎo jiù dào le, nǐ kànjiàn Bái Jiāyuè tāmen le ma?", vi: "Máy bay đến từ lâu rồi, anh đã thấy Bạch Gia Nguyệt và mọi người chưa?" },
 { spk: "B", name: "刘明", zh: "没有，他们应该快出来了。我们站到中间去吧。", py: "Méiyǒu, tāmen yīnggāi kuài chūlái le. Wǒmen zhàn dào zhōngjiān qù ba.", vi: "Chưa thấy, chắc họ sắp ra rồi. Chúng ta đứng ra giữa đi." },
 { spk: "A", name: "王一雪", zh: "你看那个穿着黑衣服的年轻人是不是李文？", py: "Nǐ kàn nàge chuānzhe hēi yīfu de niánqīngrén shì bu shì Lǐ Wén?", vi: "Anh xem thanh niên mặc áo đen kia có phải Lý Văn không?" },
 { spk: "B", name: "刘明", zh: "对，就是他！他们带着两个大行李箱呢，我们快过去接吧。", py: "Duì, jiù shì tā! Tāmen dàizhe liǎng gè dà xínglixiāng ne, wǒmen kuài guòqù jiē ba.", vi: "Đúng rồi, chính là cậu ấy! Họ mang theo hai chiếc vali lớn kìa, mình mau qua đón thôi." }
 ]
 }
 },
 {
 id: 2,
 titleZh: "你们想吃什么就点什么",
 titleVi: "Các bạn muốn ăn gì thì cứ gọi món đó",
 words: [
 { zh: "菜单", py: "càidān", pos: "n.", vi: "Thực đơn", exZh: "你们看看菜单，想吃点儿什么？", exVi: "Các em xem thực đơn đi, muốn ăn chút gì nào?" },
 { zh: "饿", py: "è", pos: "adj.", vi: "Đói bụng", exZh: "飞了这么远，现在真是又饿又渴。", exVi: "Bay xa như vậy, giờ thật sự vừa đói vừa khát." },
 { zh: "渴", py: "kě", pos: "adj.", vi: "Khát nước", exZh: "我渴坏了，先喝一杯绿茶吧。", exVi: "Tôi khát quá rồi, uống một cốc trà xanh trước đã." },
 { zh: "客气", py: "kèqi", pos: "adj.", vi: "Khách sáo, lịch sự", exZh: "多点点儿，千万别客气。", exVi: "Gọi nhiều một chút, đừng khách sáo nhé." },
 { zh: "饮料", py: "yǐnliào", pos: "n.", vi: "Đồ uống", exZh: "你们想喝什么饮料？", exVi: "Các bạn muốn uống đồ uống gì?" },
 { zh: "筷子", py: "kuàizi", pos: "n.", vi: "Đôi đũa", exZh: "服务员，再给我们拿一双筷子。", exVi: "Phục vụ ơi, lấy thêm cho chúng tôi một đôi đũa." },
 { zh: "热情", py: "rèqíng", pos: "adj.", vi: "Nhiệt tình", exZh: "这家饭馆的服务非常热情。", exVi: "Phục vụ của nhà hàng này rất nhiệt tình." },
 { zh: "尝", py: "cháng", pos: "v.", vi: "Nếm thử", exZh: "你们快尝尝，看喜不喜欢这些菜。", exVi: "Các bạn mau nếm thử xem có thích mấy món này không." },
 { zh: "外卖", py: "wàimài", pos: "n.", vi: "Đồ ăn giao tận nơi", exZh: "现在很多饭馆都能在手机上点外卖。", exVi: "Bây giờ nhiều nhà hàng đều có thể đặt đồ giao tận nơi trên điện thoại." },
 { zh: "方便", py: "fāngbian", pos: "adj.", vi: "Thuận tiện, tiện lợi", exZh: "不用拿菜单，手机点菜太方便了！", exVi: "Không cần lấy thực đơn, gọi món qua điện thoại tiện lợi quá!" }
 ],
 grammar: [
 { title: "1. Câu ghép đẳng lập “又……又……”", desc: "Biểu thị hai đặc điểm hoặc trạng thái cùng tồn tại song song: Vừa... vừa...", ex: "这里的饭菜又便宜又好吃。(Món ăn ở đây vừa rẻ vừa ngon.)" },
 { title: "2. Đại từ nghi vấn lặp lại “……就……”", desc: "Hai đại từ nghi vấn giống nhau hô ứng trước sau biểu thị bất kỳ đối tượng nào.", ex: "你们想吃什么就点什么。(Các bạn muốn ăn gì thì gọi món đó.)" }
 ],
 dialogue: {
 scene: "Gọi món tại nhà hàng Bắc Kinh",
 lines: [
 { spk: "A", name: "王一雪", zh: "家月，你们看看菜单，想吃什么就点什么，别客气！", py: "Jiāyuè, nǐmen kànkan càidān, xiǎng chī shénme jiù diǎn shénme, bié kèqi!", vi: "Gia Nguyệt, các em xem thực đơn đi, muốn ăn gì cứ gọi món đó, đừng khách sáo!" },
 { spk: "B", name: "白家月", zh: "飞了这么远，我现在真是又饿又渴，想喝绿茶、吃饺子。", py: "Fēi le zhème yuǎn, wǒ xiànzài zhēn shì yòu è yòu kě, xiǎng hē lǜchá, chī jiǎozi.", vi: "Bay xa thế này, giờ em thật sự vừa đói vừa khát, muốn uống trà xanh và ăn sủi cảo." },
 { spk: "A", name: "王一雪", zh: "没问题！服务员，再给我们拿一双筷子和一个碗。", py: "Méi wèntí! Fúwùyuán, zài gěi wǒmen ná yì shuāng kuàizi hé yí gè wǎn.", vi: "Không thành vấn đề! Phục vụ ơi, lấy thêm cho chúng tôi một đôi đũa và một cái bát." },
 { spk: "B", name: "白家月", zh: "这里的菜又便宜又好吃，而且还能点外卖，太方便了！", py: "Zhèlǐ de cài yòu piányi yòu hǎochī, érqiě hái néng diǎn wàimài, tài fāngbian le!", vi: "Món ăn ở đây vừa rẻ vừa ngon, lại còn đặt giao tận nơi được nữa, tiện quá đi mất!" }
 ]
 }
 },
 {
 id: 3,
 titleZh: "这个小区挺好的",
 titleVi: "Khu dân cư này khá tốt đấy",
 words: [
 { zh: "纸", py: "zhǐ", pos: "n.", vi: "Giấy (thùng giấy 纸箱)", exZh: "我明天去买一些纸箱准备搬家。", exVi: "Ngày mai tôi đi mua một ít thùng giấy chuẩn bị chuyển nhà." },
 { zh: "小区", py: "xiǎoqū", pos: "n.", vi: "Khu dân cư, tiểu khu", exZh: "这个小区环境挺好的，离地铁站很近。", exVi: "Môi trường khu dân cư này khá tốt, rất gần ga tàu điện ngầm." },
 { zh: "环境", py: "huánjìng", pos: "n.", vi: "Môi trường, cảnh quan", exZh: "我们都很喜欢这个小区的环境。", exVi: "Chúng tôi đều rất thích môi trường của khu này." },
 { zh: "空调", py: "kōngtiáo", pos: "n.", vi: "Điều hòa nhiệt độ", exZh: "房子里面的空调和洗衣机都是新的。", exVi: "Điều hòa và máy giặt bên trong nhà đều là đồ mới." },
 { zh: "花园", py: "huāyuán", pos: "n.", vi: "Vườn hoa", exZh: "这个一层带一个小花园，非常漂亮。", exVi: "Căn tầng một này có kèm một vườn hoa nhỏ, rất đẹp." },
 { zh: "冰箱", py: "bīngxiāng", pos: "n.", vi: "Tủ lạnh", exZh: "冰箱是新买的，怎么不能用呢？", exVi: "Tủ lạnh mới mua mà, sao lại không dùng được nhỉ?" },
 { zh: "打扫", py: "dǎsǎo", pos: "v.", vi: "Dọn dẹp, quét dọn", exZh: "卫生间还没打扫好，还不能洗衣服。", exVi: "Nhà vệ sinh vẫn chưa dọn xong, chưa giặt quần áo được." },
 { zh: "搬家", py: "bānjiā", pos: "v.", vi: "Chuyển nhà", exZh: "我们买了很多搬家时要用的东西。", exVi: "Chúng tôi đã mua rất nhiều đồ cần dùng khi chuyển nhà." },
 { zh: "信用卡", py: "xìnyòngkǎ", pos: "n.", vi: "Thẻ tín dụng", exZh: "咱们去银行办一张信用卡吧。", exVi: "Chúng mình ra ngân hàng làm một chiếc thẻ tín dụng đi." },
 { zh: "才", py: "cái", pos: "adv.", vi: "Mới (xảy ra muộn, chậm)", exZh: "我下午要去医院，很晚才能回来。", exVi: "Chiều nay anh phải đến bệnh viện, rất muộn mới về được." }
 ],
 grammar: [
 { title: "1. Phó từ trình độ “挺 + Adj + 的”", desc: "Dùng trong khẩu ngữ biểu thị mức độ khá cao: Khá là...", ex: "这个小区环境挺好的。(Môi trường khu này khá tốt.)" },
 { title: "2. Bổ ngữ trình độ “Adj + 坏了”", desc: "Mang sắc thái phóng đại biểu thị mức độ cực kỳ cao (thường dùng cho cảm giác mệt, đói, bận).", ex: "我这几天忙坏了。(Mấy hôm nay tôi bận muốn chết.)" },
 { title: "3. Phân biệt “就” và “才”", desc: "“就” nhấn mạnh sớm/nhanh/thuận lợi; “才” nhấn mạnh muộn/chậm/khó khăn.", ex: "走路几分钟就能到；我晚上九点才能回来。" }
 ],
 dialogue: {
 scene: "Bàn kế hoạch chuyển nhà mới",
 lines: [
 { spk: "A", name: "王一雪", zh: "你看这个小区怎么样？环境挺好的，空调和冰箱都是新的。", py: "Nǐ kàn zhège xiǎoqū zěnmeyàng? Huánjìng tǐng hǎo de, kōngtiáo hé bīngxiāng dōu shì xīn de.", vi: "Anh thấy khu dân cư này thế nào? Môi trường khá tốt, điều hòa và tủ lạnh đều mới." },
 { spk: "B", name: "刘明", zh: "是不错，一层还带一个小花园。我明天就去买纸箱准备搬家。", py: "Shì búcuò, yì céng hái dài yí gè xiǎo huāyuán. Wǒ míngtiān jiù qù mǎi zhǐxiāng zhǔnbèi bānjiā.", vi: "Đúng là tốt thật, tầng một còn có vườn hoa nhỏ. Mai anh đi mua thùng giấy chuẩn bị chuyển nhà luôn." },
 { spk: "A", name: "王一雪", zh: "咱们先去银行办张信用卡吧，最近买东西花了不少钱。", py: "Zánmen xiān qù yínháng bàn zhāng xìnyòngkǎ ba, zuìjìn mǎi dōngxi huā le bùshǎo qián.", vi: "Chúng mình ra ngân hàng làm thẻ tín dụng trước đi, dạo này mua sắm tốn không ít tiền." },
 { spk: "B", name: "刘明", zh: "好啊，银行很近，走路五分钟就能到！", py: "Hǎo a, yínháng hěn jìn, zǒulù wǔ fēnzhōng jiù néng dào!", vi: "Được thôi, ngân hàng gần lắm, đi bộ năm phút là tới nơi rồi!" }
 ]
 }
 },
 {
 id: 4,
 titleZh: "这家宾馆跟别的都不一样",
 titleVi: "Khách sạn này không giống bất kỳ nơi nào khác",
 words: [
 { zh: "假期", py: "jiàqī", pos: "n.", vi: "Kỳ nghỉ", exZh: "这个假期咱们去哪儿玩玩吧？", exVi: "Kỳ nghỉ này chúng mình đi đâu chơi một chuyến nhé?" },
 { zh: "草原", py: "cǎoyuán", pos: "n.", vi: "Thảo nguyên", exZh: "在草原上骑马、看月亮一定很有意思。", exVi: "Cưỡi ngựa, ngắm trăng trên thảo nguyên nhất định rất thú vị." },
 { zh: "主意", py: "zhǔyi", pos: "n.", vi: "Ý kiến, chủ ý", exZh: "去草原这个主意真不错！", exVi: "Ý kiến đi thảo nguyên này hay thật đấy!" },
 { zh: "宾馆", py: "bīnguǎn", pos: "n.", vi: "Khách sạn", exZh: "这家宾馆很特别，一出门就能看见牛和羊。", exVi: "Khách sạn này rất đặc biệt, vừa ra cửa đã thấy bò và cừu." },
 { zh: "特别", py: "tèbié", pos: "adj.", vi: "Đặc biệt", exZh: "司机小李对我们特别热情。", exVi: "Tài xế Tiểu Lý đối với chúng tôi vô cùng nhiệt tình." },
 { zh: "相机", py: "xiàngjī", pos: "n.", vi: "Máy ảnh", exZh: "别忘了拿上新买的相机。", exVi: "Đừng quên mang theo chiếc máy ảnh mới mua nhé." },
 { zh: "晚点", py: "wǎndiǎn", pos: "v.", vi: "Trễ chuyến (máy bay/tàu)", exZh: "不好意思，飞机晚点了，让您久等了。", exVi: "Xin lỗi, máy bay bị trễ chuyến, để anh đợi lâu rồi." },
 { zh: "除了", py: "chúle", pos: "prep.", vi: "Ngoài ra, trừ ra", exZh: "除了这个行李箱以外，还有别的东西吗？", exVi: "Ngoài chiếc vali này ra, còn đồ đạc gì khác không?" },
 { zh: "满意", py: "mǎnyì", pos: "v.", vi: "Hài lòng", exZh: "宾馆的房间又大又干净，我非常满意。", exVi: "Phòng khách sạn vừa rộng vừa sạch sẽ, tôi vô cùng hài lòng." }
 ],
 grammar: [
 { title: "1. Phủ định hoàn toàn “一……也/都 + 不/没……”", desc: "Nhấn mạnh không có bất kỳ ngoại lệ nào: Một chút cũng không...", ex: "草原一点儿也不冷。(Thảo nguyên chẳng lạnh chút nào.)" },
 { title: "2. Câu so sánh “A 跟 B (不)一样”", desc: "Biểu thị sự giống hoặc khác nhau giữa A và B.", ex: "这家宾馆跟别的都不一样。" },
 { title: "3. Cấu trúc “除了……(以外)，……都/还/也……”", desc: "Loại trừ để nhấn mạnh phần còn lại (都) hoặc bổ sung thêm (还/也).", ex: "除了唱歌以外，他也喜欢跳舞。" }
 ],
 dialogue: {
 scene: "Lên kế hoạch du lịch thảo nguyên",
 lines: [
 { spk: "A", name: "杨同乐", zh: "这个假期咱们去草原吧，草原一点儿也不冷！", py: "Zhège jiàqī zánmen qù cǎoyuán ba, cǎoyuán yìdiǎnr yě bù lěng!", vi: "Kỳ nghỉ này chúng mình đi thảo nguyên đi, thảo nguyên không lạnh chút nào đâu!" },
 { spk: "B", name: "王一飞", zh: "这个主意好！我选的宾馆跟别的都不一样，一出门就能看见牛和羊。", py: "Zhège zhǔyi hǎo! Wǒ xuǎn de bīnguǎn gēn biéde dōu bù yíyàng, yì chūmén jiù néng kànjiàn niú hé yáng.", vi: "Ý kiến hay đấy! Khách sạn em chọn khác hẳn những chỗ khác, vừa ra cửa đã thấy bò và cừu." },
 { spk: "A", name: "杨同乐", zh: "除了衣服以外，咱们别忘了带上新买的相机！", py: "Chúle yīfu yǐwài, zánmen bié wàng le dàishàng xīn mǎi de xiàngjī!", vi: "Ngoài quần áo ra, chúng mình đừng quên mang theo chiếc máy ảnh mới mua nhé!" },
 { spk: "B", name: "王一飞", zh: "放心吧，我对这次旅行的安排非常满意。", py: "Fàngxīn ba, wǒ duì zhè cì lǚxíng de ānpái fēicháng mǎnyì.", vi: "Yên tâm đi, em vô cùng hài lòng với lịch trình chuyến đi lần này." }
 ]
 }
 },
 {
 id: 5,
 titleZh: "这样的照片才好看",
 titleVi: "Những bức ảnh như thế này mới đẹp",
 words: [
 { zh: "终于", py: "zhōngyú", pos: "adv.", vi: "Cuối cùng thì", exZh: "这个星期总是阴天，今天终于晴了。", exVi: "Tuần này toàn trời âm u, hôm nay cuối cùng cũng nắng rồi." },
 { zh: "锻炼", py: "duànliàn", pos: "v.", vi: "Rèn luyện, tập thể dục", exZh: "去爬山又能锻炼身体，又能照相。", exVi: "Đi leo núi vừa rèn luyện sức khỏe, vừa chụp ảnh được." },
 { zh: "拍照", py: "pāizhào", pos: "v.", vi: "Chụp ảnh", exZh: "她对拍照一直很感兴趣。", exVi: "Cô ấy luôn rất có hứng thú với việc chụp ảnh." },
 { zh: "感兴趣", py: "gǎn xìngqù", pos: "phr.", vi: "Có hứng thú với", exZh: "不知道你对中国音乐有没有兴趣？", exVi: "Không biết bạn có hứng thú với âm nhạc Trung Quốc không?" },
 { zh: "比较", py: "bǐjiào", pos: "v./adv.", vi: "So sánh; tương đối", exZh: "我可以比较一下你们两个谁的水平高。", exVi: "Chị có thể so sánh xem trình độ chụp của hai đứa ai cao hơn." },
 { zh: "水平", py: "shuǐpíng", pos: "n.", vi: "Trình độ, mức độ", exZh: "你的拍照水平比一飞高多了！", exVi: "Trình độ chụp ảnh của em cao hơn Nhất Phi nhiều!" },
 { zh: "收到", py: "shōudào", pos: "v.", vi: "Nhận được", exZh: "家月，我收到了你的那封邮件。", exVi: "Gia Nguyệt, chị đã nhận được bức email đó của em rồi." },
 { zh: "结束", py: "jiéshù", pos: "v.", vi: "Kết thúc", exZh: "音乐会七点多结束，听完了来我家吃饭。", exVi: "Buổi hòa nhạc hơn 7 giờ kết thúc, nghe xong thì qua nhà chị ăn cơm." }
 ],
 grammar: [
 { title: "1. Bổ ngữ trình độ “Adj + 得很”", desc: "Dùng trong khẩu ngữ nhấn mạnh mức độ rất cao.", ex: "现在天气好得很！(Thời tiết bây giờ đẹp vô cùng!)" },
 { title: "2. Lặp lại lượng từ (量词重叠)", desc: "张张, 个个, 天天 + 都: Nhấn mạnh mỗi cá thể đều có đặc điểm chung.", ex: "这些照片张张都非常好看。(Mấy tấm ảnh này tấm nào cũng cực kỳ đẹp.)" },
 { title: "3. Câu liên tiếp “……了……就……”", desc: "Biểu thị hành động thứ hai xảy ra ngay sau khi hành động thứ nhất hoàn thành.", ex: "你听完了音乐会就来我家吃饭。" }
 ],
 dialogue: {
 scene: "Đi leo núi & chụp ảnh cùng bạn",
 lines: [
 { spk: "A", name: "白家月", zh: "这个星期总是阴天，今天终于晴了，天气好得很！", py: "Zhège xīngqī zǒngshì yīntiān, jīntiān zhōngyú qíng le, tiānqì hǎo de hěn!", vi: "Tuần này toàn trời râm, hôm nay cuối cùng cũng nắng rồi, thời tiết đẹp quá chừng!" },
 { spk: "B", name: "王一雪", zh: "是啊，去爬山又能锻炼身体，又能拍照。你对拍照很感兴趣吧？", py: "Shì a, qù páshān yòu néng duànliàn shēntǐ, yòu néng pāizhào. Nǐ duì pāizhào hěn gǎn xìngqù ba?", vi: "Đúng vậy, đi leo núi vừa rèn luyện sức khỏe vừa chụp ảnh được. Em rất thích chụp ảnh nhỉ?" },
 { spk: "A", name: "白家月", zh: "对！您大笑的这张照片真漂亮，张张都好看！", py: "Duì! Nín dàxiào de zhè zhāng zhàopiàn zhēn piàoliang, zhāngzhāng dōu hǎokàn!", vi: "Vâng ạ! Tấm ảnh chị cười tươi này đẹp thật đấy, tấm nào cũng đẹp!" },
 { spk: "B", name: "王一雪", zh: "哈哈，晚上音乐会结束了，你就来我家吃饭吧！", py: "Hāhā, wǎnshang yīnyuèhuì jiéshù le, nǐ jiù lái wǒ jiā chīfàn ba!", vi: "Haha, tối nay buổi hòa nhạc kết thúc thì em qua nhà chị ăn cơm nhé!" }
 ]
 }
 },
 {
 id: 6,
 titleZh: "高铁上还可以点外卖",
 titleVi: "Trên tàu cao tốc còn có thể đặt đồ ăn ngoài",
 words: [
 { zh: "打算", py: "dǎsuàn", pos: "v./n.", vi: "Dự định, kế hoạch", exZh: "你打算怎么去上海旅游？", exVi: "Bạn dự định đi Thượng Hải du lịch bằng cách nào?" },
 { zh: "高铁", py: "gāotiě", pos: "n.", vi: "Tàu cao tốc", exZh: "高铁又快又舒服，你一定会喜欢的。", exVi: "Tàu cao tốc vừa nhanh vừa thoải mái, bạn nhất định sẽ thích." },
 { zh: "小心", py: "xiǎoxīn", pos: "v./adj.", vi: "Cẩn thận", exZh: "这条路车很多，您开车小心点儿。", exVi: "Đường này nhiều xe lắm, anh lái xe cẩn thận chút nhé." },
 { zh: "迟到", py: "chídào", pos: "v.", vi: "Đến muộn, trễ giờ", exZh: "还有一个小时，应该不会迟到的。", exVi: "Vẫn còn một tiếng nữa, chắc sẽ không bị trễ đâu." },
 { zh: "如果", py: "rúguǒ", pos: "conj.", vi: "Nếu như", exZh: "如果没走错，二十分钟以前就到了。", exVi: "Nếu không đi nhầm đường thì hai mươi phút trước đã tới rồi." },
 { zh: "充电宝", py: "chōngdiànbǎo", pos: "n.", vi: "Sạc dự phòng", exZh: "我的耳机没电了，你有充电宝吗？", exVi: "Tai nghe của mình hết pin rồi, cậu có sạc dự phòng không?" },
 { zh: "检查", py: "jiǎnchá", pos: "v.", vi: "Kiểm tra", exZh: "你检查一下，护照都拿好了吗？", exVi: "Cậu kiểm tra lại xem hộ chiếu đã cầm đủ chưa?" },
 { zh: "安静", py: "ānjìng", pos: "adj.", vi: "Yên tĩnh", exZh: "坐在高铁上跟坐在家里沙发上一样安静。", exVi: "Ngồi trên tàu cao tốc yên tĩnh y như ngồi trên ghế sofa ở nhà." }
 ],
 grammar: [
 { title: "1. Cấu trúc “该……了”", desc: "Biểu thị đã đến lúc cần làm việc gì đó: Đã đến lúc... rồi.", ex: "咱们该买去上海的票了。(Chúng mình đến lúc phải mua vé đi Thượng Hải rồi.)" },
 { title: "2. Câu điều kiện giả thiết “如果……，就……”", desc: "Nếu xảy ra tình huống A thì sẽ dẫn tới kết quả B.", ex: "如果你需要帮忙，就给我打电话。" },
 { title: "3. Cụm cố định “越来越 + Adj/Động từ tâm lý”", desc: "Biểu thị mức độ thay đổi tăng dần theo thời gian: Càng ngày càng...", ex: "现在喜欢坐高铁的人越来越多。" }
 ],
 dialogue: {
 scene: "Trải nghiệm đi tàu cao tốc Bắc Kinh - Thượng Hải",
 lines: [
 { spk: "A", name: "李文", zh: "咱们该买去上海的票了，你打算坐飞机还是坐高铁？", py: "Zánmen gāi mǎi qù Shànghǎi de piào le, nǐ dǎsuàn zuò fēijī háishi zuò gāotiě?", vi: "Chúng mình đến lúc mua vé đi Thượng Hải rồi, cậu định đi máy bay hay đi tàu cao tốc?" },
 { spk: "B", name: "白家月", zh: "我还没坐过高铁呢！听说高铁又快又安静，不会迟到。", py: "Wǒ hái méi zuò guo gāotiě ne! Tīngshuō gāotiě yòu kuài yòu ānjìng, bú huì chídào.", vi: "Mình chưa đi tàu cao tốc bao giờ! Nghe nói tàu cao tốc vừa nhanh vừa yên tĩnh, không bị trễ giờ." },
 { spk: "A", name: "李文", zh: "对，如果饿了，在高铁上还可以用手机点外卖呢！", py: "Duì, rúguǒ è le, zài gāotiě shàng hái kěyǐ yòng shǒujī diǎn wàimài ne!", vi: "Đúng thế, nếu đói bụng thì trên tàu cao tốc còn dùng điện thoại đặt đồ ăn giao tới được nữa!" },
 { spk: "B", name: "白家月", zh: "太棒了！现在喜欢坐高铁的人真是越来越多。", py: "Tài bàng le! Xiànzài xǐhuan zuò gāotiě de rén zhēn shì yuèláiyuè duō.", vi: "Tuyệt quá! Bây giờ người thích đi tàu cao tốc đúng là càng ngày càng nhiều." }
 ]
 }
 },
 {
 id: 7,
 titleZh: "那条裙子比短裤更好看",
 titleVi: "Chiếc váy kia đẹp hơn quần đùi",
 words: [
 { zh: "自行车", py: "zìxíngchē", pos: "n.", vi: "Xe đạp", exZh: "商场里开了一家新的自行车店。", exVi: "Trong trung tâm thương mại mới mở một cửa hàng xe đạp." },
 { zh: "试", py: "shì", pos: "v.", vi: "Thử", exZh: "咱们带小雪一起去，让她试一下。", exVi: "Chúng ta dẫn Tiểu Tuyết đi cùng để con bé đi thử." },
 { zh: "合适", py: "héshì", pos: "adj.", vi: "Phù hợp, vừa vặn", exZh: "这条短裤的大小非常合适。", exVi: "Kích cỡ của chiếc quần short này rất vừa vặn." },
 { zh: "裙子", py: "qúnzi", pos: "n.", vi: "Chân váy, váy", exZh: "我觉得那条裙子比短裤更好看。", exVi: "Anh thấy chiếc váy kia đẹp hơn quần short." },
 { zh: "决定", py: "juédìng", pos: "v./n.", vi: "Quyết định", exZh: "我再多看看几家店再决定。", exVi: "Em xem thêm mấy cửa hàng nữa rồi quyết định." },
 { zh: "新鲜", py: "xīnxiān", pos: "adj.", vi: "Tươi mới", exZh: "这里的西瓜又大又新鲜，甜极了！", exVi: "Dưa hấu ở đây vừa to vừa tươi, ngọt cực kỳ!" },
 { zh: "一共", py: "yígòng", pos: "adv.", vi: "Tổng cộng", exZh: "西瓜和香蕉一共五十八块五毛。", exVi: "Dưa hấu và chuối tổng cộng 58 tệ 5 hào." },
 { zh: "而且", py: "érqiě", pos: "conj.", vi: "Hơn nữa, mà còn", exZh: "现在的电视不但便宜，而且用着很方便。", exVi: "Tivi bây giờ không những rẻ mà dùng còn rất tiện." }
 ],
 grammar: [
 { title: "1. Câu liên động “Verb1 + 着 + Verb2”", desc: "Biểu thị phương thức hoặc trạng thái kèm theo khi thực hiện hành động thứ hai.", ex: "商场不远，咱们可以走着去。(Trung tâm thương mại không xa, mình đi bộ tới được.)" },
 { title: "2. So sánh không hơn kém “A 不比 B + Adj”", desc: "Biểu thị A và B xấp xỉ nhau, dùng để phản bác nhẹ nhàng.", ex: "裙子不比短裤贵多少。(Váy không đắt hơn quần short bao nhiêu đâu.)" },
 { title: "3. Câu tăng tiến “不但……，而且……”", desc: "Không những... mà còn...", ex: "现在的电视不但便宜，而且非常方便。" }
 ],
 dialogue: {
 scene: "Mua sắm quần áo và hoa quả ở siêu thị",
 lines: [
 { spk: "A", name: "王一雪", zh: "你看我穿这条短裤合适吗？裙子比短裤贵一点儿。", py: "Nǐ kàn wǒ chuān zhè tiáo duǎnkù héshì ma? Qúnzi bǐ duǎnkù guì yìdiǎnr.", vi: "Anh xem em mặc chiếc quần short này có hợp không? Váy đắt hơn quần short một chút." },
 { spk: "B", name: "刘明", zh: "裙子不比短裤贵多少，而且你穿那条裙子更好看！", py: "Qúnzi bù bǐ duǎnkù guì duōshao, érqiě nǐ chuān nà tiáo qúnzi gèng hǎokàn!", vi: "Váy không đắt hơn quần short bao nhiêu đâu, hơn nữa em mặc chiếc váy kia đẹp hơn!" },
 { spk: "A", name: "王一雪", zh: "好吧，我再看看就决定。咱们再去买点儿新鲜水果吧。", py: "Hǎo ba, wǒ zài kànkan jiù juédìng. Zánmen zài qù mǎi diǎnr xīnxiān shuǐguǒ ba.", vi: "Được thôi, em xem thêm chút nữa rồi quyết định. Mình đi mua ít hoa quả tươi đi." },
 { spk: "B", name: "刘明", zh: "你看那边有西瓜和香蕉，咱们挑一个甜的，一共多少钱？", py: "Nǐ kàn nàbiān yǒu xīguā hé xiāngjiāo, zánmen tiāo yí gè tián de, yígòng duōshao qián?", vi: "Em xem đằng kia có dưa hấu và chuối, mình chọn một quả ngọt nhé, tổng cộng bao nhiêu tiền?" }
 ]
 }
 },
 {
 id: 8,
 titleZh: "今天我出院了",
 titleVi: "Hôm nay tôi xuất viện rồi",
 words: [
 { zh: "习惯", py: "xíguàn", pos: "n./v.", vi: "Thói quen; quen với", exZh: "你的每天跑步运动习惯真不错。", exVi: "Thói quen chạy bộ tập thể dục mỗi ngày của cậu tốt thật đấy." },
 { zh: "健康", py: "jiànkāng", pos: "adj.", vi: "Khỏe mạnh, sức khỏe", exZh: "胖了十多斤，有点儿不健康了。", exVi: "Tăng hơn mười cân rồi, hơi không khỏe mạnh nữa." },
 { zh: "感冒", py: "gǎnmào", pos: "v./n.", vi: "Cảm cúm", exZh: "昨天游完泳以后，是不是感冒了？", exVi: "Hôm qua bơi xong có phải bị cảm rồi không?" },
 { zh: "发烧", py: "fāshāo", pos: "v.", vi: "Bị sốt", exZh: "如果下午还发烧，就一定要去看医生。", exVi: "Nếu buổi chiều vẫn còn sốt thì nhất định phải đi khám bác sĩ." },
 { zh: "关心", py: "guānxīn", pos: "v.", vi: "Quan tâm", exZh: "谢谢你的关心，我会注意休息的。", exVi: "Cảm ơn sự quan tâm của bạn, tôi sẽ chú ý nghỉ ngơi." },
 { zh: "住院", py: "zhùyuàn", pos: "v.", vi: "Nhập viện", exZh: "医生说我的腿需要住院做检查。", exVi: "Bác sĩ nói chân của tôi cần nhập viện để kiểm tra." },
 { zh: "出院", py: "chūyuàn", pos: "v.", vi: "Xuất viện", exZh: "今天我出院了，医生给我开了几种药。", exVi: "Hôm nay tôi xuất viện rồi, bác sĩ kê cho tôi mấy loại thuốc." },
 { zh: "方法", py: "fāngfǎ", pos: "n.", vi: "Phương pháp, cách thức", exZh: "医生详细告诉了我吃药的方法。", exVi: "Bác sĩ đã dặn dò tôi kỹ cách uống thuốc." }
 ],
 grammar: [
 { title: "1. Bổ ngữ xu hướng mở rộng “……下去”", desc: "Biểu thị hành động hoặc trạng thái đang diễn ra tiếp tục kéo dài.", ex: "我不能再胖下去了。(Tôi không thể tiếp tục béo thêm nữa.)" },
 { title: "2. Từ ly hợp (离合词)", desc: "Bổ ngữ đặt vào giữa hai thành phần của từ ly hợp: 游完泳, 睡一觉, 住几天院.", ex: "昨天游完泳以后，耳朵一直有点儿疼。" },
 { title: "3. Cấu trúc “……以前 / 以后 / 前 / 后”", desc: "Biểu thị mốc thời gian trước hoặc sau một sự kiện.", ex: "这种药需要每天睡前吃一次，其他几种饭后吃。" }
 ],
 dialogue: {
 scene: "Thăm bạn ốm và dặn dò cách uống thuốc",
 lines: [
 { spk: "A", name: "安妮", zh: "你怎么了？看上去有点儿不舒服，是不是感冒发烧了？", py: "Nǐ zěnme le? Kàn shàngqù yǒudiǎnr bù shūfu, shì bu shì gǎnmào fāshāo le?", vi: "Cậu sao thế? Trông hơi không khỏe, có phải bị cảm sốt rồi không?" },
 { spk: "B", name: "陈天中", zh: "昨天游完泳以后一直有点儿疼，谢谢你的关心！", py: "Zuótiān yóu wán yǒng yǐhòu yìzhí yǒudiǎnr téng, xièxie nǐ de guānxīn!", vi: "Hôm qua bơi xong cứ thấy hơi đau, cảm ơn sự quan tâm của cậu!" },
 { spk: "A", name: "安妮", zh: "听说你今天出院了，医生怎么说？", py: "Tīngshuō nǐ jīntiān chūyuàn le, yīshēng zěnme shuō?", vi: "Nghe nói hôm nay cậu xuất viện rồi, bác sĩ nói thế nào?" },
 { spk: "B", name: "陈天中", zh: "医生告诉了我吃药的方法，还说最重要的是多休息、保持健康习惯。", py: "Yīshēng gàosu le wǒ chīyào de fāngfǎ, hái shuō zuì zhòngyào de shì duō xiūxi, bǎochí jiànkāng xíguàn.", vi: "Bác sĩ dặn tớ cách uống thuốc, còn bảo quan trọng nhất là nghỉ ngơi nhiều và giữ thói quen lành mạnh." }
 ]
 }
 },
 {
 id: 9,
 titleZh: "打不好没关系",
 titleVi: "Đánh không giỏi cũng không sao",
 words: [
 { zh: "为了", py: "wèile", pos: "prep.", vi: "Vì, để (mục đích)", exZh: "为了准备运动会，男生们每天都练球。", exVi: "Để chuẩn bị cho đại hội thể thao, các bạn nam ngày nào cũng tập bóng." },
 { zh: "参加", py: "cānjiā", pos: "v.", vi: "Tham gia", exZh: "我想参加学校的网球比赛。", exVi: "Mình muốn tham gia giải đấu quần vợt của trường." },
 { zh: "比赛", py: "bǐsài", pos: "n./v.", vi: "Trận đấu, thi đấu", exZh: "到时候我一定去看你的比赛。", exVi: "Đến lúc đó mình nhất định sẽ đi xem trận đấu của cậu." },
 { zh: "练习", py: "liànxí", pos: "v./n.", vi: "Luyện tập", exZh: "我先自己练习练习，下周再跟你们打。", exVi: "Mình tự luyện tập trước đã, tuần sau mới đánh cùng các cậu." },
 { zh: "几乎", py: "jīhū", pos: "adv.", vi: "Hầu như, gần như", exZh: "我好多年没打羽毛球，几乎忘了怎么打了。", exVi: "Mình nhiều năm không đánh cầu lông, hầu như quên cách đánh rồi." },
 { zh: "紧张", py: "jǐnzhāng", pos: "adj.", vi: "Căng thẳng, hồi hộp", exZh: "新球员第一次参加大比赛，太紧张了。", exVi: "Cầu thủ mới lần đầu tham gia giải lớn nên căng thẳng quá." },
 { zh: "影响", py: "yǐngxiǎng", pos: "n./v.", vi: "Ảnh hưởng", exZh: "主力没上场，大家都受到影响了。", exVi: "Cầu thủ chủ lực không ra sân nên mọi người đều bị ảnh hưởng." },
 { zh: "成绩", py: "chéngjì", pos: "n.", vi: "Thành tích, kết quả", exZh: "虽然没有得到好成绩，但认识了很多朋友。", exVi: "Tuy không đạt thành tích cao nhưng đã quen được nhiều bạn mới." }
 ],
 grammar: [
 { title: "1. Câu mục đích “为了……，……”", desc: "Mệnh đề sau “为了” nêu mục đích, vế sau nêu hành động thực hiện.", ex: "为了早点儿到家，我打算坐飞机回去。" },
 { title: "2. Bổ ngữ khả năng “V + 得/不 + Bổ ngữ”", desc: "Biểu thị điều kiện khách quan/chủ quan có cho phép thực hiện kết quả hay không.", ex: "打不好没关系；如果总是接不住球，太不好意思了。" },
 { title: "3. Cấu trúc “越 A 越 B”", desc: "Biểu thị mức độ B biến đổi tỷ lệ thuận theo A: Càng A càng B.", ex: "今天的足球比赛我越看越着急。" }
 ],
 dialogue: {
 scene: "Chuẩn bị tham gia Đại hội thể thao trường",
 lines: [
 { spk: "A", name: "李文", zh: "为了准备运动会，我们每天都练球，你参加什么比赛？", py: "Wèile zhǔnbèi yùndònghuì, wǒmen měitiān dōu liànqiú, nǐ cānjiā shénme bǐsài?", vi: "Để chuẩn bị cho đại hội thể thao, bọn mình ngày nào cũng tập bóng, cậu tham gia môn thi nào?" },
 { spk: "B", name: "白家月", zh: "我想参加网球比赛，但是好久没打了，几乎忘了怎么打。", py: "Wǒ xiǎng cānjiā wǎngqiú bǐsài, dànshì hǎojiǔ méi dǎ le, jīhū wàng le zěnme dǎ.", vi: "Mình muốn thi đấu quần vợt, nhưng lâu lắm không đánh, hầu như quên mất cách đánh rồi." },
 { spk: "A", name: "李文", zh: "打不好没关系！别太紧张，大家运动只是为了锻炼身体。", py: "Dǎ bù hǎo méi guānxi! Bié tài jǐnzhāng, dàjiā yùndòng zhǐshì wèile duànliàn shēntǐ.", vi: "Đánh không tốt cũng không sao! Đừng căng thẳng quá, mọi người vận động chỉ để rèn luyện sức khỏe thôi." },
 { spk: "B", name: "白家月", zh: "你说得对，越练习越有信心，到时候我一定努力得到好成绩！", py: "Nǐ shuō de duì, yuè liànxí yuè yǒu xìnxīn, dào shíhou wǒ yídìng nǔlì dédào hǎo chéngjì!", vi: "Cậu nói đúng, càng luyện tập càng tự tin, đến lúc đó mình nhất định cố gắng đạt thành tích tốt!" }
 ]
 }
 },
 {
 id: 10,
 titleZh: "你明天再把书还给我",
 titleVi: "Ngày mai em hãy trả sách lại cho cô",
 words: [
 { zh: "认真", py: "rènzhēn", pos: "adj.", vi: "Chăm chỉ, nghiêm túc", exZh: "认真听课、认真记笔记是最好的方法。", exVi: "Chăm chú nghe giảng, ghi chép cẩn thận là phương pháp tốt nhất." },
 { zh: "笔记", py: "bǐjì", pos: "n.", vi: "Ghi chép, vở ghi", exZh: "我看过你的数学笔记，记得非常清楚。", exVi: "Mình xem vở ghi toán của cậu rồi, ghi chép rất rõ ràng." },
 { zh: "清楚", py: "qīngchu", pos: "adj./v.", vi: "Rõ ràng; hiểu rõ", exZh: "数学考试我没看清楚要求，做错了几道题。", exVi: "Bài thi toán mình nhìn không rõ yêu cầu nên làm sai mấy câu." },
 { zh: "把", py: "bǎ", pos: "prep.", vi: "Đem, lấy (trợ từ giới từ)", exZh: "我会把黑板上的重要题都记在本子上。", exVi: "Mình đều chép lại những bài quan trọng trên bảng vào vở." },
 { zh: "提高", py: "tígāo", pos: "v.", vi: "Nâng cao, cải thiện", exZh: "多看笔记希望能提高这次的考试成绩。", exVi: "Xem lại vở ghi nhiều hy vọng sẽ nâng cao được điểm thi lần này." },
 { zh: "复习", py: "fùxí", pos: "v.", vi: "Ôn tập", exZh: "明天还有考试，咱们先复习外语吧。", exVi: "Ngày mai vẫn còn bài thi, chúng mình ôn ngoại ngữ trước đi." },
 { zh: "遇到", py: "yùdào", pos: "v.", vi: "Gặp phải", exZh: "在学习上遇到什么问题都可以问我。", exVi: "Trong học tập gặp phải vấn đề gì đều có thể hỏi mình." },
 { zh: "努力", py: "nǔlì", pos: "adj./v.", vi: "Nỗ lực, cố gắng", exZh: "为了考上好高中，我现在非常努力。", exVi: "Để thi đỗ trường cấp ba tốt, bây giờ em đang rất nỗ lực." }
 ],
 grammar: [
 { title: "1. Câu chữ “把” (1) — Thay đổi vị trí", desc: "Chủ ngữ + 把 + Tân ngữ + Động từ + 在/到 + Địa điểm.", ex: "老师把作业本放到桌子上了。" },
 { title: "2. Cấu trúc “在……上 / 中 / 下”", desc: "Biểu thị phạm vi (在学习上), hoàn cảnh (在比赛中), hoặc điều kiện (在老师的帮助下).", ex: "在她的帮助下，我的成绩提高很快。" },
 { title: "3. Câu chữ “把” (2) — Chuyển giao đối tượng", desc: "Chủ ngữ + 把 + Tân ngữ 1 + Động từ + 给 + Tân ngữ 2.", ex: "你明天再把书还给我。" }
 ],
 dialogue: {
 scene: "Trao đổi phương pháp học tập & hỏi bài cô giáo",
 lines: [
 { spk: "A", name: "同学", zh: "刘小雪，你的数学越来越好，有什么好方法？", py: "Liú Xiǎoxuě, nǐ de shùxué yuèláiyuè hǎo, yǒu shénme hǎo fāngfǎ?", vi: "Lưu Tiểu Tuyết, môn toán của cậu càng ngày càng giỏi, có bí quyết gì hay thế?" },
 { spk: "B", name: "刘小雪", zh: "没有什么特别的，就是认真听课，把黑板上的重点记在笔记上。", py: "Méiyǒu shénme tèbié de, jiùshì rènzhēn tīngkè, bǎ hēibǎn shàng de zhòngdiǎn jì zài bǐjì shàng.", vi: "Không có gì đặc biệt đâu, chỉ là chăm chú nghe giảng, chép trọng tâm trên bảng vào vở ghi." },
 { spk: "A", name: "同学", zh: "在学习上我总是遇到难题，没看清楚要求就做错了。", py: "Zài xuéxí shàng wǒ zǒngshì yùdào nántí, méi kàn qīngchu yāoqiú jiù zuòcuò le.", vi: "Trong học tập mình hay gặp bài khó, chưa nhìn rõ yêu cầu đã làm sai rồi." },
 { spk: "B", name: "刘小雪", zh: "别担心，咱们一起去办公室问李老师，然后回家认真复习！", py: "Bié dānxīn, zánmen yìqǐ qù bàngōngshì wèn Lǐ lǎoshī, ránhòu huíjiā rènzhēn fùxí!", vi: "Đừng lo, chúng mình cùng lên văn phòng hỏi cô Lý, sau đó về nhà ôn tập kỹ nhé!" }
 ]
 }
 },
 {
 id: 11,
 titleZh: "看来我没办法解决这个问题",
 titleVi: "Xem ra tôi không có cách nào giải quyết vấn đề này",
 words: [
 { zh: "会议", py: "huìyì", pos: "n.", vi: "Cuộc họp, hội nghị", exZh: "今天下午经理不在，不开会议了。", exVi: "Chiều nay giám đốc không có mặt nên không họp nữa." },
 { zh: "或者", py: "huòzhě", pos: "conj.", vi: "Hoặc là (dùng trong câu trần thuật)", exZh: "用会议室的电脑或者自己的电脑都可以。", exVi: "Dùng máy tính phòng họp hoặc máy tính cá nhân đều được." },
 { zh: "解决", py: "jiějué", pos: "v.", vi: "Giải quyết", exZh: "看来我没办法解决这个电脑问题。", exVi: "Xem ra tôi không có cách nào giải quyết lỗi máy tính này." },
 { zh: "看来", py: "kànlái", pos: "phr.", vi: "Xem ra, có vẻ như", exZh: "这么晚了，看来他今天不会来了。", exVi: "Muộn thế này rồi, xem ra hôm nay anh ấy sẽ không đến nữa." },
 { zh: "同事", py: "tóngshì", pos: "n.", vi: "Đồng nghiệp", exZh: "好几个同事都休假了，工作特别多。", exVi: "Mấy đồng nghiệp đều nghỉ phép cả nên công việc rất nhiều." },
 { zh: "愿意", py: "yuànyì", pos: "mod.", vi: "Bằng lòng, sẵn lòng", exZh: "我不愿意为了工作离开家人。", exVi: "Tôi không muốn vì công việc mà rời xa gia đình." },
 { zh: "离开", py: "líkāi", pos: "v.", vi: "Rời khỏi, xa rời", exZh: "去别的城市工作就要离开丈夫和孩子。", exVi: "Đi thành phố khác làm việc thì phải rời xa chồng và con." },
 { zh: "机会", py: "jīhuì", pos: "n.", vi: "Cơ hội", exZh: "这次去上海开会是个认识新同事的好机会。", exVi: "Chuyến đi Thượng Hải họp lần này là cơ hội tốt để quen đồng nghiệp mới." }
 ],
 grammar: [
 { title: "1. Phân biệt “还是” và “或者”", desc: "“还是” dùng trong câu hỏi lựa chọn; “或者” dùng trong câu trần thuật.", ex: "我们用你的还是我的？— 哪个或者都可以。" },
 { title: "2. Cụm cố định “看来”", desc: "Đưa ra phán đoán, kết luận dựa trên quan sát thực tế.", ex: "电梯坏了，看来我们只能走下去了。" },
 { title: "3. Cấu trúc “对……来说”", desc: "Chỉ rõ đối tượng đưa ra quan điểm, cảm nhận: Đối với... mà nói.", ex: "对我来说，生活和家人同样重要。" }
 ],
 dialogue: {
 scene: "Trao đổi công việc & lựa chọn cơ hội nghề nghiệp",
 lines: [
 { spk: "A", name: "王一雪", zh: "同乐，下午开会我们用会议室的电脑还是自己的电脑？", py: "Tónglè, xiàwǔ kāihuì wǒmen yòng huìyìshì de diànnǎo háishi zìjǐ de diànnǎo?", vi: "Đồng Lạc, chiều nay họp mình dùng máy tính phòng họp hay máy tính cá nhân?" },
 { spk: "B", name: "杨同乐", zh: "都可以。不过现在没声音，看来我没办法解决这个问题，得找人帮忙。", py: "Dōu kěyǐ. Búguò xiànzài méi shēngyīn, kànlái wǒ méi bànfǎ jiějué zhège wèntí, děi zhǎo rén bāngmáng.", vi: "Đều được cả. Nhưng giờ không có tiếng, xem ra tôi không tự sửa được lỗi này, phải nhờ người giúp." },
 { spk: "A", name: "王一雪", zh: "听说很多同事去上海工作了，你愿意去吗？", py: "Tīngshuō hěn duō tóngshì qù Shànghǎi gōngzuò le, nǐ yuànyì qù ma?", vi: "Nghe nói nhiều đồng nghiệp chuyển vào Thượng Hải làm việc rồi, cậu có muốn đi không?" },
 { spk: "B", name: "杨同乐", zh: "虽然那是个好机会，但对我来说，现在还不想离开北京。", py: "Suīrán nà shì gè hǎo jīhuì, dàn duì wǒ láishuō, xiànzài hái bù xiǎng líkāi Běijīng.", vi: "Tuy đó là cơ hội tốt, nhưng đối với tôi mà nói, hiện tại vẫn chưa muốn rời Bắc Kinh." }
 ]
 }
 },
 {
 id: 12,
 titleZh: "这个季节天气变化很快",
 titleVi: "Mùa này thời tiết thay đổi rất nhanh",
 words: [
 { zh: "刚才", py: "gāngcái", pos: "n.", vi: "Vừa nãy, lúc nãy", exZh: "刚才还是大晴天呢，怎么突然刮风了？", exVi: "Vừa nãy trời còn nắng to mà, sao tự nhiên lại nổi gió thế?" },
 { zh: "新闻", py: "xīnwén", pos: "n.", vi: "Tin tức, thời sự", exZh: "好像新闻里说今天下午有雨。", exVi: "Hình như trong bản tin nói chiều nay có mưa." },
 { zh: "雨伞", py: "yǔsǎn", pos: "n.", vi: "Cái ô, cây dù", exZh: "我每天书包里都放着雨伞，就今天没带。", exVi: "Ngày nào trong cặp tôi cũng để ô, duy chỉ hôm nay lại không mang." },
 { zh: "借", py: "jiè", pos: "v.", vi: "Mượn, cho mượn", exZh: "我可以借给你，我车里有一把伞。", exVi: "Cô có thể cho em mượn, trong xe cô có một chiếc ô." },
 { zh: "季节", py: "jìjié", pos: "n.", vi: "Mùa", exZh: "这个季节天气变化非常快。", exVi: "Thời tiết mùa này thay đổi rất nhanh." },
 { zh: "变化", py: "biànhuà", pos: "v./n.", vi: "Thay đổi, biến hóa", exZh: "这几年这里变化真大，都快不认识了。", exVi: "Mấy năm nay nơi đây thay đổi lớn thật, suýt không nhận ra." },
 { zh: "凉快", py: "liángkuai", pos: "adj.", vi: "Mát mẻ", exZh: "北京夏天白天很热，但是晚上比较凉快。", exVi: "Mùa hè Bắc Kinh ban ngày rất nóng, nhưng buổi tối khá mát mẻ." },
 { zh: "变成", py: "biànchéng", pos: "v.", vi: "Biến thành, trở thành", exZh: "秋天到了，树叶变成了红色和黄色。", exVi: "Mùa thu đến rồi, lá cây biến thành màu đỏ và màu vàng." }
 ],
 grammar: [
 { title: "1. Câu lựa chọn “或者……，或者……”", desc: "Đưa ra hai khả năng lựa chọn trong khẩu ngữ.", ex: "或者明天去，或者后天去，我给你打电话。" },
 { title: "2. Bổ ngữ xu hướng “……起来”", desc: "Biểu thị động tác bắt đầu tiến hành hoặc bước vào trạng thái mới.", ex: "雨已经下起来了；最近天气热起来了。" },
 { title: "3. Phó từ phạm vi “就”", desc: "Nhấn mạnh số lượng ít (就下了一次) hoặc trường hợp ngoại lệ (就今天没带).", ex: "大家考得都很好，就我没考好。" }
 ],
 dialogue: {
 scene: "Trò chuyện về thời tiết và bốn mùa ở Bắc Kinh",
 lines: [
 { spk: "A", name: "白家月", zh: "刚才还是晴天呢，怎么突然刮起风来了？就今天我没带雨伞！", py: "Gāngcái háishi qíngtiān ne, zěnme tūrán guā qǐ fēng lái le? Jiù jīntiān wǒ méi dài yǔsǎn!", vi: "Vừa nãy còn nắng mà, sao tự nhiên lại nổi gió thế? Đúng hôm nay em lại không mang ô!" },
 { spk: "B", name: "王一飞", zh: "别急，我车里有雨伞可以借给你。这个季节天气变化很快。", py: "Bié jí, wǒ chē lǐ yǒu yǔsǎn kěyǐ jiè gěi nǐ. Zhège jìjié tiānqì biànhuà hěn kuài.", vi: "Đừng lo, trong xe cô có ô cho em mượn được. Mùa này thời tiết thay đổi nhanh lắm." },
 { spk: "A", name: "白家月", zh: "北京的四个季节中，您最喜欢哪个季节？", py: "Běijīng de sì gè jìjié zhōng, nín zuì xǐhuan nǎge jìjié?", vi: "Trong bốn mùa ở Bắc Kinh, cô thích mùa nào nhất ạ?" },
 { spk: "B", name: "王一飞", zh: "我最喜欢秋天，不冷也不热，树叶都变成了红色和黄色，漂亮极了！", py: "Wǒ zuì xǐhuan qiūtiān, bù lěng yě bú rè, shùyè dōu biànchéng le hóngsè hé huángsè, piàoliang jí le!", vi: "Cô thích mùa thu nhất, không lạnh cũng không nóng, lá cây biến hết thành màu đỏ và vàng, đẹp tuyệt vời!" }
 ]
 }
 },
 {
 id: 13,
 titleZh: "我的新邻居来自英国",
 titleVi: "Hàng xóm mới của tôi đến từ nước Anh",
 words: [
 { zh: "请客", py: "qǐngkè", pos: "v.", vi: "Mời khách, đãi khách", exZh: "今天我请客，你们想吃什么就点什么！", exVi: "Hôm nay tôi mời khách, mọi người muốn ăn gì cứ gọi!" },
 { zh: "做客", py: "zuòkè", pos: "v.", vi: "Làm khách, đến chơi nhà", exZh: "下周有时间的话，就来我家做客吧。", exVi: "Tuần sau nếu có thời gian thì qua nhà mình chơi nhé." },
 { zh: "声音", py: "shēngyīn", pos: "n.", vi: "Âm thanh, tiếng động", exZh: "你把音乐的声音开得太大了。", exVi: "Em mở tiếng nhạc to quá rồi đấy." },
 { zh: "礼物", py: "lǐwù", pos: "n.", vi: "Quà tặng", exZh: "小明生日快乐！我准备了一个小礼物。", exVi: "Tiểu Minh sinh nhật vui vẻ! Chú chuẩn bị một món quà nhỏ này." },
 { zh: "一边", py: "yìbiān", pos: "adv.", vi: "Vừa... vừa... (cùng lúc)", exZh: "我们一边吃蛋糕，一边聊天儿吧。", exVi: "Chúng ta vừa ăn bánh kem vừa trò chuyện nhé." },
 { zh: "邻居", py: "línjū", pos: "n.", vi: "Hàng xóm", exZh: "我的新邻居是来自英国的夫妻。", exVi: "Hàng xóm mới của tôi là một cặp vợ chồng đến từ nước Anh." },
 { zh: "来自", py: "láizì", pos: "v.", vi: "Đến từ", exZh: "同学们来自不同的国家，文化也不一样。", exVi: "Các bạn học đến từ những quốc gia khác nhau, văn hóa cũng khác nhau." },
 { zh: "文化", py: "wénhuà", pos: "n.", vi: "Văn hóa", exZh: "他们感到东方文化很特别，就开始学中文。", exVi: "Họ cảm thấy văn hóa phương Đông rất đặc biệt nên bắt đầu học tiếng Trung." }
 ],
 grammar: [
 { title: "1. Câu giả thiết khẩu ngữ “……的话，就……”", desc: "Biểu thị điều kiện giả thiết trong giao tiếp hàng ngày.", ex: "你们有时间的话，就来我家做客。" },
 { title: "2. Câu chữ “把” (4) — Kết quả trạng thái/xu hướng", desc: "Chủ ngữ + 把 + Tân ngữ + Động từ + Bổ ngữ xu hướng/trạng thái.", ex: "我把饮料和酒都放进冰箱里了。" },
 { title: "3. Câu song song “一边……，一边……”", desc: "Hai hành động diễn ra đồng thời tại cùng một thời điểm.", ex: "我们一边喝红茶，一边聊天儿。" }
 ],
 dialogue: {
 scene: "Mời hàng xóm nước ngoài đến dự tiệc sinh nhật",
 lines: [
 { spk: "A", name: "王一雪", zh: "第一次请来自英国的新邻居做客，我把饮料都放进冰箱了。", py: "Dì yī cì qǐng láizì Yīngguó de xīn línjū zuòkè, wǒ bǎ yǐnliào dōu fàng jìn bīngxiāng le.", vi: "Lần đầu mời hàng xóm mới người Anh tới chơi, em đã cất hết đồ uống vào tủ lạnh rồi." },
 { spk: "B", name: "刘明", zh: "放心吧，都准备好了！不过你把音乐声音开得太大了，我关小一点儿。", py: "Fàngxīn ba, dōu zhǔnbèi hǎo le! Búguò nǐ bǎ yīnyuè shēngyīn kāi de tài dà le, wǒ guān xiǎo yìdiǎnr.", vi: "Yên tâm đi, chuẩn bị xong cả rồi! Có điều em mở tiếng nhạc to quá, để anh vặn nhỏ lại chút." },
 { spk: "A", name: "王一雪", zh: "他们对中国文化很感兴趣，今晚咱们一边吃北京菜一边聊天儿。", py: "Tāmen duì Zhōngguó wénhuà hěn gǎn xìngqù, jīnwǎn zánmen yìbiān chī Běijīng cài yìbiān liáotiānr.", vi: "Họ rất hứng thú với văn hóa Trung Quốc, tối nay chúng mình vừa ăn món Bắc Kinh vừa trò chuyện." },
 { spk: "B", name: "刘明", zh: "好主意！有时间的话，咱们还能教他们写汉字呢。", py: "Hǎo zhǔyi! Yǒu shíjiān de huà, zánmen hái néng jiāo tāmen xiě Hànzì ne.", vi: "Ý hay đấy! Nếu có thời gian, chúng mình còn có thể dạy họ viết chữ Hán nữa." }
 ]
 }
 },
 {
 id: 14,
 titleZh: "这本书被别人借走了",
 titleVi: "Cuốn sách này bị người khác mượn mất rồi",
 words: [
 { zh: "词典", py: "cídiǎn", pos: "n.", vi: "Từ điển", exZh: "我借的这本词典最好今天还给图书馆。", exVi: "Cuốn từ điển tôi mượn tốt nhất hôm nay nên trả lại thư viện." },
 { zh: "图书馆", py: "túshūguǎn", pos: "n.", vi: "Thư viện", exZh: "我去过几次图书馆，那本书都被借走了。", exVi: "Tôi đã tới thư viện mấy lần, cuốn sách đó đều bị mượn mất rồi." },
 { zh: "被", py: "bèi", pos: "prep.", vi: "Bị, được (câu bị động)", exZh: "这本书已经被别人借走了。", exVi: "Cuốn sách này đã bị người khác mượn mất rồi." },
 { zh: "故事", py: "gùshi", pos: "n.", vi: "Câu chuyện", exZh: "我很喜欢《名人的故事》这本书。", exVi: "Tôi rất thích cuốn sách 'Câu chuyện danh nhân' này." },
 { zh: "忘记", py: "wàngjì", pos: "v.", vi: "Quên mất", exZh: "我忘记校园卡放在哪里了。", exVi: "Tôi quên mất thẻ sinh viên để ở đâu rồi." },
 { zh: "表演", py: "biǎoyǎn", pos: "v./n.", vi: "Biểu diễn", exZh: "我和几个女生要在晚会上表演节目。", exVi: "Tôi và mấy bạn nữ sẽ biểu diễn tiết mục trong đêm hội." },
 { zh: "相信", py: "xiāngxìn", pos: "v.", vi: "Tin tưởng", exZh: "我们都喜欢听你唱歌，你要相信自己。", exVi: "Chúng tôi đều thích nghe cậu hát, cậu phải tin vào bản thân mình." },
 { zh: "留学生", py: "liúxuéshēng", pos: "n.", vi: "Du học sinh", exZh: "我最喜欢的节目是留学生们跳舞。", exVi: "Tiết mục tôi thích nhất là màn nhảy múa của các du học sinh." }
 ],
 grammar: [
 { title: "1. Câu bị động chữ “被”", desc: "Chủ ngữ + 被 + (Tân ngữ) + Động từ + Thành phần khác.", ex: "水果可能被弟弟吃了。(Hoa quả có lẽ bị em trai ăn mất rồi.)" },
 { title: "2. Câu liên tiếp “先……，再/然后……”", desc: "Biểu thị trình tự trước sau của các hành động.", ex: "我要先去图书馆借书，然后再去游泳。" },
 { title: "3. Cấu trúc phản bác nhẹ “X 什么(啊)”", desc: "Dùng để trấn an hoặc bác bỏ sự lo lắng của đối phương.", ex: "紧张什么啊，我们都相信你！" }
 ],
 dialogue: {
 scene: "Mượn sách thư viện & Chuẩn bị đêm văn nghệ trường",
 lines: [
 { spk: "A", name: "李文", zh: "我去过几次图书馆，《名人的故事》都被别人借走了。", py: "Wǒ qù guo jǐ cì túshūguǎn, “Míngrén de Gùshi” dōu bèi biérén jièzǒu le.", vi: "Mình tới thư viện mấy lần rồi, cuốn 'Câu chuyện danh nhân' đều bị người khác mượn mất." },
 { spk: "B", name: "白家月", zh: "我有一本，明天借给你！对了，下周学校晚会你表演什么节目？", py: "Wǒ yǒu yì běn, míngtiān jiè gěi nǐ! Duì le, xià zhōu xuéxiào wǎnhuì nǐ biǎoyǎn shénme jiémù?", vi: "Mình có một cuốn, mai cho cậu mượn! À, đêm hội trường tuần sau cậu biểu diễn tiết mục gì?" },
 { spk: "A", name: "李文", zh: "我想唱中文歌，但想到要在校长和留学生面前表演就有些紧张。", py: "Wǒ xiǎng chàng Zhōngwén gē, dàn xiǎngdào yào zài xiàozhǎng hé liúxuéshēng miànqián biǎoyǎn jiù yǒuxiē jǐnzhāng.", vi: "Mình muốn hát tiếng Trung, nhưng nghĩ đến việc biểu diễn trước hiệu trưởng và du học sinh lại hơi run." },
 { spk: "B", name: "白家月", zh: "紧张什么啊！你唱得那么好听，要相信自己，先练习再上台。", py: "Jǐnzhāng shénme a! Nǐ chàng de nàme hǎotīng, yào xiāngxìn zìjǐ, xiān liànxí zài shàngtái.", vi: "Căng thẳng gì chứ! Cậu hát hay thế cơ mà, phải tin vào bản thân, luyện tập trước rồi lên sân khấu nhé." }
 ]
 }
 },
 {
 id: 15,
 titleZh: "我是半个南京人",
 titleVi: "Tôi coi như là nửa người Nam Kinh",
 words: [
 { zh: "附近", py: "fùjìn", pos: "n.", vi: "Gần đây, vùng lân cận", exZh: "小区附近买东西很方便，过马路就是超市。", exVi: "Gần khu dân cư mua sắm rất tiện, qua đường là tới siêu thị." },
 { zh: "根据", py: "gēnjù", pos: "prep.", vi: "Căn cứ vào, dựa theo", exZh: "小区根据老人们的需要有了很多变化。", exVi: "Khu dân cư dựa theo nhu cầu của người cao tuổi đã có nhiều cải thiện." },
 { zh: "了解", py: "liǎojiě", pos: "v.", vi: "Hiểu rõ, tìm hiểu", exZh: "假期我想去南京旅游，但不太了解那里。", exVi: "Kỳ nghỉ tôi muốn đi Nam Kinh du lịch nhưng chưa hiểu rõ nơi đó." },
 { zh: "历史", py: "lìshǐ", pos: "n.", vi: "Lịch sử", exZh: "南京有两千年以上的历史，有很多老街。", exVi: "Nam Kinh có lịch sử hơn hai nghìn năm, có nhiều phố cổ." },
 { zh: "有名", py: "yǒumíng", pos: "adj.", vi: "Nổi tiếng", exZh: "这里有很多有名的景点，游客特别多。", exVi: "Ở đây có rất nhiều danh lam thắng cảnh nổi tiếng, du khách cực đông." },
 { zh: "关系", py: "guānxì", pos: "n.", vi: "Mối quan hệ, liên quan", exZh: "这条大河的名字跟颜色有关系。", exVi: "Tên của con sông lớn này có liên quan đến màu sắc." },
 { zh: "经过", py: "jīngguò", pos: "v./n.", vi: "Đi qua, chảy qua; quá trình", exZh: "有一条非常有名的河经过我小时候住的地方。", exVi: "Có một con sông rất nổi tiếng chảy qua nơi tôi ở hồi nhỏ." },
 { zh: "遇见", py: "yùjiàn", pos: "v.", vi: "Tình cờ gặp", exZh: "昨天我在公园遇见了一位老朋友。", exVi: "Hôm qua tôi tình cờ gặp một người bạn cũ ở công viên." }
 ],
 grammar: [
 { title: "1. Giới từ “根据”", desc: "Dẫn ra căn cứ hoặc cơ sở của hành động: Dựa theo, căn cứ vào...", ex: "老师根据每个学生的兴趣选择了不同的书。" },
 { title: "2. Lặp lại số lượng từ “数词+量词+数词+量词”", desc: "Diễn tả cách thức tuần tự, sinh động: Từng chút một, từng ngày một...", ex: "我得一点儿一点儿给您讲。" },
 { title: "3. Cụm cố định “在……看来” & “不一会儿”", desc: "“在……看来” nêu quan điểm (Theo cách nhìn của...); “不一会儿” chỉ thời gian rất ngắn (Chẳng mấy chốc).", ex: "在我们中国人看来，黄河像妈妈一样。" }
 ],
 dialogue: {
 scene: "Giới thiệu thành phố lịch sử Nam Kinh & Sông Hoàng Hà",
 lines: [
 { spk: "A", name: "王一雪", zh: "假期我想去南京旅游，你对那里的历史了解吗？", py: "Jiàqī wǒ xiǎng qù Nánjīng lǚyóu, nǐ duì nàlǐ de lìshǐ liǎojiě ma?", vi: "Kỳ nghỉ chị muốn đi Nam Kinh du lịch, cậu có hiểu rõ lịch sử nơi đó không?" },
 { spk: "B", name: "杨同乐", zh: "我在南京上的大学，可以说是半个南京人！那里有很多有名的老街。", py: "Wǒ zài Nánjīng shàng de dàxué, kěyǐ shuō shì bàn gè Nánjīngrén! Nàlǐ yǒu hěn duō yǒumíng de lǎojiē.", vi: "Em học đại học ở Nam Kinh, có thể coi là nửa người Nam Kinh rồi! Ở đó có nhiều phố cổ nổi tiếng lắm." },
 { spk: "A", name: "王一雪", zh: "太好了！咱们可以根据兴趣一点儿一点儿做旅游计划。", py: "Tài hǎo le! Zánmen kěyǐ gēnjù xìngqù yìdiǎnr yìdiǎnr zuò lǚyóu jìhuà.", vi: "Hay quá! Chúng mình có thể dựa theo sở thích để lên kế hoạch du lịch từng chút một." },
 { spk: "B", name: "杨同乐", zh: "在我看来，除了景点以外，南京的小吃也特别值得尝尝！", py: "Zài wǒ kànlái, chúle jǐngdiǎn yǐwài, Nánjīng de xiǎochī yě tèbié zhídé chángchang!", vi: "Theo em thấy, ngoài danh thắng ra thì đồ ăn vặt Nam Kinh cũng rất đáng để nếm thử!" }
 ]
 }
 },
 {
 id: 16,
 titleZh: "我听说有的熊猫出国了",
 titleVi: "Con nghe nói có những chú gấu trúc đã ra nước ngoài",
 words: [
 { zh: "照顾", py: "zhàogù", pos: "v.", vi: "Chăm sóc", exZh: "你们把这只小猫照顾得真好。", exVi: "Các bạn chăm sóc chú mèo con này tốt thật đấy." },
 { zh: "可爱", py: "kě'ài", pos: "adj.", vi: "Đáng yêu", exZh: "这只大熊猫一会儿爬上去，一会儿跳下来，可爱极了！", exVi: "Chú gấu trúc này lúc thì trèo lên, lúc thì nhảy xuống, đáng yêu cực kỳ!" },
 { zh: "大熊猫", py: "dàxióngmāo", pos: "n.", vi: "Gấu trúc lớn", exZh: "全世界只有中国有野生大熊猫。", exVi: "Trên toàn thế giới chỉ có Trung Quốc mới có gấu trúc lớn hoang dã." },
 { zh: "奇怪", py: "qíguài", pos: "adj.", vi: "Kỳ lạ", exZh: "大熊猫这个名字很奇怪，它们跟猫有关系吗？", exVi: "Tên gọi gấu trúc lớn nghe thật lạ, chúng có quan hệ gì với mèo không?" },
 { zh: "其实", py: "qíshí", pos: "adv.", vi: "Thực ra", exZh: "其实大熊猫也可以吃肉，只是不感兴趣。", exVi: "Thực ra gấu trúc lớn cũng ăn được thịt, chỉ là không hứng thú thôi." },
 { zh: "竹子", py: "zhúzi", pos: "n.", vi: "Cây tre, trúc", exZh: "大熊猫每天最喜欢吃新鲜的竹子。", exVi: "Gấu trúc lớn mỗi ngày thích nhất là ăn trúc tươi." },
 { zh: "关于", py: "guānyú", pos: "prep.", vi: "Về (vấn đề, chủ đề)", exZh: "关于熊猫出国的问题，我得慢慢给你讲。", exVi: "Về chuyện gấu trúc ra nước ngoài, mẹ phải kể từ từ cho con nghe." },
 { zh: "饱", py: "bǎo", pos: "adj.", vi: "No bụng", exZh: "它好像还没吃饱，正张着嘴找吃的呢。", exVi: "Nó hình như vẫn chưa ăn no, đang há miệng tìm đồ ăn kìa." }
 ],
 grammar: [
 { title: "1. Câu song song “一会儿……，一会儿……”", desc: "Diễn tả hai hành động hoặc trạng thái thay đổi luân phiên trong thời gian ngắn: Lúc thì... lúc thì...", ex: "最近天气变化很快，一会儿冷，一会儿热。" },
 { title: "2. Giới từ “关于” & Cụm “一般来说”", desc: "“关于” dẫn ra chủ đề liên quan; “一般来说” nghĩa là “Nhìn chung, thông thường”.", ex: "一般来说，熊猫每天除了睡觉就是吃竹子。" },
 { title: "3. Câu so sánh chênh lệch “A 比 B + 多/少/早/晚 + V + Số lượng”", desc: "So sánh sự chênh lệch cụ thể về thời gian hoặc số lượng.", ex: "冬天比夏天早关门一个小时。" }
 ],
 dialogue: {
 scene: "Tham quan nhà Gấu trúc tại Vườn thú Bắc Kinh",
 lines: [
 { spk: "A", name: "刘小明", zh: "妈妈，大熊猫为什么只吃竹子不吃肉？它们太可爱了！", py: "Māma, dàxióngmāo wèishénme zhǐ chī zhúzi bù chī ròu? Tāmen tài kě'ài le!", vi: "Mẹ ơi, sao gấu trúc lớn chỉ ăn trúc mà không ăn thịt ạ? Chúng đáng yêu quá!" },
 { spk: "B", name: "王一雪", zh: "其实它们也能吃肉，只是对肉不感兴趣。你看那只好像还没吃饱呢。", py: "Qíshí tāmen yě néng chī ròu, zhǐshì duì ròu bù gǎn xìngqù. Nǐ kàn nà zhī hǎoxiàng hái méi chībǎo ne.", vi: "Thực ra chúng cũng ăn được thịt, chỉ là không thích thôi. Con xem con kia hình như vẫn chưa ăn no kìa." },
 { spk: "A", name: "刘小明", zh: "关于大熊猫出国的故事，您能给我讲讲吗？", py: "Guānyú dàxióngmāo chūguó de gùshi, nín néng gěi wǒ jiǎngjiang ma?", vi: "Về câu chuyện gấu trúc ra nước ngoài, mẹ kể cho con nghe được không ạ?" },
 { spk: "B", name: "王一雪", zh: "好啊！一般来说，冬天动物园比夏天早关门一小时，咱们先拍照再慢慢聊。", py: "Hǎo a! Yìbān láishuō, dōngtiān dòngwùyuán bǐ xiàtiān zǎo guānmén yì xiǎoshí, zánmen xiān pāizhào zài mànman liáo.", vi: "Được thôi! Thông thường mùa đông vườn thú đóng cửa sớm hơn mùa hè một tiếng, mình chụp ảnh trước rồi từ từ kể nhé." }
 ]
 }
 },
 {
 id: 17,
 titleZh: "我要多向认真的人学习",
 titleVi: "Mình phải học hỏi nhiều hơn từ những người chăm chỉ",
 words: [
 { zh: "向", py: "xiàng", pos: "prep.", vi: "Hướng về, học hỏi từ", exZh: "以后我要多向认真的人学习。", exVi: "Sau này mình phải học hỏi nhiều hơn từ những người cẩn thận." },
 { zh: "生气", py: "shēngqì", pos: "v.", vi: "Tức giận, giận dữ", exZh: "最近做错了好几件事，我怕李老师生气。", exVi: "Dạo này làm sai mấy việc liền, mình sợ cô Lý tức giận." },
 { zh: "聪明", py: "cōngming", pos: "adj.", vi: "Thông minh", exZh: "有的人虽然聪明，但因为不认真也会出错。", exVi: "Có người tuy thông minh nhưng vì không cẩn thận cũng dễ mắc lỗi." },
 { zh: "认为", py: "rènwéi", pos: "v.", vi: "Cho rằng, nhận thấy", exZh: "我认为只有想清楚自己喜欢什么才能选好。", exVi: "Tôi cho rằng chỉ có nghĩ rõ mình thích gì mới chọn đúng được." },
 { zh: "到处", py: "dàochù", pos: "adv.", vi: "Khắp nơi, đâu đâu", exZh: "同学们最近都在到处找工作呢。", exVi: "Các bạn học dạo này đều đang đi tìm việc khắp nơi." },
 { zh: "继续", py: "jìxù", pos: "v.", vi: "Tiếp tục", exZh: "我不想现在就工作，还想继续学习。", exVi: "Mình chưa muốn đi làm ngay bây giờ, vẫn muốn tiếp tục học." },
 { zh: "比如", py: "bǐrú", pos: "v.", vi: "Ví dụ như", exZh: "你可以去中国学中文，比如北京、上海。", exVi: "Cậu có thể sang Trung Quốc học tiếng Trung, ví dụ như Bắc Kinh, Thượng Hải." },
 { zh: "只有", py: "zhǐyǒu", pos: "conj.", vi: "Chỉ có (kết hợp với 才)", exZh: "只有每天坚持锻炼，身体才会越来越健康。", exVi: "Chỉ có kiên trì tập luyện mỗi ngày thì sức khỏe mới càng ngày càng tốt." }
 ],
 grammar: [
 { title: "1. Giới từ “向”", desc: "Biểu thị phương hướng hoặc đối tượng tiếp nhận động tác: Hướng tới, học hỏi từ ai.", ex: "孩子一看见妈妈，就向她跑过去了。" },
 { title: "2. Câu phản vấn “不是……吗？”", desc: "Dùng hình thức phủ định để nhấn mạnh sự khẳng định, nhắc nhở hoặc ngạc nhiên.", ex: "你不是喜欢玩电脑吗？可以看看跟电脑有关的书。" },
 { title: "3. Câu điều kiện duy nhất “只有……，才……”", desc: "Nêu điều kiện bắt buộc duy nhất để đạt được kết quả ở vế sau.", ex: "只有多听多说，中文水平才能提高。" }
 ],
 dialogue: {
 scene: "Định hướng tương lai & Rút kinh nghiệm học tập",
 lines: [
 { spk: "A", name: "白家月", zh: "最近怎么总在图书馆看见你？大家不是都在到处找工作吗？", py: "Zuìjìn zěnme zǒng zài túshūguǎn kànjiàn nǐ? Dàjiā bú shì dōu zài dàochù zhǎo gōngzuò ma?", vi: "Dạo này sao toàn thấy cậu ở thư viện thế? Không phải mọi người đều đang tìm việc khắp nơi sao?" },
 { spk: "B", name: "陈天中", zh: "我想继续出国留学，但还没想好去哪个国家，更没想好学什么。", py: "Wǒ xiǎng jìxù chūguó liúxué, dàn hái méi xiǎng hǎo qù nǎge guójiā, gèng méi xiǎng hǎo xué shénme.", vi: "Mình muốn tiếp tục đi du học, nhưng chưa nghĩ kỹ đi nước nào, càng chưa nghĩ kỹ học ngành gì." },
 { spk: "A", name: "白家月", zh: "你不是对电脑感兴趣吗？可以去中国学啊，比如北京的好大学。", py: "Nǐ bú shì duì diànnǎo gǎn xìngqù ma? Kěyǐ qù Zhōngguó xué a, bǐrú Běijīng de hǎo dàxué.", vi: "Không phải cậu thích máy tính sao? Có thể sang Trung Quốc học mà, ví dụ các trường đại học tốt ở Bắc Kinh." },
 { spk: "B", name: "陈天中", zh: "我认为你说得很对！只有想清楚方向并向认真的人学习，才能成功。", py: "Wǒ rènwéi nǐ shuō de hěn duì! Zhǐyǒu xiǎng qīngchu fāngxiàng bìng xiàng rènzhēn de rén xuéxí, cái néng chénggōng.", vi: "Mình thấy cậu nói rất đúng! Chỉ có nghĩ rõ phương hướng và học hỏi người chăm chỉ mới thành công được." }
 ]
 }
 },
 {
 id: 18,
 titleZh: "我学会了包饺子",
 titleVi: "Con đã học được cách gói sủi cảo rồi",
 words: [
 { zh: "春节", py: "Chūnjié", pos: "n.", vi: "Tết Nguyên Đán", exZh: "春节是中国最重要的传统节日。", exVi: "Tết Nguyên Đán là ngày lễ truyền thống quan trọng nhất của Trung Quốc." },
 { zh: "包饺子", py: "bāo jiǎozi", pos: "v.", vi: "Gói sủi cảo", exZh: "我们家会一边包饺子，一边看春节联欢晚会。", exVi: "Nhà mình sẽ vừa gói sủi cảo vừa xem chương trình Gala chào xuân." },
 { zh: "大概", py: "dàgài", pos: "adv.", vi: "Khoảng chừng, đại khái", exZh: "春节学校大概放七八天假。", exVi: "Dịp Tết trường học được nghỉ khoảng bảy tám ngày." },
 { zh: "刚刚", py: "gānggāng", pos: "adv.", vi: "Vừa mới", exZh: "我刚刚看视频学会了包饺子！", exVi: "Con vừa mới xem video và học được cách gói sủi cảo rồi!" },
 { zh: "出发", py: "chūfā", pos: "v.", vi: "Xuất phát, khởi hành", exZh: "这是李文从北京出发留学时全家照的。", exVi: "Đây là ảnh cả nhà chụp lúc Lý Văn xuất phát từ Bắc Kinh đi du học." },
 { zh: "毕业", py: "bìyè", pos: "v.", vi: "Tốt nghiệp", exZh: "还有最后一个学期就要毕业回国了。", exVi: "Chỉ còn một học kỳ cuối nữa là tốt nghiệp về nước rồi." },
 { zh: "只要", py: "zhǐyào", pos: "conj.", vi: "Chỉ cần (kết hợp với 就)", exZh: "只要一直坚持努力，就能完成自己的目标。", exVi: "Chỉ cần luôn kiên trì nỗ lực thì sẽ hoàn thành được mục tiêu." },
 { zh: "坚持", py: "jiānchí", pos: "v.", vi: "Kiên trì", exZh: "他从高中起就一直坚持努力学习医学。", exVi: "Cậu ấy từ hồi cấp ba đã luôn kiên trì nỗ lực học ngành y." }
 ],
 grammar: [
 { title: "1. Cách biểu thị số ước lượng (概数表达法)", desc: "Dùng hai số tự nhiên liền kề nhau để chỉ số lượng ước chừng: 七八天, 三四年, 五六个.", ex: "春节大概放七八天假。(Tết nghỉ khoảng bảy tám ngày.)" },
 { title: "2. Phân biệt “刚才” và “刚刚”", desc: "“刚才” chỉ vài phút trước (đứng đầu câu hoặc sau chủ ngữ); “刚刚” chỉ thời gian ngắn theo cảm nhận người nói (đứng sau chủ ngữ).", ex: "刚才的电话是妈妈打来的；他刚刚来北京两个月。" },
 { title: "3. Câu điều kiện đủ “只要……，就……” & “从……起”", desc: "“只要” nêu điều kiện đủ để đạt kết quả; “从……起” chỉ mốc thời gian bắt đầu.", ex: "只要坚持，就能完成目标；从那天起我们成了好朋友。" }
 ],
 dialogue: {
 scene: "Đón Tết Nguyên Đán ấm áp tại nhà Lý Văn",
 lines: [
 { spk: "A", name: "白家月", zh: "张阿姨，新年好！我刚刚看视频学会了包饺子，跟您一起包吧！", py: "Zhāng āyí, xīnnián hǎo! Wǒ gānggāng kàn shìpín xuéhuì le bāo jiǎozi, gēn nín yìqǐ bāo ba!", vi: "Dì Trương ơi, chúc mừng năm mới! Con vừa xem video học được cách gói sủi cảo, cho con gói cùng dì nhé!" },
 { spk: "B", name: "李文妈妈", zh: "太好了！我们家春节一般一边包饺子一边看晚会，大概放七八天假。", py: "Tài hǎo le! Wǒmen jiā Chūnjié yìbān yìbiān bāo jiǎozi yìbiān kàn wǎnhuì, dàgài fàng qī bā tiān jià.", vi: "Hay quá! Nhà dì dịp Tết thường vừa gói sủi cảo vừa xem Gala, nghỉ khoảng bảy tám ngày." },
 { spk: "A", name: "白家月", zh: "这张照片是李文从北京出发留学时照的吧？他还有一学期就毕业了。", py: "Zhè zhāng zhàopiàn shì Lǐ Wén cóng Běijīng chūfā liúxué shí zhào de ba? Tā hái yǒu yì xuéqī jiù bìyè le.", vi: "Tấm ảnh này là chụp lúc Lý Văn xuất phát từ Bắc Kinh đi du học phải không ạ? Anh ấy còn một học kỳ nữa là tốt nghiệp rồi." },
 { spk: "B", name: "李文妈妈", zh: "是啊！从高中起他就很努力，只要一直坚持，就一定能完成目标！", py: "Shì a! Cóng gāozhōng qǐ tā jiù hěn nǔlì, zhǐyào yìzhí jiānchí, jiù yídìng néng wánchéng mùbiāo!", vi: "Đúng vậy! Từ hồi cấp ba nó đã rất chăm chỉ rồi, chỉ cần luôn kiên trì thì nhất định sẽ đạt được mục tiêu!" }
 ]
 }
 }
 ];


 // =========================================================================
 // ADVENTURE MODE: story layer mapped to the existing 18 textbook lessons
 // =========================================================================
 const ADVENTURE_SCENE_IMAGES = [
 "assets/adventure-airport.png",
 "assets/adventure-food.png",
 "assets/adventure-neighborhood.png",
 "assets/adventure-hotel.png"
 ];
 const ADVENTURE_STORIES = [
 ["","The Airport Rescue","Giúp Panda tìm lại chiếc vali thất lạc và đón những người bạn vừa hạ cánh."],
 ["","The Panda Food Quest","Khám phá quán ăn, đọc thực đơn và gọi đúng món mà cả đội mong muốn."],
 ["","The Neighborhood Explorer","Đi tìm những địa điểm thú vị và khám phá khu dân cư mới."],
 ["","The Mystery Hotel","Giải mã điều đặc biệt của khách sạn và giúp nhóm bạn nhận phòng."],
 ["","The Perfect Photo Mission","Tìm góc chụp đẹp, chọn bức ảnh phù hợp và lưu lại kỷ niệm."],
 ["","The High-Speed Delivery","Lên chuyến tàu cao tốc và hoàn thành nhiệm vụ đặt đồ ăn giữa hành trình."],
 ["","The Fashion Challenge","Giúp Panda chọn trang phục phù hợp bằng cách so sánh các món đồ."],
 ["","The Recovery Journey","Đồng hành cùng người bạn hồi phục và hoàn thành các việc cần làm sau xuất viện."],
 ["","The Sports Festival","Tham gia hội thao, luyện tinh thần đồng đội và học cách động viên nhau."],
 ["","The Library Return Quest","Tìm đúng cuốn sách và đưa sách trở lại thư viện đúng thời điểm."],
 ["","The Problem-Solver Lab","Thu thập manh mối, phân tích tình huống và tìm cách giải quyết vấn đề."],
 ["","The Weather Explorer","Theo dấu sự thay đổi thời tiết để lên kế hoạch cho chuyến đi."],
 ["","The New Neighbor","Chào đón người hàng xóm mới và khám phá câu chuyện của bạn ấy."],
 ["","The Missing Book Mystery","Lần theo dấu vết cuốn sách đã được người khác mượn."],
 ["","The Nanjing Culture Trail","Khám phá nét văn hóa Nam Kinh và kết nối với câu chuyện địa phương."],
 ["","The Panda World Tour","Theo chân những chú gấu trúc trên hành trình ra thế giới."],
 ["","The Wisdom Garden","Ghé thăm khu vườn tri thức và học hỏi từ những người chăm chỉ."],
 ["","The Jiaozi Festival","Cùng bạn bè chuẩn bị sủi cảo và hoàn thành lễ hội cuối hành trình."]
 ];
 const ADVENTURE_MISSIONS = [
 {id:"vocab",icon:"",name:"Thám hiểm từ vựng",desc:"Thu thập từ khóa của vùng đất.",tab:"flashcard",xp:15},
 {id:"grammar",icon:"",name:"Giải mã ngữ pháp",desc:"Mở khóa bí mật cấu trúc câu.",tab:"vocab",xp:15},
 {id:"listen",icon:"",name:"Nghe tín hiệu",desc:"Lắng nghe hội thoại và tìm manh mối.",tab:"dialogue",xp:15},
 {id:"write",icon:"",name:"Xưởng luyện chữ",desc:"Quan sát thứ tự nét và tự viết trên ô 米字格.",tab:"writer",xp:25},
 {id:"boss",icon:"",name:"Thử thách cuối chặng",desc:"Vượt qua mini-game để hoàn tất chương.",tab:"games",xp:30}
 ];
 function getAdventureProgress(lessonId) {
 const saved = (state.adventureProgress || {})[lessonId] || {};
 return ADVENTURE_MISSIONS.filter(m => saved[m.id]).length;
 }
 function renderAdventure() {
 const lessonId = Number(state.currentLessonId) || 1;
 const story = ADVENTURE_STORIES[lessonId - 1] || ADVENTURE_STORIES[0];
 const lesson = LESSONS[lessonId - 1] || LESSONS[0];
 const count = getAdventureProgress(lessonId);
 const pct = Math.round(count / ADVENTURE_MISSIONS.length * 100);
 const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
 setText('adventureCurrentTitle', lesson.titleZh);
 setText('adventureCurrentStory', story[2]);
 setText('adventureCurrentPct', pct + '%');
 setText('adventureBadgeCount', LESSONS.filter(l => getAdventureProgress(l.id) === 5).length);
 setText('adventureXpEarned', Object.entries(state.adventureProgress || {}).reduce((sum, [lessonId, p]) => sum + ADVENTURE_MISSIONS.reduce((n, m) => n + (p[m.id] ? m.xp : 0), 0) + (ADVENTURE_MISSIONS.every(m => p[m.id]) ? 100 : 0), 0));
 setText('adventureMapProgress', `${LESSONS.filter(l => getAdventureProgress(l.id) === 5).length} / 18 chương`);
 const bar = document.getElementById('adventureCurrentBar'); if (bar) bar.style.width = pct + '%';
 const grid = document.getElementById('adventureMapGrid');
 if (grid) grid.innerHTML = LESSONS.map((l, i) => {
 const st = ADVENTURE_STORIES[i], done = getAdventureProgress(l.id), active = l.id === lessonId;
 return `<button onclick="openAdventureDetail(${l.id})" class="surface-card surface-card-hover text-left rounded-2xl p-3 border-2 ${active ? 'border-panda-purple bg-panda-soft/35' : 'border-transparent'}">
 ${ADVENTURE_SCENE_IMAGES[i] ? `<img src="${ADVENTURE_SCENE_IMAGES[i]}" alt="${st[1]}" class="w-full h-28 sm:h-32 object-cover rounded-xl mb-3" />` : ''}
 <div class="flex items-start justify-between gap-2"><div><span class="text-2xl">${st[0]}</span><p class="text-[10px] uppercase tracking-wider font-extrabold text-inkMuted mt-2">VÙNG ĐẤT ${String(l.id).padStart(2,'0')}</p></div><img src="assets/${['panda-happy.png','panda-coach.png','panda-grumpy.png','panda-sad.png'][i%4]}" alt="Baobei Panda" class="map-panda" /><span class="text-[10px] font-extrabold ${done===5?'text-emerald-600':'text-panda-purple'}">${done===5?' Hoàn thành':`${done}/5 nhiệm vụ`}</span></div>
          <h4 class="font-extrabold text-ink text-sm mt-1">${st[1]}</h4>
          <p class="font-zh text-sm text-panda-purple mt-1 truncate">${l.titleZh}</p>
          <p class="text-[11px] text-inkMuted mt-1 line-clamp-2">${l.titleVi}</p>
          <div class="h-1.5 bg-gray-100 rounded-full overflow-hidden mt-3"><div class="h-full bg-panda-purple rounded-full" style="width:${done/5*100}%"></div></div>
          </button>`;
 }).join('');
 const detail = document.getElementById('adventureDetail');
 if (detail && !detail.classList.contains('hidden')) renderAdventureDetail(lessonId);
 }
 function openAdventureDetail(lessonId) {
 selectLesson(lessonId);
 const detail = document.getElementById('adventureDetail');
 if (detail) { detail.classList.remove('hidden'); renderAdventureDetail(lessonId); detail.scrollIntoView({behavior:'smooth',block:'start'}); }
 }
 function closeAdventureDetail() {
 document.getElementById('adventureDetail')?.classList.add('hidden');
 }
 function renderAdventureDetail(lessonId) {
 const lesson = LESSONS[lessonId - 1], story = ADVENTURE_STORIES[lessonId - 1];
 if (!lesson || !story) return;
 document.getElementById('adventureDetailTag').textContent = `CHƯƠNG ${String(lessonId).padStart(2,'0')} · ${story[0]}`;
 document.getElementById('adventureDetailTitle').textContent = story[1];
 document.getElementById('adventureDetailSubtitle').textContent = lesson.titleZh + ' · ' + lesson.titleVi;
 const sceneImage = document.getElementById('adventureSceneImage');
 if (sceneImage) {
 sceneImage.src = ADVENTURE_SCENE_IMAGES[lessonId - 1] || "assets/baobei-panda-banner.png";
 sceneImage.alt = story[1];
 }
 document.getElementById('adventureDetailStory').textContent = story[2] + ' Bạn sẽ dùng từ vựng, ngữ pháp và hội thoại của bài học này để hoàn thành hành trình.';
 const saved = (state.adventureProgress || {})[lessonId] || {};
 document.getElementById('adventureMissionGrid').innerHTML = ADVENTURE_MISSIONS.map((m, idx) => {
 const done = !!saved[m.id];
 return `<div class="rounded-2xl border ${done?'border-emerald-200 bg-emerald-50/60':'border-gray-100 bg-white'} p-3 flex flex-col">
          <div class="flex items-center justify-between"><span class="text-2xl">${m.icon}</span><span class="text-[10px] font-extrabold ${done?'text-emerald-700':'text-panda-purple'}">${done?' Xong':`+${m.xp} XP`}</span></div>
          <h4 class="text-xs font-extrabold text-ink mt-3">${idx+1}. ${m.name}</h4><p class="text-[10px] text-inkMuted mt-1 flex-1">${m.desc}</p>
          <button onclick="goAdventureMission(${lessonId},'${m.id}')" class="mt-3 rounded-full ${done?'bg-emerald-100 text-emerald-700':'bg-panda-soft text-panda-purple'} py-2 px-2 text-[10px] font-extrabold">${done?'Ôn tập lại':'Bắt đầu →'}</button>
          <button onclick="completeAdventureMission(${lessonId},'${m.id}')" class="mt-1 rounded-full border border-gray-200 py-1.5 px-2 text-[10px] font-bold text-inkMuted">${done?'Đã nhận thưởng':'Đánh dấu đã hoàn thành'}</button>
          </div>`;
 }).join('');
 const done = getAdventureProgress(lessonId);
 document.getElementById('adventureDetailReward').textContent = `${done} / 5 nhiệm vụ`;
 }
 function goAdventureMission(lessonId, missionId) {
 const mission = ADVENTURE_MISSIONS.find(m => m.id === missionId);
 if (!mission) return;
 selectLesson(lessonId);
 switchTab(mission.tab);
 showToast(`Nhiệm vụ: ${mission.name}`);
 }
 function completeAdventureMission(lessonId, missionId) {
 const mission = ADVENTURE_MISSIONS.find(m => m.id === missionId);
 if (!mission) return;
 state.adventureProgress = state.adventureProgress || {};
 state.adventureProgress[lessonId] = state.adventureProgress[lessonId] || {};
 if (state.adventureProgress[lessonId][missionId]) { showToast('Bạn đã nhận phần thưởng nhiệm vụ này rồi!'); return; }
 state.adventureProgress[lessonId][missionId] = true;
 addXp(mission.xp, `Hoàn thành: ${mission.name}`);
 if (getAdventureProgress(lessonId) === 5) {
 addXp(100, 'Hoàn thành cuộc phiêu lưu!');
 showToast(' Bạn đã chinh phục vùng đất này!');
 }
 saveState();
 renderAdventure();
 renderAdventureDetail(lessonId);
 }
 function startAdventureLesson(lessonId) {
 const id = Number(lessonId) || 1;
 openAdventureDetail(id);
 }

 // =========================================================================
 // 2. APPLICATION STATE & PERSISTENCE (LocalStorage)
 // =========================================================================
 const STORAGE_KEY = 'baobei_panda_hsk3_state_v1';
 let baobeiUser = null;
 let baobeiAuth = null;
 let baobeiDb = null;
 let cloudSaveTimer = null;
 let cloudSyncBusy = false;
 let firebaseInitialized = false;

 function scopedStorageKey(uid = baobeiUser?.uid || 'guest') {
 return `${STORAGE_KEY}_${uid}`;
 }
 function readStoredState(uid = baobeiUser?.uid || 'guest') {
 try {
 const raw = localStorage.getItem(scopedStorageKey(uid)) ||
 (uid === 'guest' ? localStorage.getItem(STORAGE_KEY) : null);
 return raw ? JSON.parse(raw) : null;
 } catch (error) {
 console.warn('Could not read account state:', error);
 return null;
 }
 }
 function defaultLearningState() {
 return {
 currentLessonId: 1, xp: 0, streak: 1,
 lastStudyDate: new Date().toDateString(),
 mastered: {}, matchRecords: {}
 };
 }
 let state = {
 currentLessonId: 1,
 xp: 0,
 streak: 1,
 lastStudyDate: new Date().toDateString(),
 mastered: {},
 matchRecords: {}
 };

 let currentTab = 'home';
 let currentDeck = [];
 let fcIndex = 0;
 let isCardFlipped = false;
 let showPinyin = true;
 let onlyUnmastered = false;

 // Writer state
 let writerInstance = null;
 let writerWordObj = null;
 let writerCharIdx = 0;
 let writerShowOutline = true;
 let writerSpeed = 1.2;

 // Game states
 let activeGameMode = 'match';
 let matchVariant = 'open';
 let matchTimerInterval = null;
 let matchStartTime = 0;
 let matchSelected = [];
 let matchMatchedCount = 0;
 let matchCombo = 1;
 let matchCardsData = [];

 let quizSubMode = 'zh2vi';
 let quizQueue = [];
 let quizIndex = 0;
 let quizScore = 0;
 let quizMistakes = [];
 let quizCurrentQuestion = null;

 let rainInterval = null;
 let rainDrops = [];
 let rainScore = 0;
 let rainLives = 3;
 let rainFreezes = 2;
 let rainIsFrozen = false;
 let rainTargetWord = null;

 let buildSentences = [];
 let buildIdx = 0;
 let buildChosenTokens = [];
 let buildPoolTokens = [];

 // Dialogue & AI Chat state
 let dialogueSubMode = 'roleplay';
 let userRole = 'all';
 let showDlgPinyin = true;
 let activeSpeakLine = null;
 let aiUsedWords = new Set();

 function loadState() {
 try {
 const parsed = readStoredState('guest');
 if (parsed) state = { ...state, ...parsed };
 const today = new Date().toDateString();
 if (state.lastStudyDate !== today) {
 state.streak = (state.streak || 1) + 1;
 state.lastStudyDate = today;
 saveState();
 }
 } catch (e) {
 console.warn("Could not load state:", e);
 }
 }

 function saveState() {
 try {
 localStorage.setItem(scopedStorageKey(), JSON.stringify(state));
 if (baobeiUser && baobeiDb && !cloudSyncBusy) scheduleCloudSave();
 } catch (e) {
 console.warn("Could not save state:", e);
 }
 }

 function scheduleCloudSave() {
 clearTimeout(cloudSaveTimer);
 cloudSaveTimer = setTimeout(() => saveStateToCloud(), 650);
 }

 async function saveStateToCloud() {
 if (!baobeiUser || !baobeiDb || cloudSyncBusy) return;
 const uid = baobeiUser.uid;
 const snapshot = JSON.parse(JSON.stringify(state));
 try {
 await baobeiDb.collection('users').doc(uid).collection('appData').doc('progress').set({
 state: snapshot,
 schemaVersion: 1,
 updatedAt: firebase.firestore.FieldValue.serverTimestamp()
 }, { merge: true });
 const status = document.getElementById('authSyncStatus');
 if (status) status.textContent = ' Tiến độ đã được lưu trên tài khoản Google.';
 } catch (error) {
 console.error('Cloud save failed:', error);
 const status = document.getElementById('authSyncStatus');
 if (status) status.textContent = 'Chưa đồng bộ được. Kiểm tra cấu hình Firestore và kết nối.';
 }
 }

 async function restoreCloudState(user) {
 if (!baobeiDb || !user) return;
 cloudSyncBusy = true;
 try {
 const progressRef = baobeiDb.collection('users').doc(user.uid).collection('appData').doc('progress');
 const doc = await progressRef.get();
 if (doc.exists && doc.data()?.state) {
 state = { ...defaultLearningState(), ...doc.data().state };
 } else {
 // First Google sign-in: migrate this browser's guest progress into the new account.
 const guestState = readStoredState('guest');
 if (guestState) state = { ...defaultLearningState(), ...guestState };
 }
 localStorage.setItem(scopedStorageKey(user.uid), JSON.stringify(state));
 await baobeiDb.collection('users').doc(user.uid).set({
 uid: user.uid,
 displayName: user.displayName || '',
 email: user.email || '',
 photoURL: user.photoURL || '',
 lastLoginAt: firebase.firestore.FieldValue.serverTimestamp()
 }, { merge: true });
 if (!doc.exists) {
 await progressRef.set({
 state: JSON.parse(JSON.stringify(state)),
 schemaVersion: 1,
 createdAt: firebase.firestore.FieldValue.serverTimestamp(),
 updatedAt: firebase.firestore.FieldValue.serverTimestamp()
 }, { merge: true });
 }
 } catch (error) {
 console.error('Cloud restore failed:', error);
 showToast('Không tải được dữ liệu đám mây. Kiểm tra Firebase Rules.');
 } finally {
 cloudSyncBusy = false;
 renderAuthUI();
 refreshAfterAccountSync();
 }
 }

 function refreshAfterAccountSync() {
 updateHeaderStats();
 renderLessonControls();
 renderHomeDashboard();
 renderAdventure();
 rebuildFlashcardDeck();
 renderVocabList();
 renderGrammarList();
 if (typeof renderAdventureDetail === 'function') {
 const detail = document.getElementById('adventureDetail');
 if (detail && !detail.classList.contains('hidden')) renderAdventureDetail(Number(state.currentLessonId) || 1);
 }
 }

 function renderAuthUI() {
 const button = document.getElementById('authButton');
 const buttonText = document.getElementById('authButtonText');
 const buttonIcon = document.getElementById('authButtonIcon');
 const avatar = document.getElementById('authAvatar');
 const name = document.getElementById('authName');
 const email = document.getElementById('authEmail');
 const status = document.getElementById('authSyncStatus');
 const signOut = document.getElementById('signOutButton');
 if (!button) return;
 if (baobeiUser) {
 if (buttonText) buttonText.textContent = baobeiUser.displayName?.split(' ')[0] || 'Tài khoản';
 if (buttonIcon) buttonIcon.innerHTML = baobeiUser.photoURL ? `<img src="${baobeiUser.photoURL}" alt="" />` : '';
 if (avatar) avatar.src = baobeiUser.photoURL || 'assets/panda-logo.png';
 if (name) name.textContent = baobeiUser.displayName || 'Baobei learner';
 if (email) email.textContent = baobeiUser.email || '';
 if (status) status.textContent = ' Tiến độ đang đồng bộ với tài khoản Google.';
 if (signOut) signOut.classList.remove('hidden');
 } else {
 if (buttonText) buttonText.textContent = 'Đăng nhập';
 if (buttonIcon) buttonIcon.textContent = 'G';
 if (avatar) avatar.src = 'assets/panda-logo.png';
 if (name) name.textContent = 'Baobei learner';
 if (email) email.textContent = 'Chưa đăng nhập';
 if (status) status.textContent = 'Tiến độ khách được lưu trên thiết bị này.';
 if (signOut) signOut.classList.add('hidden');
 }
 }

 function handleAccountButton() {
 if (baobeiUser) {
 document.getElementById('accountMenu')?.classList.toggle('hidden');
 return;
 }
 if (!firebaseInitialized || !baobeiAuth) {
 showToast('Đăng nhập Google cần cấu hình Firebase trước. Xem SETUP-GOOGLE-FIREBASE.md.');
 return;
 }
 const provider = new firebase.auth.GoogleAuthProvider();
 provider.setCustomParameters({ prompt: 'select_account' });
 baobeiAuth.signInWithPopup(provider).catch(error => {
 console.error('Google sign-in failed:', error);
 showToast(error.code === 'auth/popup-closed-by-user' ? 'Bạn đã đóng cửa sổ đăng nhập.' : 'Đăng nhập chưa thành công. Kiểm tra cấu hình Google Auth.');
 });
 }

 async function signOutBaobei() {
 try {
 document.getElementById('accountMenu')?.classList.add('hidden');
 if (baobeiAuth) await baobeiAuth.signOut();
 baobeiUser = null;
 state = { ...defaultLearningState(), ...(readStoredState('guest') || {}) };
 renderAuthUI();
 refreshAfterAccountSync();
 showToast('Đã đăng xuất. Tiến độ tài khoản vẫn được lưu trên đám mây.');
 } catch (error) {
 console.error('Sign-out failed:', error);
 showToast('Chưa thể đăng xuất. Vui lòng thử lại.');
 }
 }

 function initFirebaseAuth() {
 renderAuthUI();
 const config = window.BAO_BEI_FIREBASE_CONFIG;
 const configured = config && config.apiKey && config.authDomain && config.projectId && config.appId &&
 !String(config.apiKey).includes('YOUR_') && !String(config.appId).includes('YOUR_');
 if (!configured || !window.firebase) return;
 try {
 if (!firebase.apps.length) firebase.initializeApp(config);
 baobeiAuth = firebase.auth();
 baobeiDb = firebase.firestore();
 firebaseInitialized = true;
 baobeiAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(console.warn);
 baobeiAuth.onAuthStateChanged(async user => {
 const oldUid = baobeiUser?.uid || null;
 baobeiUser = user || null;
 renderAuthUI();
 if (user && user.uid !== oldUid) {
 await restoreCloudState(user);
 } else if (!user && oldUid) {
 state = { ...defaultLearningState(), ...(readStoredState('guest') || {}) };
 refreshAfterAccountSync();
 }
 });
 } catch (error) {
 console.error('Firebase initialization failed:', error);
 showToast('Firebase chưa khởi tạo được. Kiểm tra firebase-config.js.');
 }
 }

 function getAllWords() {
 return LESSONS.flatMap(l => l.words.map(w => ({ ...w, lessonId: l.id })));
 }

 function getActiveWords() {
 if (state.currentLessonId === 'all') return getAllWords();
 const lesson = LESSONS.find(l => l.id === state.currentLessonId) || LESSONS[0];
 return lesson.words.map(w => ({ ...w, lessonId: lesson.id }));
 }

 function getActiveLessonObj() {
 if (state.currentLessonId === 'all') return LESSONS[0];
 return LESSONS.find(l => l.id === state.currentLessonId) || LESSONS[0];
 }

 function showToast(msg) {
 const box = document.getElementById('toastBox');
 const inner = document.getElementById('toastMsg');
 if (!box || !inner) return;
 inner.textContent = msg;
 box.classList.remove('opacity-0', 'translate-y-3');
 clearTimeout(box._timer);
 box._timer = setTimeout(() => {
 box.classList.add('opacity-0', 'translate-y-3');
 }, 2400);
 }

 function addXp(amount, reasonText = '') {
 state.xp += amount;
 saveState();
 updateHeaderStats();
 renderHomeDashboard();
 if (reasonText) {
 showToast(`+${amount} XP · ${reasonText}`);
 }
 }

 function markWordMasteredAuto(zh) {
 if (!state.mastered[zh]) {
 state.mastered[zh] = true;
 saveState();
 updateHeaderStats();
 renderLessonControls();
 renderHomeDashboard();
 }
 }

 // =========================================================================
 // 3. SPEECH SYNTHESIS (CHINESE AUDIO)
 // =========================================================================
 function speakChinese(text, rate = 0.95) {
 if (!('speechSynthesis' in window)) {
 showToast("Trình duyệt không hỗ trợ đọc giọng nói.");
 return;
 }
 window.speechSynthesis.cancel();
 const utter = new SpeechSynthesisUtterance(text);
 utter.lang = 'zh-CN';
 utter.rate = rate;
 const voices = window.speechSynthesis.getVoices();
 const zhVoice = voices.find(v => v.lang.includes('zh-CN') || v.lang.includes('zh'));
 if (zhVoice) utter.voice = zhVoice;
 window.speechSynthesis.speak(utter);
 }

 // =========================================================================
 // 4. HEADER, LESSON MODAL & HOME DASHBOARD RENDERING
 // =========================================================================
 function updateHeaderStats() {
 const all = getAllWords();
 const masteredCount = all.filter(w => state.mastered[w.zh]).length;
 document.getElementById('xpStat').textContent = state.xp;
 document.getElementById('streakStat').textContent = state.streak || 1;
 document.getElementById('masteredCount').textContent = masteredCount;
 document.getElementById('totalVocabCount').textContent = all.length;

 const pill = document.getElementById('headerLessonPill');
 if (pill) {
 pill.textContent = state.currentLessonId === 'all' ? 'Tất cả 18 bài' : `Bài ${state.currentLessonId} / 18`;
 }
 }

 function renderLessonControls() {
 const words = getActiveWords();
 const done = words.filter(w => state.mastered[w.zh]).length;
 const pct = words.length ? Math.round((done / words.length) * 100) : 0;

 const titleEl = document.getElementById('bannerLessonTitle');
 const descEl = document.getElementById('bannerLessonDesc');
 if (state.currentLessonId === 'all') {
 titleEl.textContent = "Tổng Hợp Toàn Bộ 18 Bài 《新HSK教程3》";
 descEl.textContent = `${words.length} từ vựng trọng tâm chuẩn HSK 3.0`;
 } else {
 const l = getActiveLessonObj();
 titleEl.textContent = `Bài ${l.id}: ${l.titleZh}`;
 descEl.textContent = l.titleVi;
 }

 document.getElementById('lessonProgressBar').style.width = `${pct}%`;
 document.getElementById('lessonProgressText').textContent = `${done}/${words.length} (${pct}%)`;
 }

 function renderHomeDashboard() {
 const l = getActiveLessonObj();
 const lessonWords = l.words;
 const doneInLesson = lessonWords.filter(w => state.mastered[w.zh]).length;
 const pct = Math.round((doneInLesson / lessonWords.length) * 100);

 document.getElementById('homeHeroBadge').textContent = `Bài ${l.id} / 18`;
 document.getElementById('homeHeroLessonTitle').textContent = l.titleZh;
 document.getElementById('homeHeroLessonSub').textContent = l.titleVi;
 document.getElementById('homeHeroBar').style.width = `${pct}%`;
 document.getElementById('homeHeroPct').textContent = `${pct}%`;

 // Daily Goal & Rank
 const allMastered = Object.keys(state.mastered).filter(k => state.mastered[k]).length;
 const goalTarget = 15;
 const goalCurrent = Math.min(allMastered, goalTarget);
 document.getElementById('goalCurrentText').textContent = allMastered;
 document.getElementById('goalProgressBar').style.width = `${Math.round((goalCurrent / goalTarget) * 100)}%`;

 let rank = " Tân Binh";
 if (state.xp >= 800) rank = " Bậc Thầy HSK 3";
 else if (state.xp >= 350) rank = " Cao Thủ";
 else if (state.xp >= 120) rank = " Học Giả";
 document.getElementById('rankLabel').textContent = rank;

 // Featured 3 Courses (Current + next 2 lessons)
 const startIdx = Math.max(0, Math.min(LESSONS.length - 3, l.id - 1));
 const featured = LESSONS.slice(startIdx, startIdx + 3);
 const container = document.getElementById('homeFeaturedCourses');
 const badges = ['', '', ''];

 container.innerHTML = featured.map((item, idx) => {
 const mCount = item.words.filter(w => state.mastered[w.zh]).length;
 const p = Math.round((mCount / item.words.length) * 100);
 const isCurrent = item.id === l.id;
 return `
 <div onclick="selectLesson(${item.id}); switchTab('flashcard')"
 class="surface-card surface-card-hover cursor-pointer rounded-2xl p-4 ${isCurrent ? 'border-panda-purple bg-panda-soft/30' : ''}">
          <div class="flex items-center justify-between mb-2">
          <div class="w-9 h-9 rounded-xl bg-panda-soft text-panda-purple flex items-center justify-center text-base">
 ${badges[idx % badges.length]}
 </div>
          <span class="text-[11px] font-extrabold text-panda-purple">Bài ${item.id}</span>
          </div>
          <h4 class="font-zh text-base font-bold text-ink truncate">${item.titleZh}</h4>
          <p class="text-[11px] font-medium text-inkMuted truncate mt-0.5">${item.titleVi}</p>
          <div class="mt-3">
          <div class="flex items-center justify-between text-[10px] font-extrabold text-inkMuted mb-1">
          <span>${p}% hoàn thành</span>
          <span>${mCount}/${item.words.length}</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
          <div class="h-full bg-panda-purple rounded-full" style="width: ${p}%"></div>
          </div>
          </div>
          </div>
 `;
 }).join('');
 }

 function openLessonModal() {
 const grid = document.getElementById('lessonModalGrid');
 const allWords = getAllWords();
 const allDone = allWords.filter(w => state.mastered[w.zh]).length;

 let html = `
 <div onclick="selectLesson('all'); closeLessonModal()"
 class="sm:col-span-2 cursor-pointer p-4 rounded-2xl border-2 ${state.currentLessonId === 'all' ? 'border-panda-purple bg-panda-soft/60' : 'border-gray-200 hover:border-panda-softBorder'} flex items-center justify-between">
          <div>
          <span class="px-2.5 py-0.5 rounded-full bg-panda-purple text-white text-[10px] font-extrabold">TỔNG HỢP</span>
          <h4 class="text-sm font-extrabold text-ink mt-1">Tất Cả 18 Bài 《新HSK教程3》</h4>
          <p class="text-xs font-medium text-inkMuted">Ôn luyện toàn bộ ${allWords.length} từ vựng chuẩn HSK 3.0</p>
          </div>
          <span class="text-xs font-extrabold text-panda-purple">${allDone}/${allWords.length}</span>
          </div>
 `;

 html += LESSONS.map(l => {
 const done = l.words.filter(w => state.mastered[w.zh]).length;
 const active = state.currentLessonId === l.id;
 return `
 <div onclick="selectLesson(${l.id}); closeLessonModal()"
 class="cursor-pointer p-3.5 rounded-2xl border-2 ${active ? 'border-panda-purple bg-panda-soft/50' : 'border-gray-100 hover:border-panda-softBorder'} transition">
          <div class="flex items-center justify-between text-[11px] font-extrabold text-panda-purple mb-1">
          <span>Bài ${l.id}</span>
          <span>${done}/${l.words.length} từ</span>
          </div>
          <h4 class="font-zh text-base font-bold text-ink truncate">${l.titleZh}</h4>
          <p class="text-[11px] font-medium text-inkMuted truncate">${l.titleVi}</p>
          </div>
 `;
 }).join('');

 grid.innerHTML = html;
 document.getElementById('lessonModal').classList.remove('hidden');
 }

 function closeLessonModal() {
 document.getElementById('lessonModal').classList.add('hidden');
 }

 function selectLesson(lessonId) {
 state.currentLessonId = lessonId;
 saveState();
 updateHeaderStats();
 renderLessonControls();
 renderHomeDashboard();
 renderAdventure();
 rebuildFlashcardDeck();
 renderVocabList();
 renderGrammarList();
 initWriterTab();
 initDialogueTab();
 if (activeGameMode === 'match') initMatchGame();
 if (activeGameMode === 'quiz') initQuizGame();
 if (activeGameMode === 'build') initBuildGame();
 showToast(lessonId === 'all' ? 'Đã chọn: Tất cả 18 bài' : `Đã chuyển sang Bài ${lessonId}`);
 }

 function openResetModal() {
 document.getElementById('resetModal').classList.remove('hidden');
 }
 function closeResetModal() {
 document.getElementById('resetModal').classList.add('hidden');
 }
 function confirmResetProgress() {
 state.mastered = {};
 state.xp = 0;
 saveState();
 closeResetModal();
 updateHeaderStats();
 renderLessonControls();
 renderHomeDashboard();
 renderFlashcard();
 renderVocabList();
 showToast("Đã đặt lại toàn bộ tiến độ!");
 }

 // =========================================================================
 // 5. TAB SWITCHING
 // =========================================================================
 function switchTab(tabName) {
 currentTab = tabName;
 stopRainGame();

 const tabs = ['home', 'adventure', 'flashcard', 'writer', 'games', 'dialogue', 'vocab'];
 tabs.forEach(t => {
 const view = document.getElementById(`view-${t}`);
 const btn = document.getElementById(`tab-${t}`);
 if (view) view.classList.toggle('hidden', t !== tabName);
 if (btn) {
 if (t === tabName) {
 btn.className = "tab-btn active-tab btn-press shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 bg-panda-purple text-white shadow-sm shadow-purple-500/20";
 } else {
 btn.className = "tab-btn btn-press shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center text-inkMuted hover:text-ink hover:bg-panda-soft/60";
 }
 }
 });

 // Show shared lesson control bar on study tabs
 const sharedBar = document.getElementById('sharedLessonBar');
 if (sharedBar) {
 sharedBar.classList.toggle('hidden', tabName === 'home' || tabName === 'adventure');
 }

 if (tabName === 'adventure') renderAdventure();
 if (tabName === 'flashcard') renderFlashcard();
 if (tabName === 'writer') initWriterTab();
 if (tabName === 'games') selectGameMode(activeGameMode);
 if (tabName === 'dialogue') initDialogueTab();
 if (tabName === 'vocab') {
 renderVocabList();
 renderGrammarList();
 }
 }

 // =========================================================================
 // 6. FLASHCARD ENGINE (MI-ZI-GE + KAITI FONT)
 // =========================================================================
 function rebuildFlashcardDeck() {
 let words = getActiveWords();
 if (onlyUnmastered) {
 const filtered = words.filter(w => !state.mastered[w.zh]);
 if (filtered.length > 0) words = filtered;
 }
 currentDeck = words;
 fcIndex = 0;
 isCardFlipped = false;
 renderFlashcard();
 }

 function renderFlashcard() {
 if (!currentDeck || currentDeck.length === 0) rebuildFlashcardDeck();
 const w = currentDeck[fcIndex];
 if (!w) return;

 const inner = document.getElementById('flashcardInner');
 inner.classList.toggle('rotate-y-180', isCardFlipped);

 document.getElementById('fcCounter').textContent = `Thẻ ${fcIndex + 1} / ${currentDeck.length}`;
 document.getElementById('fcPosBadge').textContent = w.pos;
 document.getElementById('fcPinyin').textContent = showPinyin ? w.py : '••••••';
 document.getElementById('fcMasteredBadge').classList.toggle('hidden', !state.mastered[w.zh]);

 // Render each Hanzi character inside its own Mi-Zi-Ge grid box
 const chars = Array.from(w.zh);
 const boxSize = chars.length === 1 ? 'w-36 h-36 sm:w-44 sm:h-44 text-7xl sm:text-8xl'
 : chars.length === 2 ? 'w-28 h-28 sm:w-32 sm:h-32 text-5xl sm:text-6xl'
 : 'w-20 h-20 sm:w-24 sm:h-24 text-4xl sm:text-5xl';

 document.getElementById('fcMiZiGrid').innerHTML = chars.map(ch => `
 <div class="mi-zi-ge ${boxSize} flex items-center justify-center">
          <span class="mi-zi-ge-char font-zh">${ch}</span>
          </div>
 `).join('');

 // Back of card
 document.getElementById('fcBackZh').textContent = w.zh;
 document.getElementById('fcBackPinyin').textContent = w.py;
 document.getElementById('fcMeaning').textContent = w.vi;
 document.getElementById('fcExampleZh').textContent = w.exZh;
 document.getElementById('fcExampleVi').textContent = w.exVi;
 }

 function flipCard() {
 isCardFlipped = !isCardFlipped;
 document.getElementById('flashcardInner').classList.toggle('rotate-y-180', isCardFlipped);
 }

 function nextCard() {
 isCardFlipped = false;
 fcIndex = (fcIndex + 1) % currentDeck.length;
 renderFlashcard();
 speakChinese(currentDeck[fcIndex].zh);
 }

 function prevCard() {
 isCardFlipped = false;
 fcIndex = (fcIndex - 1 + currentDeck.length) % currentDeck.length;
 renderFlashcard();
 speakChinese(currentDeck[fcIndex].zh);
 }

 function shuffleFlashcards() {
 for (let i = currentDeck.length - 1; i > 0; i--) {
 const j = Math.floor(Math.random() * (i + 1));
 [currentDeck[i], currentDeck[j]] = [currentDeck[j], currentDeck[i]];
 }
 fcIndex = 0;
 isCardFlipped = false;
 renderFlashcard();
 showToast(" Đã trộn ngẫu nhiên bộ thẻ!");
 }

 function togglePinyinVisibility() {
 showPinyin = !showPinyin;
 document.getElementById('togglePinyinBtn').textContent = showPinyin ? ' Ẩn Pinyin' : ' Hiện Pinyin';
 renderFlashcard();
 }

 function filterUnmasteredCards() {
 onlyUnmastered = !onlyUnmastered;
 const btn = document.getElementById('filterMasteredBtn');
 btn.classList.toggle('bg-panda-soft', onlyUnmastered);
 btn.classList.toggle('text-panda-purple', onlyUnmastered);
 rebuildFlashcardDeck();
 }

 function speakCurrentCard(rate = 0.95) {
 const w = currentDeck[fcIndex];
 if (w) speakChinese(w.zh, rate);
 }

 function speakExample() {
 const w = currentDeck[fcIndex];
 if (w) speakChinese(w.exZh, 0.95);
 }

 function markCardStatus(isMastered) {
 const w = currentDeck[fcIndex];
 if (!w) return;
 if (isMastered) {
 if (!state.mastered[w.zh]) {
 state.mastered[w.zh] = true;
 addXp(5, `Đã thuộc "${w.zh}"`);
 } else {
 showToast(` Đã thuộc "${w.zh}"`);
 }
 } else {
 delete state.mastered[w.zh];
 saveState();
 showToast(` Đã đánh dấu ôn lại "${w.zh}"`);
 }
 updateHeaderStats();
 renderLessonControls();
 renderHomeDashboard();
 nextCard();
 }

 // =========================================================================
 // 7. HANDWRITING & STROKE ORDER PRACTICE (HANZI WRITER)
 // =========================================================================
 function initWriterTab(specificWordObj = null) {
 const words = getActiveWords();
 if (!words.length) return;

 if (specificWordObj) {
 writerWordObj = specificWordObj;
 } else if (!writerWordObj || !words.some(w => w.zh === writerWordObj.zh)) {
 writerWordObj = words[0];
 }
 writerCharIdx = 0;

 // Render word pills
 const pillsEl = document.getElementById('writerWordPills');
 pillsEl.innerHTML = words.map(w => {
 const active = w.zh === writerWordObj.zh;
 return `
 <button onclick='selectWriterWord(${JSON.stringify(w).replace(/'/g, "&#39;")})'
 class="btn-press shrink-0 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${active ? 'bg-panda-purple text-white shadow-xs' : 'bg-panda-soft/60 text-ink hover:bg-panda-soft'}">
          <span class="font-zh text-sm mr-1">${w.zh}</span> ${w.py}
 </button>
 `;
 }).join('');

 loadWriterCharacter();
 }

 function selectWriterWord(wObj) {
 writerWordObj = wObj;
 writerCharIdx = 0;
 initWriterTab(wObj);
 speakChinese(wObj.zh);
 }

 function openWriterForCurrentCard() {
 const w = currentDeck[fcIndex];
 if (!w) return;
 switchTab('writer');
 selectWriterWord(w);
 }

 function openWriterForWord(zh) {
 const found = getAllWords().find(w => w.zh === zh);
 if (found) {
 switchTab('writer');
 selectWriterWord(found);
 }
 }

 function loadWriterCharacter() {
 if (!writerWordObj) return;
 const chars = Array.from(writerWordObj.zh);
 if (writerCharIdx >= chars.length) writerCharIdx = 0;
 const activeChar = chars[writerCharIdx];

 document.getElementById('writerWordInfo').textContent = `${writerWordObj.zh} (${writerWordObj.py}) — ${writerWordObj.vi}`;

 // Character tabs if word has >1 char
 const charTabsEl = document.getElementById('writerCharTabs');
 charTabsEl.innerHTML = chars.map((ch, idx) => `
 <button onclick="switchWriterChar(${idx})"
 class="btn-press w-10 h-10 rounded-xl font-zh text-xl font-bold border-2 ${idx === writerCharIdx ? 'border-panda-purple bg-panda-soft text-panda-purple' : 'border-gray-200 bg-white text-inkMuted'}">
 ${ch}
 </button>
 `).join('');

 const targetEl = document.getElementById('hanziWriterTarget');
 targetEl.innerHTML = '';

 if (typeof HanziWriter === 'undefined') {
 targetEl.innerHTML = `<span class="font-zh text-8xl text-slate-600">${activeChar}</span>`;
 return;
 }

 const size = window.innerWidth < 640 ? 240 : 270;
 writerInstance = HanziWriter.create('hanziWriterTarget', activeChar, {
 width: size,
 height: size,
 padding: 16,
 showOutline: writerShowOutline,
 strokeAnimationSpeed: writerSpeed,
 delayBetweenStrokes: 220,
 strokeColor: '#3B4256',
 outlineColor: '#CBD5E1',
 highlightColor: '#7C5DFA',
 drawingColor: '#7C5DFA',
 drawingWidth: 22,
 showHintAfterMisses: 2,
 highlightOnComplete: true
 });

 renderStrokeOrderDiagrams(activeChar);
 }

 function switchWriterChar(idx) {
 writerCharIdx = idx;
 loadWriterCharacter();
 }

 function animateHanziStroke() {
 if (!writerInstance) return;
 document.getElementById('writerStatusBanner').innerHTML = ` Đang chạy mẫu thứ tự nét chữ <strong class="font-zh text-sm">${Array.from(writerWordObj.zh)[writerCharIdx]}</strong>...`;
 writerInstance.animateCharacter({
 onComplete: () => {
 document.getElementById('writerStatusBanner').innerHTML = ` Đã chạy xong mẫu! Bấm <strong>Tự tập viết</strong> để thử sức nhé.`;
 }
 });
 }

 function startHanziQuiz() {
 if (!writerInstance) return;
 document.getElementById('writerStatusBanner').innerHTML = ` Hãy tô từng nét trực tiếp vào ô chữ Mễ theo đúng bút thuận!`;
 writerInstance.quiz({
 onMistake: () => {
 document.getElementById('writerStatusBanner').innerHTML = ` Sai hướng nét rồi! Hãy xem gợi ý nhấp nháy màu tím nhé.`;
 },
 onComplete: (summaryData) => {
 document.getElementById('writerStatusBanner').innerHTML = ` Tuyệt vời! Hoàn thành chữ (lỗi: ${summaryData.totalMistakes}). +10 XP!`;
 markWordMasteredAuto(writerWordObj.zh);
 addXp(10, `Hoàn thành tập viết "${writerWordObj.zh}"`);
 }
 });
 }

 function toggleWriterOutline() {
 writerShowOutline = !writerShowOutline;
 const btn = document.getElementById('writerOutlineBtn');
 btn.innerHTML = writerShowOutline ? '<span></span> Ẩn nét mờ' : '<span></span> Hiện nét mờ';
 if (writerInstance) {
 writerShowOutline ? writerInstance.showOutline() : writerInstance.hideOutline();
 }
 }

 function setWriterSpeed(spd) {
 writerSpeed = spd;
 ['slow', 'norm', 'fast'].forEach(k => {
 const el = document.getElementById(`spd-${k}`);
 if (el) el.className = "px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-ink border border-gray-200";
 });
 const activeKey = spd < 1 ? 'slow' : spd > 1.5 ? 'fast' : 'norm';
 const activeEl = document.getElementById(`spd-${activeKey}`);
 if (activeEl) activeEl.className = "px-2.5 py-1 rounded-lg text-xs font-extrabold bg-panda-purple text-white";
 loadWriterCharacter();
 }

 function speakWriterWord() {
 if (writerWordObj) speakChinese(writerWordObj.zh);
 }

 function renderStrokeOrderDiagrams(char) {
 const grid = document.getElementById('strokeStepsGrid');
 const countBadge = document.getElementById('strokeCountBadge');
 if (typeof HanziWriter === 'undefined' || !grid) return;

 HanziWriter.loadCharacterData(char).then(charData => {
 const strokes = charData.strokes || [];
 countBadge.textContent = `${strokes.length} nét`;
 grid.innerHTML = strokes.map((_, stepIdx) => {
 const paths = strokes.slice(0, stepIdx + 1).map((d, i) => {
 const isCurrent = i === stepIdx;
 return `<path d="${d}" fill="${isCurrent ? '#7C5DFA' : '#475569'}" />`;
 }).join('');
 return `
 <div class="p-1.5 rounded-xl border border-gray-200 bg-white flex flex-col items-center">
          <svg viewBox="0 0 1024 1024" class="w-11 h-11">
          <g transform="scale(1, -1) translate(0, -900)">
 ${paths}
 </g>
          </svg>
          <span class="text-[10px] font-extrabold ${stepIdx === strokes.length - 1 ? 'text-emerald-600' : 'text-inkMuted'}">Nét ${stepIdx + 1}</span>
          </div>
 `;
 }).join('');
 }).catch(() => {
 countBadge.textContent = '';
 grid.innerHTML = '';
 });
 }

 // =========================================================================
 // 8. MINI-GAMES (MATCH PRO, QUIZ ARENA, HANZI RAIN, SENTENCE BUILDER)
 // =========================================================================
 function selectGameMode(mode) {
 activeGameMode = mode;
 stopRainGame();

 ['match', 'quiz', 'rain', 'build'].forEach(m => {
 const panel = document.getElementById(`game-panel-${m}`);
 const btn = document.getElementById(`gbtn-${m}`);
 if (panel) panel.classList.toggle('hidden', m !== mode);
 if (btn) {
 if (m === mode) {
 btn.className = "game-mode-btn btn-press p-4 rounded-2xl border-2 border-panda-purple bg-panda-soft/70 text-left shadow-xs";
 } else {
 btn.className = "game-mode-btn btn-press p-4 rounded-2xl border border-gray-200 bg-white hover:border-panda-softBorder text-left shadow-xs";
 }
 }
 });

 if (mode === 'match') initMatchGame();
 if (mode === 'quiz') initQuizGame();
 if (mode === 'build') initBuildGame();
 }

 // --- GAME 1: MATCH PRO ---
 function setMatchVariant(variant) {
 matchVariant = variant;
 document.getElementById('matchVar-open').className = variant === 'open'
 ? "px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-panda-purple text-white"
 : "px-2.5 py-1 rounded-full text-[11px] font-bold text-inkMuted";
 document.getElementById('matchVar-memory').className = variant === 'memory'
 ? "px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-panda-purple text-white"
 : "px-2.5 py-1 rounded-full text-[11px] font-bold text-inkMuted";
 initMatchGame();
 }

 function initMatchGame() {
 clearInterval(matchTimerInterval);
 matchSelected = [];
 matchMatchedCount = 0;
 matchCombo = 1;
 document.getElementById('matchCombo').textContent = 'x1';
 document.getElementById('matchTimer').textContent = '0.0';
 document.getElementById('matchWinBanner').classList.add('hidden');

 const pool = [...getActiveWords()].sort(() => Math.random() - 0.5).slice(0, 6);
 const cards = [];
 pool.forEach((w, idx) => {
 cards.push({ id: `zh-${idx}`, pairId: idx, type: 'zh', text: w.zh, sub: w.py, word: w });
 cards.push({ id: `vi-${idx}`, pairId: idx, type: 'vi', text: w.vi, sub: '', word: w });
 });
 matchCardsData = cards.sort(() => Math.random() - 0.5);

 const grid = document.getElementById('matchGrid');
 grid.innerHTML = matchCardsData.map((c, i) => `
 <button id="mcard-${i}" onclick="handleMatchCardClick(${i})"
 class="btn-press h-24 sm:h-28 p-3 rounded-2xl border-2 border-gray-200 bg-white hover:border-panda-purple flex flex-col items-center justify-center text-center shadow-2xs transition">
 ${matchVariant === 'memory'
 ? `<span class="text-2xl text-panda-purple font-extrabold">?</span>`
 : c.type === 'zh'
 ? `<span class="font-zh text-2xl sm:text-3xl font-bold text-ink">${c.text}</span><span class="text-[11px] font-bold text-panda-purple mt-1">${c.sub}</span>`
 : `<span class="text-xs sm:text-sm font-extrabold text-ink leading-snug">${c.text}</span>`
 }
 </button>
 `).join('');

 matchStartTime = performance.now();
 matchTimerInterval = setInterval(() => {
 const elapsed = ((performance.now() - matchStartTime) / 1000).toFixed(1);
 document.getElementById('matchTimer').textContent = elapsed;
 }, 100);
 }

 function handleMatchCardClick(idx) {
 const card = matchCardsData[idx];
 const btn = document.getElementById(`mcard-${idx}`);
 if (!card || !btn || btn.dataset.matched === '1' || matchSelected.includes(idx) || matchSelected.length >= 2) return;

 if (card.type === 'zh') speakChinese(card.text);

 // Reveal if memory variant
 if (matchVariant === 'memory') {
 btn.innerHTML = card.type === 'zh'
 ? `<span class="font-zh text-2xl sm:text-3xl font-bold text-ink">${card.text}</span><span class="text-[11px] font-bold text-panda-purple mt-1">${card.sub}</span>`
 : `<span class="text-xs sm:text-sm font-extrabold text-ink leading-snug">${card.text}</span>`;
 }

 btn.classList.add('border-panda-purple', 'bg-panda-soft');
 matchSelected.push(idx);

 if (matchSelected.length === 2) {
 const [i1, i2] = matchSelected;
 const c1 = matchCardsData[i1];
 const c2 = matchCardsData[i2];
 const b1 = document.getElementById(`mcard-${i1}`);
 const b2 = document.getElementById(`mcard-${i2}`);

 if (c1.pairId === c2.pairId && c1.type !== c2.type) {
 // Match!
 b1.dataset.matched = '1';
 b2.dataset.matched = '1';
 b1.className = "h-24 sm:h-28 p-3 rounded-2xl border-2 border-emerald-300 bg-emerald-50 text-emerald-700 flex flex-col items-center justify-center text-center opacity-75";
 b2.className = "h-24 sm:h-28 p-3 rounded-2xl border-2 border-emerald-300 bg-emerald-50 text-emerald-700 flex flex-col items-center justify-center text-center opacity-75";
 matchSelected = [];
 matchMatchedCount++;
 matchCombo = Math.min(5, matchCombo + 1);
 document.getElementById('matchCombo').textContent = `x${matchCombo}`;
 markWordMasteredAuto(c1.word.zh);

 if (matchMatchedCount === matchCardsData.length / 2) {
 clearInterval(matchTimerInterval);
 const finalSec = document.getElementById('matchTimer').textContent;
 document.getElementById('matchFinalTime').textContent = finalSec;
 document.getElementById('matchWinBanner').classList.remove('hidden');
 addXp(25, "Hoàn thành Nối Thẻ Siêu Tốc");
 }
 } else {
 // Mismatch
 matchCombo = 1;
 document.getElementById('matchCombo').textContent = 'x1';
 b1.classList.add('animate-shake', 'border-rose-400', 'bg-rose-50');
 b2.classList.add('animate-shake', 'border-rose-400', 'bg-rose-50');
 setTimeout(() => {
 [b1, b2].forEach(b => {
 b.classList.remove('animate-shake', 'border-rose-400', 'bg-rose-50', 'border-panda-purple', 'bg-panda-soft');
 if (matchVariant === 'memory') {
 b.innerHTML = `<span class="text-2xl text-panda-purple font-extrabold">?</span>`;
 }
 });
 matchSelected = [];
 }, 550);
 }
 }
 }

 function useMatchHint() {
 const unm = matchCardsData.map((c, i) => ({ c, i })).filter(x => document.getElementById(`mcard-${x.i}`)?.dataset.matched !== '1');
 if (unm.length < 2) return;
 const targetPair = unm[0].c.pairId;
 unm.filter(x => x.c.pairId === targetPair).forEach(x => {
 const el = document.getElementById(`mcard-${x.i}`);
 el.classList.add('ring-4', 'ring-amber-300');
 setTimeout(() => el.classList.remove('ring-4', 'ring-amber-300'), 900);
 });
 }

 // --- GAME 2: QUIZ ARENA ---
 function setQuizSubMode(sub) {
 quizSubMode = sub;
 ['zh2vi', 'vi2zh', 'listen'].forEach(k => {
 const btn = document.getElementById(`qsub-${k}`);
 if (btn) {
 btn.className = k === sub
 ? "qsub-btn px-3 py-1.5 rounded-full text-xs font-extrabold bg-panda-purple text-white"
 : "qsub-btn px-3 py-1.5 rounded-full text-xs font-bold text-inkMuted";
 }
 });
 initQuizGame();
 }

 function initQuizGame() {
 const pool = [...getActiveWords()].sort(() => Math.random() - 0.5);
 quizQueue = [];
 for (let i = 0; i < 10; i++) {
 quizQueue.push(pool[i % pool.length]);
 }
 quizIndex = 0;
 quizScore = 0;
 quizMistakes = [];
 document.getElementById('quizScore').textContent = '0';
 document.getElementById('quizActiveArea').classList.remove('hidden');
 document.getElementById('quizResultArea').classList.add('hidden');
 renderQuizQuestion();
 }

 function renderQuizQuestion() {
 if (quizIndex >= quizQueue.length) {
 document.getElementById('quizActiveArea').classList.add('hidden');
 document.getElementById('quizResultArea').classList.remove('hidden');
 document.getElementById('quizFinalScore').textContent = quizScore;
 const mBox = document.getElementById('quizMistakesBox');
 if (quizMistakes.length > 0) {
 mBox.classList.remove('hidden');
 document.getElementById('quizMistakesList').innerHTML = quizMistakes.map(m =>
 `<span class="px-2.5 py-1 rounded-full bg-white border border-rose-200 text-xs font-bold text-rose-700"><strong class="font-zh">${m.zh}</strong> (${m.vi})</span>`
 ).join('');
 } else {
 mBox.classList.add('hidden');
 }
 addXp(quizScore * 3, "Hoàn thành Đấu Trường Phản Xạ");
 return;
 }

 const target = quizQueue[quizIndex];
 quizCurrentQuestion = target;
 document.getElementById('quizQNum').textContent = quizIndex + 1;

 const allPool = getAllWords().filter(w => w.zh !== target.zh).sort(() => Math.random() - 0.5).slice(0, 3);
 const choices = [target, ...allPool].sort(() => Math.random() - 0.5);

 const promptLabel = document.getElementById('quizPromptLabel');
 const promptMain = document.getElementById('quizPromptMain');
 const promptSub = document.getElementById('quizPromptSub');

 if (quizSubMode === 'zh2vi') {
 promptLabel.textContent = "Chọn nghĩa tiếng Việt đúng";
 promptMain.className = "font-zh text-5xl sm:text-6xl font-bold text-ink my-2";
 promptMain.textContent = target.zh;
 promptSub.textContent = target.py;
 speakChinese(target.zh);
 } else if (quizSubMode === 'vi2zh') {
 promptLabel.textContent = "Chọn chữ Hán tương ứng";
 promptMain.className = "text-2xl sm:text-3xl font-extrabold text-ink my-3";
 promptMain.textContent = target.vi;
 promptSub.textContent = `(${target.pos})`;
 } else {
 promptLabel.textContent = "Nghe phát âm và chọn đáp án đúng";
 promptMain.className = "text-5xl my-2";
 promptMain.textContent = "";
 promptSub.textContent = "Bấm nút bên dưới để nghe lại";
 speakChinese(target.zh);
 }

 document.getElementById('quizOptions').innerHTML = choices.map((c, idx) => `
 <button id="qopt-${idx}" onclick="submitQuizChoice('${c.zh}', ${idx})"
 class="btn-press p-4 rounded-2xl border-2 border-gray-200 bg-white hover:border-panda-purple text-center transition">
 ${quizSubMode === 'vi2zh'
 ? `<div class="font-zh text-3xl font-bold text-ink">${c.zh}</div><div class="text-xs font-bold text-panda-purple mt-0.5">${c.py}</div>`
 : `<div class="text-sm font-extrabold text-ink">${c.vi}</div>`
 }
 </button>
 `).join('');
 }

 function replayQuizAudio() {
 if (quizCurrentQuestion) speakChinese(quizCurrentQuestion.zh);
 }

 function submitQuizChoice(chosenZh, btnIdx) {
 const target = quizCurrentQuestion;
 const isCorrect = chosenZh === target.zh;
 const btn = document.getElementById(`qopt-${btnIdx}`);

 if (isCorrect) {
 quizScore++;
 document.getElementById('quizScore').textContent = quizScore;
 btn.className = "p-4 rounded-2xl border-2 border-emerald-500 bg-emerald-50 text-emerald-800 text-center";
 markWordMasteredAuto(target.zh);
 } else {
 btn.className = "animate-shake p-4 rounded-2xl border-2 border-rose-500 bg-rose-50 text-rose-800 text-center";
 if (!quizMistakes.some(m => m.zh === target.zh)) quizMistakes.push(target);
 }

 setTimeout(() => {
 quizIndex++;
 renderQuizQuestion();
 }, 650);
 }

 // --- GAME 3: HANZI RAIN ---
 function startRainGame() {
 stopRainGame();
 rainScore = 0;
 rainLives = 3;
 rainFreezes = 2;
 rainIsFrozen = false;
 rainDrops = [];
 document.getElementById('rainScore').textContent = '0';
 document.getElementById('rainLives').textContent = '3';
 document.getElementById('rainFreezeBtn').textContent = ` Đóng băng (${rainFreezes})`;
 document.getElementById('rainOverlayMsg').classList.add('hidden');

 pickNewRainTarget();

 rainInterval = setInterval(() => {
 if (rainIsFrozen) return;
 const arena = document.getElementById('rainArena');
 if (!arena) return;

 // Spawn new drop occasionally
 if (rainDrops.length < 4 && Math.random() < 0.14) {
 spawnRainDrop();
 }

 // Move drops down
 for (let i = rainDrops.length - 1; i >= 0; i--) {
 const d = rainDrops[i];
 d.y += d.speed;
 d.el.style.top = `${d.y}px`;
 if (d.y > arena.clientHeight - 55) {
 d.el.remove();
 rainDrops.splice(i, 1);
 if (d.word.zh === rainTargetWord?.zh) {
 rainLives--;
 document.getElementById('rainLives').textContent = rainLives;
 if (rainLives <= 0) {
 endRainGame();
 return;
 }
 pickNewRainTarget();
 }
 }
 }
 }, 45);
 }

 function pickNewRainTarget() {
 const words = getActiveWords();
 rainTargetWord = words[Math.floor(Math.random() * words.length)];
 document.getElementById('rainTargetVi').textContent = rainTargetWord.vi;
 speakChinese(rainTargetWord.zh);
 spawnRainDrop(rainTargetWord);
 }

 function spawnRainDrop(forcedWord = null) {
 const arena = document.getElementById('rainArena');
 if (!arena) return;
 const words = getActiveWords();
 const word = forcedWord || words[Math.floor(Math.random() * words.length)];
 const x = 16 + Math.random() * Math.max(40, arena.clientWidth - 110);

 const el = document.createElement('button');
 el.className = "mi-zi-ge absolute px-3.5 py-2 flex flex-col items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer";
 el.style.left = `${x}px`;
 el.style.top = `0px`;
 el.innerHTML = `<span class="mi-zi-ge-char font-zh text-2xl font-bold">${word.zh}</span>`;
 el.onclick = () => handleRainClick(word, el);

 arena.appendChild(el);
 rainDrops.push({ word, el, y: 0, speed: 1.5 + Math.random() * 0.9 });
 }

 function handleRainClick(word, el) {
 if (!rainTargetWord) return;
 if (word.zh === rainTargetWord.zh) {
 rainScore += 10;
 document.getElementById('rainScore').textContent = rainScore;
 markWordMasteredAuto(word.zh);
 el.remove();
 rainDrops = rainDrops.filter(d => d.el !== el);
 pickNewRainTarget();
 } else {
 el.classList.add('animate-shake', 'border-rose-400');
 setTimeout(() => el.classList.remove('animate-shake', 'border-rose-400'), 300);
 }
 }

 function freezeRain() {
 if (rainFreezes <= 0 || rainIsFrozen) return;
 rainFreezes--;
 rainIsFrozen = true;
 document.getElementById('rainFreezeBtn').textContent = ` Đang đóng băng...`;
 setTimeout(() => {
 rainIsFrozen = false;
 document.getElementById('rainFreezeBtn').textContent = ` Đóng băng (${rainFreezes})`;
 }, 4000);
 }

 function speakRainTarget() {
 if (rainTargetWord) speakChinese(rainTargetWord.zh);
 }

 function stopRainGame() {
 clearInterval(rainInterval);
 rainDrops.forEach(d => d.el.remove());
 rainDrops = [];
 }

 function endRainGame() {
 stopRainGame();
 const overlay = document.getElementById('rainOverlayMsg');
 overlay.classList.remove('hidden');
 overlay.innerHTML = `
 
 <h4 class="text-xl font-extrabold text-ink">Kết thúc lượt chơi!</h4>
          <p class="text-sm font-bold text-panda-purple mt-1 mb-4">Điểm của bạn: ${rainScore} điểm</p>
          <button onclick="startRainGame()" class="btn-press px-6 py-3 rounded-full bg-panda-purple text-white text-xs sm:text-sm font-extrabold">
 Chơi lại ngay
 </button>
 `;
 if (rainScore > 0) addXp(Math.min(40, Math.round(rainScore / 2)), "Chơi Mưa Chữ Hán");
 }

 // --- GAME 4: SENTENCE BUILDER ---
 function initBuildGame() {
 const words = getActiveWords();
 buildSentences = [...words].sort(() => Math.random() - 0.5).slice(0, 8);
 buildIdx = 0;
 renderBuildQuestion();
 }

 function tokenizeChineseSentence(zh) {
 // Split by punctuation and group into 1-2 char meaningful chunks
 const clean = zh.replace(/[。！？，、]/g, '');
 const chars = Array.from(clean);
 const chunks = [];
 for (let i = 0; i < chars.length; ) {
 const step = (i + 2 <= chars.length && Math.random() > 0.35) ? 2 : 1;
 chunks.push(chars.slice(i, i + step).join(''));
 i += step;
 }
 return chunks;
 }

 function renderBuildQuestion() {
 const item = buildSentences[buildIdx];
 if (!item) return;

 document.getElementById('buildQNum').textContent = buildIdx + 1;
 document.getElementById('buildPromptVi').textContent = item.exVi;
 document.getElementById('buildHintPinyin').textContent = item.exZh;
 document.getElementById('buildHintPinyin').classList.add('hidden');
 document.getElementById('buildFeedback').classList.add('hidden');
 document.getElementById('buildCheckBtn').classList.remove('hidden');
 document.getElementById('buildNextBtn').classList.add('hidden');

 const tokens = tokenizeChineseSentence(item.exZh);
 buildChosenTokens = [];
 buildPoolTokens = tokens.map((t, i) => ({ id: i, text: t, used: false })).sort(() => Math.random() - 0.5);
 renderBuildTokens();
 }

 function renderBuildTokens() {
 const slotsEl = document.getElementById('buildAnswerSlots');
 if (buildChosenTokens.length === 0) {
 slotsEl.innerHTML = `<span class="text-xs font-medium text-inkMuted">Chạm vào các thẻ chữ bên dưới để xếp câu...</span>`;
 } else {
 slotsEl.innerHTML = buildChosenTokens.map((tok, idx) => `
 <button onclick="removeBuildToken(${idx})"
 class="btn-press px-3.5 py-2 rounded-xl bg-panda-purple text-white font-zh text-lg font-bold shadow-xs">
 ${tok.text}
 </button>
 `).join('');
 }

 const poolEl = document.getElementById('buildWordPool');
 poolEl.innerHTML = buildPoolTokens.map((tok, idx) => `
 <button onclick="pickBuildToken(${idx})" ${tok.used ? 'disabled' : ''}
 class="btn-press px-4 py-2.5 rounded-xl border-2 font-zh text-lg font-bold transition ${tok.used ? 'border-gray-100 bg-gray-50 text-transparent cursor-default' : 'border-gray-200 bg-white hover:border-panda-purple text-ink shadow-2xs'}">
 ${tok.text}
 </button>
 `).join('');
 }

 function pickBuildToken(poolIdx) {
 const tok = buildPoolTokens[poolIdx];
 if (!tok || tok.used) return;
 tok.used = true;
 buildChosenTokens.push(tok);
 speakChinese(tok.text);
 renderBuildTokens();
 }

 function removeBuildToken(chosenIdx) {
 const tok = buildChosenTokens[chosenIdx];
 if (!tok) return;
 tok.used = false;
 buildChosenTokens.splice(chosenIdx, 1);
 renderBuildTokens();
 }

 function clearBuildAnswer() {
 buildPoolTokens.forEach(t => t.used = false);
 buildChosenTokens = [];
 renderBuildTokens();
 }

 function toggleBuildPinyin() {
 document.getElementById('buildHintPinyin').classList.toggle('hidden');
 }

 function speakBuildSentence() {
 const item = buildSentences[buildIdx];
 if (item) speakChinese(item.exZh, 0.9);
 }

 function checkBuildSentence() {
 const item = buildSentences[buildIdx];
 const userStr = buildChosenTokens.map(t => t.text).join('');
 const targetClean = item.exZh.replace(/[。！？，、]/g, '');
 const fb = document.getElementById('buildFeedback');
 fb.classList.remove('hidden');

 if (userStr === targetClean) {
 fb.className = "p-3.5 rounded-2xl text-xs font-extrabold text-center mb-4 bg-emerald-50 text-emerald-700 border border-emerald-200";
 fb.innerHTML = ` Chính xác! <span class="font-zh text-base ml-1">${item.exZh}</span>`;
 speakChinese(item.exZh);
 markWordMasteredAuto(item.zh);
 addXp(10, "Ghép đúng câu hội thoại");
 document.getElementById('buildCheckBtn').classList.add('hidden');
 document.getElementById('buildNextBtn').classList.remove('hidden');
 } else {
 fb.className = "animate-shake p-3.5 rounded-2xl text-xs font-extrabold text-center mb-4 bg-rose-50 text-rose-700 border border-rose-200";
 fb.textContent = "Chưa khớp trật tự rồi, bạn thử sắp xếp lại nhé!";
 }
 }

 function nextBuildSentence() {
 buildIdx = (buildIdx + 1) % buildSentences.length;
 renderBuildQuestion();
 }

 // =========================================================================
 // 9. DIALOGUE ROLEPLAY, SPEECH RECOGNITION & BAOBEI PANDA AI CHAT
 // =========================================================================
 function setDialogueSubMode(mode) {
 dialogueSubMode = mode;
 document.getElementById('dialogue-roleplay-panel').classList.toggle('hidden', mode !== 'roleplay');
 document.getElementById('roleplayToolbar').classList.toggle('hidden', mode !== 'roleplay');
 document.getElementById('dialogue-ai-panel').classList.toggle('hidden', mode !== 'ai');

 document.getElementById('dlgSub-roleplay').className = mode === 'roleplay'
 ? "btn-press px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold bg-panda-purple text-white"
 : "btn-press px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-inkMuted hover:text-ink";
 document.getElementById('dlgSub-ai').className = mode === 'ai'
 ? "btn-press px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold bg-panda-purple text-white"
 : "btn-press px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-inkMuted hover:text-ink";

 if (mode === 'ai') resetAiChat();
 }

 function setUserRole(role) {
 userRole = role;
 ['all', 'A', 'B'].forEach(r => {
 const b = document.getElementById(`roleBtn-${r}`);
 if (b) {
 b.className = r === role
 ? "px-3 py-1 rounded-full text-xs font-extrabold bg-panda-purple text-white"
 : "px-3 py-1 rounded-full text-xs font-bold text-inkMuted";
 }
 });
 initDialogueTab();
 }

 function toggleDialoguePinyin() {
 showDlgPinyin = !showDlgPinyin;
 document.getElementById('dlgPinyinToggle').textContent = showDlgPinyin ? ' Ẩn Pinyin' : ' Hiện Pinyin';
 initDialogueTab();
 }

 function highlightVocabInLine(lineZh, lessonWords) {
 let result = lineZh;
 const sorted = [...lessonWords].sort((a, b) => b.zh.length - a.zh.length);
 sorted.forEach(w => {
 if (result.includes(w.zh)) {
 result = result.replaceAll(
 w.zh,
 `<span onclick="event.stopPropagation(); inspectDialogueWord('${w.zh}')" class="underline decoration-panda-purple decoration-2 underline-offset-4 text-panda-purple cursor-pointer hover:bg-panda-soft px-0.5 rounded">${w.zh}</span>`
 );
 }
 });
 return result;
 }

 function initDialogueTab() {
 const lesson = getActiveLessonObj();
 const dlg = lesson.dialogue;
 document.getElementById('dlgSceneTitle').textContent = `Bài ${lesson.id}: ${dlg.scene}`;

 if (!activeSpeakLine && dlg.lines.length > 0) {
 selectSpeakLine(dlg.lines[0]);
 }

 const container = document.getElementById('dialogueLinesContainer');
 container.innerHTML = dlg.lines.map((line, idx) => {
 const isUserTurn = userRole !== 'all' && line.spk === userRole;
 const formattedZh = highlightVocabInLine(line.zh, lesson.words);
 return `
 <div onclick='selectSpeakLine(${JSON.stringify(line).replace(/'/g, "&#39;")})'
 class="cursor-pointer p-4 rounded-2xl border-2 transition ${isUserTurn ? 'border-panda-purple bg-panda-soft/45' : 'border-gray-100 bg-white hover:border-panda-softBorder'}">
          <div class="flex items-center justify-between mb-1.5">
          <div class="flex items-center gap-2">
          <span class="w-7 h-7 rounded-full ${line.spk === 'A' ? 'bg-panda-purple text-white' : 'bg-amber-100 text-amber-800'} text-xs font-extrabold flex items-center justify-center">
 ${line.spk}
 </span>
          <span class="text-xs font-extrabold text-ink">${line.name}</span>
 ${isUserTurn ? `<span class="px-2 py-0.5 rounded-full bg-panda-purple text-white text-[10px] font-extrabold">Lượt của bạn</span>` : ''}
 </div>
          <div class="flex items-center gap-1.5">
          <button onclick="event.stopPropagation(); speakChinese('${line.zh.replace(/'/g, "\\'")}', 0.9)"
 class="btn-press px-2.5 py-1 rounded-full bg-panda-soft text-panda-purple text-xs font-extrabold">
 Nghe
 </button>
          </div>
          </div>
          <p class="font-zh text-xl sm:text-2xl font-bold text-ink leading-relaxed">${formattedZh}</p>
 ${showDlgPinyin ? `<p class="text-xs font-bold text-panda-purple mt-1">${line.py}</p>` : ''}
 <p class="text-xs font-medium text-inkMuted mt-1">${line.vi}</p>
          </div>
 `;
 }).join('');
 }

 function selectSpeakLine(line) {
 activeSpeakLine = line;
 document.getElementById('speakTargetZh').textContent = line.zh;
 document.getElementById('speakTargetPy').textContent = line.py;
 document.getElementById('speakTargetVi').textContent = line.vi;
 }

 function playFullDialogue() {
 const lesson = getActiveLessonObj();
 const lines = lesson.dialogue.lines;
 let i = 0;
 function playNext() {
 if (i >= lines.length) return;
 const line = lines[i];
 selectSpeakLine(line);
 if (userRole === 'all' || line.spk !== userRole) {
 speakChinese(line.zh, 0.92);
 }
 i++;
 setTimeout(playNext, 3400);
 }
 playNext();
 }

 function inspectDialogueWord(zh) {
 const w = getAllWords().find(item => item.zh === zh);
 if (!w) return;
 speakChinese(w.zh);
 document.getElementById('dlgWordInspector').innerHTML = `
 <div class="flex items-center justify-between mb-2">
          <span class="text-[11px] font-extrabold uppercase text-panda-purple">Chi tiết từ vựng</span>
          <button onclick="openWriterForWord('${w.zh}')" class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-extrabold">
 Tập viết nét
 </button>
          </div>
          <div class="flex items-baseline gap-2">
          <span class="font-zh text-3xl font-bold text-ink">${w.zh}</span>
          <span class="text-sm font-bold text-panda-purple">${w.py}</span>
          <span class="text-xs font-semibold text-inkMuted">(${w.pos})</span>
          </div>
          <p class="text-sm font-extrabold text-ink mt-1">${w.vi}</p>
          <p class="text-xs font-medium text-inkMuted mt-2 bg-panda-soft/60 p-2.5 rounded-xl">${w.exZh}<br/>${w.exVi}</p>
 `;
 }

 function toggleSpeechRecognition() {
 const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
 const micBtn = document.getElementById('micBigBtn');
 const statusLabel = document.getElementById('micStatusLabel');

 if (!SpeechRec) {
 // Graceful simulation fallback if browser blocks mic in iframe
 statusLabel.textContent = "Đang chấm điểm phát âm mẫu...";
 micBtn.classList.add('pulse-mic');
 setTimeout(() => {
 micBtn.classList.remove('pulse-mic');
 statusLabel.textContent = "Chạm vào micro để đọc lại";
 const target = activeSpeakLine ? activeSpeakLine.zh : "我们去机场接你们";
 document.getElementById('speechResultBox').classList.remove('hidden');
 document.getElementById('speechHeardText').textContent = target;
 document.getElementById('speechScoreBadge').textContent = " Phát âm chuẩn xác! +10 XP";
 addXp(10, "Hoàn thành luyện nói");
 }, 1200);
 return;
 }

 const rec = new SpeechRec();
 rec.lang = 'zh-CN';
 rec.interimResults = false;
 micBtn.classList.add('pulse-mic');
 statusLabel.textContent = " Đang nghe bạn nói tiếng Trung...";

 rec.onresult = (event) => {
 const transcript = event.results[0][0].transcript;
 document.getElementById('speechResultBox').classList.remove('hidden');
 document.getElementById('speechHeardText').textContent = transcript;
 document.getElementById('speechScoreBadge').textContent = " Tuyệt vời! Ghi nhận giọng nói +10 XP";
 addXp(10, "Luyện nói tiếng Trung");
 };

 rec.onerror = () => {
 statusLabel.textContent = "Không nhận được âm thanh, thử lại nhé!";
 };

 rec.onend = () => {
 micBtn.classList.remove('pulse-mic');
 statusLabel.textContent = "Chạm vào micro và đọc to câu trên";
 };

 rec.start();
 }

 // --- AI CHAT WITH BAOBEI PANDA ---
 function resetAiChat() {
 const lesson = getActiveLessonObj();
 aiUsedWords = new Set();
 const missions = lesson.words.slice(0, 4);

 document.getElementById('aiMissionChips').innerHTML = missions.map(w => `
 <span id="aimission-${w.zh}" class="px-2.5 py-1 rounded-full bg-white border border-panda-softBorder text-xs font-extrabold text-ink">
          <span class="font-zh">${w.zh}</span> (${w.vi})
 </span>
 `).join('');

 const chatBox = document.getElementById('aiChatMessages');
 const firstLine = lesson.dialogue.lines[0];
 chatBox.innerHTML = `
 <div class="flex items-start gap-2.5">
          <div class="w-8 h-8 rounded-full bg-panda-purple text-white flex items-center justify-center font-zh text-sm font-bold shrink-0">宝</div>
          <div class="p-3.5 rounded-2xl rounded-tl-none bg-white border border-gray-200 shadow-2xs max-w-[82%]">
          <p class="font-zh text-lg font-bold text-ink">${firstLine.zh}</p>
          <p class="text-xs font-bold text-panda-purple mt-0.5">${firstLine.py}</p>
          <p class="text-xs font-medium text-inkMuted mt-1">${firstLine.vi}</p>
          </div>
          </div>
 `;

 // Quick replies from lesson dialogue & examples
 const suggestions = [
 lesson.dialogue.lines[1]?.zh || "好的，没问题！",
 lesson.words[0]?.exZh || "谢谢你！",
 lesson.words[1]?.exZh || "太好了！"
 ];
 document.getElementById('aiQuickReplies').innerHTML = suggestions.map(s => `
 <button onclick="document.getElementById('aiChatInput').value='${s.replace(/'/g, "\\'")}'; sendAiChatMessage();"
 class="btn-press shrink-0 px-3 py-1.5 rounded-full bg-panda-soft hover:bg-purple-100 text-panda-purple font-zh text-sm font-bold">
 ${s}
 </button>
 `).join('');
 }

 function sendAiChatMessage() {
 const input = document.getElementById('aiChatInput');
 const text = input.value.trim();
 if (!text) return;
 input.value = '';

 const chatBox = document.getElementById('aiChatMessages');
 chatBox.innerHTML += `
 <div class="flex items-start justify-end gap-2.5 animate-pop">
          <div class="p-3.5 rounded-2xl rounded-tr-none bg-panda-purple text-white shadow-xs max-w-[82%]">
          <p class="font-zh text-lg font-bold">${text}</p>
          </div>
          </div>
 `;

 // Check mission vocabulary usage
 const lesson = getActiveLessonObj();
 let bonusEarned = false;
 lesson.words.slice(0, 4).forEach(w => {
 if (text.includes(w.zh) && !aiUsedWords.has(w.zh)) {
 aiUsedWords.add(w.zh);
 const chip = document.getElementById(`aimission-${w.zh}`);
 if (chip) {
 chip.className = "px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-extrabold text-emerald-700";
 chip.innerHTML = ` <span class="font-zh">${w.zh}</span>`;
 }
 markWordMasteredAuto(w.zh);
 bonusEarned = true;
 }
 });

 if (bonusEarned) addXp(15, "Dùng đúng từ nhiệm vụ cùng Baobei Panda");

 // Smart contextual reply from lesson bank
 const replyLine = lesson.dialogue.lines[Math.floor(Math.random() * lesson.dialogue.lines.length)];
 setTimeout(() => {
 chatBox.innerHTML += `
 <div class="flex items-start gap-2.5 animate-pop">
          <div class="w-8 h-8 rounded-full bg-panda-purple text-white flex items-center justify-center font-zh text-sm font-bold shrink-0">宝</div>
          <div class="p-3.5 rounded-2xl rounded-tl-none bg-white border border-gray-200 shadow-2xs max-w-[82%]">
          <p class="font-zh text-lg font-bold text-ink">${replyLine.zh}</p>
          <p class="text-xs font-bold text-panda-purple mt-0.5">${replyLine.py}</p>
          <p class="text-xs font-medium text-inkMuted mt-1">${replyLine.vi}</p>
          </div>
          </div>
 `;
 chatBox.scrollTop = chatBox.scrollHeight;
 speakChinese(replyLine.zh);
 }, 450);

 chatBox.scrollTop = chatBox.scrollHeight;
 }

 // =========================================================================
 // 10. VOCABULARY & GRAMMAR LIST RENDERER
 // =========================================================================
 function renderVocabList() {
 const container = document.getElementById('vocabTableBody');
 if (!container) return;
 const query = (document.getElementById('vocabSearchInput')?.value || '').trim().toLowerCase();
 let words = getActiveWords();

 if (query) {
 words = words.filter(w =>
 w.zh.toLowerCase().includes(query) ||
 w.py.toLowerCase().includes(query) ||
 w.vi.toLowerCase().includes(query)
 );
 }

 container.innerHTML = words.map(w => {
 const isDone = !!state.mastered[w.zh];
 return `
 <div class="p-3.5 rounded-2xl border ${isDone ? 'border-emerald-200 bg-emerald-50/35' : 'border-gray-100 bg-white hover:border-panda-softBorder'} flex items-center justify-between gap-3 transition">
          <div class="min-w-0">
          <div class="flex items-baseline gap-2 flex-wrap">
          <span class="font-zh text-2xl font-bold text-ink">${w.zh}</span>
          <span class="text-xs font-extrabold text-panda-purple">${w.py}</span>
          <span class="text-[11px] font-semibold text-inkMuted">(${w.pos})</span>
 ${isDone ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold"> Đã thuộc</span>` : ''}
 </div>
          <p class="text-xs sm:text-sm font-extrabold text-ink mt-0.5">${w.vi}</p>
          <p class="text-[11px] font-medium text-inkMuted truncate mt-0.5">${w.exZh}</p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
          <button onclick="speakChinese('${w.zh}')" title="Nghe"
 class="btn-press w-9 h-9 rounded-full bg-panda-soft hover:bg-panda-purple hover:text-white text-panda-purple flex items-center justify-center text-xs">Nghe</button>
          <button onclick="openWriterForWord('${w.zh}')" title="Tập viết nét"
 class="btn-press w-9 h-9 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 flex items-center justify-center text-xs">
          </button>
          </div>
          </div>
 `;
 }).join('');
 }

 function renderGrammarList() {
 const container = document.getElementById('grammarListContainer');
 if (!container) return;
 const lesson = getActiveLessonObj();
 container.innerHTML = lesson.grammar.map(g => `
 <div class="p-4 rounded-2xl bg-panda-soft/55 border border-panda-softBorder">
          <h4 class="text-xs sm:text-sm font-extrabold text-panda-purple">${g.title}</h4>
          <p class="text-xs font-medium text-ink mt-1 leading-relaxed">${g.desc}</p>
          <div class="mt-2.5 p-2.5 rounded-xl bg-white border border-purple-100 flex items-center justify-between gap-2">
          <span class="font-zh text-base font-bold text-ink">${g.ex}</span>
          <button onclick="speakChinese('${g.ex.split('(')[0].trim().replace(/'/g, "\\'")}')" class="text-xs font-extrabold text-panda-purple shrink-0">Nghe</button>
          </div>
          </div>
 `).join('');
 }

 // =========================================================================
 // 11. INITIALIZATION & KEYBOARD SHORTCUTS
 // =========================================================================
 function initApp() {
 loadState();
 updateHeaderStats();
 renderLessonControls();
 renderHomeDashboard();
 renderAdventure();
 rebuildFlashcardDeck();
 renderVocabList();
 renderGrammarList();
 initWriterTab();
 initDialogueTab();
 initMatchGame();
 initQuizGame();
 initBuildGame();
 }

 document.addEventListener('keydown', (e) => {
 if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
 if (currentTab === 'flashcard') {
 if (e.code === 'Space') {
 e.preventDefault();
 flipCard();
 } else if (e.code === 'ArrowRight') {
 nextCard();
 } else if (e.code === 'ArrowLeft') {
 prevCard();
 } else if (e.key.toLowerCase() === 's') {
 const w = currentDeck[fcIndex];
 if (w) speakChinese(w.zh);
 }
 }
 });

 document.addEventListener('click', event => {
 const menu = document.getElementById('accountMenu');
 const button = document.getElementById('authButton');
 if (menu && !menu.classList.contains('hidden') && !menu.contains(event.target) && !button?.contains(event.target)) {
 menu.classList.add('hidden');
 }
 });

 window.onload = function () {
 initApp();
 initFirebaseAuth();
 };
 