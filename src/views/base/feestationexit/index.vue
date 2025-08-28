<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="实际计费方式" prop="actualFeeClass">
                            <el-input  class="searchWidthFixed" v-model="queryParams.actualFeeClass" placeholder="请输入实际计费方式" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车轴数" prop="axleCount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.axleCount" placeholder="请输入车轴数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="优惠金额" prop="discountFee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.discountFee" placeholder="请输入优惠金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="单片式OBU/CPC卡电量百分比" prop="electricalPercentage">
                            <el-input  class="searchWidthFixed" v-model="queryParams.electricalPercentage" placeholder="请输入单片式OBU/CPC卡电量百分比" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入站车轴数" prop="enAxleCount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enAxleCount" placeholder="请输入入站车轴数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进站时间" prop="enTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.enTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择进站时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入口车道hex" prop="enTollLaneHex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enTollLaneHex" placeholder="请输入入口车道hex" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进站收费站车道号" prop="enTollLaneId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enTollLaneId" placeholder="请输入进站收费站车道号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入口收费站编码" prop="enTollStationId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enTollStationId" placeholder="请输入入口收费站编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入口收费站名称" prop="enTollStationName">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enTollStationName" placeholder="请输入入口收费站名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入口车种" prop="enVehicleClass">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enVehicleClass" placeholder="请输入入口车种" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入口车牌号+车牌类型" prop="enVehicleId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enVehicleId" placeholder="请输入入口车牌号+车牌类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入口称重" prop="enWeight">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enWeight" placeholder="请输入入口称重" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入口操作人员id" prop="entryOperatorId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.entryOperatorId" placeholder="请输入入口操作人员id" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出站时间" prop="exTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.exTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择出站时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出口车道号编码" prop="exTollLaneId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.exTollLaneId" placeholder="请输入出口车道号编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出口收费站编码" prop="exTollStationId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.exTollStationId" placeholder="请输入出口收费站编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出口收费站名称" prop="exTollStationName">
                            <el-input  class="searchWidthFixed" v-model="queryParams.exTollStationName" placeholder="请输入出口收费站名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出口车种" prop="exVehicleClass">
                            <el-input  class="searchWidthFixed" v-model="queryParams.exVehicleClass" placeholder="请输入出口车种" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出口称重" prop="exWeight">
                            <el-input  class="searchWidthFixed" v-model="queryParams.exWeight" placeholder="请输入出口称重" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="费用" prop="fee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.fee" placeholder="请输入费用" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="费显显示信息" prop="feeBoardPlay">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feeBoardPlay" placeholder="请输入费显显示信息" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费里程" prop="feeMileage">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feeMileage" placeholder="请输入收费里程" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="交易金额占比" prop="feeRate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feeRate" placeholder="请输入交易金额占比" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="开票标识" prop="identification">
                            <el-input  class="searchWidthFixed" v-model="queryParams.identification" placeholder="请输入开票标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌号+车牌类型" prop="identifyVehicleId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.identifyVehicleId" placeholder="请输入车牌号+车牌类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="介质编码" prop="mediaNo">
                            <el-input  class="searchWidthFixed" v-model="queryParams.mediaNo" placeholder="请输入介质编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="标签无卡累计次数" prop="noCardCount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.noCardCount" placeholder="请输入标签无卡累计次数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU序号编码" prop="obuId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuId" placeholder="请输入OBU序号编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU 单/双片标识" prop="obuSign">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuSign" placeholder="请输入OBU 单/双片标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="0BU 总累计交易金额" prop="obuTotalAmount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuTotalAmount" placeholder="请输入0BU 总累计交易金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU累计优惠后通行费金额" prop="obuTotalDiscountAmount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuTotalDiscountAmount" placeholder="请输入OBU累计优惠后通行费金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="操作id" prop="operId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.operId" placeholder="请输入操作id" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="参数" prop="params">
                            <el-input  class="searchWidthFixed" v-model="queryParams.params" placeholder="请输入参数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="通行id" prop="passId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.passId" placeholder="请输入通行id" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="支付id" prop="paycardId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.paycardId" placeholder="请输入支付id" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="应收金额" prop="payFee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.payFee" placeholder="请输入应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本省金额" prop="provFee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provFee" placeholder="请输入本省金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本省交易成功次数" prop="provTransCount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provTransCount" placeholder="请输入本省交易成功次数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="通行省份个数" prop="provinceCount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provinceCount" placeholder="请输入通行省份个数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="接收时间" prop="receiveTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.receiveTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择接收时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="工班号" prop="shift">
                            <el-input  class="searchWidthFixed" v-model="queryParams.shift" placeholder="请输入工班号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="最短收费金额" prop="shortFee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.shortFee" placeholder="请输入最短收费金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="最短路径里程数" prop="shortFeeMileage">
                            <el-input  class="searchWidthFixed" v-model="queryParams.shortFeeMileage" placeholder="请输入最短路径里程数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="全网最小费额费率版本号" prop="spcrateVersion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.spcrateVersion" placeholder="请输入全网最小费额费率版本号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="TAC码" prop="tac">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tac" placeholder="请输入TAC码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="终端机编号" prop="terminalNo">
                            <el-input  class="searchWidthFixed" v-model="queryParams.terminalNo" placeholder="请输入终端机编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="PSAM卡脱机交易序列号" prop="terminalTransNo">
                            <el-input  class="searchWidthFixed" v-model="queryParams.terminalTransNo" placeholder="请输入PSAM卡脱机交易序列号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="卡面扣费金额" prop="transFee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.transFee" placeholder="请输入卡面扣费金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆状态标识" prop="vehicleSign">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleSign" placeholder="请输入车辆状态标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌识别流水号" prop="vehicleSignId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleSignId" placeholder="请输入车牌识别流水号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="加载时间" prop="loadTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.loadTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择加载时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="分类分级" prop="gradeLevel">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gradeLevel" placeholder="请输入分类分级" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="备用字段1" prop="backCol1">
                            <el-input  class="searchWidthFixed" v-model="queryParams.backCol1" placeholder="请输入备用字段1" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="备用字段2" prop="backCol2">
                            <el-input  class="searchWidthFixed" v-model="queryParams.backCol2" placeholder="请输入备用字段2" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="排序" prop="sort">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sort" placeholder="请输入排序" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="创建人所在单位或科室" prop="epsId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.epsId" placeholder="请输入创建人所在单位或科室" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="租户单位ID" prop="tenantId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tenantId" placeholder="请输入租户单位ID" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout> -->
            <ColLayout isDefaultSearchLayout>
            <el-form-item>
                <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
                <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            </el-form-item>
            </ColLayout>
            </RowLayout>
        </el-form>


        <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange"
                @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange"/>
        <!-- 添加或修改收费站出口流水对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="1000px" append-to-body :close-on-click-modal="false">
            <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess"/>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
                <el-button @click="open = false">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>

    import {listFeestationexit, delFeestationexit, exportFeestationexit} from "@/api/base/feestationexit";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "FeestationexitIndex",
        components: {
            xTable, dialogForm, RowLayout, ColLayout
        },
        data() {
            return {
                /** 表单是否编辑 */
                datFromDisabled: false,
                /** 遮罩层 */
                loading: true,
                /** 弹出层标题 */
                title: "",
                /** 是否显示弹出层 */
                open: false,
                /** 查询参数 */
                queryParams: {
                    pageNum: 1,
                    pageSize: 10,
                                actualFeeClass: null,
                                axleCount: null,
                                discountFee: null,
                                electricalPercentage: null,
                                enAxleCount: null,
                                enTime: null,
                                enTollLaneHex: null,
                                enTollLaneId: null,
                                enTollStationId: null,
                                enTollStationName: null,
                                enVehicleClass: null,
                                enVehicleId: null,
                                enVehicleType: null,
                                enWeight: null,
                                entryOperatorId: null,
                                exTime: null,
                                exTollLaneId: null,
                                exTollStationId: null,
                                exTollStationName: null,
                                exVehicleClass: null,
                                exWeight: null,
                                fee: null,
                                feeBoardPlay: null,
                                feeMileage: null,
                                feeRate: null,
                                identification: null,
                                identifyVehicleId: null,
                                laneType: null,
                                mediaNo: null,
                                mediaType: null,
                                noCardCount: null,
                                obuId: null,
                                obuSign: null,
                                obuTotalAmount: null,
                                obuTotalDiscountAmount: null,
                                operId: null,
                                params: null,
                                passId: null,
                                paycardId: null,
                                payFee: null,
                                payType: null,
                                provFee: null,
                                provTransCount: null,
                                provinceCount: null,
                                receiveTime: null,
                                shift: null,
                                shortFee: null,
                                shortFeeMileage: null,
                                signStatus: null,
                                spcrateVersion: null,
                                specialType: null,
                                splitProvince: null,
                                tac: null,
                                terminalNo: null,
                                terminalTransNo: null,
                                transFee: null,
                                transPaytype: null,
                                transType: null,
                                vehicleSign: null,
                                vehicleSignId: null,
                                loadTime: null,
                                gradeLevel: null,
                                backCol1: null,
                                backCol2: null,
                                status: null,
                                sort: null,
                                epsId: null,
                                tenantId: null,
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '主键',name: 'bigId',show: true, overflowTool: true},
                       { label: '实际计费方式',name: 'actualFeeClass',show: true, overflowTool: true},
                       { label: '车轴数',name: 'axleCount',show: true, overflowTool: true},
                       { label: '优惠金额',name: 'discountFee',show: true, overflowTool: true},
                       { label: '单片式OBU/CPC卡电量百分比',name: 'electricalPercentage',show: true, overflowTool: true},
                       { label: '入站车轴数',name: 'enAxleCount',show: true, overflowTool: true},
                       { label: '进站时间',name: 'enTime',show: true, overflowTool: true},
                       { label: '入口车道hex',name: 'enTollLaneHex',show: true, overflowTool: true},
                       { label: '进站收费站车道号',name: 'enTollLaneId',show: true, overflowTool: true},
                       { label: '入口收费站编码',name: 'enTollStationId',show: true, overflowTool: true},
                       { label: '入口收费站名称',name: 'enTollStationName',show: true, overflowTool: true},
                       { label: '入口车种',name: 'enVehicleClass',show: true, overflowTool: true},
                       { label: '入口车牌号+车牌类型',name: 'enVehicleId',show: true, overflowTool: true},
                       { label: '入口车型',name: 'enVehicleType',show: true, overflowTool: true},
                       { label: '入口称重',name: 'enWeight',show: true, overflowTool: true},
                       { label: '入口操作人员id',name: 'entryOperatorId',show: true, overflowTool: true},
                       { label: '出站时间',name: 'exTime',show: true, overflowTool: true},
                       { label: '出口车道号编码',name: 'exTollLaneId',show: true, overflowTool: true},
                       { label: '出口收费站编码',name: 'exTollStationId',show: true, overflowTool: true},
                       { label: '出口收费站名称',name: 'exTollStationName',show: true, overflowTool: true},
                       { label: '出口车种',name: 'exVehicleClass',show: true, overflowTool: true},
                       { label: '出口称重',name: 'exWeight',show: true, overflowTool: true},
                       { label: '费用',name: 'fee',show: true, overflowTool: true},
                       { label: '费显显示信息',name: 'feeBoardPlay',show: true, overflowTool: true},
                       { label: '收费里程',name: 'feeMileage',show: true, overflowTool: true},
                       { label: '交易金额占比',name: 'feeRate',show: true, overflowTool: true},
                       { label: '开票标识',name: 'identification',show: true, overflowTool: true},
                       { label: '车牌号+车牌类型',name: 'identifyVehicleId',show: true, overflowTool: true},
                       { label: '车道类型',name: 'laneType',show: true, overflowTool: true},
                       { label: '介质编码',name: 'mediaNo',show: true, overflowTool: true},
                       { label: '通行介质类型',name: 'mediaType',show: true, overflowTool: true},
                       { label: '标签无卡累计次数',name: 'noCardCount',show: true, overflowTool: true},
                       { label: 'OBU序号编码',name: 'obuId',show: true, overflowTool: true},
                       { label: 'OBU 单/双片标识',name: 'obuSign',show: true, overflowTool: true},
                       { label: '0BU 总累计交易金额',name: 'obuTotalAmount',show: true, overflowTool: true},
                       { label: 'OBU累计优惠后通行费金额',name: 'obuTotalDiscountAmount',show: true, overflowTool: true},
                       { label: '操作id',name: 'operId',show: true, overflowTool: true},
                       { label: '参数',name: 'params',show: true, overflowTool: true},
                       { label: '通行id',name: 'passId',show: true, overflowTool: true},
                       { label: '支付id',name: 'paycardId',show: true, overflowTool: true},
                       { label: '应收金额',name: 'payFee',show: true, overflowTool: true},
                       { label: '支付类型',name: 'payType',show: true, overflowTool: true},
                       { label: '本省金额',name: 'provFee',show: true, overflowTool: true},
                       { label: '本省交易成功次数',name: 'provTransCount',show: true, overflowTool: true},
                       { label: '通行省份个数',name: 'provinceCount',show: true, overflowTool: true},
                       { label: '接收时间',name: 'receiveTime',show: true, overflowTool: true},
                       { label: '工班号',name: 'shift',show: true, overflowTool: true},
                       { label: '最短收费金额',name: 'shortFee',show: true, overflowTool: true},
                       { label: '最短路径里程数',name: 'shortFeeMileage',show: true, overflowTool: true},
                       { label: '标记状态',name: 'signStatus',show: true, overflowTool: true},
                       { label: '全网最小费额费率版本号',name: 'spcrateVersion',show: true, overflowTool: true},
                       { label: '特殊类型',name: 'specialType',show: true, overflowTool: true},
                       { label: '多条省内交易信息',name: 'splitProvince',show: true, overflowTool: true},
                       { label: 'TAC码',name: 'tac',show: true, overflowTool: true},
                       { label: '终端机编号',name: 'terminalNo',show: true, overflowTool: true},
                       { label: 'PSAM卡脱机交易序列号',name: 'terminalTransNo',show: true, overflowTool: true},
                       { label: '卡面扣费金额',name: 'transFee',show: true, overflowTool: true},
                       { label: '交易支付类型',name: 'transPaytype',show: true, overflowTool: true},
                       { label: '交易类型标识',name: 'transType',show: true, overflowTool: true},
                       { label: '车辆状态标识',name: 'vehicleSign',show: true, overflowTool: true},
                       { label: '车牌识别流水号',name: 'vehicleSignId',show: true, overflowTool: true},
                       { label: '加载时间',name: 'loadTime',show: true, overflowTool: true},
                       { label: '分类分级',name: 'gradeLevel',show: true, overflowTool: true},
                    //    { label: '备用字段1',name: 'backCol1',show: true, overflowTool: true},
                    //    { label: '备用字段2',name: 'backCol2',show: true, overflowTool: true},
                    //    { label: '备注',name: 'remark',show: true, overflowTool: true},
                    //    { label: '状态（0正常1停用）',name: 'status',show: true, overflowTool: true},
                    //    { label: '租户单位ID',name: 'tenantId',show: true, overflowTool: true},
                    ],
                    listQuery: {
                        page: 1,
                        pageSize: 10
                    },
                    total: 0,
                    operates: {
                        show: true,
                        fixed: "right",
                        width: '220px',
                        list: [
                            {
                                label: '查看',
                                type: 'text',
                                icon: 'el-icon-view',
                                size: 'mini',
                                filter: (row) => {
                                    return true
                                },
                                hasPermi: ['base:feestationexit:query'],
                                method: (index, row) => {
                                    this.handleView(row)
                                }
                            },
                            {
                                label: '修改',
                                type: 'text',
                                icon: 'el-icon-edit',
                                size: 'mini',
                                filter: (row) => {
                                    return true
                                },
                                hasPermi: ['base:feestationexit:edit'],
                                method: (index, row) => {
                                    this.handleUpdate(row)
                                }
                            },
                            {
                                label: '删除',
                                type: 'text',
                                icon: 'el-icon-delete',
                                size: 'mini',
                                filter: (row) => {
                                    return true
                                },
                                hasPermi: ['base:feestationexit:remove'],
                                method: (index, row) => {
                                    this.handleDelete(row)
                                }
                            }
                        ]
                    },
                    title: {
                        show: true,
                        list: [
                            {
                                show: true,
                                label: "新增",
                                type: "primary",
                                icon: "el-icon-plus",
                                size: "mini",
                                hasPermi: ['base:feestationexit:add'],
                                method: () => {
                                    this.handleAdd();
                                }
                            },
                            // {
                            //     show: true,
                            //     label: "导出",
                            //     type: "warning",
                            //     icon: "el-icon-download",
                            //     size: "mini",
                            //     hasPermi: ['base:feestationexit:export'],
                            //     method: () => {
                            //         this.handleExport();
                            //     }
                            // },
                        ]
                    }
                },
            };
        },
        created() {
            this.getList();
        },
        methods: {
            /** 查询收费站出口流水列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listFeestationexit(query).then(response => {
                    this.fetchList.list = response.rows;
                    this.fetchList.total = response.total;
                    this.loading = false;
                });
            },
            /** 每页数 */
            handleSizeChange(val) {
                this.fetchList.listQuery.pageSize = val
                this.doQuery()
            },
            /** 当前页 */
            handleCurrentChange(val) {
                this.fetchList.listQuery.page = val
                this.getList()
            },
            /** 重置按钮操作 */
            resetQuery() {
                this.queryParams = resetForm(this.queryParams);
                this.doQuery();
            },
            /** 多选框选中数据 */
            handleSelectionChange(selection) {
                this.selection = selection;
            },
            /** 新增按钮操作 */
            handleAdd() {
                this.open = true;
                this.datFromDisabled = false
                this.title = "添加收费站出口流水";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改收费站出口流水"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看收费站出口流水"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'view', "id": id})
                })
            },
            /** 删除按钮操作 */
            handleDelete(row) {
                const ids = row.id || this.ids;
                this.$confirm('是否确认删除该数据吗?', "警告", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning"
                }).then(() => {
                    this.delFn(row.id);
                }).catch(() => {
                    this.msgInfo("已取消删除");
                });
            },
            delFn(id) {
                delFeestationexit(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有收费站出口流水数据项?', "警告", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning"
                }).then(() => {
                    this.exportFn();
                }).catch(() => {
                     this.msgInfo("已取消导出操作");
                });
            },
            exportFn() {
                exportFeestationexit(this.queryParams).then((response) => {
                    this.download(response.msg);
                });
            },
            /** 表单提交 */
            submitForm() {
                this.$refs.dialogForm.submitFormValidate()
            },
            /** 接口请求成功回调 */
            resSuccess() {
                this.open = false
                this.fetchList.listQuery.page = 1
                this.getList()
            },
            /** 查询 */
            doQuery() {
                this.fetchList.listQuery.page = 1;
                this.getList();
            },
        }
    };
</script>
