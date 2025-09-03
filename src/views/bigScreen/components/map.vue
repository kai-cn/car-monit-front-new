<!--
  @file leftTop
  @author wx
  @date 2025-07-30 15:24
-->
<template>
    <div class="container" id="boxMap">
        <searchBox ref="searchBox">
            <template #time>
                <div class="search-label">路段</div>
                <el-select v-model="luduanType" style="width: 120px;" placeholder="请选择" class="date-select" popper-class="select-popper">
                    <el-option
                    v-for="item in luduanTypeList"
                    :key="item.sectionCode"
                    :label="item.sectionName"
                    :value="item.sectionCode">
                    </el-option>
                </el-select>
            </template>
            <template #fu>
                
                <el-select v-model="mapValue" @change="getTollGantryFwqList" style="width: 120px;" placeholder="请选择" class="date-select" popper-class="select-popper">
                    <el-option
                    v-for="item in mapTypeList"
                    :key="item.id"
                    :label="item.title"
                    :value="item.id">
                    </el-option>
                </el-select>
                <el-select v-model="mapItemValue" style="width: 120px;" placeholder="请选择" class="date-select" popper-class="select-popper">
                    <el-option
                    v-for="item in mapTypeItemList"
                    :key="item.code"
                    :label="item.name"
                    :value="item.code">
                    </el-option>
                </el-select>
            </template>
            <template #select>
                <div class="search-label">逃费类型</div>
                <el-select v-model="escapedType" style="width: 120px;" placeholder="请选择" class="date-select" popper-class="select-popper">
                    <el-option
                    v-for="item in escapedTypeList"
                    :key="item.dictValue"
                    :label="item.dictLabel"
                    :value="item.dictValue">
                    </el-option>
                </el-select>
            </template>
        </searchBox>
        <mapLegend ref="legend" :type="legendType" @change="legendChange">
        </mapLegend>
        <div class="city-map"  style="width: 100%; height: 100%;">
             <mapBox :markers="olMapMarkers" @onClickGif="getMapItem"></mapBox>
        </div>
        <div class="max_tan" v-if="isMaxTan">
            <div class="max_tan_center">
                <img class="max_tan_center_img"  @click="getisMaxTan" src="@/assets/images/bigScreen/gb.png" alt="" srcset="">
                <div class="max_tan_hander">车辆详情</div>
                <div class="max_tan_cheliang">
                    <div class="cheliang_hander">
                        <img class="cheliang_hander_img" src="@/assets/images/bigScreen/zdcl.png" alt="" srcset="">
                        <span>车辆信息</span>
                    </div>
                    <div class="cheliang_list">
                        <div class="cheliang_list_item">
                            <div class="cheliang_list_item_left">车牌颜色：</div>
                            <div class="cheliang_list_item_right">黄色</div>
                        </div>
                        <div class="cheliang_list_item">
                            <div class="cheliang_list_item_left">车牌号：</div>
                            <div class="cheliang_list_item_right">粤A12345</div>
                        </div>
                        <div class="cheliang_list_item">
                            <div class="cheliang_list_item_left">车型：</div>
                            <div class="cheliang_list_item_right">六型专项作业车</div>
                        </div>
                    </div>
                    <div class="cheliang_list">
                        <div class="cheliang_list_item">
                            <div class="cheliang_list_item_left">车种：</div>
                            <div class="cheliang_list_item_right">特种作业车</div>
                        </div>
                        <div class="cheliang_list_item">
                            <div class="cheliang_list_item_left">轴数：</div>
                            <div class="cheliang_list_item_right">6</div>
                        </div>
                        <div class="cheliang_list_item">
                            <div class="cheliang_list_item_left">ETC卡号：</div>
                            <div class="cheliang_list_item_right">123446546</div>
                        </div>
                    </div>
                    <div class="cheliang_list">
                        <div class="cheliang_list_item">
                            <div class="cheliang_list_item_left">逃费类型：</div>
                            <div class="cheliang_list_item_right">特种作业车</div>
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
            </div>
        </div>
    </div>
</template>

<script>
import boxTitle from './boxTitle.vue';
import mapLegend from './mapLegend.vue';
import mapBox from './mapBox.vue';
import evidence from './evidence.vue';
import route from './route.vue';
import abnormal from './abnormal.vue';
import charge from './charge.vue';
import searchBox from './searchBox.vue';
import detailPopup from './detailPopup.vue';
import { sectionList, carLocation,tollGantryFwqList } from '@/api/bigscreen'
export default {
    name: 'leftTop',
    components: { boxTitle, mapLegend, searchBox, detailPopup,mapBox,evidence,route,abnormal,charge },
    props: {},
    data() {
        return {
            markers:[],
            olMapMarkers:[ ],
            lineData:{},
            centerList:[115.968750, 28.619791],
            isPoly:false,
            isFit:false,
            isLineFit:false,
            lineNoClick:false,
            showTitle:false,
            notGif:false,
            isMarks:false,
            has3d:false,
            isScale:false,
            hasWay:false,
            hasDynamic:false,
            zoom:7.4,
            mapPadding:[100,100,100,100],
            visiblePopup: false,
            luduanType:'',
            escapedType:'',
            luduanTypeList:[],
            escapedTypeList:[],
            isMaxTan:false,
            navList:[
                {id:0,name:'常用路线'},
                {id:1,name:'收费流水'},
                {id:2,name:'异常车辆流水'},
                {id:3,name:'证据资料'},
            ],
            navIndex:1,
            mapTypeList:[
                {id:1,title:'收费站'},
                {id:2,title:'门架'},
                {id:3,title:'服务区'},
            ],
            mapValue:1,
            mapItemValue:'',
            mapTypeItemList:[],
            legendType: 1,
            carLocationList:[]
        }
    },
    watch: {
        
    },
    computed: {
        
    },
    created() { 
        this.getDictMore("escaped_type,luduan_type,").then((response) => {
            console.log(response,'getDictMore')
            this.escapedTypeList = response.data.escaped_type
            // this.luduanTypeList = response.data.luduan_type
        });
        sectionList({}).then(res=>{
            console.log(res,'sectionList')
            if(res.code==200){
                this.luduanTypeList = res.data
            }
        })
        this.getTollGantryFwqList()
        this.getCarLocation()

    },
    mounted() {
    },
    beforeDestroy() {
        if (this.chart) {
            this.chart.dispose()
        }
    },
    methods: {  
        legendChange(row){
            console.log(row,'legendChange1111')
        },
        getisMaxTan(){
            this.isMaxTan = false
            console.log('kkkkk')
        },
        navItem(row){
            this.navIndex = row.id
        },
        // 获取图层传来信息
        getMapItem(row){
            console.log(row,'获取图层传来信息')
            this.isMaxTan = true
        },
        //获取收费站门架服务区列表
        getTollGantryFwqList(){
            this.mapItemValue = ''
            tollGantryFwqList({type:this.mapValue}).then(res=>{
                if(res.code==200){
                    console.log(res.data,'getTollGantryFwqList')
                    this.mapTypeItemList = res.data
                }
            })
        },
        //获取车辆地图
        getCarLocation(){
            let obj = {
                escapedType:this.escapedType,
                sectionCode:this.luduanType,
                code:this.mapItemValue,
                type:this.mapValue,
            }
            carLocation(obj).then(res=>{
                if(res.code==200){
                    // console.log(res.data,'carLocation')
                    this.carLocationList = res.data
                    var olMapMarkers=[]
                    var list = [{lon:115.269722,lat:26.733379},{lon:115.135507,lat:27.229632}]
                    list.map(item=>{
                        let obj = {
                        latitude:item.lat,
                        longitude:item.lon,
                        id:'99999998888888',
                        iconStyle:{
                            img:require("@/assets/images/bigScreen/zdcl.png"),
                            size:[0,1],//图片大小 default: 1
                            opacity:[0,1]//图片透明度 default: 1
                        }
                        }
                        olMapMarkers.push(obj)
                    })
                    
                    this.olMapMarkers = olMapMarkers
                }
            })
        },
    },

}
</script>
<style lang="scss" scoped>
.select-popper {
    .el-month-table td.disabled .cell {
        background-color: #083856;
        color: #666
    }

    .el-month-table td .cell {
        color: #fff;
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
</style>

<style  lang="scss" scoped>
#boxMap .el-date-editor.el-input{
        width: 160px;
    }
.max_tan{
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background-color: rgba(33, 33, 33, 0.7);
    z-index: 99;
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
        .max_tan_cheliang{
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
        .cheliang_list{
            display: flex;
            flex-direction: row;
            align-items: center;
            margin-bottom: 15px;
            .cheliang_list_item{
                flex: 1;
                display: flex;
                flex-direction: row;
                align-items: center;
                .cheliang_list_item_left{
                    width: 80px;
                    text-align: right;
                    font-family: Microsoft YaHei;
                    font-weight: 400;
                    font-size: 12px;
                    color: rgba(255, 255, 255, 0.6);
                }
                .cheliang_list_item_right{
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
.container {
    width: 100%;
    height: 100%;
    position: relative;
   // background: url('~@/assets/images/bigScreen/oracle.png') center center/100% no-repeat;

    .mask {
        position: absolute;
        width: 100%;
        height: 100%;
        z-index: 9;
        pointer-events: none;
        left: 0;
        top: 0;
    }

    .city-map {
        filter: drop-shadow(2px 4px 6px #1C9AB6);
    }
}


.city-select {
    cursor: pointer;

    ::v-deep .el-input__inner {
        background-color: transparent;
        border: 1px solid transparent;
        color: #fff;
        font-weight: 400;
        font-size: 14px;
    }

    ::v-deep .el-input.is-focus .el-input__inner {
        border-color: transparent;
    }

    /* 修改 el-select 下拉菜单背景为透明 */
    ::v-deep .el-select-dropdown {
        background-color: transparent !important;
        border: 1px solid #dcdfe6;
        /* 可选：保留边框 */
    }

    /* 修改下拉菜单选项背景 */
    ::v-deep .el-select-dropdown__item {
        background-color: rgba(255, 255, 255, 0.7) !important;
        /* 半透明白色背景 */
    }

    /* 鼠标悬停时选项背景 */
    ::v-deep .el-select-dropdown__item.hover {
        background-color: rgba(255, 255, 255, 0.9) !important;
    }
}

.date-select {
    cursor: pointer;

    /* 修改 date-picker 输入框背景为透明 */
    ::v-deep .el-input__prefix {
        color: #fff
    }

    /* 修改 date-picker 下拉面板背景为透明 */
    ::v-deep .el-input__inner {
        background-color: transparent;
        border: 1px solid transparent;
        color: #fff;
        font-weight: 400;
        font-size: 14px;
    }

    /* 修改日期表格背景 */
    ::v-deep .el-picker-panel__body {
        background-color: rgba(255, 255, 255, 0.7) !important;
    }

    /* 修改日期单元格背景 */
    ::v-deep .el-date-table td {
        background-color: rgba(255, 255, 255, 0.5) !important;
    }

    /* 修改当前日期样式 */
    ::v-deep .el-date-table td.current:not(.disabled) span {
        background-color: rgba(64, 158, 255, 0.7) !important;
    }
}

.search-label {
    padding: 0 10px;
    width: 120px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    text-align: center;
    font-size: 14px;
    color: #FFFFFF;
    line-height: 28px;
    border-right: 1px solid #1e476c;
    margin-right: 10px;
}

.btn-back {
    position: absolute;
    top: 60px;
    right: 0;
    z-index: 99;
    width: 82px;
    height: 38px;
    color: #fff;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: url('~@/assets/images/bigScreen/legend_bg.png') center center / 100% 100% no-repeat;

    img {
        width: 16px;
        margin-right: 10px;
    }
}



.select-dialog {
    position: fixed;
    width: 452px;
    height: 322px;
    background: url('~@/assets/images/bigScreen/popup1.png') center/ 100% 100% no-repeat;
    transform: translate(-50%, -50%);
    left: 50%;
    top: 50%;
    display: flex;
    flex-direction: column;
    padding: 20px 40px;

    .select-title {
        font-family: Microsoft YaHei;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;
        line-height: 40px;
        background: linear-gradient(90deg, #21B9D6, transparent);
        margin-left: -16px;
        padding-left: 16px;
        margin-bottom: 10px;
    }

    .dg-cnt {
        flex: 1;
        overflow: auto;
    }

    .dg-item {
        // background-color: #083856;
        border-bottom: 1px solid #1e476c;
        font-family: Microsoft YaHei;
        padding: 10px 20px;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;
        line-height: 24px;
        cursor: pointer;

        &:hover {
            background-color: #083856;
        }
    }

    .close-btn {
        width: 25px;
        height: 25px;
        cursor: pointer;
        transition: color 0.2s;
        position: absolute;
        right: 30px;
        top: 25px;
        background: url('~@/assets/images/bigScreen/close0.png') center/ 100% 100% no-repeat;
    }

}
</style>