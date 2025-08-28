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
                    :key="item.dictValue"
                    :label="item.dictLabel"
                    :value="item.dictValue">
                    </el-option>
                </el-select>
            </template>
            <!-- luduanTypeList -->
            <template #fu>
                
                <el-select v-model="value" style="width: 120px;" placeholder="请选择" class="date-select" popper-class="select-popper">
                    <el-option
                    v-for="item in options"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value">
                    </el-option>
                </el-select>
                <el-select v-model="value" style="width: 120px;" placeholder="请选择" class="date-select" popper-class="select-popper">
                    <el-option
                    v-for="item in options"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value">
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
        <div class="btn-back" @click="handleBack" v-if="currentLevel != 'province'">
            <img src="@/assets/images/bigScreen/back.png" alt="">
            <span>返回</span>
        </div>
        <div class="order-legend" v-show="currentLevel != 'province' && legendType == 1">
            <orderLegend ref="orderLegend" @change="orderChange"></orderLegend>
        </div>
        <mapLegend ref="legend" :type="legendType" @change="legendChange" v-show="currentLevel == 'province'">
        </mapLegend>

        <div class="city-map" ref="cityMap" style="width: 100%; height: 100%;"></div>
        <detailPopup ref="detailPopup" v-if="visiblePopup" @closeModal="closePopup"></detailPopup>
        <div class="select-dialog" v-if="detailFlag">
            <div class="select-title"><span>{{ detailTitle }}</span>{{ legendType == 1 ? '订单' : '企业' }}列表</div>
            <div class="close-btn" @click="closeSelect"></div>
            <div class="dg-cnt">
                <div class="dg-item" v-for="value in detailList" @click="detailChange(value)">{{ legendType == 1 ?
                    value.numberCode :
                    value.name }}
                </div>
            </div>
        </div>
    </div>
</template>

<script>
const jxGeoJson = require(`./geoJson/360000.json`)
const jaGeoJson = require(`./geoJson/360800.json`)
import boxTitle from './boxTitle.vue';
import mapLegend from './mapLegend.vue';
import orderLegend from './orderLegend.vue';
import searchBox from './searchBox.vue';
import detailPopup from './detailPopup.vue';
import * as echarts from 'echarts';
import { orderAndEnterprise, orderAndEnterpriseInfo } from '@/api/bigscreen'
import dayjs from "dayjs";
export default {
    name: 'leftTop',
    components: { boxTitle, mapLegend, searchBox, detailPopup, orderLegend },
    props: {},
    data() {
        return {
            visiblePopup: false,
            luduanType:'',
            escapedType:'',
            luduanTypeList:[],
            escapedTypeList:[],
            options: [{
            value: '选项1',
            label: '黄金糕'
            }, {
            value: '选项2',
            label: '双皮奶'
            }, {
            value: '选项3',
            label: '蚵仔煎'
            }, {
            value: '选项4',
            label: '龙须面'
            }, {
            value: '选项5',
            label: '北京烤鸭'
            }],
            roadList:[

            ],
            value: '',
            queryParams: {
                startTime: dayjs().format('YYYY-MM'),
                endTime: dayjs().format('YYYY-MM'),
                code: '360000-360800'
            },
            selectAreaCode: ['360800'],
            option: {
                grid: {
                    left: "-30%",
                    right: "-30%",
                    containLabel: true,
                },
                // tooltip: {
                //     trigger: 'item',
                //     formatter: '<div>{c}</div>'
                // },
                visualMap: {
                    type: 'continuous',         // 类型可以是 continuous 或 piecewise，这里用连续的
                    min: 0,                     // 根据你的实际 value 范围设置，比如最小是 0
                    max: 10000,                  // 根据你的实际 value 最大值设置，比如 1000
                    inRange: {
                        color: ['#094672']        // ✅ 所有 value，无论高低，都显示为同一个颜色：深蓝色
                    },
                    show: false                 // 不显示 visualMap 组件（滑块/图例）
                },
                series: {
                    name: '江西省',
                    type: 'map',
                    map: '江西省', // 对应 registerMap 的名称
                    roam: true, // 允许缩放和拖动
                    zoom: 1.5,
                    emphasis: {
                        label: { show: false, color: '#fff' },
                        itemStyle: {
                            areaColor: '#80631E', // 鼠标悬浮时区域颜色
                        }
                    },
                    label: {
                        show: true,
                        color: '#fff',

                    },
                    itemStyle: {
                        borderColor: 'rgba(30, 163, 190, 1)',
                        borderWidth: 1,
                        areaColor: '#07304A',
                        fontSize: 14,
                    },
                    markPoint: {
                        symbol: `image://` + require('@/assets/images/bigScreen/goods.png'), // 自定义路径
                        symbolSize: [45, 45],
                        symbolOffset: [0, -23],
                        label: {
                            offset: [10, -20], // 自定义偏移
                            color: '#fff',    // 文字颜色
                            backgroundColor: '#333', // 文字背景色
                            padding: [5, 5], // 背景padding
                            borderRadius: 4   // 背景圆角
                        },
                        data: []
                    },
                }
            },
            chart: null,
            geoJson: {},
            centerLnglat: [
                {
                    name: '吉州区',
                    areaCode: "360802",
                    center: [
                        114.938399, 27.169479
                    ],
                },
                {
                    name: '青原区',
                    areaCode: "360803",
                    center: [
                        115.181763, 26.883374
                    ],
                },
                {
                    name: '吉安县',
                    areaCode: "360821",
                    center: [
                        114.80671, 27.207934
                    ],
                },
                {
                    name: '吉水县',
                    areaCode: "360822",
                    center: [
                        115.134569, 27.213445
                    ],
                },
                {
                    name: '峡江县',
                    areaCode: "360823",
                    center: [
                        115.230349, 27.585262
                    ],
                },
                {
                    name: '新干县',
                    areaCode: "360824",
                    center: [
                        115.518596, 27.76366
                    ],
                },
                {
                    name: '永丰县',
                    areaCode: "360825",
                    center: [
                        115.555561, 27.134435
                    ],
                },
                {
                    name: '泰和县',
                    areaCode: "360826",
                    center: [
                        114.901755, 26.756118
                    ],
                },
                {
                    name: '遂川县',
                    areaCode: "360827",
                    center: [
                        114.438612, 26.325321
                    ],
                },
                {
                    name: '万安县',
                    areaCode: "360828",
                    center: [
                        114.784694, 26.462085
                    ],
                },
                {
                    name: '安福县',
                    areaCode: "360829",
                    center: [
                        114.411131, 27.348161
                    ],
                },
                {
                    name: '永新县',
                    areaCode: "360830",
                    center: [
                        114.17557, 26.987061
                    ],
                },
                {
                    name: '井冈山市',
                    areaCode: "360881",
                    center: [
                        114.118513, 26.623084
                    ],
                },
            ],
            pointList: [],
            detailFlag: false,
            detailList: [],
            // 1 订单 2 企业
            legendType: 1,
            // 0 流入 1 流出
            legendOrderType: 0,
            areaCode: '',
            // 当前层级: 'province', 'city', 'district'
            currentLevel: 'province',
            breadcrumb: ['province'],
            cityObj: {},
            detailTitle: '',
            districtList: []
        }
    },
    watch: {
        queryParams: {
            handler(n) {
                if (n) {
                    let params = {
                        ...n,
                        code: '360000-' + this.selectAreaCode.join('-')
                    }
                    this.$emit('change', params)
                }
            },
            immediate: true,
            deep: true,
        }
    },
    computed: {
        cityList() {
            return [
                {
                    name: '吉安市',
                    areaCode: '360800',
                    center: [114.956122, 26.942436],
                    children: this.centerLnglat
                },
            ]
        },
        pickerOptions() {
            return {
                disabledDate: (time) => {
                    // 如果 startTime 为空，返回 false，允许选择所有日期
                    if (!this.queryParams.startTime) return false;
                    // 将 startTime 转换为时间戳进行比较
                    return time.getTime() <= new Date(dayjs(this.queryParams.startTime).subtract(1, 'day').format('YYYY-MM-DD HH:mm')).getTime();
                },
            };
        }
    },
    created() { 
        this.getDictMore("escaped_type,luduan_type,").then((response) => {
            console.log(response,'getDictMore')
            this.escapedTypeList = response.data.escaped_type
            this.luduanTypeList = response.data.luduan_type
        });
    },
    mounted() {
        this.initMap();
    },
    beforeDestroy() {
        if (this.chart) {
            this.chart.dispose()
        }
    },
    methods: {
        hanleDatapick() {
            if (this.currentLevel == 'province') {
                this.initJxMap()
            } else if (this.currentLevel == 'city') {
                this.initJaMap()
            } else if (this.currentLevel == 'district') {
                this.initDistrictMap(this.areaCode)
            }
        },
        async codeChange(v) {
            let code = '360000-' + v.join('-')
            this.queryParams.code = code;
            let areaCode = v.length == 2 ? v[1] : v[0];
            this.areaCode = areaCode;
            let geoJson = require(`./geoJson/${areaCode}.json`)
            echarts.registerMap('江西省', geoJson);
            let option = Object.assign({}, this.option);
            let center = v.length == 2 ? this.centerLnglat.filter(item => item.areaCode == areaCode)[0].center : [114.956122, 26.942436]
            option.series.zoom = 1.3
            option.series.center = center
            if (this.legendOrderType == 0) {
                option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/order-in.png')
            } else {
                option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/order-out.png')
            }
            if (v.length == 2) {
                let res = await this.getOrderAndEnterpriseInfo(code);
                option.series.markPoint.data = res
            } else {
                let res = await this.getPoints(code);
                option.series.markPoint.data = res
            }
            this.currentLevel = v.length == 2 ? 'district' : 'city'
            this.renderMap(option);
        },
        handleBack() {
            this.chart.clear()
            if (this.currentLevel == 'city') {
                this.initJxMap()
            } else if (this.currentLevel == 'district') {
                this.initJaMap()
            }
            this.detailFlag = false
            this.detailList = []
            this.selectAreaCode = ['360800']
        },


        async getPoints(areaCode) {
            let params = {
                ...this.queryParams,
                code: areaCode,
                type: this.legendType
            }
            let res = await orderAndEnterprise(params)
            return res.data

        },
        async getOrderAndEnterpriseInfo(areaCode) {
            let params = {
                ...this.queryParams,
                code: areaCode,
                type: this.legendType,
                orderType: this.legendOrderType
            }
            let res = await orderAndEnterpriseInfo(params)
            return res.data
        },
        openPopup() {
            this.visiblePopup = true
        },
        closePopup(v) {
            this.visiblePopup = false
        },
        closeSelect() {
            this.detailFlag = false
        },
        openSelect() {
            this.detailFlag = true
        },
        detailChange(item) {
            if (this.legendType == 2) return this.$message.error("暂未开发");
            this.visiblePopup = true
            this.$nextTick(res => {
                this.$refs.detailPopup.getData({ ...item, type: '1' })
            })
        },

        async initMap() {
            await this.initJxMap()
            let cityMap = this.centerLnglat.map(item => item.name)
            this.chart.on('click', async (params) => {
                if (['吉安市'].includes(params.name) && params.componentType == 'series') {
                    this.chart.clear()
                    this.cityObj = this.cityList.filter(item => item.name == params.name)[0]
                    this.areaCode = this.cityObj['areaCode']
                    this.initJaMap()
                }
                if (cityMap.includes(params.name) && params.componentType == 'series' && this.currentLevel != 'district') {
                    this.chart.clear()
                    let areaCode = this.centerLnglat.filter(item => item.name == params.name)[0].areaCode
                    this.initDistrictMap(areaCode)
                    this.areaCode = areaCode
                }
                if (this.currentLevel == 'province' && params.componentType == 'markPoint') {
                    this.chart.clear()
                    let areaCode = params.data.areaCode
                    this.areaCode = areaCode
                    this.initJaMap()
                }
                if (this.currentLevel == 'city' && params.componentType == 'markPoint') {
                    this.chart.clear()
                    let areaCode = params.data.areaCode
                    this.areaCode = areaCode
                    this.initDistrictMap(areaCode)
                }
                if (this.currentLevel == 'district' && params.componentType == 'markPoint') {
                    let areaCode = params.data.areaCode
                    this.areaCode = areaCode;
                    this.detailList = this.districtList.filter(item => item.name == params.name)
                    this.detailTitle = params.name
                    if (this.detailList.length == 1) {
                        this.detailChange(params.data)
                    } else {
                        this.detailFlag = true;
                    }
                }
            });
        },
        renderMap(option) {
            if (!this.chart) return;
            this.chart.setOption(option);
            window.addEventListener("resize", this.chart.resize);
        },
        //  初始化江西地图
        async initJxMap() {
            const jxCenter = [115.689631, 27.510086]
            echarts.registerMap('江西省', jxGeoJson);
            this.chart = echarts.init(this.$refs.cityMap);
            let option = Object.assign({}, this.option);
            if (this.legendType == 1) {
                option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/goods.png')
            } else {
                option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/company.png')
            }
            option.series.name = '江西省'
            option.series.zoom = 1.5
            option.series.center = jxCenter;
            let code = '360000-360800'
            let res = await this.getPoints(code);
            option.series.markPoint.data = res
            this.renderMap(option);
            // 当前层级: 'province', 'city', 'district'
            this.currentLevel = 'province'
            this.breadcrumb = ['province']
        },
        //  切换
        legendChange(v) {
            this.legendType = v
            this.initJxMap()
        },
        async initJaMap() {
            echarts.registerMap('江西省', jaGeoJson);
            let option = Object.assign({}, this.option);
            if (this.legendType == 1) {
                if (this.legendOrderType == 0) {
                    option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/order-in.png')
                } else {
                    option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/order-out.png')
                }
            } else {
                option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/company.png')
            }
            let code = '360000-360800'
            let res = await this.getPoints(code);
            option.series.markPoint.data = res
            let { name, center } = this.cityObj
            option.series.name = name;
            option.series.zoom = 1.3
            option.series.center = center
            this.renderMap(option);
            // 当前层级: 'province', 'city', 'district'
            this.currentLevel = 'city'
            this.breadcrumb.push('city')
        },
        orderChange(v) {
            this.legendOrderType = v
            if (this.currentLevel == 'city') {
                this.initJaMap()
            } else if (this.currentLevel == 'district') {

                this.initDistrictMap(this.areaCode)
            }
        },
        async initDistrictMap(areaCode) {
            let geoJson = require(`./geoJson/${areaCode}.json`)
            echarts.registerMap('江西省', geoJson);
            let option = Object.assign({}, this.option);
            let code = '360000-360800-' + areaCode
            let res = await this.getOrderAndEnterpriseInfo(code);
            this.districtList = res
            if (this.legendType == 1) {
                if (this.legendOrderType == 0) {
                    option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/order-in.png')
                } else {
                    option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/order-out.png')
                }
                option.series.markPoint.data = res
            } else {
                option.series.markPoint.symbol = `image://` + require('@/assets/images/bigScreen/company.png')
                option.series.markPoint.data = res
            }
            const cityitem = this.centerLnglat.filter(item => item.areaCode == areaCode)[0]
            option.series.name = cityitem.name;
            option.series.zoom = 1.3
            option.series.center = cityitem.center
            this.renderMap(option);
            // 当前层级: 'province', 'city', 'district'
            this.currentLevel = 'district'
            this.breadcrumb.push('district')
        }
    },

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
<style>
    #boxMap .el-date-editor.el-input{
        width: 160px;
    }
</style>
<style scoped lang="scss">
.container {
    width: 100%;
    height: 100%;
    position: relative;
    background: url('~@/assets/images/bigScreen/oracle.png') center center/100% no-repeat;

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