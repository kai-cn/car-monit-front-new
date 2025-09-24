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
                        <div class="cheliang_list_tab_item_left">路段名称：</div>
                        <div class="cheliang_list_tab_item_right">{{ warningInfo.sectionName }}</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">车牌号：</div>
                        <div class="cheliang_list_tab_item_right">{{ warningInfo.carNo }}</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">车型：</div>
                        <div class="cheliang_list_tab_item_right">{{ getTableDic(carTypeDictList, warningInfo.carType) }}</div>
                    </div>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">车种：</div>
                        <div class="cheliang_list_tab_item_right">{{getTableDic(carVehicleDictList,warningInfo.carVehicle)}}</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">轴数：</div>
                        <div class="cheliang_list_tab_item_right">{{ warningInfo.carNum }}</div>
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
                        <div class="cheliang_list_tab_item_right">{{ warningInfo.gantrytStation }}</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">过门架时间：</div>
                        <div class="cheliang_list_tab_item_right">{{ warningInfo.gantryTime }}</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">入口站：</div>
                        <div class="cheliang_list_tab_item_right">{{ warningInfo.inStation }}</div>
                    </div>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">入口时间：</div>
                        <div class="cheliang_list_tab_item_right">{{ warningInfo.inTime }}</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">预计下一位置：</div>
                        <div class="cheliang_list_tab_item_right">{{ warningInfo.nextPassTime }}</div>
                    </div>
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">预计经过时间：</div>
                        <div class="cheliang_list_tab_item_right">{{ warningInfo.nextPassAddress }}</div>
                    </div>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">图片：</div>
                        <div class="cheliang_list_tab_item_right">
                            <img style="width: 120px;height: 120px;" src="../../../assets/images/bigScreen/cz.jpeg" alt="" srcset="">
                        </div>
                    </div>
                    
                </div>
            </div>
            <div class="max_warning_cheliang_xq">
                <div class="cheliang_hander">
                    <img class="cheliang_hander_img" src="@/assets/images/bigScreen/lstl.png" alt="" srcset="">
                    <span>历史停留位置</span>
                </div>
            </div>
            <div class="max_warning_list" style="height: 200px;">
               <div class="city-map"  style="width: 100%; height: 100%;">
                    <mapText :markers="olMapMarkers" :lineData="lineData"  @onClickGif="getMapItem" :isWhite="isWhite" />
                </div>
            </div>
        </div>
        <div class="quey_pof" v-if="isMaxTan">
            <div class="quey_pof_center">
                <div class="pof_hander">
                <span class="pof_hander_size">{{ stateNameObj[stateFrom.stateType] }}</span>
                <img class="pof_hander_img" @click="isMaxTan=false" src="../../../assets/images/bigScreen/gbx.png" alt="" srcset="">
                </div>
                <div class="pof_list">
                <div class="pof_list_left">设备编号:</div>
                <div class="pof_list_right">{{ stateFrom.devCode }}</div>
                </div>
                <div class="pof_list">
                <div class="pof_list_left">管理中心:</div>
                <div class="pof_list_right">{{ stateFrom.devName }}</div>
                </div>
                <div class="pof_list">
                <div class="pof_list_left">抓拍时间:</div>
                <div class="pof_list_right">{{ stateFrom.captureTime }}</div>
                </div>
                <div class="pof_list">
                <div class="pof_list_left">经过图片:</div>
                <div class="pof_list_right">
                    <img class="pof_list_right_img" v-for="(item,index) in stateFrom.imagesArry" :key="index" :src="item" alt="" srcset="">
                </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import mapText from './mapText.vue';
import { getCarwarning} from "@/api/manager/carwarning";
import { listByCarId } from "@/api/manager/cartrackinfo";
export default {
    name: 'search',
    components: {mapText},
    props: {
        ids:{
            types:String,
            default:''
        },
        carNo:{
           types:String,
            default:'' 
        }
    },
    data() {
        return {
            olMapMarkers:[],
            imgUrl:'https://pics7.baidu.com/feed/cc11728b4710b9128efcc0023bec7b0c92452229.jpeg@f_auto?token=b2cbccf160bb90e84705b496148cc682',
            warningInfo:{
                sectionName:null,
                carNo:null,
                carType:null,
                carVehicle:null,
                carNum:null,
                gantrytStation:null,
                gantryTime:null,
                inStation:null,
                inTime:null,
                nextPassTime:null,
                nextPassAddress:null,
               
            },
            olMapMarkers:[],
            isWhite: false,
            isMaxTan: false,
            lineData:{
                lineList:[{
                points:[
                    // {latitude:26.874154,longitude:114.777625},
                    // {latitude:26.705154,longitude:114.977625},
                    // {latitude:27.074154,longitude:115.777625}
                ],
                color:'#01A2A8'
                }],
            }, 
            stateTypeObj:{
                'BorderWeighingCapture':require('@/assets/images/logo/sjcz1.png'),
                'GantryCapture':require('@/assets/images/logo/mjsxt1.png'),
                'ProvCapture':require('@/assets/images/logo/sjzp1.png'),
                'ServiceAreaCapture':require('@/assets/images/logo/fwq1.png'),
                'StationCapture':require('@/assets/images/logo/sfz1.png'),
            }, 
            stateNameObj:{
                'BorderWeighingCapture':'省界称重',
                'GantryCapture':'门架抓拍',
                'ProvCapture':'省界抓拍',
                'ServiceAreaCapture':'服务区抓拍',
                'StationCapture':'收费站抓拍',
            },
            colorObj:{
                0:'#01A2A8',
                1:'yellow',
                2:'pink',
                3:'blue',
                4:'#999',
                5:'red',
                6:'#000',
            },
            stateFrom:{
                stateType:null,
                captureTime:null,
                devCode:null,
                devName:null,
                imagesArry:[],
            },
            carTypeDictList:[],
            carVehicleDictList:[],
            runTypeDictList:[],
            escapedTypeDictList:[],
        }
    },
    computed: {},
    created() {
        this.getDictMore("car_type,car_vehicle,run_type,escaped_type").then((response) => {
            this.carTypeDictList = response.data.car_type
            this.carVehicleDictList = response.data.car_vehicle
            this.runTypeDictList = response.data.run_type
            this.escapedTypeDictList = response.data.escaped_type
        });
        this.getInit()
    },
    methods: {
        getInit(){
            this.lineData.lineList = []
            this.olMapMarkers = []
            listByCarId({carNo:this.carNo}).then(response => {
                var list = response.data
                let lineList = []
                list.map((item,i)=>{
                    if(item.trailList.length){
                        let arrObj = {
                            points:[],
                            color:'#01A2A8'
                        }
                        item.trailList.map(kitm=>{
                        if(kitm.lat&&kitm.lon){
                            let obj = {
                                latitude:kitm.lat,
                                longitude:kitm.lon,
                                id: kitm.pointUuid,
                                stateType:kitm.stateType,
                                captureTime:kitm.captureTime,
                                devCode:kitm.devCode,
                                devName:kitm.devName,
                                imagesArry:kitm.imagesArry,
                                iconStyle: {
                                img: this.stateTypeObj[kitm.stateType],
                                size: [0, 1],//图片大小 default: 1
                                opacity: [0, 1]//图片透明度 default: 1
                                }
                            }
                            arrObj.points.push(obj)
                            this.olMapMarkers.push(obj)
                        }
                        })
                        if(arrObj.points.length){
                            lineList.push(arrObj)
                        }
                        
                    }  
                })
                this.lineData.lineList = lineList
            });
            getCarwarning(this.ids).then(res=>{
                if(res.code==200){
                    console.log(res.data)
                    this.warningInfo = res.data

                }
            })
        },
        getMapItem(row){
            this.isMaxTan = true
            this.stateFrom={
                stateType:row.stateType,
                captureTime:row.captureTime,
                devCode:row.devCode,
                devName:row.devName,
                imagesArry:row.imagesArry.split(','),
            }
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
                width: 33%;
                display: flex;
                flex-direction: row;
                // align-items: center;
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
.quey_pof {
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background: rgba(33, 33, 33, 0.4);
  z-index: 99999;
  display: flex;
  justify-content: center;
  align-items: center;
  .quey_pof_center {
    // height: 500px;
    width: 560px;
    background-color: #fff;
    padding: 20px;
    box-sizing: border-box;
    border-radius: 10px;
    .pof_hander {
      padding-bottom: 10px;
      box-sizing: border-box;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      .pof_hander_size {
        font-family: Microsoft YaHei;
        font-weight: bold;
        font-size: 16px;
        color: #333333;
      }
      .pof_hander_img {
        height: 15px;
        width: 15px;
        cursor: pointer;
      }
    }
    .pof_list {
      display: flex;
      flex-direction: row;
      margin-bottom: 20px;
    }
    .pof_list_left {
      width: 100px;
      text-align: right;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #444;
      margin-right: 10px;
    }
    .pof_list_right {
      flex: 1;
      text-align: left;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #333333;
      display: flex;
      flex-wrap: wrap;
      .pof_list_right_img {
        width: 120px;
        height: 120px;
        margin-right: 20px;
        margin-bottom: 20px;
        border-radius: 10px;
      }
    }
  }
}
</style>