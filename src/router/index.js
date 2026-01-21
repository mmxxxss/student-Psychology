import { createRouter, createWebHashHistory } from 'vue-router'
import index from '../views'
import home from '../views/pages/home.vue'
import login from '../views/pages/login.vue'
import newsList from '@/views/pages/news/list'
import yonghuList from '@/views/pages/yonghu/list'
import yonghuDetail from '@/views/pages/yonghu/formModel'
import yonghuAdd from '@/views/pages/yonghu/formAdd'
import yonghuRegister from '@/views/pages/yonghu/register'
import yonghuCenter from '@/views/pages/yonghu/center'
import zixunshiList from '@/views/pages/zixunshi/list'
import zixunshiDetail from '@/views/pages/zixunshi/formModel'
import zixunshiAdd from '@/views/pages/zixunshi/formAdd'
import storeupList from '@/views/pages/storeup/list'
import chatMessageList from '@/views/pages/chatMessage/list'
import chatMessageDetail from '@/views/pages/chatMessage/formModel'
import chatMessageAdd from '@/views/pages/chatMessage/formAdd'
import chatFriendList from '@/views/pages/chatFriend/list'
import chatFriendDetail from '@/views/pages/chatFriend/formModel'
import chatFriendAdd from '@/views/pages/chatFriend/formAdd'
import zixunshiyuyueList from '@/views/pages/zixunshiyuyue/list'
import zixunshiyuyueDetail from '@/views/pages/zixunshiyuyue/formModel'
import zixunshiyuyueAdd from '@/views/pages/zixunshiyuyue/formAdd'
import xinlijiankangxuexiList from '@/views/pages/xinlijiankangxuexi/list'
import xinlijiankangxuexiDetail from '@/views/pages/xinlijiankangxuexi/formModel'
import xinlijiankangxuexiAdd from '@/views/pages/xinlijiankangxuexi/formAdd'
import ceshileixingList from '@/views/pages/ceshileixing/list'
import ceshileixingDetail from '@/views/pages/ceshileixing/formModel'
import ceshileixingAdd from '@/views/pages/ceshileixing/formAdd'
import xinliceshiList from '@/views/pages/xinliceshi/list'
import xinliceshiDetail from '@/views/pages/xinliceshi/formModel'
import xinliceshiAdd from '@/views/pages/xinliceshi/formAdd'
import zaixianceshiList from '@/views/pages/zaixianceshi/list'
import zaixianceshiDetail from '@/views/pages/zaixianceshi/formModel'
import zaixianceshiAdd from '@/views/pages/zaixianceshi/formAdd'
import ceshipingfenList from '@/views/pages/ceshipingfen/list'
import ceshipingfenDetail from '@/views/pages/ceshipingfen/formModel'
import ceshipingfenAdd from '@/views/pages/ceshipingfen/formAdd'
import forumList from '@/views/pages/forum/list'
import syslogList from '@/views/pages/syslog/list'
import syslogDetail from '@/views/pages/syslog/formModel'
import syslogAdd from '@/views/pages/syslog/formAdd'
import friendshipLinkList from '@/views/pages/friendshipLink/list'
import friendshipLinkDetail from '@/views/pages/friendshipLink/formModel'
import friendshipLinkAdd from '@/views/pages/friendshipLink/formAdd'
import pingjiafankuiList from '@/views/pages/pingjiafankui/list'
import pingjiafankuiDetail from '@/views/pages/pingjiafankui/formModel'
import pingjiafankuiAdd from '@/views/pages/pingjiafankui/formAdd'
import exampaperList from '@/views/pages/exam/exampaperList'
import examination from '@/views/pages/exam/examination'
import examrecordList from '@/views/pages/exam/examrecordList'
import examfailrecord from '@/views/pages/exam/examfailrecord'

const routes = [{
		path: '/',
		redirect: '/index/home'
	},
	{
		path: '/index',
		component: index,
		children: [{
			path: 'home',
			component: home
		}
		, {
			path: 'newsList',
			component: newsList
		}
		, {
			path: 'yonghuList',
			component: yonghuList
		}, {
			path: 'yonghuDetail',
			component: yonghuDetail
		}, {
			path: 'yonghuAdd',
			component: yonghuAdd
		}
		, {
			path: 'yonghuCenter',
			component: yonghuCenter
		}
		, {
			path: 'zixunshiList',
			component: zixunshiList
		}, {
			path: 'zixunshiDetail',
			component: zixunshiDetail
		}, {
			path: 'zixunshiAdd',
			component: zixunshiAdd
		}
        , {
            path: 'storeupList',
            component: storeupList
        }
		, {
			path: 'chatMessageList',
			component: chatMessageList
		}, {
			path: 'chatMessageDetail',
			component: chatMessageDetail
		}, {
			path: 'chatMessageAdd',
			component: chatMessageAdd
		}
		, {
			path: 'chatFriendList',
			component: chatFriendList
		}, {
			path: 'chatFriendDetail',
			component: chatFriendDetail
		}, {
			path: 'chatFriendAdd',
			component: chatFriendAdd
		}
		, {
			path: 'zixunshiyuyueList',
			component: zixunshiyuyueList
		}, {
			path: 'zixunshiyuyueDetail',
			component: zixunshiyuyueDetail
		}, {
			path: 'zixunshiyuyueAdd',
			component: zixunshiyuyueAdd
		}
		, {
			path: 'xinlijiankangxuexiList',
			component: xinlijiankangxuexiList
		}, {
			path: 'xinlijiankangxuexiDetail',
			component: xinlijiankangxuexiDetail
		}, {
			path: 'xinlijiankangxuexiAdd',
			component: xinlijiankangxuexiAdd
		}
		, {
			path: 'ceshileixingList',
			component: ceshileixingList
		}, {
			path: 'ceshileixingDetail',
			component: ceshileixingDetail
		}, {
			path: 'ceshileixingAdd',
			component: ceshileixingAdd
		}
		, {
			path: 'xinliceshiList',
			component: xinliceshiList
		}, {
			path: 'xinliceshiDetail',
			component: xinliceshiDetail
		}, {
			path: 'xinliceshiAdd',
			component: xinliceshiAdd
		}
		, {
			path: 'zaixianceshiList',
			component: zaixianceshiList
		}, {
			path: 'zaixianceshiDetail',
			component: zaixianceshiDetail
		}, {
			path: 'zaixianceshiAdd',
			component: zaixianceshiAdd
		}
		, {
			path: 'ceshipingfenList',
			component: ceshipingfenList
		}, {
			path: 'ceshipingfenDetail',
			component: ceshipingfenDetail
		}, {
			path: 'ceshipingfenAdd',
			component: ceshipingfenAdd
		}
		, {
			path: 'forumList',
			component: forumList
		}
		, {
			path: 'syslogList',
			component: syslogList
		}, {
			path: 'syslogDetail',
			component: syslogDetail
		}, {
			path: 'syslogAdd',
			component: syslogAdd
		}
		, {
			path: 'friendshipLinkList',
			component: friendshipLinkList
		}, {
			path: 'friendshipLinkDetail',
			component: friendshipLinkDetail
		}, {
			path: 'friendshipLinkAdd',
			component: friendshipLinkAdd
		}
		, {
			path: 'pingjiafankuiList',
			component: pingjiafankuiList
		}, {
			path: 'pingjiafankuiDetail',
			component: pingjiafankuiDetail
		}, {
			path: 'pingjiafankuiAdd',
			component: pingjiafankuiAdd
		}
		, {
			path: 'exampaperList',
			component: exampaperList
		}, {
			path: 'examrecordList',
			component: examrecordList
		}, {
			path: 'examfailrecord',
			component: examfailrecord
		}
		]
	},
	{
		path: '/login',
		component: login
	}
	,{
		path: '/yonghuRegister',
		component: yonghuRegister
	}
	, {
		path: '/examination',
		component: examination
	}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})

export default router
