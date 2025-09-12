<!--
  @file search
  @author wx
  @date 2025-08-08 16:55
-->
<template>
    <div class="max_warning">
        <div class="max_warning_center">
            <img class="max_warning_center_img"  @click="getisMaxTan" src="@/assets/images/bigScreen/gb.png" alt="" srcset="">
            <div class="max_warning_hander">预警详情</div>
            <div class="max_warning_cheliang_xq">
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
            <div class="max_warning_cheliang_xq">
                <div class="cheliang_hander">
                    <img class="cheliang_hander_img" src="@/assets/images/bigScreen/yujing.png" alt="" srcset="">
                    <span>预警信息</span>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">经过门架：</div>
                        <div class="cheliang_list_tab_item_right">南昌南收费门架001</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">过门架时间：</div>
                        <div class="cheliang_list_tab_item_right">2025-05-01 10:00:02</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">入口站：</div>
                        <div class="cheliang_list_tab_item_right">南昌南收费站</div>
                    </div>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">入口时间：</div>
                        <div class="cheliang_list_tab_item_right">2025-05-01 10:00:02</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">预计下一位置：</div>
                        <div class="cheliang_list_tab_item_right">南昌南收费门架001</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">预计经过时间：</div>
                        <div class="cheliang_list_tab_item_right">2025-05-01 10:00:02</div>
                    </div>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">图片：</div>
                        <div class="cheliang_list_tab_item_right"></div>
                    </div>
                    
                </div>
            </div>
            <div class="max_warning_cheliang_xq">
                <div class="cheliang_hander">
                    <img class="cheliang_hander_img" src="@/assets/images/bigScreen/lstl.png" alt="" srcset="">
                    <span>历史停留位置</span>
                </div>
            </div>
            <div class="max_warning_list">
               <div class="city-map"  style="width: 100%; height: 100%;">
                    <mapText   @onClickGif="getMapItem" />
                </div>
            </div>
        </div>
        
    </div>
</template>

<script>
import mapText from './mapText.vue';
export default {
    name: 'search',
    components: {mapText},
    props: {},
    data() {
        return {
            olMapMarkers:[],
            isWhite:true
        }
    },
    computed: {},
    created() { },
    methods: {
        getMapItem(row){
            console.log(row)
        },
         getisMaxTan(){
            // this.isMaxTan = false
            this.$emit('isMaxTanInfo',false)
        }
    }
}
</script>

<style scoped lang="scss">
    .max_warning{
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
    overflow-y: auto;
    .max_warning_center{
        width: 774px;
        height: 677px;
        background: url('~@/assets/images/bigScreen/tbj.png') center center/100% no-repeat;
        position: relative;
        .max_warning_center_img{
            position: absolute;
            top: 10px;
            right: -42px;
            height: 32px;
            width: 32px;
            z-index: 999;
        }
        .max_warning_hander{
            padding: 12px 0 0 20px;
            box-sizing: border-box;
            font-family: YouSheBiaoTiHei;
            font-weight: 400;
            font-size: 20px;
            color: #FFFFFF;
            margin-bottom: 10px;
        }
        .max_warning_cheliang_xq{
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
                // margin-bottom: 20px;
                .cheliang_hander_img{
                    width: 21px;
                    height: 26px;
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
                    width: 100px;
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
    .max_warning_nav{
        display: flex;
        flex-direction: row;
        height: 40px;
        line-height: 40px;
        margin-left: 40px;
        margin-right: 40px;
        border-bottom: 1px solid rgba(255,255,255,0.6);
        .max_warning_nav_item{
            font-family: Microsoft YaHei;
            font-weight: 400;
            font-size: 12px;
            color: rgba(255,255,255,0.6);
            margin-right: 40px;
            cursor: pointer;
        }
        .max_warning_nav_item_active{
            color: #fff;
            border-bottom: 2px solid #21B9D6;
        }
    }
    .max_warning_list{
        // margin: 0 40px;
        padding: 0 15px;
        box-sizing: border-box;
        height: calc(100% - 390px);
        overflow-y: auto;
    }
    .max_warning_list {
        overflow-y: scroll; /* 仅垂直滚动 */
        border: none;
    }
    
    /* 自定义滚动条样式 */
    .max_warning_list::-webkit-scrollbar {
        width: 1px; /* 滚动条宽度 */
        border: none;
    }
    
    .max_warning_list::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.2); /* 滚动条轨道颜色 */
        border: none;
    }
    
    .max_warning_list::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.2); /* 滚动条滑块颜色 */
        border-radius: 10px; /* 滑块圆角 */
    }
    
    .max_warning_list::-webkit-scrollbar-thumb:hover {
        background: rgba(255, 255, 255, 0.2); /* 滑块鼠标悬停颜色 */
    }
}
</style>