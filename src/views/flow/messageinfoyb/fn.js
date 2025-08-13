export default (_this, row) => {
    console.log(row);
  // alert(row.bussType)
  const fn = {
      "contract": () => {},
      "contract-assign": () => {
            _this.componentKey = 'ContractIndexForm';
          _this.open = true;
          _this.title = "合同已指派-详情";
          _this.$nextTick(() => {
              _this.$refs.dialogform.init('view', row.billOid, row)
          })
      },
      "contract-edit": () => {
        _this.componentKey = 'ContractIndexForm';
        _this.open = true;
        _this.title = "合同已编辑-详情";
        _this.$nextTick(() => {
            _this.$refs.dialogform.init('view', row.billOid, row)
        })
      },

      "contract-release": () => {
        _this.componentKey = 'ContractIndexForm';
        _this.open = true;
        _this.title = "合同已提交-详情";
        _this.$nextTick(() => {
            _this.$refs.dialogform.init('view', row.billOid, row)
        })
      },

      "contract-signatory-seal": () => {
          // 待签字
          _this.componentKey = 'ContractIndexForm';
          _this.open = true;
          _this.title = "合同已签字-详情";
          _this.$nextTick(() => {
              _this.$refs.dialogform.init('view', row.billOid, row)
          })
      },
      "contract-purchaser-seal": () => {
          // 盖章
          _this.componentKey = 'ContractIndexForm';
          _this.open = true;
          _this.title = "合同已盖章-详情";
          _this.$nextTick(() => {
              _this.$refs.dialogform.init('view', row.billOid, row)
          })
      },
      "contract-supplier-seal": () => {
        // 盖章
        _this.componentKey = 'ContractIndexForm';
        _this.open = true;
        _this.title = "合同已盖章-详情";
        _this.$nextTick(() => {
            _this.$refs.dialogform.init('view', row.billOid, row)
        })
    },
      "plan": _this.check,
      "plan-add": _this.check,
      "plan-audit": _this.check,
      "plan-divide": ()=>{
          _this.componentKey = 'PlanIndexForm';
          _this.open = true;
          _this.title = "计划已分办-详情";
          _this.$nextTick(() => {
              _this.$refs.dialogform.init(row.billOid, 'view', '1', row.operationId, true)
          })
      },
      "plan-entrust": ()=>{
          _this.componentKey = 'PlanIndexForm'
          _this.open = true;
          _this.title = "计划已委托-详情";
          _this.$nextTick(() => {
              _this.$refs.dialogform.init(row.billOid, 'view', '2', row.operationId, true)
          })
      },
      "plan-receive": ()=>{
          _this.componentKey = 'PlanIndexForm'
          _this.open = true;
          _this.title = "计划已接收-详情";
          _this.$nextTick(() => {
              _this.$refs.dialogform.init(row.billOid, 'view', '3', row.operationId, true)
          })
      },
      "plan-assign": ()=>{
          _this.componentKey = 'PlanIndexForm'
          _this.open = true;
          _this.title = "计划已指派-详情";
          _this.$nextTick(() => {
              _this.$refs.dialogform.init(row.billOid, 'view', '4', row.operationId, true)
          })
      },
      "plan-project-approval": ()=>{
          _this.componentKey = 'PlanIndexForm'
          _this.open = true;
          _this.title = "计划已立项-详情";
          _this.$nextTick(() => {
              _this.$refs.dialogform.init(row.billOid, 'view', '5', row.operationId, true)
          })
      },
      "project": () => {},
      "project-audit": () => {
          // 项目审核

      },
      "project-project-approval": () => {
          // 项目立项
      },
      // "room": () => {},
      // "room-before-sign-in": () => {},
      // "room-bid-decryption": () => {},
      // "room-bid-evaluation": () => {},
      // "room-confirm-bid": () => {},
      // "room-minutes-of-meeting": () => {},
      // "room-result-confirmation": () => {},
      // "room-sing-bid": () => {},
      "winning-bid-advice-note": () => {
          // 中标通知书
      },
      "winning-bid-advice-note-add": () => {
          // 中标通知书-新增（待方案编制）
      },
      "winning-bid-advice-note-audit": () => {
          // 中标通知书-待审核
      },
      "winning-bid-advice-seal": () => {
          //中标通知书-盖章
      },
      "winning-bid-advice-release": () => {
          // 中标通知书-待发布
      },

      "winning-bid-notice": () => {
          // 结果公告
      },
      "winning-bid-notice-add": () => {
          // 结果公告-新增（待方案编制）
      },
      "winning-bid-notice-audit": () => {
          // 结果公告-待审核
      },
      "winning-bid-notice-seal": () => {
          // 结果公告-盖章
      },
      "winning-bid-notice-release": () => {
          // 结果公告-发布
      },

  };

  if (fn[row.bussType]) {
      fn[row.bussType](row)
  } else {
      _this.check(row)
  }

}