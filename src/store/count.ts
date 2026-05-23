import {defineStore} from 'pinia'// 定义一个新的 store，名字为 'count'

 export const useCountStore = defineStore('count', {
    // 定义状态
    state: () => {
        return {  
            count: 0
          }
    }
    }
    )
  