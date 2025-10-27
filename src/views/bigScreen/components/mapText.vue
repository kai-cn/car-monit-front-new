<template>
  <div class="map" :id="mapid_text">
    <div :id="mapid_text + 'popup'" class="ol-popup">
      <slot></slot>
    </div>
    <div :id="mapid_text + 'overlayBox'" class="ol-popup">
      <slot name="overlay"></slot>
    </div>
    <div :id="'markersGif'"></div>
    <div ref="hoverTitleRef" class="hover_title"></div>
  </div>
</template>
<script>
import "ol/ol.css";
import Map from "ol/Map";
import DragPan from "ol/interaction/DragPan";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import Overlay from "ol/Overlay";
import XYZ from "ol/source/XYZ";
import OSM from 'ol/source/OSM';
import TileGrid from "ol/tilegrid/TileGrid";
import * as turf from "@turf/turf";
import { Feature } from "ol";
import { Point, Polygon } from "ol/geom";
import { Point as OlPoint } from 'ol/geom';
import GeoJSON from "ol/format/GeoJSON";
import { Style, Icon, Stroke, Fill, Text, Circle } from "ol/style";
import { Vector as SourceVec, Cluster } from "ol/source";
// import { Vector as LayerVec } from "ol/layer";//此引入写法会使ie白屏//
import LayerVec from "ol/layer/Vector";
import LineString from "ol/geom/LineString";
import Image from "ol/layer/Image";
import ImageArcGISRest from "ol/source/ImageArcGISRest";
import { getVectorContext } from "ol/render";
import $ from "jquery";
import { cloneDeep } from "lodash";
import { fill } from "lodash";
import { color } from "echarts/lib/export";
// import { GeoJSON } from "ol/format";

// import { fromLonLat, transform } from "ol/proj";
// 生成地图or配置地图常量
var mapConsts = {
  resolutions: [
    0.7031250000000002, 0.3515625000000001, 0.17578125000000006,
    // 对应的 arcgisserver 切片的分辨率
    0.0624062618086491, 0.04394531353227711, 0.021972656766138556,
    0.010986328383069278, 0.005493164191534639, 0.0027465809060368165,
    0.0013732916427489112, 6.866458213744556e-4, 3.433229106872278e-4,
    1.716614553436139e-4, 8.582953794130404e-5, 4.291595870115493e-5,
    2.1457979350577466e-5, 1.0728989675288733e-5, 5.363305107141452e-6,
    2.681652553570726e-6,
  ],
};
// arcgis server默认origin
var origin = [-400, 399.9999999999998];
var url =
  'http://36.200.20.14:7890/' +
  "/arcgis/rest/services/jx/JxMapblue2021/MapServer/tile/{z}/{y}/{x}";
var iSurl = 'http://36.200.20.14:7890/' +
  "/arcgis/rest/services/jx/GTJxMap2023/MapServer/tile/{z}/{y}/{x}";
var arcgisImgUrl =
  'http://36.200.20.14:7890/' +
  "/arcgis/rest/services/jx/rdline_theme2/MapServer";
//处理地图偏移问题
var tileGrid = new TileGrid({
  origin: origin,
  // 指定地图范围
  resolutions: mapConsts.resolutions.slice(3, 17),
});
var olMapMarkers = [
  {
    latitude: '',
    longitude: '',
    iconStyle: {
      img: require("@/assets/images/bigScreen/zdcl.png"),
      size: [0, 1],//图片大小 default: 1
      opacity: [0, 1]//图片透明度 default: 1
    }
  }
]
// 计算两点之间的角度（弧度）
function calculateAngle(coord1, coord2) {
  const dx = coord2[0] - coord1[0];
  const dy = coord2[1] - coord1[1];
  return Math.atan2(dy, dx);
}
function createLineStyleWithDenseArrows(lineFeature) {
  const geometry = lineFeature.getGeometry();
  const styles = [];

  // 绘制线条底色和主色
  styles.push(
    new Style({
      stroke: new Stroke({
        color: lineFeature.get('color') || '#0AE27F',
        width: 6,
        lineCap: 'round',
      }),
      zIndex: 20,
    }),
    new Style({
      stroke: new Stroke({
        color: '#000',
        width: 10,
        lineCap: 'round',
      }),
      zIndex: 19,
    })
  );

  const arrowCount = 20;
  const delta = 0.02; // 前后点间距，调整大小试试效果

  for (let i = 1; i <= arrowCount; i++) {
    const fraction = i / (arrowCount + 1);
    const coord = geometry.getCoordinateAt(fraction);

    // 计算前一个点fraction，确保不小于0
    const prevFraction = Math.max(fraction - delta, 0);
    const prevCoord = geometry.getCoordinateAt(prevFraction);

    const angle = calculateAngle(prevCoord, coord);

    styles.push(
      new Style({
        geometry: new OlPoint(coord),
        image: new Icon({
          src: require('@/assets/images/arrow.png'),
          scale: 0.05,
          rotation: angle,
          anchor: [0.5, 0.5],
        }),
        zIndex: 30,
      })
    );
  }

  return styles;
}


// 绘制
// let tileLayer = new TileLayer({
//   name: "ArcGIS",
//   source: new XYZ({
//     tileGrid,
//     projection: "EPSG:4326",
//     url: url,
//   }),
// });
let _that = null
export default {
  props: {
    mapid_text: {
      type: String,
      default: "mapText",
    },
    isWhite: {
      type: Boolean,
      default: false,
    },
    markers: {
      // 点列表
      type: Array,
      default() {
        return [];
      },
    },
    isPoly: {
      // 是否聚合
      type: Boolean,
      default: false,
    },
    lineData: {
      //线数据
      type: Object,
      default() {
        return {};
      },
    },
    center: {
      //设置在中心位置-经纬度
      type: Array,
      default() {
        return [];
      },
    },
    isFit: {
      // 是否显示在中心
      type: Boolean,
      default: false,
    },
    isLineFit: {
      type: Boolean,
      default: false,
    },
    lineNoClick: {
      type: Boolean,
      default: false
    },
    showTitle: {
      // 是否显示标题
      type: Boolean,
      default: false,
    },
    notGif: {
      type: Boolean,
      default: false,
    },
    isMarks: {
      type: Boolean,
      default: false,
    },
    has3d: {
      // 江西省地图时候有3d效果？
      type: Boolean,
      default: false,
    },
    isScale: {
      // 图标是否跟随地图缩放
      type: Boolean,
      default: false,
    },
    hasWay: {
      // 是否显示高速路线图
      type: Boolean,
      default: true,
    },
    hasDynamic: {
      // 是否监听显示流动线条
      type: Boolean,
      default: false,
    },
    zoom: {
      type: Number,
      default: 7.4,
    },
    mapPadding: {
      type: Array,
      default() {
        return [100, 100, 100, 100]
      }
    }
  },
  data() {
    return {
      map: null,
      tileLayer: new TileLayer({
        name: "ArcGIS",
        source: new XYZ({
          tileGrid,
          projection: "EPSG:4326",
          url: this.isWhite ? iSurl : url
        }),
      }),
      markersLayer: null, //markers图层
      overLayer: null, //popup弹窗图层
      lineLayer: null, //线图层
      arcgisImgVector: null,
      distance: 10, // 聚合 大小
      zoomKeep: 7.4, // 层级大小
      isZoom: true, // 是否聚合
      areaLayers: [], //区域图层
    };
  },
  watch: {
    hasWay(n) {
      if (n) {
        this.wayStatus();
      } else {
        this.clearWayStatus();
      }
    },
    center(n) {
      if (n[0] && n[1] && this.map) {
        this.map.getView().setCenter(n);
      }
    },
    lineData: {
      handler(n) {
        if (n.lineList.length == 0 && n.type == "allStatus") {
          if (this.lineLayer) {
            this.map.removeOverlay(this.lineLayer);
            this.map.removeLayer(this.lineLayer);
          }
          return;
        }
        if (n && n.lineList.length > 0) {
          let lineData = n.lineList.map((item) => {
            if (item.isSpeeding === "0") {
              //0 不超速
              return { ...item };
            } else if (item.isSpeeding === "1") {
              return { ...item, color: "#f00" };
            } else {
              return { ...item };
            }
          });
          this.drawLine(lineData, n.locationList, n);
        } else {
          if (this.lineLayer) {
            this.map.removeOverlay(this.lineLayer);
            this.map.removeLayer(this.lineLayer);
          }
        }
      },
      deep: true,
    },
    isPoly() {
      this.clearMarkers();
    },
    markers(n) {
      if (n && this.map) {
        if (this.isPoly) {
          this.createPolyMarkers(n);
        } else {
          // this.clearLayer();
          if (this.notGif) {
            this.createMarkers(n);
          } else {
            this.createMarkersGif(n);
          }
          // n.forEach((item) => {
          //   if (item.type && item.type == "camera") {
          //     if (this.lineLayer) {
          //       this.map.removeOverlay(this.lineLayer);
          //       this.map.removeLayer(this.lineLayer);
          //     }
          //     return;
          //   }
          // });
        }
      }
    },
  },
  mounted() {
    _that = this;
    // this.onResize();
    this.init_map();
    this.onMarkerMouseMove(this.map);
    this.addPopup();
    if (this.hasWay) {
      this.wayStatus();
    }
    this.$nextTick(() => {
      this.mapMarkerClickHandle(this.map);
    });

  },
  methods: {
    setPopupPosition({ longitude, latitude }) {
      this.$nextTick(() => {
        this.overLayer.setPosition([+longitude, +latitude])
      })
    },
    setZoom(zoom) {
      this.map.getView().animate({ zoom: zoom });
    },
    renderJsonSection(arr) {
      let lines = [];
      for (let i = 0; i < arr.length; i++) {
        let item = arr[i];
        let data = ld_json[item.sectionCode];
        if (!data) continue;
        let lineString = new LineString(data);
        lineString.myData = item;
        let line = new Feature({
          geometry: lineString,
        });
        line.setStyle([
          new Style({
            stroke: new Stroke({
              lineCap: "round",
              color: item.color || "#0AE27F",
              width: 6,
            }),
            zIndex: 20,
          }),
          new Style({
            stroke: new Stroke({
              lineCap: "round",
              color: "#000",
              width: 8,
            }),
            zIndex: 19,
          }),
        ]);

        lines.push(line);
      }

      // arr.forEach((item) => {
      //   let data = ld_json[item.sectionCode];
      //   let lineString = new LineString(data);
      //   lineString.myData = item;
      //   let line = new Feature({
      //     geometry: lineString,
      //   });
      //   new Style({
      //     stroke: new Stroke({
      //       lineCap: "round",
      //       color:  "#0AE27F",
      //       width: 6,
      //     }),
      //     zIndex: 20,
      //   });
      //   new Style({
      //     stroke: new Stroke({
      //       lineCap: "round",
      //       color: "#000",
      //       width: 10,
      //     }),
      //     zIndex: 19,
      //   });
      //   lines.push(arr);
      // });

      let line_source = new SourceVec({
        features: lines,
        projection: "EPSG:4326",
      });
      this.lineLayer = new LayerVec({
        source: line_source,
        zIndex: 888,
      });
      this.map.addLayer(this.lineLayer);
    },
    //绘制区域
    // renderArea(areaCode) {
    //   let data = area_json[areaCode];
    //   if (!data) {
    //     console.error(`没有${areaCode}数据`);
    //     return;
    //   }
    //   let polyline = data.polyline.map((item) => {
    //     return [+item.longitude, +item.latitude];
    //   });
    //   let polygonFeature = new Feature({
    //     type: "polygon",
    //     geometry: new Polygon([polyline]),
    //   });
    //   polygonFeature.setStyle(
    //     new Style({
    //       stroke: new Stroke({
    //         width: 2,
    //         color: [12, 158, 230, 0.8],
    //         lineDash: [8, 8, 1, 8],
    //       }),
    //       fill: new Fill({
    //         color: [0, 60, 255, 0.3],
    //       }),
    //     })
    //   );
    //   let areaLayer = new VectorLayer({
    //     source: new VectorSource({
    //       features: [polygonFeature],
    //       projection: "EPSG:4326",
    //     }),
    //   });
    //   // 将当前layer存入到数组里
    //   this.areaLayers.push(areaLayer);
    //   // 在map上创建layer
    //   this.map.addLayer(areaLayer);
    // },
    //清除绘制的区域
    clearArea() {
      // 判断数组内是否有创建的layer
      if (this.areaLayers.length) {
        this.areaLayers.forEach((t) => {
          // 删除当前map上的layer
          this.map.removeLayer(t);
        });
        // 将数组清空
        this.areaLayers = [];
      }
    },
    foo(key, ld_json) {
      let data = ld_json[key];
      let lineString = new LineString(data);
      lineString.myData = {
        dataCode: key,
      };
      let line = new Feature({
        geometry: lineString,
      });
      line.setStyle([
        new Style({
          stroke: new Stroke({
            lineCap: "round",
            color: "#0AE27F",
            width: 6,
          }),
          zIndex: 999,
        }),
        new Style({
          stroke: new Stroke({
            lineCap: "round",
            color: "#000",
            width: 10,
          }),
          zIndex: 999,
        }),
      ]);

      let line_source = new SourceVec({
        features: [line],
        projection: "EPSG:4326",
      });
      this.lineLayer = new LayerVec({
        source: line_source,
        zIndex: 888,
      });
      this.map.addLayer(this.lineLayer);
      // let segment = [];
      // for (let j = 0; j < data.length; j++) {
      //   // console.log(data[j])
      //   // let point = v.points[j];
      //   segment.push(data[j]);
      // }
    },
    // 绘制道路线条
    drawLine(polyline, servers, obj) {
      if (this.lineLayer) {
        this.map.removeOverlay(this.lineLayer);
        this.map.removeLayer(this.lineLayer);
      }
      // if (this.arcgisImgVector) {
      //   console.log('222 :>> ', 2);
      //   this.map.removeLayer(this.arcgisImgVector);
      // }
      // if (obj.type == 'allStatus') {
      //   console.log('222 :>> ', 3);
      //   // this.wayStatus();
      // }
      let allLine = [];
      let markers = [];
      // 服务区
      // if (servers && servers.length) {
      //   servers.forEach((item) => {
      //     if (item.type == "3") {
      //       //1门架  2收费站  3服务区
      //       markers.push({
      //         longitude: +item.longitude,
      //         latitude: +item.latitude,
      //         iconStyle: {
      //           img: require("../../assets/markerIcon/serv_station.png"),
      //           size: 0.8,
      //           width: "28px",
      //           height: "36px",
      //         },
      //       });
      //     }
      //   });
      // }
      let allPoints = [];
      for (let i = 0; i < polyline.length; i++) {
        let v = polyline[i];
        let segment = []; //***** */
        for (let j = 0; j < v.points.length; j++) {
          let point = v.points[j];
          allPoints.push([+point.longitude, +point.latitude]);
          segment.push([+point.longitude, +point.latitude]);

          // if (
          //   i == 0 &&
          //   j == 0 &&
          //   obj.type !== "warning" &&
          //   obj.type !== "allStatus"
          // ) {
          //   //道路预警不需要起点
          //   //起始点

          //   markers.push({
          //     longitude: +point.longitude,
          //     latitude: +point.latitude,
          //     iconStyle: {
          //       img: require("../../assets/markerIcon/start_point.png"),
          //       width: "28px",
          //       height: "36px",
          //     },
          //   });
          // }
          // if(i==polyline.length-1&&j==v.points.length-1){//终点

          // markers.push({
          //   longitude:+point.longitude,
          //   latitude:+point.latitude,
          //   iconStyle:{
          //     img:require('../../assets/markerIcon/current.png'),
          //     width: "28px",
          //     height: "36px",
          //   }
          // })
          // }
        }
        let lineString = new LineString(segment);
        if (
          obj.type == "warning" ||
          obj.type == "allStatus" ||
          v.myType == "allStatus"
        ) {
          // 外部获取路线的 myData
          //道路预警
          lineString.myData = {
            ...v,
            type: "warning",
            code: v.code,
            length: v.length,
            roadName: v.roadName,
            state: v.state,
            stateName: v.stateName,
            travelTime: v.travelTime,
            cameraList: v.cameraList,
            distance: v.distance,
            trend: v.trend,
            speed: v.speed,
            durationMin: v.durationMin,
            startAddress: v.startAddress,
            endAddress: v.endAddress,
            endGantryCode: v.endGantryCode,
            startGantryCode: v.startGantryCode,
            blockState: v.blockState,
          };
          if (v.state == 2) {
            v.color = "#F7D147";
          } else if (v.state == 3) {
            v.color = "#D42D26";
          } else if (v.state == 4) {
            v.color = "#611918";
          } else if (v.state == 1) {
            v.color = "#0AE27F";
          }
        } else {
          //告警车辆
          lineString.myData = {
            // ...obj,
            ...v,
          };
        }

        let line = new Feature({
          geometry: lineString,
        });
        line.set('color', v.color || '#0AE27F');

        // 使用带箭头的样式 TODO 效果不好
        // line.setStyle(createLineStyleWithDenseArrows(line));

        let zIndex = 0;
        if (v.zIndex && !isNaN(v.zIndex)) {
          zIndex = v.zIndex;
        }
        line.setStyle([
          new Style({
            stroke: new Stroke({
              lineCap: "round",
              color: v.color || "#0AE27F",
              width: 6,
            }),
            zIndex: 20 + zIndex,
          }),
          new Style({
            stroke: new Stroke({
              lineCap: "round",
              color: "#000",
              width: 10,
            }),
            zIndex: 19 + zIndex,
          }),
        ]);

        allLine.push(line);
      }
      let line_source = new SourceVec({
        features: allLine,
        projection: "EPSG:4326",
      });
      this.lineLayer = new LayerVec({
        source: line_source,
        zIndex: 888,
      });
      this.map.addLayer(this.lineLayer); //end
      if (markers.length) {
        this.createMarkersGif(markers); //创建起点和终点marker
      }
      if (this.isLineFit) {
        if (allPoints.length) {
          let allPointLineString = new LineString(allPoints);
          var mapPadding = this.mapPadding || [100, 100, 100, 100];
          // this.map.getView().animate({ zoom: zoom });
          let cMap = cloneDeep(this.map);
          cMap.getView().fit(allPointLineString, {
            size: cMap.getSize(),
            constrainResolution: false,
            earest: false,
            padding: mapPadding,
          });
          let curZoom = cMap.getView().getZoom();
          // console.log(cMap.getView().getCenter())
          // this.setZoom(curZoom)
          this.map.getView().setCenter(cMap.getView().getCenter());
          if (curZoom > 11.5) {
            curZoom = 11.5;
          }
          this.setZoom(curZoom);

          cMap = null;

          // this.map.getView().setCenter(cMap.getView().getCenter()).animate({ zoom: curZoom });
          // 禁止鼠标滚轮
          // this.map.getView().setMinZoom(this.map.getView().getZoom());
          // this.map.getView().setMaxZoom(this.map.getView().getZoom());
        } else {
          // this.map.getView().setMinZoom(13);
          // this.map.getView().setMaxZoom(13);
        }

        // 禁止鼠标拖动
        let pan;
        this.map.getInteractions().forEach(function (element) {
          if (element instanceof DragPan) {
            pan = element;
          }
        });
        //false：当前地图不可拖动。true：可拖动
        pan.setActive(true);
      }
    },
    // 绘制直线线段
    drawStraightLine(polyline) {
      if (this.lineLayer) {
        this.map.removeOverlay(this.lineLayer);
        this.map.removeLayer(this.lineLayer);
      }
      let allLine = [];
      let allPoints = [];
      for (let i = 0; i < polyline.length; i++) {
        let v = polyline[i];
        let segment = []; //***** */
        for (let j = 0; j < v.points.length; j++) {
          let point = v.points[j];
          segment.push([+point.longitude, +point.latitude]);
          allPoints.push([+point.longitude, +point.latitude]);
        }
        let lineString = new LineString(segment);
        let line = new Feature({
          geometry: lineString,
          line: v,
        });
        let zIndex = 0;
        if (v.zIndex && !isNaN(v.zIndex)) {
          zIndex = v.zIndex;
        }
        line.setStyle([
          new Style({
            stroke: new Stroke({
              lineCap: "round",
              color: v.color || "#0AE27F",
              width: v.width || 6,
              lineDash: v.dash || [],
            }),
            zIndex: 20 + zIndex,
          }),
        ]);
        allLine.push(line);
      }
      let line_source = new SourceVec({
        features: allLine,
        projection: "EPSG:4326",
      });
      this.lineLayer = new LayerVec({
        source: line_source,
        zIndex: 888,
      });
      // console.log(this.lineLayer);
      this.map.addLayer(this.lineLayer); //end
    },
    /* 绘制动态线段 start */
    drawDynamicLine(polyline) {
      if (this.lineLayer) {
        this.map.removeOverlay(this.lineLayer);
        this.map.removeLayer(this.lineLayer);
      }
      let allLine = [];
      // 过滤后线段
      let filterLine = []
      // 绘制逻辑
      var flightSource = new VectorSource();
      var flightLayer = new VectorLayer({ source: flightSource });
      let styles = [];
      polyline.forEach((v) => {
        delete v.start; // 删除start属性，防止计算移动元素时冲突
        let tempF = this.getTurfArcFeature({ from: v.from, to: v.end, ...v, line: v });
        // 将当前线段，样式存起来
        tempF.setStyle([
          new Style({
            stroke: new Stroke({
              color: v.color || "#0AE27F",
              width: v.width || 6,
              lineDash: v.dash || [],
            }),
            zIndex: 888,
          }),
        ]);
        // 存在告警线段，无需流动线条
        if (v.state != '1') {
          filterLine.push(tempF);
          styles.push({
            arcStyle: new Style({
              stroke: new Stroke({
                color: v.color || "#00EE18",
                width: v.width || 2,
                lineDash: v.dash || [],
              }),
            }),
            dotStyle: new Style({
              image: new Circle({
                fill: new Fill({
                  color: v.color || "#00EE18",
                }),
                radius: 4,
                zIndex: 1002,
              }),
            }),
          });
        }
        allLine.push(tempF);

      });
      // this.lineLayer = flightLayer;
      let line_source = new SourceVec({
        features: allLine,
        projection: "EPSG:4326",
      });
      this.lineLayer = new LayerVec({
        source: line_source,
        zIndex: 1,
      });
      this.map.addLayer(this.lineLayer); // 创建图层

      this.clearTileLayer();
      this.drawPostVector(filterLine, styles)
    },
    drawPostVector(allLine, styles) {
      this.tileLayer.on("postrender", (evt) => {
        // 获取当前画布context
        let veContext = getVectorContext(evt);
        // 过滤告警线段
        if (allLine.length && _that.hasDynamic) {
          allLine.forEach((item, i) => {
            // 绘制线段
            // veContext.drawFeature(item, styles[i].arcStyle);
            _that.moveFeature(evt, item, i, veContext, allLine, styles);
          });
          // _that.map.render();
          this.tileLayer.changed();// 
        }

      });
      // this.map.addLayer(tileLayer); //end
      // console.log(tileLayer);
    },
    getTurfArcFeature(v) {
      var line = turf.lineString(v.points);
      // 获取当前线段曲线
      // var curved = turf.bezierSpline(line);
      let length = turf.length(line, { units: "meters" });
      // json 转换feature
      var bF = new GeoJSON().readFeature(line);
      // 转换图层坐标系
      // bF.getGeometry().transform('EPSG:4326', 'EPSG:3857');
      bF.setProperties(v);
      bF.set("length", length);
      return bF;
    },
    moveFeature(evt, item, i, veContext, allLine, styles) {
      // 设置移动速度
      let time = (evt.frameState.time - item.get("start")) / 800;
      let frac = time / 10 - i / allLine.length;
      // 如果没有开始时间，则重置时间
      if (!item.get("start")) item.set("start", new Date().getTime());
      // 检测当前移动位置
      if (frac >= 1) {
        item.set("start", new Date().getTime());
        frac = 0;
      }
      if (frac > 0) {
        // 防止在开始点位之前生成，造成走空线情况
        for (let j = 0; j < 20; j++) {
          if (frac - 0.01 * j > 0) {
            // 获取移动元素位置坐标
            let zoom = this.map.getView().getZoom();
            //console.log(zoom);
            //let along = item.getGeometry().getCoordinateAt(frac - 0.009 * j);
            let along = item.getGeometry().getCoordinateAt((frac * item.getGeometry().getLength() - 0.005 * j) / item.getGeometry().getLength());
            if (zoom > 9.5 && zoom < 10.6)
              along = item.getGeometry().getCoordinateAt((frac * item.getGeometry().getLength() - 0.002 * j) / item.getGeometry().getLength());
            if (zoom > 10.6)
              along = item.getGeometry().getCoordinateAt((frac * item.getGeometry().getLength() - 0.001 * j) / item.getGeometry().getLength());
            if (zoom > 11.7)
              along = item.getGeometry().getCoordinateAt((frac * item.getGeometry().getLength() - 0.0006 * j) / item.getGeometry().getLength());
            if (zoom > 12)
              along = item.getGeometry().getCoordinateAt((frac * item.getGeometry().getLength() - 0.0005 * j) / item.getGeometry().getLength());
            if (zoom > 12.5)
              along = item.getGeometry().getCoordinateAt((frac * item.getGeometry().getLength() - 0.0004 * j) / item.getGeometry().getLength());
            if (zoom > 13)
              along = item.getGeometry().getCoordinateAt((frac * item.getGeometry().getLength() - 0.0002 * j) / item.getGeometry().getLength());
            //绘制移动元素
            let pF = new Feature(new Point(along));
            // 设置移动圆点大小
            let style = styles[i].dotStyle;
            let radius = 4 - 0.15 * j;
            style.image_.radius_ = radius;
            style.image_.size_ = [radius * 2, radius * 2];
            // 添加移动元素到画布
            veContext.drawFeature(pF, style);
          }
        }
      }
    },
    clearTileLayer() {// 清除流动线条监听
      if (this.tileLayer.listeners_ && this.tileLayer.listeners_.postrender) {
        let arr = this.tileLayer.listeners_.postrender;
        arr.forEach((t, i) => {
          this.tileLayer.un("postrender", this.tileLayer.listeners_.postrender[i]);
        })
      }
    },
    /* 绘制动态线段 end */
    addPopup() {
      this.clearLayer();
      // 使用变量存储弹窗所需的 DOM 对象
      let container = document.getElementById(this.mapid_text + "popup"); //单个弹窗
      let divArr = $(`#${this.mapid_text + "overlayBox > div"}`); //多个弹窗
      $.each(divArr, (i, v) => {
        let dom = $(v);
        let longitude = dom.attr("longitude");
        let latitude = dom.attr("latitude");
        let offset = dom.attr("offset")
          ? JSON.parse(dom.attr("offset"))
          : [0, 0];
        if (longitude && latitude) {
          //有经纬度
          let overLayer = new Overlay({
            element: v, //绑定 Overlay 对象和 DOM 对象的
            autoPan: false, // 定义弹出窗口在边缘点击时候可能不完整 设置自动平移效果
            autoPanAnimation: {
              duration: 250, //自动平移效果的动画时间 9毫秒）
            },
          });
          overLayer.setPosition([+longitude, +latitude]);
          overLayer.setOffset(offset);
          this.map.addOverlay(overLayer);
        }
      });
      // 创建一个弹窗 Overlay 对象
      this.overLayer = new Overlay({
        element: container, //绑定 Overlay 对象和 DOM 对象的
        autoPan: false, // 定义弹出窗口在边缘点击时候可能不完整 设置自动平移效果
        autoPanAnimation: {
          duration: 250, //自动平移效果的动画时间 9毫秒）
        },
      });
      // 将弹窗添加到 map 地图中
      this.map.addOverlay(this.overLayer);
    },
    addPopupAagin(html) {
      let thisMap = document.getElementById(this.mapid_text);
      thisMap.append(html);
      // 使用变量存储弹窗所需的 DOM 对象
      let container = document.getElementById(this.mapid_text + "popup");
      // 创建一个弹窗 Overlay 对象
      this.overLayer = new Overlay({
        element: container, //绑定 Overlay 对象和 DOM 对象的
        autoPan: false, // 定义弹出窗口在边缘点击时候可能不完整 设置自动平移效果
        autoPanAnimation: {
          duration: 250, //自动平移效果的动画时间 9毫秒）
        },
      });
      // 将弹窗添加到 map 地图中
      this.map.addOverlay(this.overLayer);
    },
    //初始化地图
    init_map() {
      var _this = this;
      let layers = [
        new TileLayer({
          name: "ArcGIS",
          source: new XYZ({
            tileGrid,
            projection: "EPSG:4326",
            url: url,
          }),
        }),
        // new Image({
        //   name: "ArcGISImg",
        //   source: new ImageArcGISRest({
        //     tileGrid,
        //     ratio: 1,
        //     params: {
        //       layers: "show:0",
        //     },
        //     type: "post",
        //     projection: "EPSG:4326",
        //     url: arcgisImgUrl,
        //   }),
        //   zIndex: 1
        // }),
        this.tileLayer,


      ];
      //  this.createMarkersGif(olMapMarkers)
      if (this.has3d) {
        layers.push(
          new TileLayer({
            name: "ArcGIS",
            source: new XYZ({
              tileGrid,
              projection: "EPSG:4326",
              url:
                'http://36.200.20.14:7890/' +
                "/arcgis/rest/services/jx/JxMapblueScreen2021/MapServer/tile/{z}/{y}/{x}",
            }),
            // zIndex:1
          })
        );
      }
      let center = [116.5, 26.56];
      if (this.center && this.center[0] && this.center[1]) {
        center = this.center;
      }
      this.map = new Map({
        layers: layers,
        target: this.mapid_text,
        view: new View({
          center,
          zoom: this.zoom || 7.4,
          projection: "EPSG:4326",
          minZoom: 4.8,
          maxZoom: 17,
        }),
      });
      // if (this.isPoly) {
      this.map.on("moveend", function () {
        let zoomNum = 14;
        if (_this.isScale) {
          // zoomNum = 10;
          if (zoom < zoomNum) {
            _this.isZoom = true;
            _this.clearMarkers();
            _this.createPolyMarkers(_this.markers, true);
          }
        }
        if (!_this.isPoly) return;
        var zoom = _this.map.getView().getZoom(); //获取当前地图的缩放级别
        if (zoom > zoomNum && _this.isZoom) {
          //层级大于zoomNum 不聚合
          _this.isZoom = false;
          _this.distance = 0;
          _this.createMarkers(_this.markers);
        } else if (zoom < zoomNum && !_this.isZoom) {
          _this.clearMarkers();
          _this.isZoom = true;
          _this.distance = 20;
          _this.createPolyMarkers(_this.markers);
        }
      });

      // 监测鼠标放到屏幕上的事件
      const map = this.map;
      map.on("pointermove", function (e) {
        if (!_this.showTitle) return; // 不显示title直接返回
        var pixel = map.getEventPixel(e.originalEvent); // 鼠标相对屏幕位置
        // 单一图层读取元素数据
        var feature = map.forEachFeatureAtPixel(
          pixel,
          function (feature) {
            return feature;
          },
          { hitTolerance: 10 }
        );
        _this.$refs.hoverTitleRef.style.display = "none";
        if (_this.isPoly) {
          if (
            feature &&
            feature.values_ &&
            feature.values_.features &&
            feature.values_.features.length == 1
          ) {
            const name = feature.values_.features[0].values_.data.name;
            _this.titleShowFn(name, pixel[0], pixel[1]);
          } else if (
            feature &&
            feature.values_ &&
            feature.values_.data &&
            feature.values_.data.name
          ) {
            const name = feature.values_.data.name;
            _this.titleShowFn(name, pixel[0], pixel[1]);
          }
        } else if (e.originalEvent.target.tip) {
          _this.titleShowFn(e.originalEvent.target.tip, pixel[0], pixel[1]);
        }
      });
    },
    addLogosToMap(vectorSource) {
      var list = [{ lon: 115.269722, lat: 26.733379 }, { lon: 115.135507, lat: 27.229632 }]
      list.forEach(logo => {
        logo.url = require("@/assets/images/bigScreen/zdcl.png")
        logo.lon = parseFloat(logo.lon)
        logo.lat = parseFloat(logo.lat)
        let iconStyle = new Style({
          image: new Icon({
            anchor: [0.5, 1], // 图标锚点，根据需要调整以正确显示图标位置，通常是图标的一半高度和宽度的一半或接近一半的位置。具体值取决于图标大小。
            anchorXUnits: 'fraction',
            anchorYUnits: 'pixels',
            src: logo.url, // logo图片路径
          }),

        });
        let iconFeature = new Feature({
          geometry: new Point([logo.lon, logo.lat]), // 经纬度坐标创建点对象
        });
        iconFeature.setStyle(iconStyle); // 应用样式到特征对象上
        vectorSource.addFeature(iconFeature); // 将特征添加到图层源中，以便在地图上显示。
      });
      //   this.addInteraction()

    },
    addInteraction() {
      this.map.on('singleclick', (evt) => {
        const feature = this.map.forEachFeatureAtPixel(evt.pixel, (feature) => { return feature; });
        if (feature) {
          this.handleFeatureClick(feature); // 处理点击事件，传递特征数据到方法中处理
        }
      });
    },
    handleFeatureClick(feature) {
      // 这里可以根据feature做一些操作，例如传递数据到其他方法或组件中：
      console.log('Feature clicked!岑凯', feature); // 可以替换为其他逻辑，如调用方法或发送事件等。
    },
    // 创建markers
    createMarkers(markers) {
      if (this.markersLayer) {
        this.map.removeOverlay(this.markersLayer);
        this.map.removeLayer(this.markersLayer);
      }

      let styleFunction = (v) => {
        // console.log(v.values_.data.iconStyle);
        let _this = this;
        let scale = v.values_.data.iconStyle.size || 1;
        let zoom = this.map.getView().getZoom(); //获取当前地图的缩放级别
        if (_this.isScale) {
          scale = v.values_.data.iconStyle.scale || zoom / 7.4;
        }
        return new Style({
          image: new Icon({
            opacity: v.values_.data.iconStyle.opacity || 1,
            scale: scale * 1 || 1,
            src: v.values_.data.iconStyle.img,
          }),

          zIndex: v.values_.data.iconStyle.zIndex,
        });
      };
      //创建图标特性
      let iconFeatures = markers.map((item) => {
        return new Feature({
          geometry: new Point([+item.longitude, +item.latitude], "XY"),
          data: item,

        });
      });
      // 创建矢量容器
      let vectorSource = new SourceVec({
        features: iconFeatures,
      });
      //创建矢量层
      this.markersLayer = new LayerVec({
        source: vectorSource,
        style: styleFunction,
        name: "markersLayer",
        zIndex: 999,
      });
      //图层添加进map
      this.map.addLayer(this.markersLayer);
    },
    clearLayer() {
      if (this.markersLayer) {
        this.map.removeOverlay(this.markersLayer);
      }
      // if (this.lineLayer) {
      //   this.map.removeOverlay(this.lineLayer);
      //   this.map.removeLayer(this.lineLayer);
      // }

      // if (this.arcgisImgVector) {
      //   this.map.removeLayer(this.arcgisImgVector);
      // }

      let olLyrs = this.map.getOverlays().getArray();
      olLyrs.forEach((item) => {
        if (item.id && item.id.indexOf("overlay") != -1) {
          item.setPosition(undefined);
          item = null;
        }
      });
      // this.map.getOverlays().clear();//关键点
      // this.map.removeLayer(this.lineLayer);
    },
    clearLineLayer() {
      if (this.lineLayer) {
        this.map.removeOverlay(this.lineLayer);
        this.map.removeLayer(this.lineLayer);
      }
    },
    //添加markers点（gif）
    createMarkersGif(markers, fit = false) {
      if (this.markersLayer) {
        //移除上次渲染的图层
        this.map.removeLayer(this.markersLayer);
      }
      let olLyrs = this.map.getOverlays().getArray();
      olLyrs.forEach((item) => {
        if (item.id && item.id.indexOf("overlay") != -1) {
          item.setPosition(undefined);
          this.map.removeOverlay(item);
          item = null;
        }
      });
      let html = this.overLayer.getElement();
      this.map.getOverlays().clear();
      this.addPopupAagin(html);
      let _overlay = document.getElementById("markersGif");
      let allPoints = [];
      markers.forEach((item, index) => {
        if (item.iconStyle && !item.iconStyle.img) {
          return;
        }
        let el = document.createElement("img");
        el.id = "overlay_image" + index;
        if (item.iconStyle) {
          el.style.width = item.iconStyle.width || "27px";
          el.style.height = item.iconStyle.height || "38px";
          el.src = item.iconStyle.img;
          if (this.isScale && item.iconStyle.width) {
            // 图标随地图缩放
            let zoom = this.map.getView().getZoom(); //获取当前地图的缩放级别
            let w = Number(item.iconStyle.width.slice(0, -2)) || 30;
            let h = Number(item.iconStyle.height.slice(0, -2)) || 30;
            el.style.width = w * (zoom / 7.4) + "px";
            el.style.height = h * (zoom / 7.4) + "px";
          }
        }
        el.style.cursor = "pointer";
        if (item.angle != undefined && item.angle != "") {
          // 有角度的话 控制车头进行旋转等
          el.style.transform = `${item.translateY ? 'translateY(50%)' : ''} rotate(${item.angle}deg)`;
          // ${item.translateY?'translateY(50%)':''}
        }
        // if (item.top != undefined && item.top != "") {
        //   // 有角度的话 控制车头进行旋转等
        //   el.style.transform = `rotate(${item.angle}deg)`;
        // }
        if (item.name && this.showTitle) {
          el.tip = item.name;
        }

        el.onclick = (event) => {
          this.overLayer.setPosition([+item.longitude, +item.latitude]);
          this.$emit("onClickGif", item);
          if (event.stopPropagation) {
            //W3C
            event.stopPropagation();
          } else {
            //IE
            event.cancelBubble = true;
          }
          return;
        };
        allPoints.push([+item.longitude, +item.latitude]);

        let elDiv = document.createElement("div");
        elDiv.id = "overlay" + index;
        elDiv.style.position = "relative";

        if (item.badgeHtml) {
          let elBadge = document.createElement("span");
          elBadge.id = "badge" + index;
          elBadge.style.position = "absolute";
          elBadge.style.top = "-2px";
          elBadge.style.right = "-10px";
          elBadge.innerHTML = item.badgeHtml;
          elDiv.appendChild(elBadge);
        }
        if (item.glzxName) {
          let el = document.createElement("div");
          el.id = "ddd" + index;
          el.style.position = "absolute";
          el.style.top = "calc(100% + 6px)";
          if (item.glzxNameTop) {
            el.style.top = "calc(-100%)";
          }
          el.style.color = '#fff'
          el.style.background = "#0076E4"
          el.style.borderRadius = '2px'
          el.style.border = "1px solid #0B060A"
          el.style.left = "50%"
          el.style.padding = "4px"
          el.style.transform = 'translateX(-50%)';
          el.style.whiteSpace = "nowrap"
          el.innerHTML = item.glzxName;
          elDiv.appendChild(el);
        }
        elDiv.appendChild(el)
        _overlay.appendChild(elDiv);
        this.markersLayer = new Overlay({
          id: "overlay" + index,
          positioning: "center-center",
          position: [item.longitude, item.latitude],
          //属性
          // attributes: _points[i].attributes,
          //overly放置的div
          element: document.getElementById("overlay" + index),
          stopEvent: false,
          offset: item.offset || [0, -10],
        });
        this.markersLayer.element.style.zIndex =
          item.zIndex || item.iconStyle ? item.iconStyle.zIndex : 0;
        // this.markersLayer.setPosition([item.longitude, item.latitude]);
        this.map.addOverlay(this.markersLayer);
      });

      if (
        this.isFit &&
        !fit &&
        (!this.lineData.lineList ||
          this.lineData.lineList.length == 0 ||
          markers.length > 2)
      ) {
        var mapPadding = this.mapPadding || [100, 100, 100, 100];
        let allPointLineString = new LineString(allPoints);
        this.map.getView().fit(allPointLineString, {
          size: this.map.getSize(),
          constrainResolution: false,
          earest: false,
          padding: mapPadding,
        });
      }
    },

    foo1(map) {
      //线段点击测试方法
      map.on("click", (e) => {
        let feature = map.forEachFeatureAtPixel(e.pixel, function (feature) {
          return feature;
        });
        if (feature && feature.values_) {
          let data = feature.values_.geometry.myData;
          this.overLayer.setPosition(e.coordinate); //把 overlay 显示到指定的 x,y坐标(popup弹窗)
          this.overLayer.setOffset([2, 4]);
          // this.overLayer.setPosition([+item.lon, +item.lat])
          this.$emit("onClickLineTest", data.dataCode);
        } else {
          this.$emit("onClickLineTest", "");
        }
      });
    },
    // 点击marker
    mapMarkerClickHandle(map) {
      map.on("click", (e) => {
        // 点击隐藏title
        try {
          this.$refs.hoverTitleRef.style.display = "none";
        } catch (error) {
          console.log(error);
        }

        //在点击时获取像素区域
        let feature = map.forEachFeatureAtPixel(e.pixel, function (feature) {
          return feature;
        });
        if (this.isPoly && feature) {
          if (feature && feature.values_.data) {
            this.overLayer.setPosition([+e.coordinate[0], +e.coordinate[1]]); //把 overlay 显示到指定的 x,y坐标(popup弹窗)
            this.overLayer.setOffset([2, 4]);
            this.$emit("onClickGif", feature.values_.data);
            return;
          }

          if (!feature.values_ || !feature.values_.features) {
            if (feature && feature.values_ && feature.values_.geometry) {
              this.overLayer.setPosition([+e.coordinate[0], +e.coordinate[1]]); //把 overlay 显示到指定的 x,y坐标(popup弹窗)
              this.overLayer.setOffset([2, 4]);
              this.$emit("onClickLine", {
                ...feature.values_.geometry,
                line: feature.values_.line || {},
                onLongitude: +e.coordinate[0],
                onLatitude: +e.coordinate[1],
              });
              //点击线段 return
              return;
            }
          }
          if (feature.values_.features.length == 1 && this.isMarks) {
            this.$emit("onClickGif", feature.values_.features[0].values_.data);
            return
          }
          if (!feature.values_.features) {
            //点击线段 return
            return;
          }

          if (feature.values_.features.length == 1) {
            this.overLayer.setPosition([+e.coordinate[0], +e.coordinate[1]]); //把 overlay 显示到指定的 x,y坐标(popup弹窗)
            this.overLayer.setOffset([2, 4]);
            this.$emit("onClickGif", feature.values_.features[0].values_.data);
            this.$emit(
              "onMarkerClick",
              feature.values_.features[0].values_.data
            );
            return
          } else {
            // 聚合点击放大效果
            // map.getView().setCenter(e.coordinate);
            // map.getView().setZoom(map.getView().getZoom() + 1);
            // console.log([+e.coordinate[0], +e.coordinate[1]]);
            // this.overLayer.setPosition([116.0486380312679,27.520534034681702]);
            this.overLayer.setPosition([+e.coordinate[0], +e.coordinate[1]]); //把 overlay 显示到指定的 x,y坐标(popup弹窗)
            this.overLayer.setOffset([2, 4]);
            let list = feature.values_.features.map((item) => {
              return item.values_.data || {};
            });
            this.$emit("onPolyMarkerClick", list);
            return;
          }
        } else {
          this.$emit("onMapClick");
        }

        // if (this.notGif && feature && feature.values_) {
        //   this.$emit("onMarkerClickNoGif", feature.values_.data);
        // }
        if (feature && feature.values_ && feature.values_.geometry) {
          if (!this.lineNoClick) {
            this.overLayer.setPosition([+e.coordinate[0], +e.coordinate[1]]); //把 overlay 显示到指定的 x,y坐标(popup弹窗)
            this.overLayer.setOffset([2, 4]);
          }

          if (feature.values_.geometry && feature.values_.geometry.myData) {
            // 当有路段 myData 时候提交点击线的事件
            this.$emit("onClickLine", {
              ...feature.values_.geometry,
              onLongitude: +e.coordinate[0],
              onLatitude: +e.coordinate[1],
            });
          }
          //点击线段 return
          return;
        }
        if (feature && feature.values_.data && !this.isPoly) {
          this.overLayer.setPosition([+e.coordinate[0], +e.coordinate[1]]); //把 overlay 显示到指定的 x,y坐标(popup弹窗)
          this.overLayer.setOffset([2, 4]);
          this.$emit("onMarkerClick", feature.values_.data);
          return;
        }
      });
    },
    // MouseMoveMarker
    onMarkerMouseMove(map) {
      let _this = this;
      map.on("pointermove", function (e) {
        let pixel = map.getEventPixel(e.originalEvent);// 获取像素坐标
        let coordinate = map.getEventCoordinate(e.originalEvent);// 获取经纬度坐标
        let hit = map.hasFeatureAtPixel(pixel);
        if (hit) {
          map.getTargetElement().style.cursor = "pointer";
          // 移入弹窗
          // 单一图层读取元素数据
          var feature = map.forEachFeatureAtPixel(
            pixel,
            function (feature) {
              return feature;
            },
            { hitTolerance: 10 }
          );
          if (feature) {
            // 线段
            if (!feature.values_.features) {
              if (feature.values_.line) {
                _this.$emit(
                  "onLineHover",
                  { ...feature.values_, coordinate },
                  true
                );
              }
              return;
            }
            if (feature.values_.features.length == 1) {
              _this.$emit(
                "onMarkerHover",
                feature.values_.features[0].values_.data,
                true
              );
            }
          }
        } else {
          map.getTargetElement().style.cursor = "";
          _this.$emit("onMarkerHover", {}, false);
          _this.$emit("onLineHover", {}, false);
        }
      });
    },

    clearMarkers() {
      //移除上次渲染的图层
      if (this.markersLayer) {
        this.map.removeOverlay(this.markersLayer);
        this.map.removeLayer(this.markersLayer);
      }
      let olLyrs = this.map.getOverlays().getArray();
      olLyrs.forEach((item) => {
        if (item.id && item.id.indexOf("overlay") != -1) {
          item.setPosition(undefined);
          this.map.removeOverlay(item);
          item = null;
        }
      });
      let html = this.overLayer.getElement();
      this.map.getOverlays().clear();
      this.addPopupAagin(html);
    },

    // 聚合
    createPolyMarkers(markers, fit) {
      if (this.markersLayer) {
        // 移除之前的聚合图层
        this.map.removeLayer(this.markersLayer);
      }
      if (this.nonClusterLayer) {
        // 移除之前的不聚合点图层
        this.map.removeLayer(this.nonClusterLayer);
      }

      let allPoints = [];
      let zoom = this.map.getView().getZoom();

      // 分离不聚合点和聚合点
      let nonClusterMarkers = markers.filter(item => item.type === 'start_point' || item.type === 'end_point');
      let clusterMarkers = markers.filter(item => item.type !== 'start_point' && item.type !== 'end_point');

      // 创建不聚合点的features
      let nonClusterFeatures = nonClusterMarkers.map(item => {
        allPoints.push([+item.longitude, +item.latitude]);
        return new Feature({
          geometry: new Point([+item.longitude, +item.latitude]),
          data: item,
        });
      });

      // 创建聚合点的features
      let clusterFeatures = clusterMarkers.map(item => {
        allPoints.push([+item.longitude, +item.latitude]);
        return new Feature({
          geometry: new Point([+item.longitude, +item.latitude]),
          data: item,
        });
      });

      // 不聚合点的矢量源和图层
      let nonClusterSource = new SourceVec({
        features: nonClusterFeatures,
      });
      this.nonClusterLayer = new LayerVec({
        source: nonClusterSource,
        style: (feature) => {
          let v = feature.values_.data;
          let scale = v.iconStyle?.size || 1;
          if (this.isScale) {
            scale = v.iconStyle?.scale || zoom / 7.4;
          }
          return new Style({
            image: new Icon({
              opacity: v.iconStyle?.opacity || 1,
              scale: scale * 0.8 || 1,
              src: v.iconStyle?.img,
              anchor: [0.5, 0.8],
              anchorXUnits: 'fraction',
              anchorYUnits: 'fraction',
            }),
            zIndex: v.iconStyle?.zIndex || 1000,
          });
        },
        zIndex: 1000,
      });

      // 聚合点的矢量源和聚合源
      let clusterSource = new SourceVec({
        features: clusterFeatures,
      });
      let cluster = new Cluster({
        distance: this.distance,
        source: clusterSource,
      });

      let styleCache = {};
      let _this = this;
      this.markersLayer = new LayerVec({
        source: cluster,
        style: function (feature) {
          var size = feature.get("features").length;
          var style = styleCache[size];
          let features = feature.values_.features;
          let scale = 1;

          if (size === 1) {
            let v = features[0].values_.data;
            scale = v.iconStyle?.size || 1;
            if (_this.isScale) {
              scale = v.iconStyle?.scale || zoom / 7.4;
            }
            style = [
              new Style({
                image: new Icon({
                  opacity: v.iconStyle?.opacity || 1,
                  scale: scale * 0.8 || 1,
                  src: v.iconStyle?.img,
                  anchor: [0.5, 0.8],
                  anchorXUnits: 'fraction',
                  anchorYUnits: 'fraction',
                }),
                zIndex: v.iconStyle?.zIndex || 999,
              }),
            ];
            if (
              style[0].image_.iconImage_ &&
              style[0].image_.iconImage_.hitDetectionImage_
            ) {
              style[0].image_.iconImage_.hitDetectionImage_.title = v.name;
            }
          } else {
            style = [
              new Style({
                image: new Circle({
                  radius: 10,
                  stroke: new Stroke({
                    color: "#fff",
                  }),
                  fill: new Fill({
                    color: "#3399CC",
                  }),
                }),
                text: new Text({
                  text: size.toString(),
                  fill: new Fill({
                    color: "#fff",
                  }),
                }),
              }),
            ];
            styleCache[size] = style;
          }
          return style;
        },
        zIndex: 999,
      });

      this.addPopup();
      this.map.addLayer(this.markersLayer);
      this.map.addLayer(this.nonClusterLayer);

      if (this.isFit && !fit && (markers.length === 0 || markers.length > 2)) {
        var mapPadding = [100, 300, 100, 300];
        let allPointLineString = new LineString(allPoints);
        this.map.getView().fit(allPointLineString, {
          duration: 1,
          size: this.map.getSize(),
          padding: mapPadding,
        });
      }
    },

    createPolyMarkers11(markers, fit) {
      if (this.markersLayer) {
        //移除上次渲染的图层
        this.map.removeLayer(this.markersLayer);
      }
      let allPoints = [];
      let zoom = this.map.getView().getZoom(); //获取当前地图的缩放级别
      // console.log((zoom / 7.4) * 0.15);
      let iconFeatures = markers.map((item) => {
        allPoints.push([+item.longitude, +item.latitude]);
        return new Feature({
          geometry: new Point([+item.longitude, +item.latitude]),
          data: item,
        });
      });
      // 矢量要素数据源
      var source = new SourceVec({
        features: iconFeatures,
      });
      // 聚合标注数据源
      // TODO title 聚合大小 弹窗 标题省略 悬浮提示
      var clusterSource = new Cluster({
        distance: this.distance,
        source: source,
      });
      // 加载聚合标注的矢量图层
      var styleCache = {}; //用于保存特定数量的聚合群的要素样式
      let _this = this;
      this.markersLayer = new LayerVec({
        source: clusterSource,
        style: function (feature) {
          var size = feature.get("features").length; //获取该要素所在聚合群的要素数量
          var style = styleCache[size];
          let scale = 1;
          // 当前集合点
          let features = feature.values_.features;

          // 当前选中放大集合点-针对网络图添加功能
          let curSource = features.find(
            (t) => t.values_.data.iconStyle.zIndex == 1001
          );

          if (size == 1) {
            // 集合点第一个
            let v = features[0];
            scale = v.values_.data.iconStyle.size;
            if (_this.isScale) {
              scale = v.values_.data.iconStyle.scale || zoom / 7.4;
            }
            style = [
              new Style({
                image: new Icon({
                  opacity: v.values_.data.iconStyle.opacity || 1,
                  scale: scale * 0.8 || 1,
                  src: v.values_.data.iconStyle.img,
                  anchor: [0.5, .8], // 锚点设置为底部中间
                  anchorXUnits: 'fraction',
                  anchorYUnits: 'fraction',
                }),
                zIndex: v.values_.data.iconStyle.zIndex,
              }),
            ];
            if (
              style[0].image_.iconImage_ &&
              style[0].image_.iconImage_.hitDetectionImage_
            ) {
              style[0].image_.iconImage_.hitDetectionImage_.title =
                v.values_.data.name;
            }
          } else if (curSource) {
            features.forEach((v) => {
              scale = v.values_.data.iconStyle.size;
              if (_this.isScale) {
                scale = v.values_.data.iconStyle.scale || zoom / 7.4;
              }
              style = [
                new Style({
                  image: new Icon({
                    opacity: v.values_.data.iconStyle.opacity || 1,
                    scale: scale * 0.8 || 1,
                    src: v.values_.data.iconStyle.img,
                    anchor: [0.5, .8], // 锚点设置为底部中间
                    anchorXUnits: 'fraction',
                    anchorYUnits: 'fraction',
                  }),
                  zIndex: v.values_.data.iconStyle.zIndex,
                }),
              ];
              if (
                style[0].image_.iconImage_ &&
                style[0].image_.iconImage_.hitDetectionImage_
              ) {
                style[0].image_.iconImage_.hitDetectionImage_.title =
                  v.values_.data.name;
              }
            });
          } else {
            style = [
              new Style({
                image: new Circle({
                  radius: 10,
                  stroke: new Stroke({
                    color: "#fff",
                  }),
                  fill: new Fill({
                    color: "#3399CC",
                  }),
                }),
                text: new Text({
                  text: size.toString(),
                  fill: new Fill({
                    color: "#fff",
                  }),
                }),
              }),
            ];

            styleCache[size] = style;
          }
          return style;
        },
        zIndex: 999,
      });
      this.addPopup();
      this.map.addLayer(this.markersLayer); // end

      if (this.isFit && !fit && (markers.length == 0 || markers.length > 2)) {
        var mapPadding = [100, 300, 100, 300];
        let allPointLineString = new LineString(allPoints);
        this.map.getView().fit(allPointLineString, {
          duration: 1, //动画的持续时间,
          size: this.map.getSize(),
          padding: mapPadding,
        });
      }
    },
    clearWayStatus() {
      if (this.arcgisImgVector) {
        this.map.removeLayer(this.arcgisImgVector);
      }
    },
    // 江西省所有路况预警
    wayStatus() {
      return // 该项目无需加载绿色道路图层
      let router = window.location.pathname;
      this.clearWayStatus();
      this.arcgisImgVector = new Image({
        source: new ImageArcGISRest({
          ratio: 1,
          params: {
            layers: "show:0",
          },
          tileGrid,
          type: "post",
          url: arcgisImgUrl,
        }),
        zIndex: 5,
      });
      this.map.addLayer(this.arcgisImgVector);
    },

    // title显示
    titleShowFn(name, x, y) {
      const clientWidth = document.body.clientWidth;
      const clientHeight = document.body.clientHeight;
      this.$refs.hoverTitleRef.innerText = name;
      let s = (clientWidth / clientHeight) / (1920 / 1080)
      this.$refs.hoverTitleRef.style.left = x - 20 + "px";
      this.$refs.hoverTitleRef.style.top = y - (50 * s) + "px";
      // this.$refs.hoverTitleRef.style.left =
      //   ((x - 20) / clientWidth).toFixed(2) * 100 + "%";
      // this.$refs.hoverTitleRef.style.top =
      //   ((y - 50) / clientHeight).toFixed(2) * 100 + "%";
      this.$refs.hoverTitleRef.style.display = "inline-block";
    },
    onResize() {
      const map = document.getElementById(this.mapid_text);
      const resizeFn = function () {
        if (map) {
          let backX = 1;
          let backY = 1;
          if (this.isLongScreen) {
            backX = 1;
            backY = 0.5;
            map.style.height = "200%";
          } else {
            return;
          }
          map.style.transform = "scale(" + backX + "," + backY + ")";
        }
      };

      resizeFn(map);
      window.addEventListener("resize", resizeFn);
      this.$once("hook:beforeDestroy", () => {
        window.removeEventListener("resize", resizeFn);
      });
    },
  },
  beforeDestroy() {
    this.map.setTarget(null);
    this.map.dispose();
  },
  computed: {
    isLongScreen() {
      let router = window.location.pathname;
      if (process.env.VUE_APP_LONG_SCREEN_FIT_MODEL == 2) {
        return false;
      }
      return [
        "/longScreen",
        "/diaodu",
        "/yanghu",
        "/zichan",
        "/fuwu",
        "/soufei",
      ].includes(router);
    },
  },
};
</script>
<style lang="scss" scoped>
.map {
  width: 100%;
  height: 100%;
  background: white;

  .ol-zoom {
    display: none !important;
  }

  .hover_title {
    display: none;
    position: absolute;
    top: 0;
    left: 0;
    padding: 12px;
    font-size: 14px;
    color: #fefefe;
    background: rgba($color: #000000, $alpha: 0.7);
    white-space: nowrap;
    z-index: 100;
  }
}

.isLongScreen {
  height: 200% !important;
  transform: scale(1, 0.5) translateY(-50%) !important;
}
</style>
