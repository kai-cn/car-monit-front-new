
const process = {
  state:{
    planProcessKey:'plan-divide',// 计划-状态key
    contractProcessKey:'contract-assign',// 合同-状态key
  },
  mutations:{
    // 设置计划待办当前选择项
    SET_PLAN_KEY: (state, key) => {
        state.planProcessKey = key
    },
    // 设置合同待办当前选择项
    SET_CONTRACT_KEY: (state, key) => {
      state.contractProcessKey = key
  },
  },
  actions:{
    // 计划
    setPlanKey({
      commit
    }, data) {
      commit('SET_PLAN_KEY', data)
    },
    // 合同
    setContractKey({
      commit
    }, data) {
      commit('SET_CONTRACT_KEY', data)
    },
  }

}

export default process