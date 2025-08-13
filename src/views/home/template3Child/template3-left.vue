<template>
  <div class="template3-left flex-box">
    <div>
      <t3 style="width: 75%" :title="'销售金额'" />
      <div
        id="chartDomT3Left"
        style="width: 150px; height: 150px; margin-top: 20px"
      ></div>
    </div>

    <div class="right-tootle">
      <div class="right-tootle-item" v-for="(item, index) in arr" :key="index">
        <div class="tootle-content">{{ item.label }}</div>
        <div class="tootle-content">{{ item.per }}</div>
        <div class="tootle-content">{{ item.value }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import t3 from "./template3-title.vue";
import * as echarts from "echarts";
import Sales from "@/assets/images/home/Sales.png";
var chartDomT3Left = null;
var myChartT3Left = null;
var optionT3Left = {
  tooltip: {
    show: false,
    trigger: "item",
  },
  silent: true,
  series: [
     {
      type: "graph",
      data: [
        {
          name: "",
          value: [34, 34],
          symbol:'image://'+ Sales, fixed: true,
          x: 0,
          y: 0,
          symbolSize: [38,34],
        },
      ],
    },
    {
      name: "1",
      type: "pie",
      radius: ["80%", "100%"],
      // color:['#848484',''],
      avoidLabelOverlap: false,
      label: {
        show: false,
      },
      emphasis: {
        scale: false,
        label: {
          show: false,
        },
      },
      
      itemStyle: {
        normal: {
          borderWidth: 5,
          borderColor: "#fff",
        },
      },
      labelLine: {
        show: false,
      },
      selectedMode: false,
      
      data: [
        {
          value: 1048,
          name: "已完成",
          itemStyle: {
            normal: {
              color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                {
                  // 径向渐变的圆心坐标 (x, y, r)
                  offset: 1,
                  color: "#1161E5",
                },
                {
                  offset: 0,
                  color: "#1A3BCA",
                },
              ]),
            },
          },
        },
        {
          value: 2008,
          name: "未完成",
          itemStyle: {
            normal: {
              color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                {
                  // 径向渐变的圆心坐标 (x, y, r)
                  offset: 1,
                  color: "#989898",
                },
                {
                  offset: 0,
                  color: "#676767",
                },
              ]),
            },
          },
        },
      ],
    },
    {
      name: "2",
      type: "pie",
      radius: ["60%", "80%"],
      avoidLabelOverlap: false,
      label: {
        show: false,
        position: "center",
      },
      emphasis: {
        scale: false,
        label: {
          show: false,
        },
      },
      selectedMode: false,
      itemStyle: {
        normal: {
          borderWidth: 1,
          borderColor: "rgba(0,0,0,0)",
        },
      },
      labelLine: {
        show: false,
      },
      data: [
        { value: 1048, name: "未完成", itemStyle: { color: "#EAEAEA" } },
        { value: 735, name: "已完成", itemStyle: { color: "#E7EFFC" } },
      ],
    },
    {
      name: "3",
      type: "pie",
      radius: ["39%", "40%"],
      avoidLabelOverlap: false,
      label: {
        show: false,
        position: "center",
      },
      emphasis: {
        scale: false,
        label: {
          show: false,
        },
      },
      selectedMode: false,
      itemStyle: {},
      labelLine: {
        show: false,
      },
      data: [{ value: 0, name: "0", itemStyle: { color: "#dddddd" } }],
    },
  ],
};

export default {
  name: "template3-left",
  components: {
    t3,
  },
  data() {
    return {
      arr: [
        { label: "已完成", per: "60%", value: "35345.00" },
        { label: "未完成", per: "40%", value: "15345.00" },
      ],
    };
  },
  computed: {},
  created() {},
  mounted() {
    this.init();
  },
  methods: {
    init() {
      chartDomT3Left = document.getElementById("chartDomT3Left");
      myChartT3Left = echarts.init(chartDomT3Left);
      myChartT3Left.setOption(optionT3Left);
    },
  },
};
</script>

<style lang="scss" scoped>
.template3-left {
  padding-top: 30px;
  position: relative;

  .right-tootle {
    margin-left: 15px;
    &-item {
      margin-top: 28px;
      width: 100%;
      display: flex;
      justify-content: center;
      flex-direction: column;
      cursor: pointer;

      .tootle-content {
        border-left: 1px solid #1a3aca;
        padding-left: 13px;
        font-size: 16px;
        color: #333;
        position: relative;
        &:last-child {
          -webkit-clip-path: polygon(
            0 0,
            100% 0,
            100% 100%,
            2px 100%,
            2px 50%,
            0 50%
          );
          clip-path: polygon(0 0, 100% 0, 100% 100%, 2px 100%, 2px 50%, 0 50%);
        }
        &:first-child {
          &::before {
            content: "";
            display: block;
            width: 2px;
            height: 50%;
            position: absolute;
            background: #fff;
            left: -2px;
            top: 0;
          }
          &::after {
            content: "";
            display: block;
            width: 12px;
            height: 12px;
            background: linear-gradient(180deg, #1162e6, #1b38c8);
            position: absolute;
            left: -6px;
            top: 50%;
            transform: translateY(-50%);
          }
        }
        &:nth-child(2),
        &:nth-child(3) {
          &::before {
            content: "";
            display: block;
            width: 13px;
            height: 1px;
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            background: #1a3aca;
          }
        }
      }
      &:last-child {
        .tootle-content {
          border-color: #666666;
          &:first-child {
            &::after {
              background: linear-gradient(180deg, #999999, #666666);
            }
          }
        }
      }
    }
  }
}
</style>
