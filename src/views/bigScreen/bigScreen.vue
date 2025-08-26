  <template>
    <div class="bigScreen">
      <div class="bigScreen_hender">
        吉安东管理中心重点车辆监测平台
      </div>
      <div class="bigScreen_bjzuo"></div>
      <div class="bigScreen_bjyou"></div>
      <div class="bigScreen_center">
        <div class="bigScreen_center_zuo">
            <div class="bigScreen_bjTitle">重点关注车辆统计</div>
            <div class="bigScreen_keyPoint">
                <div class="bigScreen_keyPoint_item_box" v-for="item in keyPointList" :key="item.id">
                    <div class="bigScreen_keyPoint_item">
                    </div>
                    <div class="bigScreen_keyPoint_item_pos">
                        <div class="bigScreen_keyPoint_item_info">
                            <img class="keyPoint_img" :src="item.img" alt="" srcset="">
                            <span class="keyPoint_img_text">{{item.imgName}}</span>
                        </div>
                        <div class="bigScreen_keyPoint_item_info" style="margin-left: 30px;">
                            <span class="keyPoint_title">{{ item.num }}</span>
                            <span class="keyPoint_img_text" style="color: #fff;">{{item.numName }}</span>
                        </div>
                        <div class="bigScreen_keyPoint_item_info" style="margin-left: 30px;">
                            <span class="keyPoint_money">{{ item.money }}</span>
                            <span class="keyPoint_img_text" style="color: #fff;">{{ item.moneyName }}</span>
                        </div>
                    </div>
                </div>
                
            </div>
            <div class="bigScreen_bjTitle_box">
                <div class="bigScreen_bjTitle">堵漏增收统计</div>
                <div class="bigScreen_bjTitle_from">
                    <el-select v-model="Boothval" placeholder="请选择">
                        <el-option
                        v-for="item in BoothList"
                        :key="item.id"
                        :label="item.title"
                        :value="item.id">
                        </el-option>
                    </el-select>
                    <div id="monthbox">
                        <el-date-picker
                            style="margin-left: 10px;"
                            v-model="BoothTime"
                            type="month"
                            placeholder="选择月份"
                            >
                        </el-date-picker>
                    </div>
                    
                </div>
            </div>
            <div class="bigScreen_bar" id="block_bar"></div>
             <div class="bigScreen_bjTitle">补缴车辆清单</div>
             <div class="bigScreen_payment">
                <div class="bigScreen_nav">
                    <div class="bigScreen_nav_item">车牌号</div>
                    <div class="bigScreen_nav_item">逃费类型</div>
                    <div class="bigScreen_nav_item">补缴金额</div>
                    <div class="bigScreen_nav_item">所属所/站</div>
                </div>
                <!-- <div class="bigScreen_navList"></div>
                <div class="bigScreen_navList"></div>
                <div class="bigScreen_navList"></div> -->
             </div>
        </div>
        <div class="bigScreen_center_zhong">
            <div class="zhong_jiangx" id="jiangxi_box">
            
                <div class="zhong_jiangx_pos"></div>
                
            </div>
        </div>
        <div class="bigScreen_center_you"></div>
      </div>
    </div>
  </template>

<script>
import * as echarts from 'echarts';
export default {
  components: {
    
  },
  data () {
    return {
        // 收费所表
        Boothval:'',
        BoothTime:'',//选择年月
        BoothList:[
            {id:1,title:'收费所',amount:50,vehicle:80},
            {id:2,title:'泰和北',amount:50,vehicle:100},
            {id:3,title:'泰和东',amount:50,vehicle:80},
            {id:4,title:'韶口',amount:50,vehicle:80},
            {id:5,title:'综合',amount:50,vehicle:100},
            {id:6,title:'泰和南',amount:50,vehicle:80},
        ],
        keyPointList:[ //重点关注车辆统计
            {
                id:1,img:require('@/assets/images/bigScreenBox/szt.png'),imgName:'少轴',
                num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
            },
            {
                id:2,img:require('@/assets/images/bigScreenBox/pb.png'),imgName:'屏蔽',
                num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
            },
            {
                id:3,img:require('@/assets/images/bigScreenBox/hckb.png'),imgName:'货车客标',
                num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
            },
            {
                id:4,img:require('@/assets/images/bigScreenBox/yrwc.png'),imgName:'有入无出',
                num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
            },
            {
                id:5,img:require('@/assets/images/bigScreenBox/lt.png'),imgName:'绿通换挂',
                num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
            },
        ],
    }
  },
  created () {
  
  },
  mounted(){
     this.getBlockBar(this.BoothList)
  },
  methods: {
    //通过数据实现柱状图
    getBlockBar(list){ 
        var chartDom = document.getElementById('block_bar');
        var myChart = echarts.init(chartDom);
        var option;
        option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                type: 'shadow'
                }
            },
            legend: {
                textStyle:{
                    color:'#fff'
                }
            },
            grid: {
                left: '1%',
                top:'15%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: [
                {
                    type: 'category',
                    splitLine: {
                        show: false
                    },
                    data: [],
                    axisTick: {
                        alignWithLabel: true
                    },
                    axisLine:{
                        lineStyle:{
                            color:'#fff'
                        }
                    }
                }
            ],
            yAxis: [
                {
                    type: 'value',
                    splitLine: {
                        show: false
                    },
                    axisLine:{
                        lineStyle:{
                            color:'#fff'
                        }
                    }
                }
            ],
            series: [
                {
                name: '车辆数',
                type: 'bar',
                barWidth: '30%',
                itemStyle: {
                    color: '#21B9D6'
                },
                data: []
                },
                {
                name: '金额',
                type: 'bar',
                barWidth: '30%',
                itemStyle: {
                    color: '#FF9915'
                },
                data: []
                }
            ]
        };
        list.map(item=>{
            option.xAxis[0].data.push(item.title)
            option.series[0].data.push(item.vehicle)
            option.series[1].data.push(item.amount)
        })
        option && myChart.setOption(option);
    }
  }
}
</script>
<style>
    .bigScreen .el-input__inner{
        width: 90px;
        height: 24px;
        line-height: 24px;
        padding: 0 5px;
        background-color: rgba(33,185,214,0.2);
        color: #fff;
        font-size: 12px;

    }
    #monthbox .el-input__inner{
        padding-left: 24px;
    }
    .bigScreen .el-scrollbar .el-select-dropdown__list{
        background-color:  rgba(33,185,214,0.2);
    }
    .bigScreen .el-select .el-input .el-select__caret{
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .bigScreen .el-date-editor.el-input{
        width: 90px;
        color: #fff;
    }
    .bigScreen .el-input__icon{
        line-height: 24px;
    }
    
</style>
<style lang="scss" scoped>
    @import '~@/assets/styles/bigScreenBox.scss';
    
    .bigScreen_bjzuo{
        height: 100%;
        width: 24px;
        background: url('~@/assets/images/bigScreenBox/zuo.png') no-repeat;
        background-size: 100% 100%;
        position: absolute;
        top: 0;
        left: 0;
    }
    .bigScreen_bjyou{
        height: 100%;
        width: 24px;
        background: url('~@/assets/images/bigScreenBox/you.png') no-repeat;
        background-size: 100% 100%;
        position: absolute;
        top: 0;
        right: 0;
    }
    .bigScreen_bar{
        width: 100%;
        height: 240px;
    }
    .bigScreen_payment{
        width: 100%;
        // height: 170px;
    }
    .bigScreen_nav{
        width: 100%;
        display: flex;
        flex-direction: row;
        background: #073654;
    }
    .bigScreen_nav_item{
        flex: 1;
        line-height: 30px;
        height: 30px;
        text-align: center;
        color: #21B9D6;
        font-size: 12px;
    }
    .bigScreen_navList{
        width: 100%;
        display: flex;
        height: 40px;
        flex-direction: row;
        background: #073654;
    }
    .bigScreen_navList:nth-child(even) {
        background-color: #1A9AEC; /* 奇数行的背景颜色 */
        opacity: 0.2;
    }
    .bigScreen_navList:nth-child(odd) {
        background-color: #1A9AEC; /* 偶数行的背景颜色 */
         opacity: 0.4;
    }
    .zhong_jiangx{
        width: 100%;
        height: 700px;
        margin: 0 20px;
        position: relative;
        overflow: hidden;
    }
    .zhong_jiangx_pos{
        position: absolute;
        top: 0;
        left: 0;
    }
    .zhong_jiangx:before{
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background:url('~@/assets/images/bigScreenBox/jx_bj.png') no-repeat;
        background-size: 100% 100%;
        // animation: infinite-rotate 10s linear infinite;
    }
    @keyframes infinite-rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    
    @-webkit-keyframes infinite-rotate {
      from { -webkit-transform: rotate(0deg); }
      to { -webkit-transform: rotate(360deg); }
    }
    
</style>
