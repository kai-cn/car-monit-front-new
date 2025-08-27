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
                                    <el-form-item label="算法标识" prop="algorithmIdentifier">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.algorithmIdentifier" placeholder="请输入算法标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="天线ID编号(天线头编号)" prop="antennaId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.antennaId" placeholder="请输入天线ID编号(天线头编号)" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车轴数" prop="axleCount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.axleCount" placeholder="请输入车轴数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易后余额" prop="balanceAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.balanceAfter" placeholder="请输入交易后余额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易前余额" prop="balanceBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.balanceBefore" placeholder="请输入交易前余额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后卡片累计金额" prop="cardFeeSumAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cardFeeSumAfter" placeholder="请输入本次交易后卡片累计金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前卡片累计金额" prop="cardFeeSumBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cardFeeSumBefore" placeholder="请输入本次交易前卡片累计金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="控制器序号" prop="computerOrder">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.computerOrder" placeholder="请输入控制器序号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易耗时（单位：ms）" prop="consumeTime">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.consumeTime" placeholder="请输入交易耗时（单位：ms）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU卡编号" prop="cpuCardId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuCardId" placeholder="请输入CPU卡编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU卡类型" prop="cpuCardType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuCardType" :clearable="true" filterable placeholder="请选择CPU卡类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU截止日期" prop="cpuEndDate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuEndDate" placeholder="请输入CPU截止日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU卡片发行方标识" prop="cpuIssueId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuIssueId" placeholder="请输入CPU卡片发行方标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU卡片网络编号" prop="cpuNetId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuNetId" placeholder="请输入CPU卡片网络编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU起始日期" prop="cpuStartDate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuStartDate" placeholder="请输入CPU起始日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU 内车牌号码" prop="cpuVehiclePlate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuVehiclePlate" placeholder="请输入CPU 内车牌号码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU内车型" prop="cpuVehicleType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuVehicleType" :clearable="true" filterable placeholder="请选择CPU内车型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU用户卡版本号" prop="cpuVersion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuVersion" placeholder="请输入CPU用户卡版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="处理状态" prop="dealStatus">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.dealStatus" :clearable="true" filterable placeholder="请选择处理状态">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="优惠金额" prop="discountFee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.discountFee" placeholder="请输入优惠金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="优惠金额组合" prop="discountFeeGroup">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.discountFeeGroup" type="textarea" :autosize="{minRows:2}" placeholder="请输入优惠金额组合" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车道类型" prop="enLaneType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enLaneType" :clearable="true" filterable placeholder="请选择入口车道类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="进站时间" prop="enTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="进站时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="进站收费站车道号" prop="enTollLaneId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enTollLaneId" placeholder="请输入进站收费站车道号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="进站收费站hex编码" prop="enTollStationHex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enTollStationHex" placeholder="请输入进站收费站hex编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="费用" prop="fee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fee" placeholder="请输入费用" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="计费模块响应计费结果" prop="feeCalcResult">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeCalcResult" type="textarea" :autosize="{minRows:2}" placeholder="请输入计费模块响应计费结果" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费接口特情值" prop="feeCalcSpecial">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeCalcSpecial" placeholder="请输入计费接口特情值" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="计费特情值组合" prop="feeCalcSpecials">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeCalcSpecials" type="textarea" :autosize="{minRows:2}" placeholder="请输入计费特情值组合" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="交易金额组合" prop="feeGroup">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeGroup" type="textarea" :autosize="{minRows:2}" placeholder="请输入交易金额组合" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="计费信息1" prop="feeinfo1">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeinfo1" type="textarea" :autosize="{minRows:2}" placeholder="请输入计费信息1" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="计费信息2" prop="feeinfo2">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeinfo2" type="textarea" :autosize="{minRows:2}" placeholder="请输入计费信息2" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="计费信息3" prop="feeinfo3">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeinfo3" type="textarea" :autosize="{minRows:2}" placeholder="请输入计费信息3" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费里程" prop="feeMileage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeMileage" placeholder="请输入收费里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本省计费起点" prop="feeProvBeginHex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeProvBeginHex" placeholder="请输入本省计费起点" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费协议保留字段1" prop="feespare1">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feespare1" placeholder="请输入计费协议保留字段1" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费协议保留字段2" prop="feespare2">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feespare2" placeholder="请输入计费协议保留字段2" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费车型" prop="feeVehicleType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeVehicleType" :clearable="true" filterable placeholder="请选择计费车型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架Hex值" prop="gantryHex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryHex" placeholder="请输入门架Hex值" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="对向门架Hex值" prop="gantryHexOpposite">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryHexOpposite" placeholder="请输入对向门架Hex值" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架编码" prop="gantryId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryId" placeholder="请输入门架编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架顺序号" prop="gantryOrderNum">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryOrderNum" placeholder="请输入门架顺序号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架类型" prop="gantryType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryType" :clearable="true" filterable placeholder="请选择门架类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="节假日状态" prop="holidayState">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.holidayState" placeholder="请输入节假日状态" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="小时批次号" prop="hourBatchNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.hourBatchNo" placeholder="请输入小时批次号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="消费密钥版本号" prop="keyVersion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.keyVersion" placeholder="请输入消费密钥版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="上一个门架的hex编号" prop="lastGantryHex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lastGantryHex" placeholder="请输入上一个门架的hex编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通过上一个门架的时间" prop="lastGantryTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lastGantryTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="通过上一个门架的时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="匹配状态" prop="matchstatus">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.matchstatus" :clearable="true" filterable placeholder="请选择匹配状态">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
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
                                    <el-form-item label="本次交易后累计无卡次数" prop="noCardTimesAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.noCardTimesAfter" placeholder="请输入本次交易后累计无卡次数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前累计无卡次数" prop="noCardtimesBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.noCardtimesBefore" placeholder="请输入本次交易前累计无卡次数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC卡电量百分比" prop="obuElectrical">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuElectrical" placeholder="请输入OBU/CPC卡电量百分比" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC截止日期" prop="obuEndDate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuEndDate" placeholder="请输入OBU/CPC截止日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计实收金额" prop="obuFeeSumAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuFeeSumAfter" placeholder="请输入本次交易后标签累计实收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计实收金额" prop="obuFeeSumBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuFeeSumBefore" placeholder="请输入本次交易前标签累计实收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="读取标签入口信息类型" prop="obuInfoTypeRead">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuInfoTypeRead" placeholder="请输入读取标签入口信息类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次写入标签入口信息类型" prop="obuInfoTypeWrite">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuInfoTypeWrite" placeholder="请输入本次写入标签入口信息类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC发行方标识" prop="obuIssueId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuIssueId" placeholder="请输入OBU/CPC发行方标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU中上一个门架HEX" prop="obuLastGantryHex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuLastGantryHex" placeholder="请输入OBU中上一个门架HEX" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU中通过上一个门架时间" prop="obuLastGantryTime">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuLastGantryTime" placeholder="请输入OBU中通过上一个门架时间" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU /CPC物理地址" prop="obuMac">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuMac" placeholder="请输入OBU /CPC物理地址" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计里程" prop="obuMileageAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuMileageAfter" placeholder="请输入本次交易后标签累计里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计里程" prop="obuMileageBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuMileageBefore" placeholder="请输入本次交易前标签累计里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="标签入口状态" prop="obuPassState">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuPassState" placeholder="请输入标签入口状态" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计应收金额" prop="obuPayFeeSumAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuPayFeeSumAfter" placeholder="请输入本次交易后标签累计应收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计应收金额" prop="obuPayFeeSumBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuPayFeeSumBefore" placeholder="请输入本次交易前标签累计应收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计金额（省内）" prop="obuProvFeeSumAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuProvFeeSumAfter" placeholder="请输入本次交易后标签累计金额（省内）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计金额 （省内）" prop="obuProvFeeSumBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuProvFeeSumBefore" placeholder="请输入本次交易前标签累计金额 （省内）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计应收金额（省内）" prop="obuProvPayFeeSumAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuProvPayFeeSumAfter" placeholder="请输入本次交易后标签累计应收金额（省内）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计应收金额（省内）" prop="obuProvPayFeeSumBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuProvPayFeeSumBefore" placeholder="请输入本次交易前标签累计应收金额（省内）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="省内本次交易后标签累计写入成功数量" prop="obuProvTradeSuccNumAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuProvTradeSuccNumAfter" placeholder="请输入省内本次交易后标签累计写入成功数量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="省内本次交易前标签累计写入成功数量" prop="obuProvTradeSuccNumBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuProvTradeSuccNumBefore" placeholder="请输入省内本次交易前标签累计写入成功数量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU 单/双片标识" prop="obuSign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuSign" placeholder="请输入OBU 单/双片标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC序号编码" prop="obusn">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obusn" placeholder="请输入OBU/CPC序号编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC起始日期" prop="obuStartDate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuStartDate" placeholder="请输入OBU/CPC起始日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC状态" prop="obuState">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuState" placeholder="请输入OBU/CPC状态" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计写入成功总量" prop="obuTotalTradeSuccNumAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuTotalTradeSuccNumAfter" placeholder="请输入本次交易后标签累计写入成功总量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计写入成功总量" prop="obuTotalTradeSuccNumBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuTotalTradeSuccNumBefore" placeholder="请输入本次交易前标签累计写入成功总量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="标签写入结果" prop="obuTradeResult">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuTradeResult" placeholder="请输入标签写入结果" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="obu车牌" prop="obuVehiclePlate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuVehiclePlate" placeholder="请输入obu车牌" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="obu车牌类型" prop="obuVehicleType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuVehicleType" :clearable="true" filterable placeholder="请选择obu车牌类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC版本号" prop="obuVersion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuVersion" placeholder="请输入OBU/CPC版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="参数" prop="params">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.params" type="textarea" :autosize="{minRows:2}" placeholder="请输入参数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通行id" prop="passId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.passId" placeholder="请输入通行id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通行状态" prop="passState">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.passState" placeholder="请输入通行状态" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次计费拟合结果标识" prop="pathFitFlag">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.pathFitFlag" placeholder="请输入本次计费拟合结果标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="应收金额" prop="payFee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.payFee" type="textarea" :autosize="{minRows:2}" placeholder="请输入应收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="应收金额组合" prop="payFeeGroup">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.payFeeGroup" type="textarea" :autosize="{minRows:2}" placeholder="请输入应收金额组合" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="PC-RSU接口协议版本号" prop="pcrSuversion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.pcrSuversion" placeholder="请输入PC-RSU接口协议版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本省累计通行金额参考" prop="provminfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provminfee" placeholder="请输入本省累计通行金额参考" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后累计省份数量" prop="provinceNumAfter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provinceNumAfter" placeholder="请输入本次交易后累计省份数量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前累计省份数量" prop="provinceNumBefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provinceNumBefore" placeholder="请输入本次交易前累计省份数量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费模块计费模式" prop="rateCompute">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.rateCompute" placeholder="请输入计费模块计费模式" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费模块拟合点总数" prop="rateFitCount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.rateFitCount" placeholder="请输入计费模块拟合点总数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费模块和计费参数版本号" prop="rateVersion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.rateVersion" placeholder="请输入计费模块和计费参数版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易读取的EF04加密摘要验证结果" prop="readCipherTextVerify">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.readCipherTextVerify" placeholder="请输入本次交易读取的EF04加密摘要验证结果" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="接收时间" prop="receiveTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.receiveTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="接收时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易的服务类型" prop="serviceType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.serviceType" :clearable="true" filterable placeholder="请选择交易的服务类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架后台入库时间" prop="stationDbtime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stationDbtime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="门架后台入库时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架后台处理时间" prop="stationDealTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stationDealTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="门架后台处理时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架后台匹配时间" prop="stationMatchTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stationMatchTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="门架后台匹配时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架后台去重时间" prop="stationValidTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stationValidTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="门架后台去重时间">
                                            </el-date-picker>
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
                                <el-col :span="24">
                                    <el-form-item label="收费单元编号组合" prop="tollIntervalId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollIntervalId" type="textarea" :autosize="{minRows:2}" placeholder="请输入收费单元编号组合" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费单元处理标识" prop="tollIntervalSign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollIntervalSign" placeholder="请输入收费单元处理标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车货总重" prop="totalWeight">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.totalWeight" placeholder="请输入车货总重" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费交易编号" prop="tradeId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tradeId" placeholder="请输入计费交易编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="本次交易读取的EF04加密摘要" prop="tradeReadCipherText">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tradeReadCipherText" type="textarea" :autosize="{minRows:2}" placeholder="请输入本次交易读取的EF04加密摘要" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="卡片复合交易结果" prop="traderResult">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.traderResult" placeholder="请输入卡片复合交易结果" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易类型" prop="tradeType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tradeType" :clearable="true" filterable placeholder="请选择交易类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="本次交易生成的EF04加密摘要" prop="tradeWriteCipherText">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tradeWriteCipherText" type="textarea" :autosize="{minRows:2}" placeholder="请输入本次交易生成的EF04加密摘要" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="卡面扣费金额" prop="transFee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transFee" placeholder="请输入卡面扣费金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="IC卡交易序号" prop="transNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transNo" placeholder="请输入IC卡交易序号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费交易时间" prop="transTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="计费交易时间">
                                            </el-date-picker>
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
                                    <el-form-item label="去重状态" prop="validStatus">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.validStatus" :clearable="true" filterable placeholder="请选择去重状态">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车种" prop="vehicleClass">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleClass" placeholder="请输入车种" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车高" prop="vehicleHight">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleHight" placeholder="请输入车高" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车长" prop="vehicleLength">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleLength" placeholder="请输入车长" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌号+类型" prop="vehiclePlate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehiclePlate" placeholder="请输入车牌号+类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆座位数/载重" prop="vehicleSeat">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleSeat" placeholder="请输入车辆座位数/载重" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆状态标识" prop="vehicleSign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleSign" placeholder="请输入车辆状态标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆类型" prop="vehicleType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleType" :clearable="true" filterable placeholder="请选择车辆类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆用户类型" prop="vehicleUserType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleUserType" :clearable="true" filterable placeholder="请选择车辆用户类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车宽" prop="vehicleWidth">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleWidth" placeholder="请输入车宽" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="校验码" prop="verifyCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.verifyCode" placeholder="请输入校验码" />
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
                            算法标识
                        </template>
                        <span>{{ form.algorithmIdentifier }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            天线ID编号(天线头编号)
                        </template>
                        <span>{{ form.antennaId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车轴数
                        </template>
                        <span>{{ form.axleCount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易后余额
                        </template>
                        <span>{{ form.balanceAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易前余额
                        </template>
                        <span>{{ form.balanceBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后卡片累计金额
                        </template>
                        <span>{{ form.cardFeeSumAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前卡片累计金额
                        </template>
                        <span>{{ form.cardFeeSumBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            控制器序号
                        </template>
                        <span>{{ form.computerOrder }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易耗时（单位：ms）
                        </template>
                        <span>{{ form.consumeTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU卡编号
                        </template>
                        <span>{{ form.cpuCardId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU卡类型
                        </template>
                        <span>{{ form.cpuCardType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU截止日期
                        </template>
                        <span>{{ form.cpuEndDate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU卡片发行方标识
                        </template>
                        <span>{{ form.cpuIssueId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU卡片网络编号
                        </template>
                        <span>{{ form.cpuNetId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU起始日期
                        </template>
                        <span>{{ form.cpuStartDate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU 内车牌号码
                        </template>
                        <span>{{ form.cpuVehiclePlate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU内车型
                        </template>
                        <span>{{ form.cpuVehicleType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU用户卡版本号
                        </template>
                        <span>{{ form.cpuVersion }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            处理状态
                        </template>
                        <span>{{ form.dealStatus }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            优惠金额
                        </template>
                        <span>{{ form.discountFee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            优惠金额组合
                        </template>
                        <span>{{ form.discountFeeGroup }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车道类型
                        </template>
                        <span>{{ form.enLaneType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            进站时间
                        </template>
                        <span>{{ form.enTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            进站收费站车道号
                        </template>
                        <span>{{ form.enTollLaneId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            进站收费站hex编码
                        </template>
                        <span>{{ form.enTollStationHex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            费用
                        </template>
                        <span>{{ form.fee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费模块响应计费结果
                        </template>
                        <span>{{ form.feeCalcResult }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费接口特情值
                        </template>
                        <span>{{ form.feeCalcSpecial }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费特情值组合
                        </template>
                        <span>{{ form.feeCalcSpecials }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易金额组合
                        </template>
                        <span>{{ form.feeGroup }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费信息1
                        </template>
                        <span>{{ form.feeinfo1 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费信息2
                        </template>
                        <span>{{ form.feeinfo2 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费信息3
                        </template>
                        <span>{{ form.feeinfo3 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费里程
                        </template>
                        <span>{{ form.feeMileage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本省计费起点
                        </template>
                        <span>{{ form.feeProvBeginHex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费协议保留字段1
                        </template>
                        <span>{{ form.feespare1 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费协议保留字段2
                        </template>
                        <span>{{ form.feespare2 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费车型
                        </template>
                        <span>{{ form.feeVehicleType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架Hex值
                        </template>
                        <span>{{ form.gantryHex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            对向门架Hex值
                        </template>
                        <span>{{ form.gantryHexOpposite }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架编码
                        </template>
                        <span>{{ form.gantryId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架顺序号
                        </template>
                        <span>{{ form.gantryOrderNum }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架类型
                        </template>
                        <span>{{ form.gantryType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            节假日状态
                        </template>
                        <span>{{ form.holidayState }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            小时批次号
                        </template>
                        <span>{{ form.hourBatchNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            消费密钥版本号
                        </template>
                        <span>{{ form.keyVersion }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            上一个门架的hex编号
                        </template>
                        <span>{{ form.lastGantryHex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            通过上一个门架的时间
                        </template>
                        <span>{{ form.lastGantryTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            匹配状态
                        </template>
                        <span>{{ form.matchstatus }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            通行介质类型
                        </template>
                        <span>{{ form.mediaType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后累计无卡次数
                        </template>
                        <span>{{ form.noCardTimesAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前累计无卡次数
                        </template>
                        <span>{{ form.noCardtimesBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC卡电量百分比
                        </template>
                        <span>{{ form.obuElectrical }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC截止日期
                        </template>
                        <span>{{ form.obuEndDate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计实收金额
                        </template>
                        <span>{{ form.obuFeeSumAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计实收金额
                        </template>
                        <span>{{ form.obuFeeSumBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            读取标签入口信息类型
                        </template>
                        <span>{{ form.obuInfoTypeRead }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次写入标签入口信息类型
                        </template>
                        <span>{{ form.obuInfoTypeWrite }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC发行方标识
                        </template>
                        <span>{{ form.obuIssueId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU中上一个门架HEX
                        </template>
                        <span>{{ form.obuLastGantryHex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU中通过上一个门架时间
                        </template>
                        <span>{{ form.obuLastGantryTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU /CPC物理地址
                        </template>
                        <span>{{ form.obuMac }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计里程
                        </template>
                        <span>{{ form.obuMileageAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计里程
                        </template>
                        <span>{{ form.obuMileageBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            标签入口状态
                        </template>
                        <span>{{ form.obuPassState }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计应收金额
                        </template>
                        <span>{{ form.obuPayFeeSumAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计应收金额
                        </template>
                        <span>{{ form.obuPayFeeSumBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计金额（省内）
                        </template>
                        <span>{{ form.obuProvFeeSumAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计金额 （省内）
                        </template>
                        <span>{{ form.obuProvFeeSumBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计应收金额（省内）
                        </template>
                        <span>{{ form.obuProvPayFeeSumAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计应收金额（省内）
                        </template>
                        <span>{{ form.obuProvPayFeeSumBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            省内本次交易后标签累计写入成功数量
                        </template>
                        <span>{{ form.obuProvTradeSuccNumAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            省内本次交易前标签累计写入成功数量
                        </template>
                        <span>{{ form.obuProvTradeSuccNumBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU 单/双片标识
                        </template>
                        <span>{{ form.obuSign }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC序号编码
                        </template>
                        <span>{{ form.obusn }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC起始日期
                        </template>
                        <span>{{ form.obuStartDate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC状态
                        </template>
                        <span>{{ form.obuState }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计写入成功总量
                        </template>
                        <span>{{ form.obuTotalTradeSuccNumAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计写入成功总量
                        </template>
                        <span>{{ form.obuTotalTradeSuccNumBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            标签写入结果
                        </template>
                        <span>{{ form.obuTradeResult }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            obu车牌
                        </template>
                        <span>{{ form.obuVehiclePlate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            obu车牌类型
                        </template>
                        <span>{{ form.obuVehicleType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC版本号
                        </template>
                        <span>{{ form.obuVersion }}</span>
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
                            通行状态
                        </template>
                        <span>{{ form.passState }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次计费拟合结果标识
                        </template>
                        <span>{{ form.pathFitFlag }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            应收金额
                        </template>
                        <span>{{ form.payFee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            应收金额组合
                        </template>
                        <span>{{ form.payFeeGroup }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            PC-RSU接口协议版本号
                        </template>
                        <span>{{ form.pcrSuversion }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本省累计通行金额参考
                        </template>
                        <span>{{ form.provminfee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后累计省份数量
                        </template>
                        <span>{{ form.provinceNumAfter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前累计省份数量
                        </template>
                        <span>{{ form.provinceNumBefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费模块计费模式
                        </template>
                        <span>{{ form.rateCompute }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费模块拟合点总数
                        </template>
                        <span>{{ form.rateFitCount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费模块和计费参数版本号
                        </template>
                        <span>{{ form.rateVersion }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易读取的EF04加密摘要验证结果
                        </template>
                        <span>{{ form.readCipherTextVerify }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            接收时间
                        </template>
                        <span>{{ form.receiveTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易的服务类型
                        </template>
                        <span>{{ form.serviceType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架后台入库时间
                        </template>
                        <span>{{ form.stationDbtime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架后台处理时间
                        </template>
                        <span>{{ form.stationDealTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架后台匹配时间
                        </template>
                        <span>{{ form.stationMatchTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架后台去重时间
                        </template>
                        <span>{{ form.stationValidTime }}</span>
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
                            收费单元编号组合
                        </template>
                        <span>{{ form.tollIntervalId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费单元处理标识
                        </template>
                        <span>{{ form.tollIntervalSign }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车货总重
                        </template>
                        <span>{{ form.totalWeight }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费交易编号
                        </template>
                        <span>{{ form.tradeId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易读取的EF04加密摘要
                        </template>
                        <span>{{ form.tradeReadCipherText }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            卡片复合交易结果
                        </template>
                        <span>{{ form.traderResult }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易类型
                        </template>
                        <span>{{ form.tradeType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易生成的EF04加密摘要
                        </template>
                        <span>{{ form.tradeWriteCipherText }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            卡面扣费金额
                        </template>
                        <span>{{ form.transFee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            IC卡交易序号
                        </template>
                        <span>{{ form.transNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费交易时间
                        </template>
                        <span>{{ form.transTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易类型标识
                        </template>
                        <span>{{ form.transType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            去重状态
                        </template>
                        <span>{{ form.validStatus }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车种
                        </template>
                        <span>{{ form.vehicleClass }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车高
                        </template>
                        <span>{{ form.vehicleHight }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车长
                        </template>
                        <span>{{ form.vehicleLength }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌号+类型
                        </template>
                        <span>{{ form.vehiclePlate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆座位数/载重
                        </template>
                        <span>{{ form.vehicleSeat }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆状态标识
                        </template>
                        <span>{{ form.vehicleSign }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆类型
                        </template>
                        <span>{{ form.vehicleType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆用户类型
                        </template>
                        <span>{{ form.vehicleUserType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车宽
                        </template>
                        <span>{{ form.vehicleWidth }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            校验码
                        </template>
                        <span>{{ form.verifyCode }}</span>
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
                    <!-- <el-descriptions-item >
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
                    </el-descriptions-item> -->
                </el-descriptions>
            </template>
        </el-form>

    </div>
</template>

<script>
    import { getFeerecords, addFeerecords, updateFeerecords } from "@/api/base/feerecords";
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
                                cpuCardTypeList:[],
                                cpuVehicleTypeList:[],
                                enLaneTypeList:[],
                                feeVehicleTypeList:[],
                                gantryTypeList:[],
                                mediaTypeList:[],
                                obuVehicleTypeList:[],
                                serviceTypeList:[],
                                tradeTypeList:[],
                                transTypeList:[],
                                vehicleTypeList:[],
                                vehicleUserTypeList:[],
                datFromDisabled: false,
                form: {
                                bigId: null,
                                algorithmIdentifier: null,
                                antennaId: null,
                                axleCount: null,
                                balanceAfter: null,
                                balanceBefore: null,
                                cardFeeSumAfter: null,
                                cardFeeSumBefore: null,
                                computerOrder: null,
                                consumeTime: null,
                                cpuCardId: null,
                                cpuCardType: null,
                                cpuEndDate: null,
                                cpuIssueId: null,
                                cpuNetId: null,
                                cpuStartDate: null,
                                cpuVehiclePlate: null,
                                cpuVehicleType: null,
                                cpuVersion: null,
                                dealStatus: null,
                                discountFee: null,
                                discountFeeGroup: null,
                                enLaneType: null,
                                enTime: null,
                                enTollLaneId: null,
                                enTollStationHex: null,
                                fee: null,
                                feeCalcResult: null,
                                feeCalcSpecial: null,
                                feeCalcSpecials: null,
                                feeGroup: null,
                                feeinfo1: null,
                                feeinfo2: null,
                                feeinfo3: null,
                                feeMileage: null,
                                feeProvBeginHex: null,
                                feespare1: null,
                                feespare2: null,
                                feeVehicleType: null,
                                gantryHex: null,
                                gantryHexOpposite: null,
                                gantryId: null,
                                gantryOrderNum: null,
                                gantryType: null,
                                holidayState: null,
                                hourBatchNo: null,
                                keyVersion: null,
                                lastGantryHex: null,
                                lastGantryTime: null,
                                matchstatus: null,
                                mediaType: null,
                                noCardTimesAfter: null,
                                noCardtimesBefore: null,
                                obuElectrical: null,
                                obuEndDate: null,
                                obuFeeSumAfter: null,
                                obuFeeSumBefore: null,
                                obuInfoTypeRead: null,
                                obuInfoTypeWrite: null,
                                obuIssueId: null,
                                obuLastGantryHex: null,
                                obuLastGantryTime: null,
                                obuMac: null,
                                obuMileageAfter: null,
                                obuMileageBefore: null,
                                obuPassState: null,
                                obuPayFeeSumAfter: null,
                                obuPayFeeSumBefore: null,
                                obuProvFeeSumAfter: null,
                                obuProvFeeSumBefore: null,
                                obuProvPayFeeSumAfter: null,
                                obuProvPayFeeSumBefore: null,
                                obuProvTradeSuccNumAfter: null,
                                obuProvTradeSuccNumBefore: null,
                                obuSign: null,
                                obusn: null,
                                obuStartDate: null,
                                obuState: null,
                                obuTotalTradeSuccNumAfter: null,
                                obuTotalTradeSuccNumBefore: null,
                                obuTradeResult: null,
                                obuVehiclePlate: null,
                                obuVehicleType: null,
                                obuVersion: null,
                                params: null,
                                passId: null,
                                passState: null,
                                pathFitFlag: null,
                                payFee: null,
                                payFeeGroup: null,
                                pcrSuversion: null,
                                provminfee: null,
                                provinceNumAfter: null,
                                provinceNumBefore: null,
                                rateCompute: null,
                                rateFitCount: null,
                                rateVersion: null,
                                readCipherTextVerify: null,
                                receiveTime: null,
                                serviceType: null,
                                stationDbtime: null,
                                stationDealTime: null,
                                stationMatchTime: null,
                                stationValidTime: null,
                                tac: null,
                                terminalNo: null,
                                terminalTransNo: null,
                                tollIntervalId: null,
                                tollIntervalSign: null,
                                totalWeight: null,
                                tradeId: null,
                                tradeReadCipherText: null,
                                traderResult: null,
                                tradeType: null,
                                tradeWriteCipherText: null,
                                transFee: null,
                                transNo: null,
                                transTime: null,
                                transType: null,
                                validStatus: null,
                                vehicleClass: null,
                                vehicleHight: null,
                                vehicleLength: null,
                                vehiclePlate: null,
                                vehicleSeat: null,
                                vehicleSign: null,
                                vehicleType: null,
                                vehicleUserType: null,
                                vehicleWidth: null,
                                verifyCode: null,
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
                                algorithmIdentifier: [
                                { required: true, message: '算法标识不能为空', trigger: "blur" }
                            ],
                                antennaId: [
                                { required: true, message: '天线ID编号(天线头编号)不能为空', trigger: "blur" }
                            ],
                                axleCount: [
                                { required: true, message: '车轴数不能为空', trigger: "blur" }
                            ],
                                balanceAfter: [
                                { required: true, message: '交易后余额不能为空', trigger: "blur" }
                            ],
                                balanceBefore: [
                                { required: true, message: '交易前余额不能为空', trigger: "blur" }
                            ],
                                cardFeeSumAfter: [
                                { required: true, message: '本次交易后卡片累计金额不能为空', trigger: "blur" }
                            ],
                                cardFeeSumBefore: [
                                { required: true, message: '本次交易前卡片累计金额不能为空', trigger: "blur" }
                            ],
                                computerOrder: [
                                { required: true, message: '控制器序号不能为空', trigger: "blur" }
                            ],
                                consumeTime: [
                                { required: true, message: '交易耗时（单位：ms）不能为空', trigger: "blur" }
                            ],
                                cpuCardId: [
                                { required: true, message: 'CPU卡编号不能为空', trigger: "blur" }
                            ],
                                cpuCardType: [
                                { required: true, message: 'CPU卡类型不能为空', trigger: "change" }
                            ],
                                cpuEndDate: [
                                { required: true, message: 'CPU截止日期不能为空', trigger: "blur" }
                            ],
                                cpuIssueId: [
                                { required: true, message: 'CPU卡片发行方标识不能为空', trigger: "blur" }
                            ],
                                cpuNetId: [
                                { required: true, message: 'CPU卡片网络编号不能为空', trigger: "blur" }
                            ],
                                cpuStartDate: [
                                { required: true, message: 'CPU起始日期不能为空', trigger: "blur" }
                            ],
                                cpuVehiclePlate: [
                                { required: true, message: 'CPU 内车牌号码不能为空', trigger: "blur" }
                            ],
                                cpuVehicleType: [
                                { required: true, message: 'CPU内车型不能为空', trigger: "change" }
                            ],
                                cpuVersion: [
                                { required: true, message: 'CPU用户卡版本号不能为空', trigger: "blur" }
                            ],
                                dealStatus: [
                                { required: true, message: '处理状态不能为空', trigger: "blur" }
                            ],
                                discountFee: [
                                { required: true, message: '优惠金额不能为空', trigger: "blur" }
                            ],
                                discountFeeGroup: [
                                { required: true, message: '优惠金额组合不能为空', trigger: "blur" }
                            ],
                                enLaneType: [
                                { required: true, message: '入口车道类型不能为空', trigger: "change" }
                            ],
                                enTime: [
                                { required: true, message: '进站时间不能为空', trigger: "blur" }
                            ],
                                enTollLaneId: [
                                { required: true, message: '进站收费站车道号不能为空', trigger: "blur" }
                            ],
                                enTollStationHex: [
                                { required: true, message: '进站收费站hex编码不能为空', trigger: "blur" }
                            ],
                                fee: [
                                { required: true, message: '费用不能为空', trigger: "blur" }
                            ],
                                feeCalcResult: [
                                { required: true, message: '计费模块响应计费结果不能为空', trigger: "blur" }
                            ],
                                feeCalcSpecial: [
                                { required: true, message: '计费接口特情值不能为空', trigger: "blur" }
                            ],
                                feeCalcSpecials: [
                                { required: true, message: '计费特情值组合不能为空', trigger: "blur" }
                            ],
                                feeGroup: [
                                { required: true, message: '交易金额组合不能为空', trigger: "blur" }
                            ],
                                feeinfo1: [
                                { required: true, message: '计费信息1不能为空', trigger: "blur" }
                            ],
                                feeinfo2: [
                                { required: true, message: '计费信息2不能为空', trigger: "blur" }
                            ],
                                feeinfo3: [
                                { required: true, message: '计费信息3不能为空', trigger: "blur" }
                            ],
                                feeMileage: [
                                { required: true, message: '收费里程不能为空', trigger: "blur" }
                            ],
                                feeProvBeginHex: [
                                { required: true, message: '本省计费起点不能为空', trigger: "blur" }
                            ],
                                feespare1: [
                                { required: true, message: '计费协议保留字段1不能为空', trigger: "blur" }
                            ],
                                feespare2: [
                                { required: true, message: '计费协议保留字段2不能为空', trigger: "blur" }
                            ],
                                feeVehicleType: [
                                { required: true, message: '计费车型不能为空', trigger: "change" }
                            ],
                                gantryHex: [
                                { required: true, message: '门架Hex值不能为空', trigger: "blur" }
                            ],
                                gantryHexOpposite: [
                                { required: true, message: '对向门架Hex值不能为空', trigger: "blur" }
                            ],
                                gantryId: [
                                { required: true, message: '门架编码不能为空', trigger: "blur" }
                            ],
                                gantryOrderNum: [
                                { required: true, message: '门架顺序号不能为空', trigger: "blur" }
                            ],
                                gantryType: [
                                { required: true, message: '门架类型不能为空', trigger: "change" }
                            ],
                                holidayState: [
                                { required: true, message: '节假日状态不能为空', trigger: "blur" }
                            ],
                                hourBatchNo: [
                                { required: true, message: '小时批次号不能为空', trigger: "blur" }
                            ],
                                keyVersion: [
                                { required: true, message: '消费密钥版本号不能为空', trigger: "blur" }
                            ],
                                lastGantryHex: [
                                { required: true, message: '上一个门架的hex编号不能为空', trigger: "blur" }
                            ],
                                lastGantryTime: [
                                { required: true, message: '通过上一个门架的时间不能为空', trigger: "blur" }
                            ],
                                matchstatus: [
                                { required: true, message: '匹配状态不能为空', trigger: "blur" }
                            ],
                                mediaType: [
                                { required: true, message: '通行介质类型不能为空', trigger: "change" }
                            ],
                                noCardTimesAfter: [
                                { required: true, message: '本次交易后累计无卡次数不能为空', trigger: "blur" }
                            ],
                                noCardtimesBefore: [
                                { required: true, message: '本次交易前累计无卡次数不能为空', trigger: "blur" }
                            ],
                                obuElectrical: [
                                { required: true, message: 'OBU/CPC卡电量百分比不能为空', trigger: "blur" }
                            ],
                                obuEndDate: [
                                { required: true, message: 'OBU/CPC截止日期不能为空', trigger: "blur" }
                            ],
                                obuFeeSumAfter: [
                                { required: true, message: '本次交易后标签累计实收金额不能为空', trigger: "blur" }
                            ],
                                obuFeeSumBefore: [
                                { required: true, message: '本次交易前标签累计实收金额不能为空', trigger: "blur" }
                            ],
                                obuInfoTypeRead: [
                                { required: true, message: '读取标签入口信息类型不能为空', trigger: "blur" }
                            ],
                                obuInfoTypeWrite: [
                                { required: true, message: '本次写入标签入口信息类型不能为空', trigger: "blur" }
                            ],
                                obuIssueId: [
                                { required: true, message: 'OBU/CPC发行方标识不能为空', trigger: "blur" }
                            ],
                                obuLastGantryHex: [
                                { required: true, message: 'OBU中上一个门架HEX不能为空', trigger: "blur" }
                            ],
                                obuLastGantryTime: [
                                { required: true, message: 'OBU中通过上一个门架时间不能为空', trigger: "blur" }
                            ],
                                obuMac: [
                                { required: true, message: 'OBU /CPC物理地址不能为空', trigger: "blur" }
                            ],
                                obuMileageAfter: [
                                { required: true, message: '本次交易后标签累计里程不能为空', trigger: "blur" }
                            ],
                                obuMileageBefore: [
                                { required: true, message: '本次交易前标签累计里程不能为空', trigger: "blur" }
                            ],
                                obuPassState: [
                                { required: true, message: '标签入口状态不能为空', trigger: "blur" }
                            ],
                                obuPayFeeSumAfter: [
                                { required: true, message: '本次交易后标签累计应收金额不能为空', trigger: "blur" }
                            ],
                                obuPayFeeSumBefore: [
                                { required: true, message: '本次交易前标签累计应收金额不能为空', trigger: "blur" }
                            ],
                                obuProvFeeSumAfter: [
                                { required: true, message: '本次交易后标签累计金额（省内）不能为空', trigger: "blur" }
                            ],
                                obuProvFeeSumBefore: [
                                { required: true, message: '本次交易前标签累计金额 （省内）不能为空', trigger: "blur" }
                            ],
                                obuProvPayFeeSumAfter: [
                                { required: true, message: '本次交易后标签累计应收金额（省内）不能为空', trigger: "blur" }
                            ],
                                obuProvPayFeeSumBefore: [
                                { required: true, message: '本次交易前标签累计应收金额（省内）不能为空', trigger: "blur" }
                            ],
                                obuProvTradeSuccNumAfter: [
                                { required: true, message: '省内本次交易后标签累计写入成功数量不能为空', trigger: "blur" }
                            ],
                                obuProvTradeSuccNumBefore: [
                                { required: true, message: '省内本次交易前标签累计写入成功数量不能为空', trigger: "blur" }
                            ],
                                obuSign: [
                                { required: true, message: 'OBU 单/双片标识不能为空', trigger: "blur" }
                            ],
                                obusn: [
                                { required: true, message: 'OBU/CPC序号编码不能为空', trigger: "blur" }
                            ],
                                obuStartDate: [
                                { required: true, message: 'OBU/CPC起始日期不能为空', trigger: "blur" }
                            ],
                                obuState: [
                                { required: true, message: 'OBU/CPC状态不能为空', trigger: "blur" }
                            ],
                                obuTotalTradeSuccNumAfter: [
                                { required: true, message: '本次交易后标签累计写入成功总量不能为空', trigger: "blur" }
                            ],
                                obuTotalTradeSuccNumBefore: [
                                { required: true, message: '本次交易前标签累计写入成功总量不能为空', trigger: "blur" }
                            ],
                                obuTradeResult: [
                                { required: true, message: '标签写入结果不能为空', trigger: "blur" }
                            ],
                                obuVehiclePlate: [
                                { required: true, message: 'obu车牌不能为空', trigger: "blur" }
                            ],
                                obuVehicleType: [
                                { required: true, message: 'obu车牌类型不能为空', trigger: "change" }
                            ],
                                obuVersion: [
                                { required: true, message: 'OBU/CPC版本号不能为空', trigger: "blur" }
                            ],
                                params: [
                                { required: true, message: '参数不能为空', trigger: "blur" }
                            ],
                                passId: [
                                { required: true, message: '通行id不能为空', trigger: "blur" }
                            ],
                                passState: [
                                { required: true, message: '通行状态不能为空', trigger: "blur" }
                            ],
                                pathFitFlag: [
                                { required: true, message: '本次计费拟合结果标识不能为空', trigger: "blur" }
                            ],
                                payFee: [
                                { required: true, message: '应收金额不能为空', trigger: "blur" }
                            ],
                                payFeeGroup: [
                                { required: true, message: '应收金额组合不能为空', trigger: "blur" }
                            ],
                                pcrSuversion: [
                                { required: true, message: 'PC-RSU接口协议版本号不能为空', trigger: "blur" }
                            ],
                                provminfee: [
                                { required: true, message: '本省累计通行金额参考不能为空', trigger: "blur" }
                            ],
                                provinceNumAfter: [
                                { required: true, message: '本次交易后累计省份数量不能为空', trigger: "blur" }
                            ],
                                provinceNumBefore: [
                                { required: true, message: '本次交易前累计省份数量不能为空', trigger: "blur" }
                            ],
                                rateCompute: [
                                { required: true, message: '计费模块计费模式不能为空', trigger: "blur" }
                            ],
                                rateFitCount: [
                                { required: true, message: '计费模块拟合点总数不能为空', trigger: "blur" }
                            ],
                                rateVersion: [
                                { required: true, message: '计费模块和计费参数版本号不能为空', trigger: "blur" }
                            ],
                                readCipherTextVerify: [
                                { required: true, message: '本次交易读取的EF04加密摘要验证结果不能为空', trigger: "blur" }
                            ],
                                receiveTime: [
                                { required: true, message: '接收时间不能为空', trigger: "blur" }
                            ],
                                serviceType: [
                                { required: true, message: '交易的服务类型不能为空', trigger: "change" }
                            ],
                                stationDbtime: [
                                { required: true, message: '门架后台入库时间不能为空', trigger: "blur" }
                            ],
                                stationDealTime: [
                                { required: true, message: '门架后台处理时间不能为空', trigger: "blur" }
                            ],
                                stationMatchTime: [
                                { required: true, message: '门架后台匹配时间不能为空', trigger: "blur" }
                            ],
                                stationValidTime: [
                                { required: true, message: '门架后台去重时间不能为空', trigger: "blur" }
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
                                tollIntervalId: [
                                { required: true, message: '收费单元编号组合不能为空', trigger: "blur" }
                            ],
                                tollIntervalSign: [
                                { required: true, message: '收费单元处理标识不能为空', trigger: "blur" }
                            ],
                                totalWeight: [
                                { required: true, message: '车货总重不能为空', trigger: "blur" }
                            ],
                                tradeId: [
                                { required: true, message: '计费交易编号不能为空', trigger: "blur" }
                            ],
                                tradeReadCipherText: [
                                { required: true, message: '本次交易读取的EF04加密摘要不能为空', trigger: "blur" }
                            ],
                                traderResult: [
                                { required: true, message: '卡片复合交易结果不能为空', trigger: "blur" }
                            ],
                                tradeType: [
                                { required: true, message: '交易类型不能为空', trigger: "change" }
                            ],
                                tradeWriteCipherText: [
                                { required: true, message: '本次交易生成的EF04加密摘要不能为空', trigger: "blur" }
                            ],
                                transFee: [
                                { required: true, message: '卡面扣费金额不能为空', trigger: "blur" }
                            ],
                                transNo: [
                                { required: true, message: 'IC卡交易序号不能为空', trigger: "blur" }
                            ],
                                transTime: [
                                { required: true, message: '计费交易时间不能为空', trigger: "blur" }
                            ],
                                transType: [
                                { required: true, message: '交易类型标识不能为空', trigger: "change" }
                            ],
                                validStatus: [
                                { required: true, message: '去重状态不能为空', trigger: "blur" }
                            ],
                                vehicleClass: [
                                { required: true, message: '车种不能为空', trigger: "blur" }
                            ],
                                vehicleHight: [
                                { required: true, message: '车高不能为空', trigger: "blur" }
                            ],
                                vehicleLength: [
                                { required: true, message: '车长不能为空', trigger: "blur" }
                            ],
                                vehiclePlate: [
                                { required: true, message: '车牌号+类型不能为空', trigger: "blur" }
                            ],
                                vehicleSeat: [
                                { required: true, message: '车辆座位数/载重不能为空', trigger: "blur" }
                            ],
                                vehicleSign: [
                                { required: true, message: '车辆状态标识不能为空', trigger: "blur" }
                            ],
                                vehicleType: [
                                { required: true, message: '车辆类型不能为空', trigger: "change" }
                            ],
                                vehicleUserType: [
                                { required: true, message: '车辆用户类型不能为空', trigger: "change" }
                            ],
                                vehicleWidth: [
                                { required: true, message: '车宽不能为空', trigger: "blur" }
                            ],
                                verifyCode: [
                                { required: true, message: '校验码不能为空', trigger: "blur" }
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
                    updateFeerecords(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addFeerecords(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getFeerecords(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
