<template>
    <div class="container">
        <div class="container_title">
           <BoxTitle title="追缴统计" />
           <div class="container_title_gengduo" @click="roterInfo">更多>></div>
        </div>
        
        <div class="order-container">
            <div class="order-header">
                <div class="order-logo"></div>
                <div class="order-total">
                    <div class="total-item">
                        <div class="total-item__value total-value">{{ totalCount }}</div>
                        <div class="total-item__label">追缴次数</div>
                    </div>
                    <div class="total-item">
                        <div class="total-item__value incoming-value">{{  finishedCount }}</div>
                        <div class="total-item__label">已完成</div>
                    </div>
                </div>
            </div>
            <div class="order-header">
                <div class="order-logo1"></div>
                <div class="order-total">
                    <div class="total-item">
                        <div class="total-item__value total-value">{{totalAmount}}</div>
                        <div class="total-item__label">追缴费用</div>
                    </div>
                    <div class="total-item">
                        <div class="total-item__value outgoing-value">{{finishedAmount }}</div>
                        <div class="total-item__label">已完成</div>
                    </div>
                </div>
            </div>

            <div class="order-list" @mouseenter="pauseScroll" @mouseleave="resumeScroll">
                <div class="list-container" :style="{ transform: `translateY(-${offset}px)` }" ref="list">
                    <div class="order-item" v-for="(item, index) in displayList" :key="index">
                        <div class="first-container">
                            <div class="item-name">{{ item.carrierCompany }}</div>
                            <div class="item-operatetype" :class="operatetypeClass(item.type)"
                                v-if="[0, 1].includes(item.type)">
                                {{ item.type === 0 ? '流入' : '流出' }}
                            </div>
                        </div>
                        <div class="second-container">
                            <div class="item-type">
                                <span>{{ freightTransportTypeMap[item.freightTransportType] }}</span>
                            </div>
                            <div>{{ item.startPortName }}</div>
                            <div class="road-circle"></div>
                            <div class="road"></div>
                            <div class="road-circle"></div>
                            <div>{{ item.endPortName }}</div>
                            <div>{{ item.date }}</div>
                        </div>
                        <div class="line"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import BoxTitle from './boxTitle.vue';
import { carAudit } from '@/api/bigscreen/index.js';

export default {
    components: { BoxTitle },
    data () {
        return {
            statisticsData: [],
            freightTransportTypeMap: { 1: '门到门', 2: '门到港', 3: '港到港', 4: '港到门' },
            orderTotal: 0,
            incomingTotal: 0,
            outgoingTotal: 0,
            offset: 0,
            speed: 0.4,
            pauseTime: 1000,
            mode: 'continuous',
            applyTime1:'',
            applyTime2:'',
            animationId: null,
            listHeight: 0,
            itemHeights: [],
            isPaused: false,
            currentItemIndex: 0,
            finishedAmount:0,
            finishedCount:0,
            totalAmount:0,
            totalCount:0,
        };
    },
    computed: {
        displayList () {
            return this.mode === 'continuous' ? [...this.statisticsData, ...this.statisticsData] : this.statisticsData;
        }
    },
    mounted () {
        this.getcarAudit();
        
    },
    beforeDestroy () {
        cancelAnimationFrame(this.animationId);
    },
    methods: {
        getcarAudit(){
            let obj = {
                applyTime1:this.applyTime1,
                applyTime2:this.applyTime2
            }
            carAudit(obj).then(res=>{
                if(res.code==200){
                    console.log(res.data,'carAudit')
                    this.finishedAmount = res.data.finishedAmount
                    this.finishedCount = res.data.finishedCount
                    this.totalAmount = res.data.totalAmount
                    this.totalCount = res.data.totalCount
                }
            })
        },
        roterInfo(){
            this.$router.push('/report/incomeStatistics')
        },
        initData (params) {
            // getTodayOrderData(params).then(res => {
            //     const data = res.data;
            //     this.statisticsData = data.orderInfoVo;
            //     this.orderTotal = data.totalOrder;
            //     this.incomingTotal = data.inflowOrder;
            //     this.outgoingTotal = data.outflowOrder;
            //     this.$nextTick(() => this.calculateHeights());
            // });
        },

        calculateHeights () {
            const items = this.$refs.list.querySelectorAll('.order-item');
            const gap = parseFloat(getComputedStyle(this.$refs.list).gap) || 0;
            this.itemHeights = Array.from(items)
                .slice(0, this.statisticsData.length)
                .map(item => item.offsetHeight + gap);
            this.listHeight = this.itemHeights.reduce((sum, h) => sum + h, 0);
            this.mode === 'continuous' ? this.startContinuous() : this.startPauseMode();
        },

        getItemOffset (index) {
            return this.itemHeights.slice(0, index).reduce((sum, h) => sum + h, 0);
        },

        // 连续滚动
        startContinuous () {
            const singleListHeight = this.listHeight;
            const step = () => {
                if (!this.isPaused) {
                    this.offset += this.speed;
                    if (this.offset >= singleListHeight) this.offset -= singleListHeight;
                }
                this.animationId = requestAnimationFrame(step);
            };
            this.animationId = requestAnimationFrame(step);
        },
        operatetypeClass (type) {
            return {
                'incoming': type === 0,
                'outgoing': type === 1
            }
        },
        // 停顿模式
        startPauseMode () {
            const step = () => {
                if (!this.isPaused) {
                    this.offset += this.speed;
                    if (this.offset >= this.getItemOffset(this.currentItemIndex + 1)) {
                        this.isPaused = true;
                        this.currentItemIndex++;
                        if (this.currentItemIndex >= this.itemHeights.length) {
                            this.currentItemIndex = 0;
                            this.offset -= this.listHeight;
                        }
                        setTimeout(() => {
                            this.isPaused = false;
                            this.animationId = requestAnimationFrame(step);
                        }, this.pauseTime);
                        return;
                    }
                }
                this.animationId = requestAnimationFrame(step);
            };
            this.animationId = requestAnimationFrame(step);
        },

        // 鼠标悬停暂停
        pauseScroll () {
            this.isPaused = true;
        },

        // 鼠标移出恢复
        resumeScroll () {
            this.isPaused = false;
            if (!this.animationId) this.mode === 'continuous' ? this.startContinuous() : this.startPauseMode();
        }
    }
};
</script>


<style lang="scss" scoped>
.container_title{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-right: 20px;
  box-sizing: border-box;
}
.container_title_gengduo{
  width: 60px;
  font-size: 14px;
  color: #fff;
  cursor: pointer;
}
.container {
    width: 100%;
    height: 100%;

    .order-container {
        width: 100%;
        height: calc(100% - 39px);
        padding: 14px 0 10px 0;
    }
}

.order-header {
    display: flex;
    align-items: flex-end;

    .order-logo {
        width: 46px;
        height: 37px;
        background: url('~@/assets/images/bigScreen/zj.png') no-repeat;
        background-size: 100% 100%;
    }
    .order-logo1 {
        width: 46px;
        height: 37px;
        background: url('~@/assets/images/bigScreen/zj1.png') no-repeat;
        background-size: 100% 100%;
    }

    .order-total {
        flex: 1;
        display: flex;
        justify-content: space-around;
        align-items: center;
    }
}

.total-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
    justify-content: center;
    align-items: center;

    .total-item__value {
        font-size: 20px;
        font-family: YouSheBiaoTiHei;
        color: #BAFFFF;
        background: linear-gradient(0deg, #FFFFFF 0%, #21B9D6 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-weight: bold;
    }

    .incoming-value {
        color: #BAFFFF;
        background: linear-gradient(0deg, #FFFFFF 0%, #1A9AEC 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }

    .outgoing-value {
        color: #BAFFFF;
        background: linear-gradient(0deg, #FFFFFF 0%, #FF9915 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }

    .total-item__label {
        font-family: Microsoft YaHei;
        font-weight: bold;
        font-size: 14px;
        color: #fff;
    }
}

.order-list {
    width: 100%;
    height: calc(100% - 72px);
    overflow: hidden;
    box-sizing: border-box;
    padding: 14px 0 12px 0;

}

.list-container {
    display: flex;
    flex-direction: column;
    gap: 20px
}

.order-item {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.transport-statistics__swiper {
    height: 100%;
}


.first-container,
.second-container {
    display: flex;
    align-items: center;
    gap: 8px;
}

.item-name {
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 14px;
    color: #F6F9FE;
}

.item-operatetype {
    width: 48px;
    height: 24px;
    line-height: 24px;
    text-align: center;
    border-radius: 2px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    color: #FFFFFF;
}

.incoming {
    background: linear-gradient(90deg, #1A9AEC, transparent);

}

.outgoing {

    background: linear-gradient(90deg, #FF9915, transparent);

}

.second-container {
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    color: #F6F9FE;
}

.road {
    flex: 1;
    height: 8px;
    background: url('~@/assets/images/bigScreen/screen-orderarrow__bg.png') no-repeat;
    background-size: 100% 100%;
    position: relative;
}

.road-circle {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: 1px solid #fff;
    opacity: 0.8;
}

.item-type {
    width: 74px;
    height: 24px;
    line-height: 24px;
    background: url('~@/assets/images/bigScreen/order-list__bg.png') no-repeat;
    background-size: 100% 100%;
    border-radius: 2px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    color: #FFFFFF;
    text-align: center;

    span {
        position: relative;
        top: 0px;
        left: 6px;
    }
}

.swiper-slide {
    height: auto !important;
}

.line {
    width: 100%;
    height: 1px;
    background: linear-gradient(0deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 1));


}
</style>