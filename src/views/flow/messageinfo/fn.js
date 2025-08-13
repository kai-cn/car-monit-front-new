export default (_this, row) => {
    // row.flowRuid:zdyFlow 
    // row.bussType:专家申请指派: zdyflow_expert_zp 
    const fn = {
    };
    _this.bussType = row.bussType
    if (fn[row.bussType]) {
        fn[row.bussType](row)
    } else {
        _this.check(row)
    }

}