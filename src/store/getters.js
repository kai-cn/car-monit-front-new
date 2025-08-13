const getters = {
    sidebar: state => state.app.sidebar,
    size: state => state.app.size,
    device: state => state.app.device,
    visitedViews: state => state.tagsView.visitedViews,
    cachedViews: state => state.tagsView.cachedViews,
    token: state => state.user.token,
    avatar: state => state.user.avatar,
    name: state => state.user.name,
    nickName: state => state.user.nickName,
    loginUser: state => state.user.loginUser,
    introduction: state => state.user.introduction,
    roles: state => state.user.roles,
    dept: state => state.user.dept,
    permissions: state => state.user.permissions,
    permission_routes: state => state.permission.routes,
    topbarRouters: state => state.permission.topbarRouters,
    defaultRoutes: state => state.permission.defaultRoutes,
    sidebarRouters: state => state.permission.sidebarRouters,
    pagePermission: state => state.permission.pagePermission,
    pagePermissionObject: state => {
        if (state.permission.pagePermission.length < 1) return {}
        let arr = state.permission.pagePermission
        let c = {}
        for (let i = 0; i < arr.length; i++) {
            c[arr[i].processKey] = {
                children: arr[i].childrenProcess
            }
        }
        return c
    },
    pagePermissionRoomObjet: state => {
        let arr = state.permission.pagePermission
        let c = {}
        for (let i = 0; i < arr.length; i++) {
            if (arr[i].processKey === 'room') {
                let d = {}
                for (let j = 0; j < arr[i].childrenProcess.length; j++) {
                    d[arr[i].childrenProcess[j].processKey] = arr[i].childrenProcess[j].childrenProcess.map(item => {
                        return {
                            processKey: item.processKey,
                            processName: item.processName,
                            childrenProcess: item.childrenProcess
                        }
                    })
                }
                c[arr[i].processKey] = d
            }
        }
        return c
    },
    process: state => state.process
};

function recurrenceKey(arr) {
    let obj = {}
    if (arr.length < 1) {
        return obj
    }

    for (let i = 0; i < arr.length; i++) {
        obj[arr[i].processKey] = {
            children: recurrenceKey()
        }

    }
    return obj
}
export default getters
