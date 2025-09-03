<template>
    <div class="evidence">
        <div class="evidence_list" v-for="item in evidenceList">
            <div class="evidence_list_hander">通行异常{{ item }}</div>
            <div class="cheliang_list">
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">司机：</div>
                    <div class="cheliang_list_item_right">李四</div>
                </div>
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">联系方式：</div>
                    <div class="cheliang_list_item_right">13659863254</div>
                </div>
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">起始门架：</div>
                    <div class="cheliang_list_item_right">南昌南收费门架001</div>
                </div>
            </div>
            <div class="cheliang_list">
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">经过时间：</div>
                    <div class="cheliang_list_item_right">2025-05-10 12:42:50</div>
                </div>
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">终止门架：</div>
                    <div class="cheliang_list_item_right">南昌南收费门架002</div>
                </div>
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">经过时间：</div>
                    <div class="cheliang_list_item_right">2025-05-10 12:42:50</div>
                </div>
            </div>
            <div class="cheliang_list">
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">核验结果：</div>
                    <div class="cheliang_list_item_right">确认逃费</div>
                </div>
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">逃费类型：</div>
                    <div class="cheliang_list_item_right">货车客标</div>
                </div>
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">交易金额：</div>
                    <div class="cheliang_list_item_right">￥56.20</div>
                </div>
            </div>
            <div class="cheliang_list">
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">应缴金额：</div>
                    <div class="cheliang_list_item_right">￥154.36</div>
                </div>
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">差额：</div>
                    <div class="cheliang_list_item_right">￥98.16</div>
                </div>
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left"></div>
                    <div class="cheliang_list_item_right"></div>
                </div>
            </div>
            <div class="cheliang_list">
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">备注：</div>
                    <div class="cheliang_list_item_right">还是可洁可净萨卡假大空登记啊登记卡登记啊溜达鸡</div>
                </div>
            </div>
            <div class="cheliang_list">
                <div class="cheliang_list_item">
                    <div class="cheliang_list_item_left">图片：</div>
                    <div class="cheliang_list_item_right">
                        <img class="cheliang_list_item_right_img" src="/src/assets/images/bigScreenBox/lt.png" alt="" srcset="">
                        <img class="cheliang_list_item_right_img" src="/src/assets/images/bigScreenBox/lt.png" alt="" srcset="">
                        <img class="cheliang_list_item_right_img" src="/src/assets/images/bigScreenBox/lt.png" alt="" srcset="">
                        <img class="cheliang_list_item_right_img" src="/src/assets/images/bigScreenBox/lt.png" alt="" srcset="">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'search',
    components: {},
    props: {},
    data() {
        return {
            evidenceList:[1,2,3]
        }
    },
    computed: {},
    created() { },
    methods: {}
}
</script>

<style scoped lang="scss">
    
    .evidence{
        // height: 100%;
        margin: 0 40px;
        padding-top: 10px;
        .evidence_list{
            border: 1px solid rgba(255,255,255,0.6);
            padding: 10px 20px;
            padding-bottom: 0;
            box-sizing: border-box;
            margin-bottom: 10px;
            .evidence_list_hander{
                font-family: Microsoft YaHei;
                font-weight: bold;
                font-size: 14px;
                color: #FFFFFF;
                margin-bottom: 10px;
            }
        }
        .cheliang_list{
            display: flex;
            flex-direction: row;
            align-items: center;
            margin-bottom: 10px;
            .cheliang_list_item{
                flex: 1;
                display: flex;
                flex-direction: row;
                // align-items: center;
                .cheliang_list_item_left{
                    width: 60px;
                    text-align: right;
                    font-family: Microsoft YaHei;
                    font-weight: 400;
                    font-size: 12px;
                    color: rgba(255, 255, 255, 0.6);
                }
                .cheliang_list_item_right{
                    flex: 1;
                    text-align: left;
                    padding-left: 5px;
                    box-sizing: border-box;
                    font-family: Microsoft YaHei;
                    font-weight: 400;
                    font-size: 12px;
                    color: #FFFFFF;
                    display: flex;
                    flex-wrap: wrap;
                    .cheliang_list_item_right_img{
                        width: 120px;
                        height: 120px;
                        margin-right: 10px;
                        margin-bottom: 10px;
                    }
                }
            }
        }
    }
</style>