import { create } from 'zustand'
import { devtools } from 'zustand/middleware';
const useUserinfoStore = create(devtools((set) => ({
  userinfo: {},
  token: localStorage.getItem('TOKEN') || '',
  setUserinfo: (userinfo) => set({ userinfo }),
  setToken: (token) => {
    set({ token })
    localStorage.setItem('TOKEN', token)
  },
  clearToken: () => {
    set({ token: '', userinfo: {} })
    localStorage.removeItem('TOKEN')
  },
})))

export default useUserinfoStore
