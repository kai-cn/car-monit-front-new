<!--
  @file leftTop
  @author wx
  @date 2025-07-30 15:24
-->
<template>
    <div class="container" id="boxMap">
        <searchBox ref="searchBox">
            <template #time>
                <div class="search-label" style="width: 50px;">路段</div>
                <el-select size="mini" v-model="luduanType" clearable filterable @change="getLuduan" style="width: 120px;" placeholder="请选择" class="date-select" popper-class="select-popper">
                    <el-option
                    v-for="item in luduanTypeList"
                    :key="item.sectionCode"
                    :label="item.sectionName"
                    :value="item.sectionCode">
                    </el-option>
                </el-select>
            </template>
            <template #fu>
                
                <el-select size="mini" v-model="mapValue" clearable filterable @change="getTollGantryFwqList" style="width: 100px;" placeholder="请选择" class="date-select" popper-class="select-popper">
                    <el-option
                    v-for="item in mapTypeList"
                    :key="item.id"
                    :label="item.title"
                    :value="item.id">
                    </el-option>
                </el-select>
                <el-select size="mini" v-model="mapItemValue" clearable filterable style="width: 140px;" placeholder="请选择" class="date-select" popper-class="select-popper">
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
                <el-select size="mini" v-model="escapedType" clearable filterable  style="width: 110px;" placeholder="请选择" class="date-select" popper-class="select-popper">
                    <el-option
                    v-for="item in escapedTypeDictList"
                    :key="item.dictValue"
                    :label="item.dictLabel"
                    :value="item.dictValue">
                    </el-option>
                </el-select>
            </template>
            <template #sou>
                <el-input size="mini"  v-model="carNoQuery" clearable filterable placeholder="请输入车辆" class="date-select" popper-class="select-popper"  style="width: 100px;margin-right: 20px;"  />
                <el-button size="mini" style="width: 56px;" type="primary" icon="el-icon-search"  @click="getCarLocation">搜索</el-button>
            </template>
        </searchBox>
        <mapLegend ref="legend" :type="legendType" @change="legendChange">
        </mapLegend>
        <div class="city-map"  style="width: 100%; height: 100%;">
             <mapBox :markers="olMapMarkers" :isWhite="isWhite" @onClickGif="getMapItem"></mapBox>
        </div>
        <el-dialog :title="title" :visible.sync="open" width="90%" append-to-body :close-on-click-modal="false">
            <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
            <div slot="footer" class="dialog-footer">
                <el-button @click="open = false">取 消</el-button>
            </div>
        </el-dialog>
        <!-- <mapTan v-if="isMaxTan" @isMaxTanInfo="getisMaxTan" /> -->
    </div>
</template>
<script>
import boxTitle from './boxTitle.vue';
import dialogForm from '../../manager/carinfo/index-form.vue'
import mapLegend from './mapLegend.vue';
import mapBox from './mapBox.vue';
// import mapTan from './maxTan.vue'
import searchBox from './searchBox.vue';
import detailPopup from './detailPopup.vue';
import { sectionList, carLocation,tollGantryFwqList } from '@/api/bigscreen'
import { listCarinfo, delCarinfo, exportCarinfo } from "@/api/manager/carinfo";
export default {
    name: 'leftTop',
    components: { boxTitle, mapLegend, searchBox, detailPopup,mapBox,dialogForm },
    props: {},
    data() {
        return {
            markers:[],
            isWhite:false,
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
            open:false,
            title:'',
            datFromDisabled:false,
            luduanType:'',
            escapedType:'',
            carNoQuery:'',
            luduanTypeList:[],
            isMaxTan:false,
            
            mapTypeList:[
                
            ],
            mapValue:'',
            mapItemValue:'',
            mapTypeItemList:[],
            legendType: 1,
            carLocationList:[],
            carTypeDictList: [],
            carVehicleDictList: [],
            escapedTypeDictList: [],
            isSfDictList: [],
            carColorDictList: [],
            dataSourceDictList: [],
            cardirectionDictList: [],
            plateColorDictList: [],
            timeLeft: 300, // 初始倒计时时间，例如10秒
            timer: null, // 用于存储setInterval的返回值，以便可以清除定时器
            interval:null,
        }
    },
    watch: {
        
    },
    computed: {
        
    },
    created() { 
        this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,car_color,data_source,cardirection,plate_color").then((response) => {
            this.carTypeDictList = response.data.car_type
            this.carVehicleDictList = response.data.car_vehicle
            this.escapedTypeDictList = response.data.escaped_type
            this.isSfDictList = response.data.is_sf
            this.carColorDictList = response.data.car_color
            this.carColorDictList = response.data.car_color
            this.dataSourceDictList = response.data.data_source
            this.cardirectionDictList = response.data.cardirection
            this.plateColorDictList = response.data.plate_color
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
         clearInterval(this.interval); // 清除间隔
    },
    methods: {  
        resSuccess(){
            this.getCarLocation()
           
        },
        legendChange(row){
            console.log(row)
        },
        getisMaxTan(row){
            this.isMaxTan = row
        },
        // 获取路段数据
        getLuduan(){
            this.mapValue = ''
            this.mapTypeList=[
                {id:1,title:'收费站'},
                {id:2,title:'门架'},
                {id:3,title:'服务区'},
            ]
        },
        
        // 获取图层传来信息
        getMapItem(row){
            console.log(row,'获取图层传来信息')
            this.open = true;
            this.datFromDisabled = true
            this.title = "查看重点车辆库"
            const id = row.id
            console.log(id,'ididididid')
            this.$nextTick(() => {
                this.$refs.dialogForm.init({ "flag": 'view', "id": id })
            })
            
        },
        //获取收费站门架服务区列表
        getTollGantryFwqList(){
            this.mapItemValue = ''
            tollGantryFwqList({type:this.mapValue,sectionCode:this.luduanType}).then(res=>{
                if(res.code==200){
                    console.log(res.data,'getTollGantryFwqList')
                    this.mapTypeItemList = res.data
                }
            })
        },
        getinit(){
            let obj = {
                escapedType:this.escapedType,
                sectionCode:this.luduanType,
                code:this.mapItemValue,
                carNoQuery:this.carNoQuery,
                type:this.mapValue,
            }
            carLocation(obj).then(res=>{
                if(res.code==200){
                    this.carLocationList = res.data
                    var olMapMarkers=[]
                    // var list = [{lon:115.269722,lat:26.733379},{lon:115.135507,lat:27.229632}]
                    this.carLocationList.map(item=>{
                        let obj = {
                        latitude:item.lat,
                        longitude:item.lon,
                        id:item.id,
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
        //获取车辆地图
        getCarLocation(){
            this.getinit()
            clearInterval(this.interval);
            this.interval = setInterval(this.getinit, 120000);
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
.el-button--mini{
    padding: 7px 8px;
}
</style>

<style  lang="scss" scoped>
#boxMap .el-date-editor.el-input{
        width: 160px;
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
    width: 80px;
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