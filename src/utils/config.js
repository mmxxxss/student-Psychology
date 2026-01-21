const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '心理健康学习',
					icon: '',
					child:[

						{
							name:'心理健康学习',
                            url:'/index/xinlijiankangxuexiList'

						},
					]
				},
				{
					name: '咨询师',
					icon: '',
					child:[

						{
							name:'咨询师',
                            url:'/index/zixunshiList'

						},
					]
				},
				{
					name: '心理测试',
					icon: '',
					child:[

						{
							name:'心理测试',
                            url:'/index/xinliceshiList'

						},
					]
				},
				{
					name: '考试管理',
					icon: 'icon-common9',
					child:[

						{
							name:'试卷列表',
                            url:'/index/exampaperList'

						},
					]
				},
				{
					name: '论坛交流',
					icon: 'icon-common12',
					child:[

						{
							name:'论坛交流',
                            url:'/index/forumList'

						},
					]
				},
				{
					name: '心理资讯',
					icon: '',
					child:[

						{
							name:'心理资讯',
                            url:'/index/newsList'

						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: `大学生心理健康管理系统`
        } 
    }
}
export default config
