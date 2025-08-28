<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <el-col :span="12">
                                    <el-form-item label="主键" prop="bigId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.bigId" placeholder="请输入主键" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="实际计费方式" prop="actualFeeClass">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.actualFeeClass" placeholder="请输入实际计费方式" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车轴数" prop="axleCount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.axleCount" placeholder="请输入车轴数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="优惠金额" prop="discountFee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.discountFee" placeholder="请输入优惠金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="单片式OBU/CPC卡电量百分比" prop="electricalPercentage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.electricalPercentage" placeholder="请输入单片式OBU/CPC卡电量百分比" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入站车轴数" prop="enAxleCount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enAxleCount" placeholder="请输入入站车轴数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="进站时间" prop="enTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="进站时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车道hex" prop="enTollLaneHex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enTollLaneHex" placeholder="请输入入口车道hex" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="进站收费站车道号" prop="enTollLaneId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enTollLaneId" placeholder="请输入进站收费站车道号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口收费站编码" prop="enTollStationId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enTollStationId" placeholder="请输入入口收费站编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口收费站名称" prop="enTollStationName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enTollStationName" placeholder="请输入入口收费站名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车种" prop="enVehicleClass">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enVehicleClass" placeholder="请输入入口车种" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车牌号+车牌类型" prop="enVehicleId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enVehicleId" placeholder="请输入入口车牌号+车牌类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车型" prop="enVehicleType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enVehicleType" :clearable="true" filterable placeholder="请选择入口车型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口称重" prop="enWeight">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enWeight" placeholder="请输入入口称重" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口操作人员id" prop="entryOperatorId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entryOperatorId" placeholder="请输入入口操作人员id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出站时间" prop="exTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="出站时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口车道号编码" prop="exTollLaneId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exTollLaneId" placeholder="请输入出口车道号编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口收费站编码" prop="exTollStationId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exTollStationId" placeholder="请输入出口收费站编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口收费站名称" prop="exTollStationName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exTollStationName" placeholder="请输入出口收费站名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口车种" prop="exVehicleClass">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exVehicleClass" placeholder="请输入出口车种" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口称重" prop="exWeight">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exWeight" placeholder="请输入出口称重" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="费用" prop="fee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fee" placeholder="请输入费用" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="费显显示信息" prop="feeBoardPlay">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeBoardPlay" placeholder="请输入费显显示信息" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费里程" prop="feeMileage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeMileage" placeholder="请输入收费里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易金额占比" prop="feeRate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeRate" placeholder="请输入交易金额占比" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="开票标识" prop="identification">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.identification" placeholder="请输入开票标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌号+车牌类型" prop="identifyVehicleId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.identifyVehicleId" placeholder="请输入车牌号+车牌类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车道类型" prop="laneType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.laneType" :clearable="true" filterable placeholder="请选择车道类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="介质编码" prop="mediaNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.mediaNo" placeholder="请输入介质编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通行介质类型" prop="mediaType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.mediaType" :clearable="true" filterable placeholder="请选择通行介质类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="标签无卡累计次数" prop="noCardCount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.noCardCount" placeholder="请输入标签无卡累计次数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU序号编码" prop="obuId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuId" placeholder="请输入OBU序号编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU 单/双片标识" prop="obuSign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuSign" placeholder="请输入OBU 单/双片标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="0BU 总累计交易金额" prop="obuTotalAmount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuTotalAmount" placeholder="请输入0BU 总累计交易金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU累计优惠后通行费金额" prop="obuTotalDiscountAmount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuTotalDiscountAmount" placeholder="请输入OBU累计优惠后通行费金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="操作id" prop="operId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.operId" placeholder="请输入操作id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="参数" prop="params">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.params" placeholder="请输入参数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通行id" prop="passId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.passId" placeholder="请输入通行id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="支付id" prop="paycardId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.paycardId" placeholder="请输入支付id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="应收金额" prop="payFee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.payFee" placeholder="请输入应收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="支付类型" prop="payType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.payType" :clearable="true" filterable placeholder="请选择支付类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本省金额" prop="provFee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provFee" placeholder="请输入本省金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本省交易成功次数" prop="provTransCount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provTransCount" placeholder="请输入本省交易成功次数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通行省份个数" prop="provinceCount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provinceCount" placeholder="请输入通行省份个数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="接收时间" prop="receiveTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.receiveTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="接收时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="工班号" prop="shift">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.shift" placeholder="请输入工班号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="最短收费金额" prop="shortFee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.shortFee" placeholder="请输入最短收费金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="最短路径里程数" prop="shortFeeMileage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.shortFeeMileage" placeholder="请输入最短路径里程数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="标记状态" prop="signStatus">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.signStatus" :clearable="true" filterable placeholder="请选择标记状态">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="全网最小费额费率版本号" prop="spcrateVersion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.spcrateVersion" placeholder="请输入全网最小费额费率版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="特殊类型" prop="specialType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.specialType" :clearable="true" filterable placeholder="请选择特殊类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="多条省内交易信息" prop="splitProvince">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.splitProvince" type="textarea" :autosize="{minRows:2}" placeholder="请输入多条省内交易信息" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="TAC码" prop="tac">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tac" placeholder="请输入TAC码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="终端机编号" prop="terminalNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.terminalNo" placeholder="请输入终端机编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="PSAM卡脱机交易序列号" prop="terminalTransNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.terminalTransNo" placeholder="请输入PSAM卡脱机交易序列号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="卡面扣费金额" prop="transFee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transFee" placeholder="请输入卡面扣费金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易支付类型" prop="transPaytype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transPaytype" :clearable="true" filterable placeholder="请选择交易支付类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易类型标识" prop="transType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transType" :clearable="true" filterable placeholder="请选择交易类型标识">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆状态标识" prop="vehicleSign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleSign" placeholder="请输入车辆状态标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌识别流水号" prop="vehicleSignId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleSignId" placeholder="请输入车牌识别流水号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="加载时间" prop="loadTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.loadTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="加载时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="分类分级" prop="gradeLevel">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gradeLevel" placeholder="请输入分类分级" />
                                    </el-form-item>
                                </el-col>
                                <!-- <el-col :span="12">
                                    <el-form-item label="备用字段1" prop="backCol1">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.backCol1" placeholder="请输入备用字段1" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="备用字段2" prop="backCol2">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.backCol2" placeholder="请输入备用字段2" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="备注" prop="remark">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
                                    </el-form-item>
                                </el-col> -->
            </el-row>
          </template>
            <template v-else>
                <el-descriptions :column="2" border :label-style="{width:'200px'}">
                    <el-descriptions-item >
                        <template slot="label">
                            主键
                        </template>
                        <span>{{ form.bigId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            实际计费方式
                        </template>
                        <span>{{ form.actualFeeClass }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车轴数
                        </template>
                        <span>{{ form.axleCount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            优惠金额
                        </template>
                        <span>{{ form.discountFee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            单片式OBU/CPC卡电量百分比
                        </template>
                        <span>{{ form.electricalPercentage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入站车轴数
                        </template>
                        <span>{{ form.enAxleCount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            进站时间
                        </template>
                        <span>{{ form.enTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车道hex
                        </template>
                        <span>{{ form.enTollLaneHex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            进站收费站车道号
                        </template>
                        <span>{{ form.enTollLaneId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口收费站编码
                        </template>
                        <span>{{ form.enTollStationId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口收费站名称
                        </template>
                        <span>{{ form.enTollStationName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车种
                        </template>
                        <span>{{ form.enVehicleClass }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车牌号+车牌类型
                        </template>
                        <span>{{ form.enVehicleId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车型
                        </template>
                        <span>{{ form.enVehicleType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口称重
                        </template>
                        <span>{{ form.enWeight }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口操作人员id
                        </template>
                        <span>{{ form.entryOperatorId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出站时间
                        </template>
                        <span>{{ form.exTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口车道号编码
                        </template>
                        <span>{{ form.exTollLaneId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口收费站编码
                        </template>
                        <span>{{ form.exTollStationId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口收费站名称
                        </template>
                        <span>{{ form.exTollStationName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口车种
                        </template>
                        <span>{{ form.exVehicleClass }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口称重
                        </template>
                        <span>{{ form.exWeight }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            费用
                        </template>
                        <span>{{ form.fee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            费显显示信息
                        </template>
                        <span>{{ form.feeBoardPlay }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费里程
                        </template>
                        <span>{{ form.feeMileage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易金额占比
                        </template>
                        <span>{{ form.feeRate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            开票标识
                        </template>
                        <span>{{ form.identification }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌号+车牌类型
                        </template>
                        <span>{{ form.identifyVehicleId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车道类型
                        </template>
                        <span>{{ form.laneType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            介质编码
                        </template>
                        <span>{{ form.mediaNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            通行介质类型
                        </template>
                        <span>{{ form.mediaType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            标签无卡累计次数
                        </template>
                        <span>{{ form.noCardCount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU序号编码
                        </template>
                        <span>{{ form.obuId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU 单/双片标识
                        </template>
                        <span>{{ form.obuSign }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            0BU 总累计交易金额
                        </template>
                        <span>{{ form.obuTotalAmount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU累计优惠后通行费金额
                        </template>
                        <span>{{ form.obuTotalDiscountAmount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            操作id
                        </template>
                        <span>{{ form.operId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            参数
                        </template>
                        <span>{{ form.params }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            通行id
                        </template>
                        <span>{{ form.passId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            支付id
                        </template>
                        <span>{{ form.paycardId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            应收金额
                        </template>
                        <span>{{ form.payFee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            支付类型
                        </template>
                        <span>{{ form.payType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本省金额
                        </template>
                        <span>{{ form.provFee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本省交易成功次数
                        </template>
                        <span>{{ form.provTransCount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            通行省份个数
                        </template>
                        <span>{{ form.provinceCount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            接收时间
                        </template>
                        <span>{{ form.receiveTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            工班号
                        </template>
                        <span>{{ form.shift }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            最短收费金额
                        </template>
                        <span>{{ form.shortFee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            最短路径里程数
                        </template>
                        <span>{{ form.shortFeeMileage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            标记状态
                        </template>
                        <span>{{ form.signStatus }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            全网最小费额费率版本号
                        </template>
                        <span>{{ form.spcrateVersion }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            特殊类型
                        </template>
                        <span>{{ form.specialType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            多条省内交易信息
                        </template>
                        <span>{{ form.splitProvince }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            TAC码
                        </template>
                        <span>{{ form.tac }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            终端机编号
                        </template>
                        <span>{{ form.terminalNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            PSAM卡脱机交易序列号
                        </template>
                        <span>{{ form.terminalTransNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            卡面扣费金额
                        </template>
                        <span>{{ form.transFee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易支付类型
                        </template>
                        <span>{{ form.transPaytype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易类型标识
                        </template>
                        <span>{{ form.transType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆状态标识
                        </template>
                        <span>{{ form.vehicleSign }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌识别流水号
                        </template>
                        <span>{{ form.vehicleSignId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            加载时间
                        </template>
                        <span>{{ form.loadTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            分类分级
                        </template>
                        <span>{{ form.gradeLevel }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            备用字段1
                        </template>
                        <span>{{ form.backCol1 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            备用字段2
                        </template>
                        <span>{{ form.backCol2 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            备注
                        </template>
                        <span>{{ form.remark }}</span>
                    </el-descriptions-item>
                </el-descriptions>
            </template>
        </el-form>

    </div>
</template>

<script>
    import { getFeestationexit, addFeestationexit, updateFeestationexit } from "@/api/base/feestationexit";
    import { dialogLoading } from '@/mixins/dialogLoading.js'

    export default {
        mixins: [dialogLoading],
        components: {
        },
        created() {
        },
        mounted() {
        },
        data() {
            return {
                flag: '',
                                enVehicleTypeList:[],
                                laneTypeList:[],
                                mediaTypeList:[],
                                payTypeList:[],
                                specialTypeList:[],
                                transPaytypeList:[],
                                transTypeList:[],
                datFromDisabled: false,
                form: {
                                bigId: null,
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
                                id: null,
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
                                remark: null,
                                status: null,
                },
                // 表单校验
                rules: {
                                bigId: [
                                { required: true, message: '主键不能为空', trigger: "blur" }
                            ],
                                actualFeeClass: [
                                { required: true, message: '实际计费方式不能为空', trigger: "blur" }
                            ],
                                axleCount: [
                                { required: true, message: '车轴数不能为空', trigger: "blur" }
                            ],
                                discountFee: [
                                { required: true, message: '优惠金额不能为空', trigger: "blur" }
                            ],
                                electricalPercentage: [
                                { required: true, message: '单片式OBU/CPC卡电量百分比不能为空', trigger: "blur" }
                            ],
                                enAxleCount: [
                                { required: true, message: '入站车轴数不能为空', trigger: "blur" }
                            ],
                                enTime: [
                                { required: true, message: '进站时间不能为空', trigger: "blur" }
                            ],
                                enTollLaneHex: [
                                { required: true, message: '入口车道hex不能为空', trigger: "blur" }
                            ],
                                enTollLaneId: [
                                { required: true, message: '进站收费站车道号不能为空', trigger: "blur" }
                            ],
                                enTollStationId: [
                                { required: true, message: '入口收费站编码不能为空', trigger: "blur" }
                            ],
                                enTollStationName: [
                                { required: true, message: '入口收费站名称不能为空', trigger: "blur" }
                            ],
                                enVehicleClass: [
                                { required: true, message: '入口车种不能为空', trigger: "blur" }
                            ],
                                enVehicleId: [
                                { required: true, message: '入口车牌号+车牌类型不能为空', trigger: "blur" }
                            ],
                                enVehicleType: [
                                { required: true, message: '入口车型不能为空', trigger: "change" }
                            ],
                                enWeight: [
                                { required: true, message: '入口称重不能为空', trigger: "blur" }
                            ],
                                entryOperatorId: [
                                { required: true, message: '入口操作人员id不能为空', trigger: "blur" }
                            ],
                                exTime: [
                                { required: true, message: '出站时间不能为空', trigger: "blur" }
                            ],
                                exTollLaneId: [
                                { required: true, message: '出口车道号编码不能为空', trigger: "blur" }
                            ],
                                exTollStationId: [
                                { required: true, message: '出口收费站编码不能为空', trigger: "blur" }
                            ],
                                exTollStationName: [
                                { required: true, message: '出口收费站名称不能为空', trigger: "blur" }
                            ],
                                exVehicleClass: [
                                { required: true, message: '出口车种不能为空', trigger: "blur" }
                            ],
                                exWeight: [
                                { required: true, message: '出口称重不能为空', trigger: "blur" }
                            ],
                                fee: [
                                { required: true, message: '费用不能为空', trigger: "blur" }
                            ],
                                feeBoardPlay: [
                                { required: true, message: '费显显示信息不能为空', trigger: "blur" }
                            ],
                                feeMileage: [
                                { required: true, message: '收费里程不能为空', trigger: "blur" }
                            ],
                                feeRate: [
                                { required: true, message: '交易金额占比不能为空', trigger: "blur" }
                            ],
                                identification: [
                                { required: true, message: '开票标识不能为空', trigger: "blur" }
                            ],
                                identifyVehicleId: [
                                { required: true, message: '车牌号+车牌类型不能为空', trigger: "blur" }
                            ],
                                laneType: [
                                { required: true, message: '车道类型不能为空', trigger: "change" }
                            ],
                                mediaNo: [
                                { required: true, message: '介质编码不能为空', trigger: "blur" }
                            ],
                                mediaType: [
                                { required: true, message: '通行介质类型不能为空', trigger: "change" }
                            ],
                                noCardCount: [
                                { required: true, message: '标签无卡累计次数不能为空', trigger: "blur" }
                            ],
                                obuId: [
                                { required: true, message: 'OBU序号编码不能为空', trigger: "blur" }
                            ],
                                obuSign: [
                                { required: true, message: 'OBU 单/双片标识不能为空', trigger: "blur" }
                            ],
                                obuTotalAmount: [
                                { required: true, message: '0BU 总累计交易金额不能为空', trigger: "blur" }
                            ],
                                obuTotalDiscountAmount: [
                                { required: true, message: 'OBU累计优惠后通行费金额不能为空', trigger: "blur" }
                            ],
                                operId: [
                                { required: true, message: '操作id不能为空', trigger: "blur" }
                            ],
                                params: [
                                { required: true, message: '参数不能为空', trigger: "blur" }
                            ],
                                passId: [
                                { required: true, message: '通行id不能为空', trigger: "blur" }
                            ],
                                paycardId: [
                                { required: true, message: '支付id不能为空', trigger: "blur" }
                            ],
                                payFee: [
                                { required: true, message: '应收金额不能为空', trigger: "blur" }
                            ],
                                payType: [
                                { required: true, message: '支付类型不能为空', trigger: "change" }
                            ],
                                provFee: [
                                { required: true, message: '本省金额不能为空', trigger: "blur" }
                            ],
                                provTransCount: [
                                { required: true, message: '本省交易成功次数不能为空', trigger: "blur" }
                            ],
                                provinceCount: [
                                { required: true, message: '通行省份个数不能为空', trigger: "blur" }
                            ],
                                receiveTime: [
                                { required: true, message: '接收时间不能为空', trigger: "blur" }
                            ],
                                shift: [
                                { required: true, message: '工班号不能为空', trigger: "blur" }
                            ],
                                shortFee: [
                                { required: true, message: '最短收费金额不能为空', trigger: "blur" }
                            ],
                                shortFeeMileage: [
                                { required: true, message: '最短路径里程数不能为空', trigger: "blur" }
                            ],
                                signStatus: [
                                { required: true, message: '标记状态不能为空', trigger: "blur" }
                            ],
                                spcrateVersion: [
                                { required: true, message: '全网最小费额费率版本号不能为空', trigger: "blur" }
                            ],
                                specialType: [
                                { required: true, message: '特殊类型不能为空', trigger: "change" }
                            ],
                                splitProvince: [
                                { required: true, message: '多条省内交易信息不能为空', trigger: "blur" }
                            ],
                                tac: [
                                { required: true, message: 'TAC码不能为空', trigger: "blur" }
                            ],
                                terminalNo: [
                                { required: true, message: '终端机编号不能为空', trigger: "blur" }
                            ],
                                terminalTransNo: [
                                { required: true, message: 'PSAM卡脱机交易序列号不能为空', trigger: "blur" }
                            ],
                                transFee: [
                                { required: true, message: '卡面扣费金额不能为空', trigger: "blur" }
                            ],
                                transPaytype: [
                                { required: true, message: '交易支付类型不能为空', trigger: "change" }
                            ],
                                transType: [
                                { required: true, message: '交易类型标识不能为空', trigger: "change" }
                            ],
                                vehicleSign: [
                                { required: true, message: '车辆状态标识不能为空', trigger: "blur" }
                            ],
                                vehicleSignId: [
                                { required: true, message: '车牌识别流水号不能为空', trigger: "blur" }
                            ],
                                loadTime: [
                                { required: true, message: '加载时间不能为空', trigger: "blur" }
                            ],
                                gradeLevel: [
                                { required: true, message: '分类分级不能为空', trigger: "blur" }
                            ],
                                backCol1: [
                                { required: true, message: '备用字段1不能为空', trigger: "blur" }
                            ],
                                backCol2: [
                                { required: true, message: '备用字段2不能为空', trigger: "blur" }
                            ],
                                remark: [
                                { required: true, message: '备注不能为空', trigger: "blur" }
                            ],
                                status: [
                                { required: true, message: '状态（0正常1停用）不能为空', trigger: "blur" }
                            ],
                                tenantId: [
                                { required: true, message: '租户单位ID不能为空', trigger: "blur" }
                            ],
                },
            }
        },
        methods: {
            init({flag, id}) {
                this.flag = flag
                let o = {
                    'add': () => {
                        this.datFromDisabled = false
                    },
                    'edit': () => {
                        this.datFromDisabled = false
                        this.getData(id)
                    },
                    'view': () => {
                        this.datFromDisabled = true
                        this.getData(id)
                    }
                }
                o[flag]()
            },
            /** 提交按钮 */
            submitFormValidate() {
                this['$refs'].form.validate((valid) => {
                    if (valid) {
                        if (!this.openDialogLoading('form')) {
                            return false
                        }
                        this.submitForm()
                    }
                });
            },
            // 提交方法 此时提交的参数应都处理完毕
            submitForm() {
                if (this.form.id) {
                    updateFeestationexit(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addFeestationexit(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getFeestationexit(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
