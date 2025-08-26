<template>
    <div class="pie3d-wrapper" :style="containerStyle">
        <!-- 图表容器 -->
        <div ref="chartRef" class="pie3d-chart"></div>

        <!-- 中心文本和底部装饰图（可根据需要取舍） -->
        <div v-if="centerText" class="center-text" :style="centerTextStyle">
            {{ centerText }}
        </div>
        <div v-if="bottomImage" class="bottom-image" :style="{ backgroundImage: `url(${bottomImage})` }"></div>
    </div>
</template>

<script>
// 修正引入方式
require('echarts-gl') // 必须在 echarts 之后引入

export default {
    name: 'Pie3DChart',
    props: {
        // 核心数据：[{name: '名称', value: 数值}, ...]
        data: {
            type: Array,
            required: true,
            validator: (value) => {
                return value.every(item =>
                    item.hasOwnProperty('name') && item.hasOwnProperty('value')
                )
            }
        },

        // 颜色数组：按数据顺序对应扇形颜色
        colors: {
            type: Array,
            default: () => [
                '#2B99EE', '#EB7A6A', '#4FED7D',
                '#47D8E1', '#E1CD47', '#4F5AED', '#E19D47'
            ]
        },

        // 环形内径比例（0-1之间，值越大环越细）
        innerRadiusRatio: {
            type: Number,
            default: 0.75
        },

        // 容器样式：可自定义宽高、边距等
        containerStyle: {
            type: Object,
            default: () => ({
                width: '100%',
                height: '100%',
                position: 'relative'
            })
        },

        // 中心显示文本（可选）
        centerText: {
            type: String,
            default: '车辆运力'
        },

        // 中心文本样式（可选）
        centerTextStyle: {
            type: Object,
            default: () => ({
                position: 'absolute',
                left: '50%',
                top: '48%',
                transform: 'translate(-50%,-50%)',
                width: '50px',
                height: '34px',
                lineHeight: '34px',
                textAlign: 'center',
                background: 'linear-gradient(90deg, #1A9AEC, transparent)',
                borderRadius: '50%',
                color: '#f6f9fe',
                fontSize: '10px',

            })
        },

        // 底部装饰图（可选）
        bottomImage: {
            type: String,
            default: ''
        },

        // 3D视角配置
        viewOptions: {
            type: Object,
            default: () => ({
                alpha: 37,    // 上下旋转角度
                beta: 110,     // 左右旋转角度
                distance: 110 // 视角距离（值越小图表越大）
            })
        }
    },
    data () {
        return {
            chart: null,      // echarts实例
            hoveredIndex: -1  // 当前悬停的扇形索引
        }
    },
    watch: {
        // 数据变化时更新图表
        data: {
            deep: true,
            handler () {
                this.updateChart()
            }
        },
        // 颜色变化时更新图表
        colors: {
            deep: true,
            handler () {
                this.updateChart()
            }
        },
        // 视角配置变化时更新
        viewOptions: {
            deep: true,
            handler () {
                this.updateChart()
            }
        }
    },
    mounted () {
        // 初始化图表
        this.initChart()
        // 监听窗口大小变化
        window.addEventListener('resize', this.handleResize)
    },
    beforeDestroy () {
        // 销毁图表实例
        if (this.chart) {
            this.chart.dispose()
        }
        // 移除事件监听
        window.removeEventListener('resize', this.handleResize)
    },
    methods: {
        // 初始化图表
        initChart () {
            // 确保 this.$refs.chartRef 存在
            if (!this.$refs.chartRef) return
            // 创建实例
            this.chart = this.$echarts.init(this.$refs.chartRef)
            // 设置配置项
            const option = this.getChartOption()
            this.chart.setOption(option)
            // 绑定交互事件
            this.bindEvents()
        },

        // 更新图表
        updateChart () {
            if (!this.chart) return
            const option = this.getChartOption()
            this.chart.setOption(option)
        },

        // 处理窗口大小变化
        handleResize () {
            if (this.chart) {
                this.chart.resize()
            }
        },

        // 绑定鼠标交互事件
        bindEvents () {
            // 鼠标悬停事件
            this.chart.on('mouseover', (params) => {
                if (this.hoveredIndex === params.seriesIndex) return

                // 取消上一个悬停扇形的高亮
                if (this.hoveredIndex !== -1) {
                    this.resetSectorStyle(this.hoveredIndex, false)
                }

                // 高亮当前扇形
                this.highlightSector(params.seriesIndex, true)
                this.hoveredIndex = params.seriesIndex
            })

            // 鼠标移出图表事件
            this.chart.on('globalout', () => {
                if (this.hoveredIndex !== -1) {
                    this.resetSectorStyle(this.hoveredIndex, false)
                    this.hoveredIndex = -1
                }
            })
        },

        // 高亮扇形
        highlightSector (index, isHovered) {
            const option = this.chart.getOption()
            const seriesItem = option.series[index]
            if (!seriesItem) return

            // 更新参数方程
            seriesItem.parametricEquation = this.getParametricEquation(
                seriesItem.pieData.startRatio,
                seriesItem.pieData.endRatio,
                seriesItem.pieStatus.selected,
                isHovered,
                seriesItem.pieStatus.k,
                isHovered ? seriesItem.pieData.value + 5 : seriesItem.pieData.value
            )
            seriesItem.pieStatus.hovered = isHovered

            this.chart.setOption(option)
        },

        // 重置扇形样式
        resetSectorStyle (index, isHovered) {
            const option = this.chart.getOption()
            const seriesItem = option.series[index]
            if (!seriesItem) return

            seriesItem.parametricEquation = this.getParametricEquation(
                seriesItem.pieData.startRatio,
                seriesItem.pieData.endRatio,
                seriesItem.pieStatus.selected,
                isHovered,
                seriesItem.pieStatus.k,
                seriesItem.pieData.value
            )
            seriesItem.pieStatus.hovered = isHovered

            this.chart.setOption(option)
        },

        // 生成3D扇形参数方程
        getParametricEquation (startRatio, endRatio, isSelected, isHovered, k, h) {
            const midRatio = (startRatio + endRatio) / 2
            const startRadian = startRatio * Math.PI * 2
            const endRadian = endRatio * Math.PI * 2
            const midRadian = midRatio * Math.PI * 2

            // 单个扇形不启用选中效果
            if (startRatio === 0 && endRatio === 1) {
                isSelected = false
            }

            // 计算位移和放大比例
            const offsetX = isSelected ? Math.cos(midRadian) * 0.1 : 0
            const offsetY = isSelected ? Math.sin(midRadian) * 0.1 : 0
            const hoverRate = isHovered ? 1.05 : 1

            return {
                u: { min: -Math.PI, max: Math.PI * 3, step: Math.PI / 32 },
                v: { min: 0, max: Math.PI * 2, step: Math.PI / 20 },
                x (u, v) {
                    if (u < startRadian) return offsetX + Math.cos(startRadian) * (1 + Math.cos(v) * k) * hoverRate
                    if (u > endRadian) return offsetX + Math.cos(endRadian) * (1 + Math.cos(v) * k) * hoverRate
                    return offsetX + Math.cos(u) * (1 + Math.cos(v) * k) * hoverRate
                },
                y (u, v) {
                    if (u < startRadian) return offsetY + Math.sin(startRadian) * (1 + Math.cos(v) * k) * hoverRate
                    if (u > endRadian) return offsetY + Math.sin(endRadian) * (1 + Math.cos(v) * k) * hoverRate
                    return offsetY + Math.sin(u) * (1 + Math.cos(v) * k) * hoverRate
                },
                z (u, v) {
                    if (u < -Math.PI * 0.5) return Math.sin(u)
                    if (u > Math.PI * 2.5) return Math.sin(u) * h * 0.1
                    return Math.sin(v) > 0 ? 1 * h * 0.1 : -1
                }
            }
        },

        // 生成图表配置项
        getChartOption () {
            const { data, innerRadiusRatio, colors, viewOptions } = this
            const series = []
            let sumValue = 0
            let startValue = 0

            // 计算总和
            data.forEach(item => sumValue += item.value)

            // 计算k值（控制环的粗细）
            const k = (1 - innerRadiusRatio) / (1 + innerRadiusRatio)

            // 生成每个扇形的配置
            data.forEach((item, index) => {
                const endValue = startValue + item.value
                const startRatio = startValue / sumValue
                const endRatio = endValue / sumValue

                series.push({
                    name: `${item.name}  ${item.value}`,
                    type: 'surface',
                    parametric: true,
                    wireframe: { show: false },
                    pieData: { ...item, startRatio, endRatio },
                    pieStatus: { selected: false, hovered: false, k },
                    parametricEquation: this.getParametricEquation(
                        startRatio,
                        endRatio,
                        false,
                        false,
                        k,
                        // 第一个扇形高度特殊处理（可根据需求调整）
                        index === 0 ? 5 : 15
                    )
                })

                startValue = endValue
            })

            return {
                color: colors,
                tooltip: {
                    formatter: (params) => {
                        if (params.seriesName !== 'mouseoutSeries') {
                            return `${params.seriesName}<br/>
                <span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:${params.color};"></span>
                ${series[params.seriesIndex].pieData.value}`
                        }
                    }
                },
                xAxis3D: { min: -1.2, max: 1.2 },
                yAxis3D: { min: -1.2, max: 1.2 },
                zAxis3D: { min: -1, max: 'dataMax' },
                grid3D: {
                    show: false,
                    boxHeight: 16,
                    top: '-12%',
                    viewControl: viewOptions,
                    postEffect: {
                        enable: false,
                        bloom: { enable: true, bloomIntensity: 0.2 },
                        SSAO: { enable: true, quality: 'medium', radius: 1 }
                    }
                },
                series
            }
        }
    }
}
</script>

<style scoped>
.pie3d-chart {
    width: 100%;
    height: 100%;
    position: relative;
    z-index: 1;
}
</style>