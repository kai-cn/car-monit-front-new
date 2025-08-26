import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

/* Layout */
import Layout from '@/layout'
import ParentView from '@/components/ParentView';

/**
 * Note: 路由配置项
 *
 * hidden: true                   // 当设置 true 的时候该路由不会再侧边栏出现 如401，login等页面，或者如一些编辑页面/edit/1
 * alwaysShow: true               // 当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式--如组件页面
 *                                // 只有一个时，会将那个子路由当做根路由显示在侧边栏--如引导页面
 *                                // 若你想不管路由下面的 children 声明的个数都显示你的根路由
 *                                // 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，一直显示根路由
 * redirect: noRedirect           // 当设置 noRedirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'             // 设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * meta : {
    noCache: true                // 如果设置为true，则不会被 <keep-alive> 缓存(默认 false)
    title: 'title'               // 设置该路由在侧边栏和面包屑中展示的名字
    icon: 'svg-name'             // 设置该路由的图标，对应路径src/assets/icons/svg
    breadcrumb: false            // 如果设置为false，则不会在breadcrumb面包屑中显示
    affix:boolean                // 是否永久保留标签
  }
 */

// 公共路由
export const constantRoutes = [{
        path: '/redirect',
        component: Layout,
        hidden: true,
        children: [{
            path: '/redirect/:path(.*)',
            component: () =>
                import ( /*webpackChunkName:"redirect"*/ '@/views/redirect')
        }]
    },
    {
        path: '/login',
        component: () =>
            import ( /*webpackChunkName:"login"*/ '@/views/login/login'),
        hidden: true,
        meta: {

        }
    },
    {
        path: '/bigScreen',
        component: () =>
            import ( '@/views/bigScreen/index'),
        hidden: true
    },
    {
        path: '/changePwd',
        component: () =>
            import ( /*webpackChunkName:"changePwd"*/ '@/views/system/user/profile/changePwd'),
        hidden: true
    },
     
    {
        path: '/forgetpwd',
        component: () =>
            import ( /*webpackChunkName:"forgetpwd"*/ '@/views/login/forgetPwd'),
        hidden: true
    },
    {
        path: '/register',
        component: () =>
            import ( /*webpackChunkName:"register"*/ '@/views/login/register'),
        hidden: true
    },
    {
        path: '/404',
        component: () =>
            import ( /*webpackChunkName:"404"*/ '@/views/error/404'),
        hidden: true
    },
    {
        path: '/401',
        component: () =>
            import ( /*webpackChunkName:"401"*/ '@/views/error/401'),
        hidden: true
    }, {
        path: '',
        component: Layout,
        redirect: 'index',
        children: [{
            path: 'index',
            component: () =>
                import ( /*webpackChunkName:"index"*/ '@/views/home/index'),
            name: '首页',
            meta: {
                title: '首页',
                icon: 'shouye',
                noCache: true,
                affix: true
            }
        }]
    },
    {
        path: '/user',
        component: Layout,
        hidden: true,
        redirect: 'noredirect',
        children: [{
            path: 'profile',
            component: () =>
                import ( /*webpackChunkName:"user"*/ '@/views/system/user/profile/index'),
            name: 'Profile',
            meta: {
                title: '个人中心',
                icon: 'user'
            }
        }]
    },
    {
        path: '/dict',
        component: Layout,
        hidden: true,
        children: [{
            path: 'type/data/:dictId(\\d+)',
            component: () =>
                import ( /*webpackChunkName:"dict"*/ '@/views/system/dict/data'),
            name: 'Data',
            meta: {
                title: '字典数据',
                icon: ''
            }
        }]
    },
    {
        path: '/job',
        component: Layout,
        hidden: true,
        children: [{
            path: 'log',
            component: () =>
                import ( /*webpackChunkName:"job"*/ '@/views/monitor/job/log'),
            name: 'JobLog',
            meta: {
                title: '调度日志'
            }
        }]
    },
    {
        path: '/gen',
        component: Layout,
        hidden: true,
        children: [{
            path: 'edit/:tableId(\\d+)',
            component: () =>
                import ( /*webpackChunkName:"gen"*/ '@/views/tool/gen/editTable'),
            name: 'GenEdit',
            meta: {
                title: '修改生成配置'
            }
        }]
    },
    
]

export default new Router({
    mode: 'history', // 去掉url中的#
    scrollBehavior: () => ({
        y: 0
    }),
    routes: constantRoutes
})