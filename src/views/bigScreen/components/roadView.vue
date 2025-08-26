<!--
  功能：功能描述
  作者：wy
  时间：2025年08月03日 15:24:17
  版本：v1.0
  修改记录：
  修改内容：
  修改人员：
  修改时间：
-->
<template>
    <div class="road-view">
        <div class="start-value road-value">{{ startValue }}</div>
        <slot>
            <div class="middle-value"></div>
        </slot>
        <div class="end-value road-value">{{ endValue }}</div>
    </div>
</template>

<script>
export default {
    name: 'demo',
    props: {
        startValue: {
            type: String,
            default: ''
        },
        endValue: {
            type: String,
            default: ''
        }
    },
    components: {},
    data () {
        return {}
    },
    watch: {},
    methods: {},
    created () {
    },
}
</script>

<style lang='scss' scoped>
.road-view {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 100%;
    gap: 12px;
}

.road-value {
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    color: #F6F9FE;
}

.middle-value {
    flex: 1;
    height: 8px;
    background: url('~@/assets/images/bigScreen/road.png') no-repeat;
    background-size: 100% 100%;
}
</style>
