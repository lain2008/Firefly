import type { BackgroundWallpaperConfig } from "@/types/backgroundWallpaper";

export const backgroundWallpaper: BackgroundWallpaperConfig = {
	// 壁纸模式："banner" 横幅壁纸，"fullscreen" 全屏壁纸，"overlay" 覆盖透明，"none" 纯色背景无壁纸
	mode: "fullscreen",
	// 是否启用背景视频播放，配置后将在导航栏显示视频播放按钮
	playerEnable: false,
	/**
	 * 背景图片配置
	 * 图片路径支持三种格式：
	 * 1. public 目录（以 "/" 开头，不优化）："/assets/images/banner.avif"
	 * 2. src 目录（不以 "/" 开头，自动优化但会增加构建时间，推荐）："assets/images/banner.avif"
	 * 3. 远程 URL："https://example.com/banner.jpg"
	 * 注意：远程URL和public目录的图片不会被优化，请确保图片体积足够小以免影响加载速度
	 *
	 * 建议不要替换d1-d6，m1-m6这些默认示例图片，但你可以删除掉节省空间
	 * 因为以后可能会更换示例图片，导致你自定义的图片被覆盖
	 * 所以建议使用自己的图片的时候命名为其他名称，不要使用d1-d6，m1-m6这些名称
	 *
	 * 如果只使用一张图片或者使用随机图API，推荐直接使用字符串格式：
	 * desktop: "https://t.alcy.cc/pc",   // 随机图API
	 * desktop: "assets/images/DesktopWallpaper/d1.avif", // 单张图片
	 *
	 * mobile: "https://t.alcy.cc/mp", // 随机图API
	 * mobile: "assets/images/MobileWallpaper/m1.avif", // 单张图片
	 *
	 * 支持配置多张图片（数组），每次刷新页面随机显示一张：
	 * desktop: [
	 * "assets/images/DesktopWallpaper/d1.avif",
	 * "assets/images/DesktopWallpaper/d2.avif",
	 * ],
	 *
	 * mobile:[
	 *   "assets/images/MobileWallpaper/m1.avif",
	 *   "assets/images/MobileWallpaper/m2.avif",
	 * ],
	 */
	src: {
		// 桌面背景图片（支持单张或多张随机）
		// desktop: "assets/images/DesktopWallpaper/d1.avif",
		desktop: "assets/images/zhongnanhai.jpg",
		// 移动背景图片（支持单张或多张随机）
		// mobile: "assets/images/MobileWallpaper/m1.avif",
		mobile: "assets/images/zhongnanhai.jpg",
		// 背景视频播放地址
		// 支持单个视频路径（字符串）或多个视频循环（数组，参考上面壁纸配置）
		// 支持远程视频URL，本地视频请放在 public/assets/videos/ 目录下
		// playerUrl: "/assets/videos/firefly.mp4",
		playerUrl: "https://bed.twoleaf.cn/file/1785658612716_firefly.mp4",
	},
	// 横幅壁纸和全屏壁纸共享配置
	common: {
		// 壁纸遮罩暗度，让横幅文字显示更清晰，0-1之间，值越大越暗
		dimOpacity: 0.2,
		// 多视频播放模式："order" 顺序循环，"random" 随机切换（仅当 playerUrl 为数组时生效）
		playerMode: "random",
		// 主页横幅文字
		homeText: {
			// 是否启用主页横幅文字
			enable: true,
			// 主页横幅主标题
			title: "为人民服务",
			// 主页横幅主标题字体大小
			titleSize: "4.5rem",
			// 主页横幅副标题
			subtitle: [
				"哲学的任务不只是解释世界，更重要的是改变世界。——马克思",
				"理论一经掌握群众，也会变成物质力量。——马克思",
				"人的本质在其现实性上是一切社会关系的总和。——马克思",
				"批判的武器当然不能代替武器的批判。——马克思",
				"无产者在这个革命中失去的只是锁链。——马克思",
				"全世界无产者，联合起来！——马克思、恩格斯",
				"资本是死劳动，只有活劳动才能创造新价值。——马克思",
				"时间是人类发展的空间。——马克思",
				"自由不在于幻想中摆脱自然规律而独立。——恩格斯",
				"劳动创造了人本身。——恩格斯",
				"社会一旦有技术上的需要，这种需要就会比十所大学更能推动科学前进。——恩格斯",
				"生产力的发展是社会变革的最终根源。——恩格斯",
				"真理越少抽象，越接近具体。——列宁",
				"没有革命的理论，就不会有革命的运动。——列宁",
				"实践高于理论的认识，因为它有直接现实性。——列宁",
				"马克思主义的活的灵魂，就是具体地分析具体情况。——列宁",
				"实事求是。——毛泽东",
				"为人民服务。——毛泽东",
				"没有调查，就没有发言权。——毛泽东",
				"星星之火，可以燎原。——毛泽东",
				"一切反动派都是纸老虎。——毛泽东",
				"枪杆子里面出政权。——毛泽东",
				"虚心使人进步，骄傲使人落后。——毛泽东",
				"世上无难事，只要肯登攀。——毛泽东",
				"下定决心，不怕牺牲，排除万难，去争取胜利。——毛泽东",
				"发展才是硬道理。——邓小平",
				"实践是检验真理的唯一标准。——邓小平",
				"不管黑猫白猫，捉住老鼠就是好猫。——邓小平",
				"改革开放是决定当代中国命运的关键一招。——邓小平",
				"贫穷不是社会主义。——邓小平",
				"科学技术是第一生产力。——邓小平",
				"一国两制，和平统一。——邓小平",
				"江山就是人民，人民就是江山。——习近平",
				"人民对美好生活的向往，就是我们的奋斗目标。——习近平",
				"幸福都是奋斗出来的。——习近平",
				"绿水青山就是金山银山。——习近平",
				"不忘初心，牢记使命。——习近平",
				"中国特色社会主义道路是实现中华民族伟大复兴的唯一正确道路。——习近平",
				"国家富强、民族振兴、人民幸福。——习近平",
				"空谈误国，实干兴邦。——习近平",
				"打铁必须自身硬。——习近平",
				"为中华之崛起而读书。——周恩来",
				"鞠躬尽瘁，死而后已。——周恩来",
				"为人民服务，永远做人民的公仆。——周恩来",
				"星星之火，可以燎原——信念不灭，薪火相传。——毛泽东",
				"群众是真正的英雄，而我们自己则往往是幼稚可笑的。——毛泽东",
				"政策和策略是党的生命。——毛泽东",
				"从群众中来，到群众中去。——毛泽东",
				"没有人民的军队，便没有人民的一切。——毛泽东",
				"实事求是，是马克思主义的精髓。——邓小平",
				"稳定和团结压倒一切。——邓小平",
				"让一部分人先富起来，最终实现共同富裕。——邓小平",
			],
			// 主页横幅副标题字体大小
			subtitleSize: "1.15rem",
			typewriter: {
				// 是否启用打字机效果
				// 打字机开启 → 循环显示所有副标题
				// 打字机关闭 → 每次刷新随机显示一条副标题
				enable: true,
				// 打字速度（毫秒）
				speed: 32,
				// 删除速度（毫秒）
				deleteSpeed: 14,
				// 完全显示后的暂停时间（毫秒）
				pauseTime: 1800,
			},
			// 是否显示标题下方的链接图标
			linksEnable: false,
			// 首页横幅标题下方的链接图标（可选，支持 showName 显示文字）
			// 图标支持 Iconify 格式：fa7-brands:github、fa7-solid:envelope、mdi:rss 等
			links: [
				{
					name: "GitHub",
					icon: "fa7-brands:github",
					url: "https://github.com/CuteLeaf/Firefly",
					showName: true,
				},
				{
					name: "Email",
					icon: "fa7-solid:envelope",
					url: "mailto:xiaye@msn.com",
				},
				{
					name: "Sponsor",
					icon: "material-symbols:favorite",
					url: "https://blog.cuteleaf.cn/sponsor/",
				},
				{
					name: "RSS",
					icon: "fa7-solid:rss",
					url: "/rss/",
				},
			],
		},
		// 壁纸轮播配置，横幅壁纸和全屏壁纸共享，仅在配置多张图片时生效
		carousel: {
			// 是否启用壁纸轮播；关闭时保持每次刷新随机显示一张
			enable: false,
			// 轮播切换间隔（毫秒）
			interval: 5000,
			// 过渡效果: 'fade' 渐变 | 'zoom' 缩放 | 'slide' 滑动 | 'kenburns' 旋转木马
			transitionEffect: "zoom",
		},
		// 水波纹动画效果配置，开启会影响页面性能，增加内存占用，请根据自己的喜好开启
		waves: {
			enable: {
				// 桌面端是否启用水波纹动画效果
				desktop: true,
				// 移动端是否启用水波纹动画效果
				mobile: true,
			},
		},
		// 渐变过渡效果配置，当水波纹关闭时自动启用，提供壁纸底部到背景色的平滑过渡
		gradient: {
			enable: {
				// 桌面端是否启用渐变过渡
				desktop: true,
				// 移动端是否启用渐变过渡
				mobile: true,
			},
			// 渐变高度
			height: "10%",
		},
	},
	// Banner模式特有配置
	banner: {
		// 图片位置
		// 支持所有CSS object-position值，如: 'top', 'center', 'bottom', 'left top', 'right bottom', '25% 75%', '10px 20px'..
		// 如果不知道怎么配置百分百之类的配置，推荐直接使用：'center'居中，'top'顶部居中，'bottom' 底部居中，'left'左侧居中，'right'右侧居中
		position: "0% 20%",
		// 文章横幅信息："description" 显示描述，"meta" 显示日期、字数和阅读时长
		postInfo: {
			mode: "description",
		},
		// 导航栏配置
		navbar: {
			// 导航栏透明模式："semi" 半透明，"semifull" 动态透明，"none" 纯色不透明
			transparentMode: "semi",
			// 毛玻璃模糊度，0 即关闭导航栏的毛玻璃
			// 注意：导航栏子菜单与浮动面板始终保留毛玻璃，模糊度跟随此项但有最小值
			blur: 12,
		},
	},
	// 覆盖透明覆盖模式特有配置
	overlay: {
		// 层级，确保壁纸在背景层
		zIndex: -1,
		// 壁纸透明度
		opacity: 0.8,
		// 背景模糊度
		blur: 10,
		// 卡片透明度，0-1之间，值越小越透明
		cardOpacity: 0.6,
	},
	// 全屏壁纸模式特有配置
	// 壁纸模糊度(blur)、卡片透明度(cardOpacity)、层级(zIndex) 复用上方 overlay 模式的配置；
	// 背景透明度(opacity)不适用（全屏壁纸不透明）；导航栏透明模式由 fullscreen.navbar.transparentMode 控制，脱离 banner 的 navbar 配置
	fullscreen: {
		// 布局模式："classic" 经典文档流全屏壁纸，"hero" 固定全屏首屏壁纸
		layout: "classic",
		// 图片位置
		position: "center",
		// 全屏壁纸模式的导航栏配置
		navbar: {
			// 导航栏透明模式："semi" 半透明，"semifull" 动态透明（仅首页顶部透明、下滑玻璃化；非首页均跟卡片半透明）
			transparentMode: "semifull",
			// 导航栏毛玻璃模糊度，0 即关闭（玻璃态生效）
			blur: 12,
		},
		// 首页下滑时壁纸模糊渐变开关（从 0 渐变为 overlay.blur 的最大模糊）
		// 关闭后该设备上全屏壁纸保持清晰（首页与非首页都不模糊），设置面板的模糊度滑块也会隐藏
		blurRamp: {
			enable: {
				// 桌面端是否启用模糊渐变
				desktop: true,
				// 移动端是否启用模糊渐变
				mobile: true,
			},
		},
	},
};
