<!--
  @file search
  @author wx
  @date 2025-08-08 16:55
-->
<template>
    <div class="max_tan">
        <div class="max_tan_center">
            <img class="max_tan_center_img"  @click="getisMaxTan" src="@/assets/images/bigScreen/gb.png" alt="" srcset="">
            <div class="max_tan_hander">车辆详情</div>
            <div class="max_tan_cheliang_xq">
                <div class="cheliang_hander">
                    <img class="cheliang_hander_img" src="@/assets/images/bigScreen/zdcl.png" alt="" srcset="">
                    <span>车辆信息</span>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">车牌颜色：</div>
                        <div class="cheliang_list_tab_item_right">黄色</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">车牌号：</div>
                        <div class="cheliang_list_tab_item_right">粤A12345</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">车型：</div>
                        <div class="cheliang_list_tab_item_right">六型专项作业车</div>
                    </div>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">车种：</div>
                        <div class="cheliang_list_tab_item_right">特种作业车</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">轴数：</div>
                        <div class="cheliang_list_tab_item_right">6</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">ETC卡号：</div>
                        <div class="cheliang_list_tab_item_right">123446546</div>
                    </div>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">逃费类型：</div>
                        <div class="cheliang_list_tab_item_right">特种作业车</div>
                    </div>
                    
                </div>
            </div>
            <div class="max_tan_nav">
                <div class="max_tan_nav_item" v-for="item in navList" @click="navItem(item)" :class="navIndex==item.id?'max_tan_nav_item_active':''">{{ item.name }}</div>
            </div>
            <div class="max_tan_list">
                <route v-if="navIndex==0"></route>
                <charge v-else-if="navIndex==1"></charge>
                <abnormal v-else-if="navIndex==2"></abnormal>
                <evidence v-else-if="navIndex==3"></evidence>
            </div>
            <!-- <el-pagination
                background
                layout="prev, pager, next"
                :total="1000">
            </el-pagination> -->
        </div>
        
    </div>
</template>

<script>
import evidence from './evidence.vue';
import route from './route.vue';
import abnormal from './abnormal.vue';
import charge from './charge.vue';
export default {
    name: 'search',
    components: {evidence,route,abnormal,charge},
    props: {},
    data() {
        return {
            navList:[
                {id:0,name:'常用路线'},
                {id:1,name:'收费流水'},
                {id:2,name:'异常车辆流水'},
                {id:3,name:'证据资料'},
            ],
            navIndex:1,
        }
    },
    computed: {},
    created() { },
    methods: {
         getisMaxTan(){
            // this.isMaxTan = false
            this.$emit('isMaxTanInfo',false)
        },
        navItem(row){
            this.navIndex = row.id
        },
    }
}
</script>

<style scoped lang="scss">
    .max_tan{
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background-color: rgba(33, 33, 33, 0.7);
    z-index: 99999;
    display: flex;
    justify-content: center;
    align-items: center;
    .max_tan_center{
        width: 774px;
        height: 677px;
        background: url('~@/assets/images/bigScreen/tbj.png') center center/100% no-repeat;
        position: relative;
        .max_tan_center_img{
            position: absolute;
            top: 10px;
            right: -42px;
            height: 32px;
            width: 32px;
            z-index: 999;
        }
        .max_tan_hander{
            padding: 12px 0 0 20px;
            box-sizing: border-box;
            font-family: YouSheBiaoTiHei;
            font-weight: 400;
            font-size: 20px;
            color: #FFFFFF;
            margin-bottom: 10px;
        }
        .max_tan_cheliang_xq{
            margin: 0 20px;
            padding:10px 20px;
            box-sizing: border-box;
            .cheliang_hander{
                display: flex;
                flex-direction: row;
                align-items: center;
                font-family: Microsoft YaHei;
                font-weight: bold;
                font-size: 14px;
                color: #FFFFFF;
                margin-bottom: 20px;
                .cheliang_hander_img{
                    width: 21px;
                    height: 16px;
                    margin-right: 8px;
                    
                }
            }
        }
        .cheliang_list_tab{
            display: flex;
            flex-direction: row;
            align-items: center;
            margin-bottom: 15px;
            .cheliang_list_tab_item{
                flex: 1;
                display: flex;
                flex-direction: row;
                align-items: center;
                .cheliang_list_tab_item_left{
                    width: 80px;
                    text-align: right;
                    font-family: Microsoft YaHei;
                    font-weight: 400;
                    font-size: 12px;
                    color: rgba(255, 255, 255, 0.6);
                }
                .cheliang_list_tab_item_right{
                    flex: 1;
                    text-align: left;
                    padding-left: 5px;
                    box-sizing: border-box;
                    font-family: Microsoft YaHei;
                    font-weight: 400;
                    font-size: 12px;
                    color: #FFFFFF;
                }
            }
        }
    }
    .max_tan_nav{
        display: flex;
        flex-direction: row;
        height: 40px;
        line-height: 40px;
        margin-left: 40px;
        margin-right: 40px;
        border-bottom: 1px solid rgba(255,255,255,0.6);
        .max_tan_nav_item{
            font-family: Microsoft YaHei;
            font-weight: 400;
            font-size: 12px;
            color: rgba(255,255,255,0.6);
            margin-right: 40px;
            cursor: pointer;
        }
        .max_tan_nav_item_active{
            color: #fff;
            border-bottom: 2px solid #21B9D6;
        }
    }
    .max_tan_list{
        // margin: 0 40px;
        height: calc(100% - 260px);
        overflow-y: auto;
    }
    .max_tan_list {
        overflow-y: scroll; /* 仅垂直滚动 */
        border: none;
    }
    
    /* 自定义滚动条样式 */
    .max_tan_list::-webkit-scrollbar {
        width: 1px; /* 滚动条宽度 */
        border: none;
    }
    
    .max_tan_list::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.2); /* 滚动条轨道颜色 */
        border: none;
    }
    
    .max_tan_list::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.2); /* 滚动条滑块颜色 */
        border-radius: 10px; /* 滑块圆角 */
    }
    
    .max_tan_list::-webkit-scrollbar-thumb:hover {
        background: rgba(255, 255, 255, 0.2); /* 滑块鼠标悬停颜色 */
    }
}
</style>