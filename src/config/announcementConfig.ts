import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "",

	// 公告内容
	content: "站长为共青团员，全日制高校在读，自认为是坚定的马克思主义学生。一腔热忱要建设家乡，忠于党和国家。正在学公基和职测，目标省考。会在这个站点发布一些学习笔记和时政感悟，欢迎关注。",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "了解更多",
		// 链接 URL
		url: "/about/",
		// 内部链接
		external: false,
	},
};
