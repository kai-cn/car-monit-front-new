import {
    login,
    logout,
    getInfo,
    selectDeliveryTimeAbnormal
} from '@/api/login'
import {
    getToken,
    setToken,
    getSessionId,
    setSessionId,
    removeToken,
    removeSessionId
} from '@/utils/auth'

const user = {
    state: {
        token: getToken(),
        sessionId: getSessionId(),
        name: '',
        nickName: '',
        loginUser: '',
        dept: {},
        avatar: '',
        roles: [],
        permissions: [],
        pjFlag: 0, // 默认密码为0 正常 1 首次 3 超过90天
        overdue: false,
        hmdFlag: false,
        deliveryTimeAbnormal: null,// 获取当前登陆客户到货时间异常提醒
    },

    mutations: {
        SET_TOKEN: (state, token) => {
            state.token = token
        },
        SET_SESSION_ID: (state, sessionId) => {
            state.sessionId = sessionId
        },
        SET_NAME: (state, name) => {
            state.name = name
        },
        SET_NICK_NAME: (state, name) => {
            state.nickName = name
        },
        SET_LOGIN_USER: (state, name) => {
            state.loginUser = {
                ...name
            }
        },
        SYS_DEPT: (state, name) => {
            state.dept = {
                ...name
            }
        },
        SET_AVATAR: (state, avatar) => {
            state.avatar = avatar
        },
        SET_ROLES: (state, roles) => {
            state.roles = roles
        },
        SET_PERMISSIONS: (state, permissions) => {
            state.permissions = permissions
        },
        // 设置 密码时效状态 0 正常 1 首次 3 超过90天
        SET_PJ_FLAG: (state, pjFlag) => {
            state.pjFlag = pjFlag
        },
        /**
         * 
         * 
         * 用户代理证是或者CA认证否过期
         * @param {Boolean} overdue
         *  */
        SET_OVERDUE(state, overdue) {
            state.overdue = overdue
        },
        /**
         * 是否被加入了黑名单
         * true 是 false 否
         * @param {*} state 
         * @param {Boolean} hmdFlag 黑名单标识
         */
        SET_HMD_FLAG(state, hmdFlag) {
            state.hmdFlag = hmdFlag
        },
        SET_DELIVERY(state, flag) {
            state.deliveryTimeAbnormal = flag
        },
    },

    actions: {
        // 登录
        Login({
            commit
        }, userInfo) {
            const username = userInfo.username.trim()
            const password = userInfo.password;
            const code = userInfo.code;
            const uuid = userInfo.uuid;
            return new Promise((resolve, reject) => {
                login(username, password, code, uuid).then(res => {
                    setToken(res.token);
                    commit('SET_TOKEN', res.token);

                    resolve()
                }).catch(error => {
                    reject(error)
                })
            })
        },
        // 获取发货 异常信息
        getDelivery({ commit }){
            selectDeliveryTimeAbnormal().then(res => {
                if(res.noticeId){
                    commit('SET_DELIVERY', res);
                }
            })
        },
        setDelivery({
            commit
          }, data) {
            commit('SET_DELIVERY', data)
          },

        // 获取用户信息
        GetInfo({
            commit,
            state
        }) {
            return new Promise((resolve, reject) => {
                getInfo().then(res => {
                    if (res.code === 200) {
                        const user = res.user;
                        const dept = res.dept;
                        const avatar = user.avatar == "" ? require("@/assets/images/profile.jpg") : process.env.VUE_APP_BASE_API + user.avatar;
                        if (res.roles && res.roles.length > 0) { // 验证返回的roles是否是一个非空数组
                            commit('SET_ROLES', res.roles);
                            commit('SET_PERMISSIONS', res.permissions)
                        } else {
                            commit('SET_ROLES', ['ROLE_DEFAULT'])
                        }
                        setSessionId(res.sessionId);
                        commit('SET_SESSION_ID', res.sessionId);
                        commit('SET_NAME', user.userName);
                        commit('SET_NICK_NAME', user.nickName);
                        commit('SET_LOGIN_USER', user);
                        commit('SYS_DEPT', dept);
                        commit('SET_AVATAR', avatar);
                        commit('SET_PJ_FLAG', res.pjFlag)
                        commit('SET_HMD_FLAG', res.hmdFlag)
                        commit('SET_OVERDUE', res.overdue)

                        resolve(res)
                    }
                }).catch(error => {
                    reject(error)
                })
            })
        },

        // 退出系统
        LogOut({
            commit,
            state
        }) {
            return new Promise((resolve, reject) => {
                logout(state.token).then(() => {
                    commit('SET_TOKEN', '');
                    commit('SET_ROLES', []);
                    commit('SET_PERMISSIONS', []);
                    removeToken();
                    removeSessionId();
                    resolve()
                }).catch(error => {
                    reject(error)
                })
            })
        },

        // 前端 登出
        FedLogOut({
            commit
        }) {
            return new Promise(resolve => {
                commit('SET_TOKEN', '');
                removeToken();
                removeSessionId();
                resolve()
            })
        }
    }
}

export default user