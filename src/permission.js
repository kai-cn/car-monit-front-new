import router from './router'
import store from './store'
import {
    Message
} from 'element-ui'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import {
    getToken
} from '@/utils/auth'

NProgress.configure({
    showSpinner: false
})

const shopList = ['/shop', '/goodsDetails', '/order', '/resultStore', '/resultGoods', '/orderDetails']
const whiteList = ['/login', '/auth-redirect', '/bind', '/register', '/forgetpwd','/plugin','/home'].concat(shopList)

router.beforeEach((to, from, next) => {
    NProgress.start()
    if (getToken()) {
        /* has token*/
        if (to.path === '/login') {
            next(false)
            NProgress.done()
        } else {
            if (store.getters.roles.length === 0) {
                // 判断当前用户是否已拉取完user_info信息
                store.dispatch('GetInfo').then((res) => {

                   /*  if (store.state.user.pjFlag > 0) {
                        next({
                            path: `/changePwd`
                        })
                        return false
                    } */



                    store.dispatch('GenerateRoutes').then(accessRoutes => {
                        // 根据roles权限生成可访问的路由表
                        router.addRoutes(accessRoutes) // 动态添加可访问路由表
                            // 上面已经拼接了路由

                        if (!store.state.user.overdue && to.path === '/supplierExpired/rz') {
                            next({
                                path: `/`
                            })
                            return false
                        }
                        // 如果有了信息 就不能让他进独立的修改密码页面
                        if (to.path === "/changePwd") {
                            next({
                                path: '/',
                                replace: true
                            })
                            return false
                        }
                        next({
                          ...to,
                          replace: true
                        }) // hack方法 确保addRoutes已完成

                    })
                }).catch(err => {
                    store.dispatch('LogOut').then(() => {
                        Message.error(err)
                        next({
                            path: '/'
                        })
                    })
                })
            } else {
              next();
            }
        }
    } else {
        // 没有token
        if (whiteList.indexOf(to.path) !== -1) {
            // 在免登录白名单，直接进入
            next()
        } else {
            next(`/login?redirect=${to.fullPath}`) // 否则全部重定向到登录页
            NProgress.done()
        }
    }
})

router.afterEach(() => {
    NProgress.done()
})
