<template>
    <div class="carLocusWrapper">
        <div class="showBtn flex-center" @click="defaultShow = !defaultShow">
            {{ defaultShow ? '轨迹收起' : '轨迹展开' }} <img :src="defaultShow ? zsImg : sqImg"></img>
        </div>
        <div class="carLocus flex-col" :class="{ hide: !defaultShow }">
            <div v-if="deviceData.exceptMsg"  class="warning-tip" :style="{top: mode == '1' ? '18px' : '6px'}">
                <el-tooltip class="item" effect="dark" :content="deviceData.exceptMsg" placement="bottom">
                    <img src="../../assets/no_address.png" class="waring-img"> 
                </el-tooltip>
            </div>
           
            
            
            <div class="topNav flex-items-center" v-if="mode == '1'">
                <div class="navItem" :class="{ active: topNavValue == v.value }" v-for="v in topNav" :key="v.value"
                    @click="onTopNavChaneg(v)">
                    {{ v.name }}
                </div>
            </div>
            <div class="abnormalNum flex-items-center" v-show="mode == '1' && topNavValue == '0'">
                <i class="redDot"></i>
                <span>有抓拍流水无收费流水总数:</span>
                <span class="num">{{ deviceData.exceptNum }}</span>
            </div>
            
            <div class="nodeContent flex-col">
                <!-- 历史轨迹 => 汇总0 按时间1 -->
                <template v-if="topNavValue == '0'">
                    <div class="nodeItem flex-box" v-for="(v, i) in deviceData.trailDevList" :key="i">
                        <div class="nodeItemLeftBox">
                            <div class="dot" :class="{ redDot: v.status == '1' }"></div>
                        </div>
                        <div class="nodeRight flex-col">
                            <div class="nodeTitle" :title="v.devName">
                                {{ v.devName }}
                            </div>
                            <div class="nodeInfo">
                                <div v-for="(node, nodeIndex) in v.trailList" :key="i + '-' + nodeIndex">
                                    <div class="flex-box flex-between">
                                        <div class="type">
                                            <img class="typeImg" :src="typeImg(v.stateType)" /> 
                                            <div class="typeName">
                                            类型：{{typeName(node.stateType) }} 
                                            </div>
                                            
                                            <div v-if="!node.lat || !node.lon">
                                                <img class="noAddressImg" src="../../assets/no_address.png" title="无经纬度">
                                            </div>     
                                        </div>
                                        <div class="imgViewBtn flex-center" @click="onNodeView(node)">
                                            查看
                                        </div>
                                    </div>
                                    <div class="time">
                                        <div>
                                            抓拍时间：{{ node.captureTime }}
                                        </div>
                                        <div v-if="!node.lat || !node.lon">
                                            <img class="noAddressImg" src="../../assets/no_address.png" title="无经纬度">
                                        </div>  
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </template>

                <template v-if="topNavValue == '1'">
                    <div class="nodeItem byTime flex-box" v-for="(v, i) in deviceData.trailList" :key="i">
                        <div class="nodeItemLeftBox">
                            <div class="dot flex-center">
                                <div class="whiteDot"></div>
                            </div>
                        </div>
                        <div class="nodeRight flex-col">
                            <div class="nodeTitle" :title="v.captureTime">
                                {{ v.captureTime }} 
                            </div>
                            <div class="nodeInfo">
                                <div class="flex-box flex-between">
                                    <div class="type">
                                        <img class="typeImg" :src="typeImg(v.stateType)" /> 
                                        <div class="typeName">
                                           类型：{{typeName(v.stateType) }} 
                                        </div>
                                        
                                        <div v-if="!v.lat || !v.lon">
                                            <img class="noAddressImg" src="../../assets/no_address.png" title="无经纬度">
                                        </div>     
                                    </div>
                                    <div class="imgViewBtn flex-center" @click="onNodeView(v)">
                                        查看
                                    </div>
                                </div>
                                <div class="time">
                                    抓拍设备：{{ v.devName }}
                                </div>
                            </div>
                        </div>
                    </div>
                </template>

            </div>
        </div>
    </div>

</template>
<script>

export default {
    name: 'carLocus',
    props: {
        timeList: {
            type: Array,
            default() {
                return []
            }
        },
        deviceData: {
            type: Object,
            default() {
                return {
                    exceptNum: 0,
                    trailDevList: [],
                    trailList: []
                }
            }
        },
        mode: {
            type: String,
            default: '1',// 1 2  2为单独按时间列表
        }
    },
    data() {
        return {
            zsImg: require('@/assets/images/logo/zs.png'),
            sqImg: require('@/assets/images/logo/sq.png'),
            defaultShow: true,
            topNavValue: '0',
            topNav: [
                {
                    name: '汇总',
                    value: '0'
                }, {
                    name: '按时间',
                    value: '1'
                }
            ],
            stateTypeMap: {
                'BorderWeighingCapture': {
                    name: '省界称重',
                    img: require('@/assets/images/logo/sjcz.png')
                },
                'GantryCapture': {
                    name: '门架牌识',
                    img: require('@/assets/images/logo/mjsxt.png')
                },
                'ProvCapture': {
                    name: '省界抓拍',
                    img: require('@/assets/images/logo/sjzp.png')
                },
                'ServiceAreaCapture': {
                    name: '服务区抓拍',
                    img: require('@/assets/images/logo/fwq.png')
                },
                'StationCapture': {
                    name: '收费站抓拍',
                    img: require('@/assets/images/logo/sfz.png')
                },
                'FeeStationEnter': {
                    name: '收费站入口流水',
                    img: require('@/assets/images/logo/gsrk.png')
                },
                'FeeStationExit': {
                    name: '收费站出口流水',
                    img: require('@/assets/images/logo/gsck.png')
                },
                'FeeRecord': {
                    name: '门架流水',
                    img: require('@/assets/images/logo/kk.png')
                },
            },
        }
    },
    methods: {
        typeName(type) {
            try {
                return this.stateTypeMap[type].name
            } catch (error) {
                return type
            }
        },
        typeImg(type) {
            try {
                return this.stateTypeMap[type].img
            } catch (error) {
                return type
            }
        },
        onTopNavChaneg(v) {
            this.topNavValue = v.value
            this.$emit('onTopNavChange', v, v.value)
        },
        onNodeView(node) {
            this.$emit('onNodeView', node)
        }
    },
    created() {
        if (this.mode == '2') {
            this.topNavValue = '1'
        }
    },
}
</script>
<style lang="scss" scoped>
.carLocus.hide {
    display: none;
}

.carLocusWrapper {
    position: absolute;
    top: 20px;
    right: 20px;
    height: 0;
    height: 100%;

    .showBtn {
        box-shadow: 0px 2px 10px 0px rgba(153, 153, 153, 0.4);
        border-radius: 2px;
        width: 110px;
        height: 32px;
        background-color: #fff;
        cursor: pointer;
        font-weight: 400;
        font-size: 14px;
        color: #333333;
        position: absolute;
        left: -120px;
        top: 0;

        img {
            height: 12px;
            width: 12px;
            margin-left: 10px;
        }
    }
}

.carLocus {
    position: relative;
    width: 320px;
    box-sizing: border-box;
    padding: 20px;
    height: calc(100% - 40px);
    background-color: #fff;
    overflow: hidden;
    box-shadow: 0px 2px 10px 0px rgba(153, 153, 153, 0.4);
    border-radius: 2px;
    .warning-tip {
        position: absolute;
        right: 20px;
        .waring-img {
            width: 19px;
            height: 19px;
        }
    }


    .topNav {
        border-bottom: 1px solid #ddd;

        .navItem {
            font-weight: 400;
            font-size: 14px;
            color: #333333;
            cursor: pointer;
            margin-right: 58px;
            padding-bottom: 10px;
            position: relative;
        }

        .navItem:last-child {
            margin-right: 0;
        }

        .navItem.active {
            font-weight: bold;
            font-size: 14px;
            color: #01A2A8;

            &:after {
                content: '';
                width: 100%;
                height: 3px;
                background-color: #01A2A8;
                display: inline-block;
                position: absolute;
                left: 0;
                bottom: -2px;
            }
        }
    }

    .abnormalNum {
        font-weight: 400;
        font-size: 14px;
        color: #333333;
        height: 56px;
        border-bottom: 1px solid transparent;
        /* 设置边框宽度 */
        border-image: repeating-linear-gradient(to right,
                #ddd 0,
                #ddd 4px,
                transparent 4px,
                transparent 8px) 1 stretch;

        .redDot {
            width: 13px;
            height: 13px;
            background: #FF3C1B;
            border-radius: 50%;
            margin-right: 10px;
        }

        .num {
            font-weight: bold;
            font-size: 20px;
            color: #FF3C1B;
            margin-left: 6px;
        }
    }

    .nodeContent {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        margin-top: 12px;

        .nodeItem {
            padding-top: 1px;

            .nodeItemLeftBox {
                position: relative;

                .dot {
                    width: 13px;
                    height: 13px;
                    background: #01A2A8;
                    border-radius: 50%;
                    position: relative;
                    z-index: 3;

                    .whiteDot {
                        background-color: #fff;
                        border-radius: 50%;
                        width: 6px;
                        height: 6px;
                        position: absolute;
                        z-index: 5;
                    }
                }

                .redDot {
                    background: #FF3C1B;
                }

                &:after {
                    content: '';
                    top: 0px;
                    left: 6px;
                    width: 0px;
                    height: 100%;
                    display: inline-block;
                    position: absolute;
                    border-left: 1px solid transparent;
                    z-index: 1;
                    /* 设置边框宽度 */
                    border-image: repeating-linear-gradient(to bottom,
                            #01A2A8 0,
                            #01A2A8 4px,
                            transparent 4px,
                            transparent 8px) 1 stretch;

                }
            }

            .nodeRight {
                padding-left: 10px;

                .nodeTitle {
                    font-weight: bold;
                    font-size: 14px;
                    width: 240px;
                    color: #333333;
                    line-height: 1em;
                    margin-top: -1px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                .nodeInfo {
                    font-weight: 400;
                    font-size: 14px;
                    color: #666666;
                    padding: 16px 0;
                    width: 100%;
                    flex: 1;

                    .type {
                        display: flex;
                        align-items: center;
                        width: 170px;
                        word-wrap: break-word;
                        word-break: break-word;
                        white-space: normal;

                        .typeImg {
                            width: 14px;
                        }
                        .typeName {
                            flex-grow: 1;
                        }
                        .noAddressImg {
                            width: 13px;
                            height: 13px;
                            margin-left: 9px;
                            cursor: pointer;
                        }
                    }

                    .time {
                        padding: 10px 0;
                        width: 240px;
                        display: flex;
                    }

                    .imgViewBtn {
                        border-radius: 2px;
                        border: 1px solid #01A2A8;
                        width: 60px;
                        height: 24px;
                        font-weight: 400;
                        font-size: 14px;
                        color: #01A2A8;
                        cursor: pointer;
                    }
                }
            }
        }

        .nodeItem:last-child {
            .nodeItemLeftBox:after {
                display: none;
            }
        }
    }
}
</style>