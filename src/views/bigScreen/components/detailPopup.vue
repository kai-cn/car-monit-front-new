<template>
    <div class="map-detail-popup">
        <div class="goods-detail-modal">
            <!-- 头部标题 -->
            <div class="modal-header">
                <h2>货物详情</h2>
                <span class="close-btn" @click="closeModal"></span>
            </div>

            <div class="goods-info-box">
                <div class="goods-title">货物名称货物名称</div>
                <div class="goods-info-grid">
                    <div class="info-item">
                        <label>订单编号：</label>
                        <div>{{ baseInfo.orderNum }}</div>
                    </div>
                    <div class="info-item">
                        <label>下单时间：</label>
                        <div>{{ baseInfo.createTime }}</div>
                    </div>
                    <div class="info-item">
                        <label>发货人：</label>
                        <div>{{ baseInfo.deliverUser }}</div>
                    </div>
                    <div class="info-item">
                        <label>发货地址：</label>
                        <div>{{ baseInfo.deliverAddr }}</div>
                    </div>
                    <div class="info-item">
                        <label>货物名称：</label>
                        <div>{{ baseInfo.goodsName }}</div>
                    </div>
                    <div class="info-item">
                        <label>规格：</label>
                        <div>{{ baseInfo.goodsSpec }}</div>
                    </div>
                    <div class="info-item">
                        <label>收货地址：</label>
                        <div>{{ baseInfo.shippingAddr }}</div>
                    </div>
                    <div class="info-item">
                        <label>发货数量：</label>
                        <div>{{ baseInfo.nums }}{{ getUnitLabel(baseInfo.deliverType) }}</div>
                    </div>
                </div>
            </div>
            <div class="goods-info-box">
                <div class="goods-title">物流信息</div>
                <div class="logistics-nodes-horizontal">
                    <div v-for="(node, index) in pointList" :key="index" class="node-item active"
                        :class="{ 'active': currentNode === index }" @click="setCurrentNode(index)">
                        <div class="node-indicator"></div>
                        <div class="node-content">
                            <div class="node-route">{{ node.addrDetail }}</div>
                            <!-- <div class="node-time">2025-04-16~2025-04-20</div> -->
                        </div>
                    </div>
                </div>
                <!-- 高德地图容器 -->
                <div id="map-container" class="map-container"></div>
            </div>

        </div>
        <div class="goods-detail-mask"></div>
    </div>
</template>

<script>
import { orderAndEnterpriseDetail, getCapacityPos,getTracePos } from '@/api/bigscreen'

// import { order, path } from './orderDate'
export default {
    name: 'GoodsDetailModal',
    data() {
        return {
            nodes: Array(4).fill(null), // 4个物流节点
            currentNode: 0,
            tabs: ['基本信息', '载重信息', '其他信息'],
            currentTab: 0,
            map: null,
            markers: [],
            params: {},
            orderObj: {},
            pointList: [],
            lineList: [],
            nodeList: [],
            baseInfo: {},
            carrierCompanyInfo: {},
            unitList: [{
                label: '件',
                value: 1
            },
            {
                label: '吨',
                value: 2
            },
            {
                label: '箱',
                value: 3
            }
            ],
            wastewaterType:[],
            boatmanType:[],
            goodsType:[],
            boatType:[],
            // order,
            // path,
        };
    },
    mounted() {
        this.initMap();
    },
    methods: {
        getUnitLabel(num) {
            return this.unitList.filter(item => item.value == num)[0]?.label
        },
        closeModal() {
            this.$emit('closeModal', false);
        },
        setCurrentNode(index) {
            // this.currentNode = index;
            // // 切换到对应地图标记点
            // if (this.markers[index]) {
            //     this.map.setCenter(this.markers[index].getPosition());
            //     this.openMarkerWindow(this.markers[index]);
            // }
        },
        initMap() {
            // 加载高德地图API
            this.createMap();
            console.log(this.order);
        },
        createMap() {
            // 创建地图实例
            this.map = new AMap.Map('map-container', {
                zoom: 7,
                center: [116.397428, 39.90923] // 默认中心点
            });
        },
        addMarkers() {
            console.log(this.pointList, 'this.pointList',this.startPos);
            let carIcon = require('@/assets/images/bigScreen/car_point.png')
            let shipIcon = require('@/assets/images/bigScreen/ship_point.png')
            let startIcon = require('@/assets/images/bigScreen/start-icon.png')
            let markerPoint = {}
            this.pointList.forEach((pos, index) => {
                if (index == this.pointList.length) {
                    
                } else {
                    markerPoint = {
                        position: [pos.lnglat.longitude, pos.lnglat.latitude],
                        map: this.map,
                        icon: new AMap.Icon({
                            image: pos.orderType == 1 ? carIcon : shipIcon, // 图片URL
                            size: new AMap.Size(32, 45),    // 图标大小
                            imageSize: new AMap.Size(32, 45) // 图片实际大小
                        }),
                        offset: new AMap.Pixel(-16, -40),
                        title: `节点${index}`,
                        extData: {
                            index,
                            ...pos
                        }
                    }
                }

                const marker = new AMap.Marker(markerPoint);

                // 点击标记点打开信息窗口
                marker.on('click', () => {
                    this.openMarkerWindow(marker);
                    this.currentNode = index;
                });
                this.markers.push(marker);
            });
            let startPoint = {
                position: [this.startPos.longitude, this.startPos.latitude],
                map: this.map,
                icon: new AMap.Icon({
                    image: startIcon, // 图片URL
                    size: new AMap.Size(32, 45),    // 图标大小
                    imageSize: new AMap.Size(32, 45) // 图片实际大小
                }),
                offset: new AMap.Pixel(-16, -40),
                title: `节点${0}`,
                extData: {
                }
            }
            const smarker = new AMap.Marker(startPoint);
            this.markers.push(smarker);
            // 默认打开第一个标记点的信息窗口
            this.openMarkerWindow(this.markers[0]);
        },
        openMarkerWindow(marker) {
            // 关闭所有信息窗口
            this.map.clearInfoWindow();

            // 创建信息窗口内容
            let markerInfo = marker.getExtData();
            let itemInfo = {}
            let content = ``;
            if (markerInfo.orderType == 1) {
                content = this.createWindowShipContent(markerInfo);
            } else {
                content = this.createWindowCarContent(markerInfo);
            }
            // 创建信息窗口
            const infoWindow = new AMap.InfoWindow({
                content,
                offset: new AMap.Pixel(0, -30)
            });

            // 打开信息窗口
            infoWindow.open(this.map, marker.getPosition());

        },
        createWindowCarContent(data) {
            return `
        <div class="map-info-bigscreen">
          <div class="bigscreen-tabs">
            <div class="tab active">基本信息</div>
            <div class="tab"></div>
            <div class="tab"></div>
          </div>
          <div class="bigscreen-content">
            <div class="tab-content">
              <p><strong>承运公司:</strong> ${data.carrierCompany}</p>
              <p><strong>名称:</strong> 全集装箱船 </p>
              <p><strong>MMSI:</strong> 413773479 </p>
              <p><strong>船舶所有人:</strong> -- </p>
              <p><strong>尺寸(L×W×H):</strong>65.8×13.4×-- 米</p>
              <p><strong>最大载重:</strong> 1633 吨 </p>
            </div>
          </div>
        </div>
      `;
        },
        createWindowShipContent(data) {
            return `
        <div class="map-info-bigscreen">
          <div class="bigscreen-tabs">
            <div class="tab active">基本信息</div>
            <div class="tab"></div>
            <div class="tab"></div>
          </div>
          <div class="bigscreen-content">
            <div class="tab-content">
              <p><strong>承运公司:</strong> ${data.carrierCompany}</p>
              <p><strong>名称:</strong> 中型厢式自卸货车 </p>
              <p><strong>车牌:</strong>赣A33890 </p>
              <p><strong>车辆颜色:</strong>黄色</p>
              <p><strong>车辆能源类型:</strong> 电 </p>
              <p><strong>使用性质:</strong> 营运 </p>
              <p><strong>尺寸(L×W×H):</strong> 6995*2200*2500</p>
            </div>
          </div>
        </div>
      `;
        },
        addPath() {
            console.log(this.lineList, 'list');
            // // 获取所有标记点的坐标
            this.lineList.forEach(item => {
                let path1 = new AMap.Polyline({
                    path: item,
                    isOutline: true,
                    outlineColor: '#ffeeff',
                    borderWeight: 2,
                    strokeColor: "#3366FF",
                    strokeOpacity: 1,
                    strokeWeight: 5,
                    lineJoin: 'round',
                    lineCap: 'round',
                    zIndex: 50,
                });
                // 添加到地图
                this.map.add(path1);
            })
            // const path = this.markers.map(marker => marker.getPosition());


            // let pathList = this.path.map(item => {
            //     return [
            //         item.longitude, item.latitude
            //     ]
            // })


            // // 调整地图视野显示全部路径
            this.map.setFitView();
        },
        getData(item) {
            let params = {
                type: item.type,
                id: item.id
            }
            orderAndEnterpriseDetail(params).then(async (res) => {
                let data = res.data
                this.orderObj = data
                this.baseInfo = {
                    orderNum: data.orderNum,
                    createTime: data.createTime,
                    deliverAddr: data.deliverAddr || '',
                    shippingAddr: data.shippingAddr || '',
                    deliverUser: data.deliverUser,
                    goodsSpec: data.goodsSpec,
                    nums: data.nums,
                    goodsName: data.goodsName,
                    deliverType: data.deliverType,
                };
                this.nodeList = [];
                this.lineList = []
                this.pointList = Array.from({ length: data.transitOrder.length }, () => null)
                this.startPos = {}
                data.transitOrder.forEach((item, index) => {
                    console.log(item, index)
                    let lineItem = item.trackPointList.map(u => [u.longitude, u.latitude])
                    this.lineList.push(lineItem);
                    let posItem = {
                        addrDetail: '',
                        carrierCompany: item.carrierCompany,
                        carrierCompanyId: item.carrierCompanyId,
                        orderType: item.orderType,
                        lnglat: item.trackPointList[item.trackPointList.length - 1],
                        mmsi: item.mmsi,
                        carno: item.licensenum,
                    }
                    let addrDetail = ''
                    if (item.orderNo == 1) {
                        this.startPos = item.trackPointList[0]
                        if (item.startPosInfo.posType == 1) {
                            this.baseInfo.deliverAddr = item.startPosInfo.addrDetail
                        } else {
                            this.baseInfo.deliverAddr = item.startPosInfo.portName + item.startPosInfo.wharfName
                        }
                        addrDetail = this.baseInfo.deliverAddr
                        this.pointList[item.orderNo - 1] = {
                            ...posItem,
                            addrDetail
                        }
                    } else if (item.orderNo == 2) {
                        if (item.startPosInfo.posType == 1) {
                            addrDetail = item.startPosInfo.addrDetail
                        } else {
                            addrDetail = item.startPosInfo.portName + item.startPosInfo.wharfName
                        }
                        this.pointList[item.orderNo - 1] = {
                            ...posItem,
                            addrDetail
                        }
                    } else if (item.orderNo == 3) {
                        if (item.startPosInfo.posType == 1) {
                            addrDetail = item.startPosInfo.addrDetail
                        } else {
                            addrDetail = item.startPosInfo.portName + item.startPosInfo.wharfName
                        }
                        this.pointList[item.orderNo - 1] = {
                            ...posItem,
                            addrDetail
                        }
                    }
                    if (item.orderNo == data.transitOrder.length) {
                        if (item.endPosInfo.posType == 1) {
                            this.baseInfo.shippingAddr = item.endPosInfo.addrDetail
                            addrDetail = item.endPosInfo.addrDetail
                        } else {
                            this.baseInfo.shippingAddr = item.endPosInfo.portName + item.endPosInfo.wharfName
                            addrDetail = item.endPosInfo.portName + item.endPosInfo.wharfName
                        }
                        posItem.lnglat = item.trackPointList[item.trackPointList.length - 1]
                        this.pointList[item.orderNo] = {
                            ...posItem,
                            addrDetail
                        }
                    }
                })
                this.carrierCompanyInfo = {};
                // 添加标记点
                this.addMarkers();
                // 添加路径
                this.addPath();
            })
        },
        getDict(){
            this.getDictMore('wastewater_type,boatman_type,goods_type,boat_type').then(res=>{
                this.wastewaterType = res.data.wastewater_type;
                this.boatmanType= res.data.boatman_type;
                this.goodsType= res.data.goods_type 
                this.boatType= res.data.boat_type 
            })
        },
    }
};
</script>
<style lang="scss">
.map-container {
    .amap-info-content {
        background: transparent;
        padding: 0;
        box-shadow: none;
    }

    .amap-info-sharp {
        display: none;
    }

    .amap-info-close {}

    .amap-info-close {
        right: 22px;
        top: 23px;
        width: 19px;
        height: 19px;
        border-radius: 50%;
        border: 1px solid #fff;
        color: #fff;
        line-height: 15px;
        text-align: center;
    }

    .amap-info-content:hover {
        box-shadow: none;
    }

    .map-info-bigscreen {
        width: 352px;
        height: 322px;
        background: url('~@/assets/images/bigScreen/popup1.png') center/ 100% 100% no-repeat;
        padding: 30px;
        box-sizing: border-box;
    }

    .map-info-bigscreen .bigscreen-tabs {
        display: flex;
    }

    .map-info-bigscreen .bigscreen-tabs .tab {
        flex: 1;
        line-height: 14px;
        font-family: Microsoft YaHei;
        font-weight: bold;
        font-size: 14px;
        color: #fff;
        padding-top: 5px;
        border-bottom: 1px solid transparent;
    }

    .map-info-bigscreen .bigscreen-tabs .tab.on {
        color: #21B9D6;
        border-color: #21B9D6;
    }

    .bigscreen-content {
        font-family: Microsoft YaHei;
        font-weight: 400;
        font-size: 14px;
        color: #FFFFFF;
    }

    .bigscreen-content .tab-content {}
}
</style>

<style scoped lang="scss">
.map-detail-popup {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 999;
}

/* 扁平化设计风格 */
.goods-detail-modal {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 1106px;
    // max-height: 90vh;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    padding: 35px;
    background: url('~@/assets/images/bigScreen/popup.png') center/ 100% 100% no-repeat;


}

.goods-detail-mask {
    content: '';
    position: absolute;
    width: 100vw;
    height: 100vh;
    left: 0;
    top: 0;
    background-color: rgba(0, 0, 0, 0.4);
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.modal-header h2 {
    margin-top: -10px;
    font-size: 26px;
    font-weight: 500;
    color: #fff;
    font-family: "bigScreen";
}

.close-btn {
    width: 45px;
    height: 45px;
    cursor: pointer;
    transition: color 0.2s;
    position: absolute;
    right: -60px;
    top: 15px;
    background: url('~@/assets/images/bigScreen/close0.png') center/ 100% 100% no-repeat;
}

/* 3×3货物信息网格 */
.goods-info-box {
    padding: 19px;
    background: rgba(0, 0, 0, .1);
    margin-bottom: 20px;

    &:last-child {
        margin-bottom: 0;
    }
}

.goods-info-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
}

.info-item {
    display: flex;
    align-items: center;
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    color: #FFFFFF;
    line-height: 32px;
}

.goods-title {
    width: 128px;
    height: 17px;
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 16px;
    color: #FFFFFF;
    margin-bottom: 20px;
}

.info-item label {
    margin-right: 10px;
}

/* 水平物流节点组件 */
.logistics-nodes-horizontal {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    position: relative;
}

.node-item {
    position: relative;
    text-align: center;
    flex: 1;
    cursor: pointer;
    z-index: 2;
}

.node-indicator {
    width: 12px;
    height: 12px;
    background: #ccc;
    border-radius: 50%;
    margin: 0 auto 8px;
    position: relative;
    z-index: 3;
    transition: all 0.3s;
}

.node-item.active .node-indicator {
    background: rgba(33, 185, 214, 1);
    transform: scale(1.3);
    box-shadow: 0 0 0 3px rgba(24, 144, 255, 0.2);
}

.node-content {
    font-size: 12px;
    color: #fff;
    transition: all 0.3s;
}

.node-item {
    &::after {
        content: "";
        width: 100%;
        height: 0.125rem;
        background: rgba(33, 185, 214, 0.2);
        position: absolute;
        left: 50%;
        top: 5px;
    }

    &:last-child::after {
        display: none;
    }
}

.node-item.active .node-content {
    color: rgb(33, 185, 214)
}

.node-route {
    font-weight: 500;
    margin-bottom: 2px;
}

.node-time {
    font-size: 11px;
}

/* Tab组件 */
.detail-tabs {
    display: flex;
    border-bottom: 1px solid #eaeaea;
    margin-bottom: 15px;
}

.tab-item {
    padding: 10px 20px;
    cursor: pointer;
    font-size: 14px;
    color: #666;
    position: relative;
    transition: all 0.2s;
}

.tab-item:hover {
    color: #333;
}

.tab-item.active {
    color: rgb(33, 185, 214);
    font-weight: 500;
}

.tab-item.active::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 2px;
    background: rgba(33, 185, 214, 1);
}

/* Tab内容切换动画 */
.tab-content {
    margin-bottom: 20px;
    min-height: 120px;
}

.tab-pane {
    padding: 10px 0;
}

.tab-pane h3 {
    margin-top: 0;
    font-size: 16px;
    color: #333;
    margin-bottom: 15px;
}

.tab-pane p {
    margin: 8px 0;
    font-size: 14px;
    color: #555;
}

/* 切换动画 */
.fade-slide-enter-active,
.fade-slide-leave-active {
    transition: all 0.3s ease;
}

.fade-slide-enter {
    opacity: 0;
    transform: translateX(20px);
}

.fade-slide-leave-to {
    opacity: 0;
    transform: translateX(-20px);
}

/* 高德地图容器 */
.map-container {
    width: 100%;
    height: 450px;
    border-radius: 6px;
    overflow: hidden;
}

/* 信息窗口样式 */
.map-info-window {
    width: 250px;
    font-family: 'Helvetica Neue', Arial, sans-serif;
}

.window-tabs {
    display: flex;
    border-bottom: 1px solid #eaeaea;
}

.window-tabs .tab {
    padding: 8px 12px;
    cursor: pointer;
    font-size: 13px;
    color: #666;
}

.window-tabs .tab.active {
    color: #1890ff;
    border-bottom: 2px solid #1890ff;
}

.window-content {
    padding: 10px 0;
}

.window-content p {
    margin: 5px 0;
    font-size: 13px;
    color: #555;
}
</style>