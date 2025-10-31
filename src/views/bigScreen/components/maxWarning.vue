<!--
  @file search
  @author wx
  @date 2025-08-08 16:55
-->
<template>
    <div class="max_warning">
        <div class="max_warning_center">
            <div class="popupTop flex-items-center flex-between">
                <div class="max_warning_hander">预警详情</div>

                <img class="max_warning_center_img" @click="getisMaxTan" src="@/assets/images/bigScreen/gb.png" alt=""
                    srcset="">
            </div>
            <el-button type="danger" class="max_warning_center_btn" size="mini" @click="doZj()">追缴</el-button>
            <div class="max_warning_cheliang_xq" style="margin-top: 20px;">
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
                        <div class="cheliang_list_tab_item_right">{{ getTableDic(carTypeDictList, warningInfo.carType)
                        }}</div>
                    </div>
                </div>
                <div class="cheliang_list_tab">
                    <div class="cheliang_list_tab_item">
                        <div class="cheliang_list_tab_item_left">车种：</div>
                        <div class="cheliang_list_tab_item_right">
                            {{ getTableDic(carVehicleDictList, warningInfo.carVehicle) }}</div>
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
                    <div class="cheliang_list_tab_item item-w-100">
                        <div class="cheliang_list_tab_item_left">图片：</div>
                        <div class="cheliang_list_tab_item_right">
                            <passImg ref="passImg" :query="{ stateType:warningInfo.trackJosn.stateType, pointUuid: warningInfo.trackJosn.pointUuid, captureTime: warningInfo.trackJosn.captureTime }"></passImg>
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
            <div class="max_warning_list" style="height: 310px;margin-top: 10px;">
                <xTable v-bind="fetchList" />
                <!-- <markers :historyList="historyList" :total="total" :pageNum="pageNum" @getCurrentInfo="getCurrent" /> -->
                <!-- <div class="city-map"  style="width: 100%; height: 100%;position: relative;">
                    <mapText :markers="olMapMarkers" :lineData="lineData"  @onClickGif="getMapItem" :isWhite="isWhite" />
                    <div class="markers_pos" :class="isMarkers?'':'markers_pos_active'">
                        <div class="markers_pos_hander" @click="addisMarkers">
                        轨迹列表
                        <i  :class="isMarkers?'el-icon-arrow-right':'el-icon-arrow-left'"></i>
                        </div>
                        <div class="markers_list_box" v-if="isMarkers">
                        <div class="markers_hander">
                            <div class="markers_hander_box"></div>
                            <div class="markers_hander_pos">
                            <div class="markers_hander_left" style="width: 60px;">序号</div>
                            <div class="markers_hander_left">车牌号</div>
                            <div class="markers_hander_right">进入时间</div>
                            <div class="markers_hander_right">离开时间</div>
                            </div>
                        </div>
                        <div class="markers_box">
                            <div class="markers_list" v-for="(item,index) in historyList" @click="addHistory(item,index)" :key="index" :class="historyIndex==index?'markers_list_active':''">
                            <div class="markers_list_left" style="width: 60px;">{{ pageNum==1?index+1:(pageNum-1)*10+index+1 }}</div>
                            <div class="markers_list_left">{{ item.trailUuid }}</div>
                            <div class="markers_list_right">{{ item.tracks.enterTime }}</div>
                            <div class="markers_list_right">{{ item.tracks.exitTime }}</div>
                            </div>
                            <div class="markers_list_zw" v-if="historyList.length==0">暂无数据</div>
                        </div>
                        </div>
                        <div class="markers_pos_bttom" v-if="isMarkers">
                            <el-pagination
                                    background
                                    @current-change="getCurrent"
                                    layout="prev, pager, next"
                                    :total="total">
                            </el-pagination>
                        </div>
                    </div>
                    <div class="equipment_pos" style="height: 140px;" :class="isMarkers?'':'equipment_pos_active'">
                        <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">
                        <div class="equipment_pos_item" v-for="item in equipmentList" :key="item.id">
                            <img :src="item.img" class="equipment_pos_item_img" alt="" srcset="">
                            <el-checkbox  :label="item.stateType" :key="item.id">{{item.title}}</el-checkbox>
                        </div>
                        </el-checkbox-group>
                        
                    </div>
                </div> -->
            </div>
        </div>
        <!-- <div class="quey_pof" v-if="isMaxTan">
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
                <div class="pof_list_left">设备名称:</div>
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
        </div> -->
    </div>
</template>

<script>
// import mapText from './mapText.vue';
import { getCarwarning } from "@/api/manager/carwarning";
import { listByCarId } from "@/api/manager/cartrackinfo";
import markers from '@/views/manager/routeinfo/markers.vue'
import xTable from "@/components/table/xTable";
import passImg from "@/components/passImg/passImg.vue";
export default {
    name: 'search',
    components: { markers, xTable, passImg},
    props: {
        ids: {
            types: String,
            default: ''
        },
        carNo: {
            types: String,
            default: ''
        }
    },
    data() {
        return {
            olMapMarkers: [],
            imgUrl: 'https://pics7.baidu.com/feed/cc11728b4710b9128efcc0023bec7b0c92452229.jpeg@f_auto?token=b2cbccf160bb90e84705b496148cc682',
            fetchList: {
                rightTool: false,
                list: [],
                isMultiple: true,
                typeIndex: true,
                tableHeader: [
                    { label: '常用停车位置', name: 'devName', show: true, },
                ],
                title: {
                    show: false,
                    list: [

                    ]
                }
            },
            warningInfo: {
                sectionName: null,
                carNo: null,
                carType: null,
                carVehicle: null,
                carNum: null,
                gantrytStation: null,
                gantryTime: null,
                inStation: null,
                inTime: null,
                nextPassTime: null,
                nextPassAddress: null,
                trackJosn:{}

            },
            pageNum: 1,
            olMapMarkers: [],
            isWhite: true,
            isMaxTan: false,
            lineData: {
                lineList: [{
                    points: [
                        // {latitude:26.874154,longitude:114.777625},
                        // {latitude:26.705154,longitude:114.977625},
                        // {latitude:27.074154,longitude:115.777625}
                    ],
                    color: '#01A2A8'
                }],
            },
            checkedCities: [],
            isMarkers: false,
            historyList: [],
            historyIndex: 0,
            stateTypeObj: {
                'BorderWeighingCapture': require('@/assets/images/logo/sjcz1.png'),
                'GantryCapture': require('@/assets/images/logo/mjsxt1.png'),
                'ProvCapture': require('@/assets/images/logo/sjzp1.png'),
                'ServiceAreaCapture': require('@/assets/images/logo/fwq1.png'),
                'StationCapture': require('@/assets/images/logo/sfz1.png'),
                'FeeStationEnter': require('@/assets/images/logo/gsrk1.png'),
                'FeeStationExit': require('@/assets/images/logo/gsck1.png'),
                'FeeRecord': require('@/assets/images/logo/kk1.png'),
            },
            stateNameObj: {
                'BorderWeighingCapture': '省界称重',
                'GantryCapture': '门架牌识',
                'ProvCapture': '省界抓拍',
                'ServiceAreaCapture': '服务区抓拍',
                'StationCapture': '收费站抓拍',
                'FeeStationEnter': '收费站入口流水',
                'FeeStationExit': '收费站出口流水',
                'FeeRecord': '门架流水',
            },
            colorObj: {
                0: '#01A2A8',
                1: 'yellow',
                2: 'pink',
                3: 'blue',
                4: '#999',
                5: 'red',
                6: '#000',
            },
            stateFrom: {
                stateType: null,
                captureTime: null,
                devCode: null,
                devName: null,
                imagesArry: [],
            },
            equipmentList: [
                { id: 1, title: '门架牌识', img: require('@/assets/images/logo/mjsxt.png'), check: true, stateType: 'GantryCapture', num: 0 },
                { id: 2, title: '省界抓拍', img: require('@/assets/images/logo/sjzp.png'), check: true, stateType: 'ProvCapture', num: 0 },
                { id: 3, title: '省界称重', img: require('@/assets/images/logo/sjcz.png'), check: true, stateType: 'BorderWeighingCapture', num: 0 },
                { id: 4, title: '服务区抓拍', img: require('@/assets/images/logo/fwq.png'), check: true, stateType: 'ServiceAreaCapture', num: 0 },
                { id: 5, title: '收费站抓拍', img: require('@/assets/images/logo/sfz.png'), check: true, stateType: 'StationCapture', num: 0 },
                { id: 6, title: '收费站入口流水', img: require('@/assets/images/logo/gsrk.png'), check: true, stateType: 'FeeStationEnter', num: 0 },
                { id: 7, title: '收费站出口流水', img: require('@/assets/images/logo/gsck.png'), check: true, stateType: 'FeeStationExit', num: 0 },
                { id: 8, title: '门架流水', img: require('@/assets/images/logo/kk.png'), check: true, stateType: 'FeeRecord', num: 0 },
            ],
            total: 0,
            carTypeDictList: [],
            carVehicleDictList: [],
            runTypeDictList: [],
            escapedTypeDictList: [],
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
        addisMarkers() {
            this.isMarkers = !this.isMarkers
        },
        doZj() {
            this.$emit('zhuijiao')
        },
        handleCheckedCitiesChange(value) {
            this.olMapMarkers = []
            this.equipmentList.map(item => {
                item.num = 0
            })
            if (value.length) {
                this.historyList[this.historyIndex].points.map(item => {
                    value.map(kitm => {
                        if (kitm == item.stateType) {
                            this.olMapMarkers.push(item)
                        }
                    })
                })
                this.equipmentList.map(item => {
                    this.olMapMarkers.map(kitm => {
                        if (kitm.stateType == item.stateType) {
                            item.num++
                        }
                    })
                })
            }
        },
        // 获取历史轨迹记录
        addHistory(row, index) {
            this.historyIndex = index
            this.lineData.lineList = []
            this.olMapMarkers = []
            row.raodTrailList.map(item => {
                this.lineData.lineList.push({
                    color: '#01A2A8',
                    points: item.pathsList
                })
            })
            this.checkedCities = ['BorderWeighingCapture', 'GantryCapture', 'ProvCapture', 'ServiceAreaCapture', 'FeeStationExit', 'StationCapture', 'FeeStationEnter', 'FeeRecord']
            if (row.points.length) {
                row.points.map(item => {
                    this.olMapMarkers.push(item)
                })
            }
        },
        // 分页
        getCurrent(row) {
            this.pageNum = row
            this.getInit()
        },
        getInit() {
            this.lineData.lineList = []
            this.olMapMarkers = []
            this.isMarkers = false
            listByCarId({ carNo: this.carNo }).then(response => {
                var list = response.rows
                this.total = response.total
                this.loading = false
                let lineList = []
                list.map((item, i) => {
                    // if (item.trailList.length) {
                    let arrObj = {
                        points: [],
                        raodTrailList: [],
                        color: '#01A2A8',
                        tracks: item.tracks,
                        trailUuid: item.trailUuid

                    }
                    item.raodTrailList.map(jitm => {
                        let paths = JSON.parse(jitm.paths)
                        jitm.pathsList = []
                        paths.map(sitm => {
                            let objs = {
                                latitude: sitm[1],
                                longitude: sitm[0]
                            }
                            jitm.pathsList.push(objs)
                        })
                    })
                    arrObj.raodTrailList = item.raodTrailList
                    item.trailList.map(kitm => {

                        let obj = {
                            latitude: kitm.lat,
                            longitude: kitm.lon,
                            id: kitm.pointUuid,
                            stateType: kitm.stateType,
                            captureTime: kitm.captureTime,
                            devCode: kitm.devCode,
                            devName: kitm.devName,
                            imagesArry: kitm.imagesArry,
                            iconStyle: {
                                img: this.stateTypeObj[kitm.stateType],
                                opacity: 1,//图片透明度 default: 1
                                size: {
                                    StationCapture: .8,
                                    FeeRecord: 1.3,
                                    GantryCapture: .8
                                }[kitm.stateType] || 1
                            }
                        }
                        arrObj.points.push(obj)
                    })
                    if (arrObj.points.length) {
                        lineList.push(arrObj)
                    }
                })
                this.historyList = lineList
                this.checkedCities = ['BorderWeighingCapture', 'GantryCapture', 'ProvCapture', 'ServiceAreaCapture', 'FeeStationExit', 'StationCapture', 'FeeStationEnter', 'FeeRecord']
                this.historyIndex = 0
                if (lineList.length && lineList[0].points.length) {
                    lineList[0].raodTrailList.map(item => {
                        this.lineData.lineList.push({
                            color: '#01A2A8',
                            points: item.pathsList
                        })
                    })
                    lineList[0].points.map(item => {
                        this.olMapMarkers.push(item)
                    })
                }
            });
            getCarwarning(this.ids).then(res => {
                if (res.code == 200) {
                    this.warningInfo = res.data
                    this.fetchList.list = this.warningInfo.trailFwqList || []
                    this.warningInfo.fileIds = this.warningInfo.fileIds.split(',')
                    this.warningInfo.trackJosn = res.data.trackJosn ? JSON.parse(res.data.trackJosn) : {}
                }
            })
        },
        getMapItem(row) {
            this.isMaxTan = true
            this.stateFrom = {
                stateType: row.stateType,
                captureTime: row.captureTime,
                devCode: row.devCode,
                devName: row.devName,
                imagesArry: row.imagesArry ? row.imagesArry.split(',') : [],
            }
        },
        getisMaxTan() {
            // this.isMaxTan = false
            this.$emit('isMaxTanInfo', false)
        }
    }
}
</script>

<style scoped lang="scss">
.max_warning {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background-color: rgba(33, 33, 33, 0.3);
    z-index: 1002;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow-y: auto;

    .max_warning_center {
        border-radius: 10px 10px 0 0;
        overflow: hidden;

        .popupTop {
            height: 60px;
            width: 100%;
            padding: 0px 20px;
            background: linear-gradient(90deg, #01A2A8 1%, #1981A7 100%);
            border-radius: 10px 10px 0 0;
            overflow: hidden;
        }

        width: 1200px;
        // width: 774px;
        height: 677px;
        background: #fff;
        // background: url('~@/assets/images/bigScreen/tbj.png') center center/100% no-repeat;
        position: relative;

        .max_warning_center_img {
            // position: absolute;
            top: 10px;
            right: -42px;
            height: 32px;
            width: 32px;
            z-index: 999;
            cursor: pointer;
        }

        .max_warning_hander {
            padding: 12px 0 0 20px;
            box-sizing: border-box;
            font-family: YouSheBiaoTiHei;
            font-weight: 400;
            font-size: 20px;
            color: #fff;
            margin-bottom: 10px;
        }

        .max_warning_cheliang_xq {
            margin: 0 20px;
            padding: 0px 20px;
            box-sizing: border-box;

            .cheliang_hander {
                display: flex;
                flex-direction: row;
                align-items: center;
                font-family: Microsoft YaHei;
                font-weight: bold;
                font-size: 14px;
                color: #333;

                // margin-bottom: 20px;
                .cheliang_hander_img {
                    width: 21px;
                    height: 26px;
                    margin-right: 8px;

                }
            }
        }

        .cheliang_list_tab {
            display: flex;
            flex-direction: row;
            align-items: center;
            margin-bottom: 8px;

            .cheliang_list_tab_item {
                width: 33%;
                display: flex;
                flex-direction: row;

                // align-items: center;
                .cheliang_list_tab_item_left {
                    width: 100px;
                    text-align: right;
                    font-family: Microsoft YaHei;
                    font-weight: 400;
                    font-size: 12px;
                    color: #666;
                }

                .cheliang_list_tab_item_right {
                    flex: 1;
                    text-align: left;
                    padding-left: 5px;
                    box-sizing: border-box;
                    font-family: Microsoft YaHei;
                    font-weight: 400;
                    font-size: 12px;
                    color: #333;
                }
            }
            .item-w-100 {
                width: 100%;
            }
        }
    }

    .max_warning_nav {
        display: flex;
        flex-direction: row;
        height: 40px;
        line-height: 40px;
        margin-left: 40px;
        margin-right: 40px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.6);

        .max_warning_nav_item {
            font-family: Microsoft YaHei;
            font-weight: 400;
            font-size: 12px;
            color: #666;
            margin-right: 40px;
            cursor: pointer;
        }

        .max_warning_nav_item_active {
            color: #fff;
            border-bottom: 2px solid #21B9D6;
        }
    }

    .max_warning_list {
        // margin: 0 40px;
        padding: 0 15px;
        box-sizing: border-box;
        height: calc(100% - 390px);
        overflow-y: auto;
    }

    .max_warning_list {
        overflow-y: scroll;
        /* 仅垂直滚动 */
        border: none;
    }

    /* 自定义滚动条样式 */
    .max_warning_list::-webkit-scrollbar {
        width: 1px;
        /* 滚动条宽度 */
        border: none;
    }

    .max_warning_list::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.2);
        /* 滚动条轨道颜色 */
        border: none;
    }

    .max_warning_list::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.2);
        /* 滚动条滑块颜色 */
        border-radius: 10px;
        /* 滑块圆角 */
    }

    .max_warning_list::-webkit-scrollbar-thumb:hover {
        background: rgba(255, 255, 255, 0.2);
        /* 滑块鼠标悬停颜色 */
    }
}

.max_warning_center_btn {
    position: absolute;
    right: 20px;
    top: 80px;
}

.markers_pos {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 400px;
    // height: 400px;
    padding: 0 10px;
    background-color: #fff;
    overflow-y: auto;

    .markers_list_box {
        border: 1px solid #DDD;
    }

    .markers_pos_hander {
        display: flex;
        justify-content: space-between;
        height: 40px;
        align-items: center;
        font-family: Microsoft YaHei;
        font-weight: bold;
        font-size: 16px;
        color: #333333;

    }

    .markers_hander {
        width: 100%;
        height: 50px;
        position: relative;
        border-bottom: 1px solid #ccc;

        .markers_hander_box {
            width: 100%;
            height: 100%;
            background: #F8F8F8;
            opacity: 0.6;
        }

        .markers_hander_pos {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: row;
            font-weight: 900;

        }

        .markers_hander_left {
            width: 80px;
            font-size: 14px;
            color: #333;
            display: flex;
            justify-content: center;
            align-items: center;
            // border-right: 1px solid #ccc;
        }

        .markers_hander_right {
            flex: 1;
            display: flex;
            color: #333;
            justify-content: center;
            align-items: center;
        }
    }

    .markers_box {
        width: 100%;
        height: 170px;
        overflow-y: auto;
    }

    .markers_pos_bttom {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 10px;
        margin-bottom: 10px;
    }

    .markers_list_zw {
        width: 100%;
        height: 120px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 16px;
        color: #999;
    }

    .markers_list {
        display: flex;
        flex-direction: row;
        // height: 29px;
        cursor: pointer;
        color: #333;
        border-bottom: 1px solid #DDD;

        .markers_list_left {
            width: 80px;
            font-size: 14px;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .markers_list_right {
            flex: 1;
            // display: flex;
            // justify-content: center;
            // align-items: center;
            padding: 10px 3px;
            line-height: 18px;
            text-align: center;
        }
    }

    .markers_list_active {
        color: #01A2A8;
    }
}

.markers_pos_active {
    width: 190px;
}

.equipment_pos {
    position: absolute;
    top: 10px;
    left: 410px;
    width: 190px;
    height: 140px;
    background-color: #fff;
    border-radius: 5px;

    .equipment_pos_item {
        display: flex;
        width: 100%;
        height: 20px;
        flex-direction: row;
        align-items: center;
        padding-left: 10px;

        .equipment_pos_item_dx {
            width: 18px;
            height: 18px;
            background: #FFFFFF;
            border-radius: 2px;
            border: 1px solid #DDDDDD;
        }

        .equipment_pos_item_img {
            width: 18px;
            // height: 16px;
            margin-right: 10px;
        }
    }
}

.equipment_pos_active {
    top: 45px;
    left: 0px;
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
        width: 1060px;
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