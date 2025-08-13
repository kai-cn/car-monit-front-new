import Cookies from 'js-cookie'

const TokenKey = 'xmgl-zbgl-token'
const SessionKey = 'xmgl-zbgl-session'
export function getToken() {
    return Cookies.get(TokenKey)
}

export function setToken(token) {
    return Cookies.set(TokenKey, token)
}

export function removeToken() {
    return Cookies.remove(TokenKey)
}

export function getSessionId() {
    return Cookies.get(SessionKey)
}
export function setSessionId(sessionid) {
    return Cookies.set(SessionKey, sessionid)
}
export function removeSessionId() {
    return Cookies.remove(SessionKey)
}