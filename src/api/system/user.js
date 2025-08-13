import request from '@/utils/request'
import { praseStrEmpty } from "@/utils/ruoyi";

// 查询用户列表
export function listUser(query) {
    return request({
        url: '/system/user/list',
        method: 'get',
        params: query
    })
}

// 根据部门查询用户列表信息
export function listUserByDept(query) {
    return request({
        url: '/system/user/list/dept',
        method: 'get',
        params: query
    })
}

// 查询用户列表 - 权限
export function listUserUtil(query) {
    return request({
        url: '/system/user/listutil',
        method: 'get',
        params: query
    })
}

// 查询用户列表 - 同部门
export function listUserSameUtil(query) {
    return request({
        url: '/system/user/listSameUtil',
        method: 'get',
        params: query
    })
}


// 查询用户列表
export function listMy(query) {
    return request({
        url: '/system/user/listMy',
        method: 'get',
        params: query
    })
}

// 查询用户详细
export function getUser(userId) {
    return request({
        url: '/system/user/' + praseStrEmpty(userId),
        method: 'get'
    })
}

// 新增用户
export function addUser(data) {
    return request({
        url: '/system/user',
        method: 'post',
        data: data
    })
}

// 修改用户
export function updateUser(data) {
    return request({
        url: '/system/user',
        method: 'put',
        data: data
    })
}

// 删除用户
export function delUser(userId) {
    return request({
        url: '/system/user/' + userId,
        method: 'delete'
    })
}

// 导出用户
export function exportUser(query) {
    return request({
        url: '/system/user/export',
        method: 'get',
        params: query
    })
}

// 用户密码重置
export function resetUserPwd(userId, password) {
    const data = {
        userId,
        password
    }
    return request({
        url: '/system/user/resetPwd',
        method: 'put',
        data: data
    })
}

// 用户状态修改
export function changeUserStatus(userId, status) {
    const data = {
        userId,
        status
    }
    return request({
        url: '/system/user/changeStatus',
        method: 'put',
        data: data
    })
}

// 查询用户个人信息
export function getUserProfile() {
    return request({
        url: '/system/user/profile',
        method: 'get'
    })
}

// 修改用户个人信息
export function updateUserProfile(data) {
    return request({
        url: '/system/user/profile',
        method: 'put',
        data: data
    })
}

// 用户密码重置
export function updateUserPwd(oldPassword, newPassword) {
    const data = {
        oldPassword,
        newPassword
    }
    return request({
        url: '/system/user/profile/updatePwd',
        method: 'put',
        params: data
    })
}

// 用户头像上传
export function uploadAvatar(data) {
    return request({
        url: '/system/user/profile/avatar',
        method: 'post',
        data: data
    })
}

// 下载用户导入模板
export function importTemplate() {
    return request({
        url: '/system/user/importTemplate',
        method: 'get'
    })
}


// 绑定UKY
export function bindUky(data) {
    return request({
        url: '/system/user/bindUky',
        method: 'put',
        data: data
    })
}

// 查询角色查询用户
export function getroleUser(roleCode) {
    return request({
        url: '/system/user/getroleUser/' + roleCode,
        method: 'get'
    })
}

// 查询当前用户信息
export function selectCurrentUser() {
    return request({
        url: '/system/user/currentUser',
        method: 'get'
    })
}

// 查询用户列表
export function selectAllUserDict(query) {
    return request({
        url: '/system/user/selectAllUserDict',
        method: 'get',
        params: query
    })
}