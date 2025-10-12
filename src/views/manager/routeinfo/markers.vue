<template>
    <div class="city-map" style="width: 100%; height: 100%;position: relative;">
        <mapText :markers="markers" :lineData="lineData" :isWhite="isWhite" @onClickGif="getMapItem" isLineFit
            @onMapClick="polyMarkerList = []" :isPoly="mapIsPoly" @onPolyMarkerClick="onPolyMarkerClick"
            @onClickLine="polyMarkerList = []">
            <div class="polyMarkerListBox" v-if="polyMarkerList && polyMarkerList.length">
                <div class="close el-icon-close" @click="polyMarkerList = []"></div>
                <div class="item" v-for="(v, i) in polyMarkerList" :key="i" @click="getMapItem(v)">
                    {{ v.devName }}
                </div>
            </div>
        </mapText>
        <div class="markers_pos" :class="isMarkers ? '' : 'markers_pos_active'">
            <div class="markers_pos_hander">
                轨迹列表
                <div @click="addisMarkers" style="cursor: pointer;">
                    <span>{{ isMarkers ? '列表展开' : '列表收起' }}</span> <img style="width: 12px;margin-left: 10px;"
                        :src="isMarkers ? zsImg : sqImg" alt="" srcset="">
                </div>
                <!-- <i @click="addisMarkers" :class="isMarkers?'el-icon-arrow-right':'el-icon-arrow-left'"></i> -->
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
                    <div class="markers_list" v-for="(item, index) in historyList" @click="addHistory(item, index)"
                        :key="index" :class="historyIndex == index ? 'markers_list_active' : ''">
                        <div class="markers_list_left" style="width: 60px;">{{ pageNum == 1 ? index + 1 : (pageNum - 1)
                            * 10 + index + 1
                            }}</div>
                        <div class="markers_list_left">{{ item.trailUuid }}</div>
                        <div class="markers_list_right">{{ item.tracks.enterTime }}</div>
                        <div class="markers_list_right">{{ item.tracks.exitTime }}</div>
                    </div>
                    <div class="markers_list_zw" v-if="historyList.length == 0">暂无数据</div>
                </div>
            </div>
            <div class="markers_pos_bttom" v-if="isMarkers">
                <el-pagination background @current-change="getCurrent" layout="prev, pager, next" :total="total">
                </el-pagination>
            </div>
        </div>
        <div class="markers_right_logo" :class="isImg ? '' : 'isImg_active'" @click="addImgs"><span>{{ isImg ? '轨迹展开' :
            '轨迹收起'
                }}</span> <img style="width: 12px;margin-left: 10px;" :src="isImg ? zsImg : sqImg" alt="" srcset="">
        </div>
        <div class="markers_right" v-if="isImg">
            <el-timeline style="padding: 0;">
                <el-timeline-item v-for="(activity, index) in olMapMarkers" v-if="!activity.type" :key="index"
                    :color="'#01A2A8'" :size="'normal'" :timestamp="activity.devName">
                    {{ activity.captureTime }}
                </el-timeline-item>
            </el-timeline>
        </div>
        <div class="equipment_pos" style="height: 240px;" :class="isMarkers ? '' : 'equipment_pos_active'">
            <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">
                <div class="equipment_pos_item" v-for="item in equipmentList" :key="item.id">

                    <img :src="item.img" class="equipment_pos_item_img" alt="" srcset="">
                    <el-checkbox :label="item.stateType" :key="item.id">{{ item.title + ' ' + item.num }}</el-checkbox>

                </div>
            </el-checkbox-group>
        </div>
        <div class="quey_pof" v-if="isMaxTan">
            <div class="quey_pof_center">
                <div class="pof_hander">
                    <span class="pof_hander_size">{{ stateNameObj[stateFrom.stateType] }}</span>
                    <img class="pof_hander_img" @click="isMaxTan = false" src="../../../assets/images/bigScreen/gbx.png"
                        alt="" srcset="">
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
                        <img class="pof_list_right_img" v-for="item in stateFrom.imagesArry" :src="item" alt=""
                            srcset="">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import mapText from '../../bigScreen/components/mapText.vue'
export default {
    components: {
        mapText
    },
    props: {
        historyList: {
            type: Array,
        },
        pageNum: {
            type: Number
        },
        total: {
            type: Number
        }
    },
    watch: {
        historyList(n) {
            this.getHistoryList()
        }
    },
    data() {
        return {
            mapIsPoly: true,//地图是否聚合
            polyMarkerList: [],
            checkedCities: [],
            isWhite: true,
            isImg: true,
            isMaxTan: false,
            olMapMarkers: [],
            lineData: {
                lineList: [{
                    points: [],
                    color: '#01A2A8'
                }],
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
            zsImg: require('@/assets/images/logo/zs.png'),
            sqImg: require('@/assets/images/logo/sq.png'),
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
            zhanlist: [],
            isMarkers: true,
            pageSize: 10,
            historyIndex: 0,
        }
    },
    computed: {
        markers() {
            let markerList = this.olMapMarkers
            if (this.lineData.lineList.length) {
                let start_point = this.lineData.lineList[0].points[0];
                let lastLine = this.lineData.lineList[this.lineData.lineList.length - 1];
                let end_point = lastLine.points[lastLine.points.length - 1];
                markerList.push({
                    type: 'start_point',
                    ...start_point,
                    devName: '起点',
                    iconStyle: {
                        img: require('@/assets/images/logo/start_point.png'),
                        size: .9
                    }
                }, {
                    type: 'end_point',
                    ...end_point,
                    devName: '终点',
                    iconStyle: {
                        img: require('@/assets/images/logo/end_point.png'),
                        size: .9
                    }
                })
            }
            return markerList
        }
    },
    methods: {
        addImgs() {
            this.isImg = !this.isImg
        },
        onPolyMarkerClick(e) {
            console.log('聚合列表：', e)
            this.polyMarkerList = e
        },
        getHistoryList() {
            this.checkedCities = ['BorderWeighingCapture', 'GantryCapture', 'ProvCapture', 'ServiceAreaCapture', 'StationCapture', 'FeeStationExit', 'FeeStationEnter', 'FeeRecord']
            this.historyIndex = 0
            this.isMarkers = true
            this.lineData.lineList = []
            this.olMapMarkers = []
            this.equipmentList.map(item => {
                item.num = 0
            })
            if (this.historyList.length && this.historyList[0].points.length) {
                this.historyList[0].raodTrailList.map(item => {
                    this.lineData.lineList.push({
                        color: '#01A2A8',
                        points: item.pathsList
                    })
                })
                this.historyList[0].points.map(item => {
                    if (item.latitude && item.longitude) {
                        this.olMapMarkers.push(item)
                    }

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
        addisMarkers() {
            this.isMarkers = !this.isMarkers
        },
        // 分页
        getCurrent(row) {
            // this.pageNum = row
            this.$emit('getCurrentInfo', row)
            // 
        },

        // 获取图层传来信息
        getMapItem(row) {
            this.polyMarkerList = []
            if (['start_point', 'end_point'].includes(row.type)) return
            this.isMaxTan = true
            this.stateFrom = {
                stateType: row.stateType,
                captureTime: row.captureTime,
                devCode: row.devCode,
                devName: row.devName,
                imagesArry: row.imagesArry.split(','),
            }
            console.log(this.stateFrom)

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
                            if (item.latitude && item.longitude) {
                                this.olMapMarkers.push(item)
                            }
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
            this.equipmentList.map(item => {
                item.num = 0
            })
            row.raodTrailList.map(item => {
                this.lineData.lineList.push({
                    color: '#01A2A8',
                    points: item.pathsList
                })
            })
            this.checkedCities = ['BorderWeighingCapture', 'GantryCapture', 'ProvCapture', 'ServiceAreaCapture', 'FeeStationExit', 'StationCapture', 'FeeStationEnter', 'FeeRecord']
            if (row.points.length) {
                row.points.map(item => {
                    if (item.latitude && item.longitude) {
                        this.olMapMarkers.push(item)
                    }
                })
                console.log(this.olMapMarkers, 'olMapMarkers')
                this.zhanlist = [...this.olMapMarkers]
                console.log(this.zhanlist, 'zhanlist')
                this.equipmentList.map(item => {
                    this.olMapMarkers.map(kitm => {
                        if (kitm.stateType == item.stateType) {
                            item.num++
                        }
                    })
                })
            }
        },
    },
}
</script>
<style lang="scss" scoped>
.markers_pos {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 400px;
    height: 100%;
    padding: 0 10px;
    background-color: #fff;

    //   overflow-y: auto;
    .markers_list_box {
        border: 1px solid #DDD;
        height: calc(100% - 80px);
        border-bottom: none;
    }

    .markers_pos_hander {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: Microsoft YaHei;
        font-size: 14px;
        height: 40px;
        line-height: 40px;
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
            //   font-size: 14px;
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
        height: calc(100% - 38px);
        overflow-y: auto;
    }

    .markers_pos_bttom {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 10px;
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
    width: 240px;
}

.markers_list_zw {
    width: 100%;
    height: 270px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    color: #999;
}

.markers_right {
    position: absolute;
    top: 5%;
    right: 20px;
    width: 240px;
    height: 80%;
    padding: 20px;
    background-color: #fff;
    overflow: auto;
}

.markers_right_logo {
    position: absolute;
    top: 5%;
    right: 270px;
    width: 100px;
    height: 30px;
    display: flex;
    cursor: pointer;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    background-color: #fff;
    border-radius: 5px;
}

.isImg_active {
    right: 30px;
}

.equipment_pos {
    position: absolute;
    top: 10px;
    left: 410px;
    width: 210px;
    height: 240px;
    background-color: #fff;
    border-radius: 5px;

    .equipment_pos_item {
        display: flex;
        width: 100%;
        height: 30px;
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
    top: 55px;
    left: 10px;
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

.polyMarkerListBox {
    height: 220px;
    width: 180px;
    position: relative;
    background-color: #fff;

    .close {
        position: absolute;
        right: -30px;
        top: -20px;
        cursor: pointer;
        font-size: 26px;
    }

    .item {
        height: 30px;
        line-height: 30px;
        cursor: pointer;
    }
}
</style>