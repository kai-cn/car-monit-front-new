
<template>
    <div class="charge">
        <el-form :inline="true" :model="formInline" ref="formInline" class="demo-form-inline">
            <el-form-item label="交易类型：">
                <el-select v-model="formInline.region" popper-class="select-popper" placeholder="活动区域">
                    <el-option label="区域一" value="shanghai"></el-option>
                    <el-option label="区域二" value="beijing"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="通行时间：">
                <el-date-picker
                    v-model="formInline.tiem"
                    popper-class="select-popper"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期">
                </el-date-picker>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="onSubmit">查询</el-button>
                <el-button @click="resetForm('formInline')">重置</el-button>
            </el-form-item>
        </el-form>
        <div class="charge_num">
            <div class="charge_num_bj"></div>
            <div class="charge_num_pos">
                <div class="charge_num_item">
                    <span class="charge_num_item_text">累计经过收费站：</span>
                    <span class="charge_num_item_num">6</span>
                </div>
                <div class="charge_num_item">
                    <span class="charge_num_item_text">累计收费金额：</span>
                    <span class="charge_num_item_num">￥15,963.20</span>
                </div>
            </div>
        </div>
        <div class="charge_listNav">
            <div class="charge_listNav_item" style="width: 36px;">序号</div>
            <div class="charge_listNav_item" style="flex: 1;">车牌号</div>
            <div class="charge_listNav_item" style="flex: 1.5;">车型</div>
            <div class="charge_listNav_item" style="flex: 1.2;">入站口</div>
            <div class="charge_listNav_item" style="flex: 2;">入口时间</div>
            <div class="charge_listNav_item" style="flex: 1.2;">出站口</div>
            <div class="charge_listNav_item" style="flex: 2;">出站时间</div>
            <div class="charge_listNav_item" style="width: 54px;">交易类型</div>
            <div class="charge_listNav_item" style="width: 54px;">交易金额</div>
        </div>
        <div class="charge_listCenter" v-for="item in chargeList">
            <div class="charge_listCenter_bj" :class="item.id%2===1?'charge_listCenter_bj_odd':'charge_listCenter_bj_even'"></div>
            <div class="charge_listCenter_pos">
                <div class="charge_listCenter_item" style="width: 36px;">{{ item.id }}</div>
                <div class="charge_listCenter_item" style="flex: 1;">{{ item.hao }}</div>
                <div class="charge_listCenter_item" style="flex: 1.5;">{{ item.xing }}</div>
                <div class="charge_listCenter_item" style="flex: 1.2;">{{ item.ru }}</div>
                <div class="charge_listCenter_item" style="flex: 2;">{{ item.rutime }}</div>
                <div class="charge_listCenter_item" style="flex: 1.2;">{{ item.chu }}</div>
                <div class="charge_listCenter_item" style="flex: 2;">{{ item.chutime }}</div>
                <div class="charge_listCenter_item" style="width: 54px;">{{ item.type }}</div>
                <div class="charge_listCenter_item" style="width: 54px;">{{ item.qian }}</div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'charge',
    components: {},
    props: {},
    data() {
        return {
            formInline: {
                tiem: '',
                region: ''
            },
            chargeList:[
                {id:1,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
                {id:2,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
                {id:3,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
                {id:4,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
                {id:5,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
                {id:6,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
                {id:7,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
                {id:8,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
                {id:9,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
                {id:10,hao:'赣A12345',xing:'六型专项作业车',ru:'南昌南收费站',rutime:'2025-04-1612:36:02',chu:'南昌北收费站',chutime:'2025-04-1612:36:02',type:'逃费补缴',qian:'154.36'},
            ]
        }
    },
    computed: {},
    created() { },
    methods: {
        onSubmit() {
            console.log('submit!');
        },
        resetForm(formName) {
            this.$refs[formName].resetFields();
        }
    }
}
</script>
<style lang="scss">
    .select-popper {
        .el-month-table td.disabled .cell {
            background-color: #083856;
            color: #666
        }

        .el-month-table td .cell {
            color: #fff;
        }
        .el-date-table td.in-range div{
            background: #1a8ea9;
        }
        &.el-picker-panel {
            background-color: #083856;
            color: #fff;
            border-color: #1a8ea9;
        }

        &.el-popper .popper__arrow::after {
            border-bottom-color: #1a8ea9;
        }

        &.el-cascader__dropdown {
            border-color: #1a8ea9;
        }

        .el-cascader-node:not(.is-disabled):focus,
        .el-cascader-node:not(.is-disabled):hover {
            background: #1a8ea9
        }

        .el-cascader-node__label {
            color: #fff;
        }

        .el-date-picker__header {
            span {
                color: #fff;
            }

            button {
                color: #fff;
            }
        }

        .el-date-table th {
            color: #fff;
        }

        .el-date-table td.next-month,
        .el-date-table td.prev-month {
            color: #999;
        }

        &.el-select-dropdown {
            border-color: #1a8ea9;
        }

        .el-scrollbar__wrap {
            background-color: #083856;
            color: #fff;
            border-color: #1a8ea9;
        }

        .el-select-dropdown__item {
            color: #fff;

            &.selected {}

            &.hover {
                background-color: #235f85;
            }
        }

        .el-cascader-node {
            &:hover {
                background-color: #235f85;
            }
        }
    }
    .charge{
        .el-form-item{
            margin-bottom: 12px;
        }
        .el-form-item__label{
            padding: 0;
            font-size: 12px;
            color: #fff;
        }
        .el-input{
            padding: 0;
            color: #fff;
            font-size: 12px;
        }
        .el-form-item__content{
            font-size: 12px;
        }
        
        .el-input__icon{
            line-height: 20px;
        }
        .el-date-editor--daterange.el-input__inner{
            width: 230px;
            background-color: rgba(255,255,255,0.2);
            height: 24px;
            line-height: 24px;
            font-size: 12px;
            border: none;
        }
        .el-form-item__content{
            height: 24px;
            line-height: 24px;
        }
        .el-form-item__label{
            height: 24px;
            line-height: 24px;
        }
        .el-range-editor .el-range-input{
            padding: 0;
            font-size: 12px;
            height: 24px;
            line-height: 24px;
            color: #fff;
            background: none;
        }
        .el-input--suffix .el-input__inner{
            padding: 0;
            padding-left: 10px;
            height: 24px;
            color: #fff;
            line-height: 24px;
            background-color: rgba(255,255,255,0.2);
            font-size: 12px;
            border: none;
        }
        .el-date-editor .el-range-separator{
            line-height: 20px;
            color: #fff;
            font-size: 12px;
        }
        .el-button{
            padding: 6px 16px;
            font-size: 12px;
        }
    }
    
</style>
<style scoped lang="scss">
    .charge{
        margin: 0 40px;
        padding-top: 10px;
        .charge_num{
           
            height: 32px;
            
            position: relative;
            .charge_num_bj{
                width: 100%;
                height: 100%;
                background: #21B9D6;
                opacity: 0.1;
            }
            .charge_num_pos{
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                border-radius: 2px;
                padding-left: 15px;
                box-sizing: border-box;
                display: flex;
                flex-direction: row;
                align-items: center;
                z-index: 99;
                .charge_num_item{
                    display: flex;
                    flex-direction: row;
                    align-items: center;
                    margin-right: 50px;
                    .charge_num_item_text{
                        font-family: Microsoft YaHei;
                        font-weight: 400;
                        font-size: 12px;
                        color: #FFFFFF;
                    }
                    .charge_num_item_num{
                        font-family: YouSheBiaoTiHei;
                        font-weight: 400;
                        font-size: 20px;
                        color: #FF5C2A;
                    }
                }
            }
        }
        .charge_listNav{
            display: flex;
            flex-direction: row;
            align-items: center;
            height: 26px;
            background-color: #073654;
            margin-bottom: 3px;
            margin-top: 10px;
            .charge_listNav_item{
                font-family: Microsoft YaHei;
                font-weight: 400;
                text-align: center;
                line-height: 26px;
                font-size: 12px;
                color: #21B9D6;
            }
        }
        .charge_listCenter{
            
            height: 28px;
            position: relative;
            .charge_listCenter_bj{
                height: 100%;
                width: 100%;
            }
            
            .charge_listCenter_pos{
                position: absolute;
                top: 0;
                left: 0;
                height: 100%;
                width: 100%;
                display: flex;
                flex-direction: row;
                align-items: center;
                .charge_listCenter_item{
                    font-family: Microsoft YaHei;
                    font-weight: 400;
                    text-align: center;
                    line-height: 28px;
                    font-size: 12px;
                    color: #ccc;
                }
            }
        }
    }
    .charge_listCenter .charge_listCenter_bj_odd{
        background: #1A9AEC;
        opacity: 0.2;
    }
    .charge_listCenter .charge_listCenter_bj_even{
        background: #1A9AEC;
        opacity: 0.4;
    }
    .charge_hander{
        display: flex;
        flex-direction: row;
        align-items: center;
    }
</style>