<!--
  @file search
  @author wx
  @date 2025-08-08 16:55
-->
<template>
    <div class="search-container">
        <div class="search-item search-time">
            <slot name="time"></slot>
        </div>
        <div class="search-item search-fu" style="flex: 1.2;">
            <slot name="fu"></slot>
        </div>
        <div class="search-item search-fu">
           <slot name="select"></slot>
        </div>
        <div class="search-item search-select">
           <slot name="sou"></slot>
        </div>
    </div>
</template>

<script>
export default {
    name: 'search',
    components: {},
    props: {},
    data() {
        return {}
    },
    computed: {},
    created() { },
    methods: {}
}
</script>

<style scoped lang="scss">
.search-container {
    width: 100%;
    position: absolute;
    left: 0;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 99;
    .search-time,.search-fu{
       flex: 1;
       margin-right: 10px;
    }
    .search-select{
        flex: 1;
    }
    .search-item {
        height: 36px;
        background-color: #083856;
        border: 1px solid #1e476c;
        position: relative;
        display: flex;
        align-items: center;
        &:after {
            content: "";
            width: 12px;
            height: 100%;
            position: absolute;
            top: 0;
            left: 0;
            background-image: linear-gradient(0deg,
                    #1A8EA9 2px,
                    transparent 2px,
                    transparent calc(100% - 2px),
                    #1A8EA9 calc(100% - 2px)),
                linear-gradient(0deg,
                    #1A8EA9 10px,
                    transparent 10px,
                    transparent calc(100% - 10px),
                    #1A8EA9 calc(100% - 10px));
            background-size: 100% 100%, 2px 100%;
            background-repeat: no-repeat;
        }

        &::before {
            content: "";
            width: 12px;
            height: 100%;
            position: absolute;
            top: 0;
            right: 0;
            background-image: linear-gradient(0deg,
                    #1A8EA9 2px,
                    transparent 2px,
                    transparent calc(100% - 2px),
                    #1A8EA9 calc(100% - 2px)),
                linear-gradient(0deg,
                    #1A8EA9 10px,
                    transparent 10px,
                    transparent calc(100% - 10px),
                    #1A8EA9 calc(100% - 10px));
            background-size: 100% 100%, 2px 100%;
            background-repeat: no-repeat;
            background-position: right;
        }

        ._head {
            display: flex;
            justify-content: space-between;

            ._title {
                font-size: 18px;
                font-family: Microsoft YaHei;
                font-weight: bold;
                color: #00eaff;
                line-height: 38px;
            }

            ._close {
                cursor: pointer;
                position: absolute;
                top: 21px;
                right: 24px;
            }
        }

        .info_title {
            display: flex;
            align-items: center;
            height: 58px;
            padding: 0 30px;
            background-color: #033154;
            margin: 30px 0 0 0;

            span {
                font-size: 16px;
                font-family: Microsoft YaHei;
                font-weight: bold;
                color: #ffffff;
                margin: 0 0 0 10px;
            }
        }
    }
}
</style>