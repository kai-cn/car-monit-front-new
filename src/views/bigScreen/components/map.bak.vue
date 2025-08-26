<!--
  @file index
  @author wx
  @date 2025-07-28 09:13
-->
<template>
    <div class="bigscreen-container">
        <div id="map"></div>
    </div>
</template>

<script>
import jiangxi from "../jiangxi";
export default {
    name: 'index',
    components: {},
    props: {},
    data() {
        return {
            map: null,
            jiangxiCenter: [115.929412, 28.672836],
            markers: [],
            pointsData: [],
        }
    },
    computed: {},
    mounted() {
        this.initMap();
        // const timer = setInterval(async () => {
        //     const t = await this.fetchPointsData();
        //     t && this.addMarkers();
        // }, 1000 * 60);
        // this.$once("hook:beforeDestroy", () => {
        //     clearInterval(timer);
        // });
    },
    methods: {
        initMap() {
            this.map = new AMap.Map("map", {
                zoom: 9,
                center: this.jiangxiCenter,
                // mapStyle: "amap://styles/09da7ead2e81b2f5a4c18976cff12eb9",
                viewMode: "2D",
                // pitch: 45,
                // showIndoorMap: false,
                // zooms: [7, 18],
                // isHotspot: false,
                // logoVisible: false,
                // showLabel: false,
                // features: [],
                // backgroundColor: "transparent",
            });
            let result = jiangxi;
            // 绘制省界
            const provinceBounds = result.districtList[0].boundaries;
            const provinceMask = new AMap.Polygon({
                path: provinceBounds,
                strokeColor: "rgba(54, 147, 207, 1)",
                strokeWeight: 2,
                fillColor: "transparent",
                fillOpacity: 0,
                strokeStyle: "solid",
                strokeOpacity: 0.6,
            });
            this.map.add(provinceMask);
            const cityDistricts = result.districtList[0].districtList;
            console.log(cityDistricts, "cityDistricts");
            // this.getCityDistricts(cityDistricts);
            // 调整视野范围
            this.map.setFitView();

            // 添加点位
            // setTimeout(async () => {
            //     const t = await this.fetchPointsData();
            //     t && this.addMarkers();
            // }, 100);
        },
        getCityDistricts(cityDistricts) {
            console.log(cityDistricts, "集合");
            const len = cityDistricts.length;
            // 下面的延时必须加 不然会报QPS超限
            cityDistricts.forEach((item, index) => {
                let boundaries = item.boundaries;
                this.drawCityDis(boundaries, index, item.name);
            });
        },
        drawCityDis(cityBounds, index, cityName) {
            console.log("开始绘制");
            const colors = [
                "rgba(28, 95, 160, 1)", // 南昌
                "rgba(26, 94, 159, 1)", // 赣州
                "rgba(38, 84, 137, 1)", // 新余市
                "rgba(55, 98, 141, 1)", // 吉安市
                "rgba(57, 112, 165, 1)", // 抚州市
                "rgba(26, 94, 159, 1)", // 鹰潭
                "rgba(28, 98, 162, 1)", // 景德镇
                "rgba(57, 111, 165, 1)", // 九江市
                "rgba(114, 151, 187, 1)", // 宜春市
                "rgba(27, 94, 161, 1)", // 萍乡市
                "rgba(112, 149, 186, 1)", // 上饶市
                // 添加更多颜色以覆盖所有市区
            ];
            cityBounds.forEach((boundary) => {
                const polygon = new AMap.Polygon({
                    path: boundary,
                    strokeColor: colors[index],
                    strokeWeight: 2,
                    fillColor: colors[index],
                    fillOpacity: 0.5,
                    strokeStyle: "solid",
                    strokeOpacity: 0.8,
                });
                // 计算市区中心点
                const cityPolygon = new AMap.Polygon({
                    path: boundary,
                });
                const center = cityPolygon.getBounds().getCenter();
                // 添加市区名字的文本标签
                const cityText = new AMap.Text({
                    position: center,
                    text: cityName,
                    offset: new AMap.Pixel(0, -10), // 调整文本位置
                    style: {
                        fontSize: "12px",
                        color: "#fff",
                        backgroundColor: "rgba(0, 0, 0, 0)",
                        padding: "5px",
                        border: "none",
                        whiteSpace: "nowrap",
                        textAlign: "center",
                    },
                });
                this.map.add(polygon);
                this.map.add(cityText);
            });
        },
    }
}
</script>

<style scoped lang="scss">
#map {
    width: 100%;
    height: 100%;
}

.bigscreen-container {
    width: 100%;
    height: 100%;
    position: relative;
    /* 添加相对定位 */
}
</style>