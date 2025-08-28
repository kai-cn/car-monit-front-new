<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="算法标识" prop="algorithmIdentifier">
                            <el-input  class="searchWidthFixed" v-model="queryParams.algorithmIdentifier" placeholder="请输入算法标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="天线ID编号(天线头编号)" prop="antennaId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.antennaId" placeholder="请输入天线ID编号(天线头编号)" clearable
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
                        <el-form-item label="交易后余额" prop="balanceAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.balanceAfter" placeholder="请输入交易后余额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="交易前余额" prop="balanceBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.balanceBefore" placeholder="请输入交易前余额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后卡片累计金额" prop="cardFeeSumAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cardFeeSumAfter" placeholder="请输入本次交易后卡片累计金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前卡片累计金额" prop="cardFeeSumBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cardFeeSumBefore" placeholder="请输入本次交易前卡片累计金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="控制器序号" prop="computerOrder">
                            <el-input  class="searchWidthFixed" v-model="queryParams.computerOrder" placeholder="请输入控制器序号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="交易耗时" prop="consumeTime">
                            <el-input  class="searchWidthFixed" v-model="queryParams.consumeTime" placeholder="请输入交易耗时" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU卡编号" prop="cpuCardId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuCardId" placeholder="请输入CPU卡编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU截止日期" prop="cpuEndDate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuEndDate" placeholder="请输入CPU截止日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU卡片发行方标识" prop="cpuIssueId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuIssueId" placeholder="请输入CPU卡片发行方标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU卡片网络编号" prop="cpuNetId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuNetId" placeholder="请输入CPU卡片网络编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU起始日期" prop="cpuStartDate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuStartDate" placeholder="请输入CPU起始日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU 内车牌号码" prop="cpuVehiclePlate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuVehiclePlate" placeholder="请输入CPU 内车牌号码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU用户卡版本号" prop="cpuVersion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuVersion" placeholder="请输入CPU用户卡版本号" clearable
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
                        <el-form-item label="进站时间" prop="enTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.enTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择进站时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进站收费站车道号" prop="enTollLaneId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enTollLaneId" placeholder="请输入进站收费站车道号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进站收费站hex编码" prop="enTollStationHex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enTollStationHex" placeholder="请输入进站收费站hex编码" clearable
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
                        <el-form-item label="计费接口特情值" prop="feeCalcSpecial">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feeCalcSpecial" placeholder="请输入计费接口特情值" clearable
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
                        <el-form-item label="本省计费起点" prop="feeProvBeginHex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feeProvBeginHex" placeholder="请输入本省计费起点" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费协议保留字段1" prop="feespare1">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feespare1" placeholder="请输入计费协议保留字段1" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费协议保留字段2" prop="feespare2">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feespare2" placeholder="请输入计费协议保留字段2" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架Hex值" prop="gantryHex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryHex" placeholder="请输入门架Hex值" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="对向门架Hex值" prop="gantryHexOpposite">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryHexOpposite" placeholder="请输入对向门架Hex值" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架编码" prop="gantryId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryId" placeholder="请输入门架编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架顺序号" prop="gantryOrderNum">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryOrderNum" placeholder="请输入门架顺序号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="节假日状态" prop="holidayState">
                            <el-input  class="searchWidthFixed" v-model="queryParams.holidayState" placeholder="请输入节假日状态" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="小时批次号" prop="hourBatchNo">
                            <el-input  class="searchWidthFixed" v-model="queryParams.hourBatchNo" placeholder="请输入小时批次号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="消费密钥版本号" prop="keyVersion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.keyVersion" placeholder="请输入消费密钥版本号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="上一个门架的hex编号" prop="lastGantryHex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.lastGantryHex" placeholder="请输入上一个门架的hex编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="通过上一个门架的时间" prop="lastGantryTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.lastGantryTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择通过上一个门架的时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后累计无卡次数" prop="noCardTimesAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.noCardTimesAfter" placeholder="请输入本次交易后累计无卡次数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前累计无卡次数" prop="noCardtimesBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.noCardtimesBefore" placeholder="请输入本次交易前累计无卡次数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC卡电量百分比" prop="obuElectrical">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuElectrical" placeholder="请输入OBU/CPC卡电量百分比" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC截止日期" prop="obuEndDate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuEndDate" placeholder="请输入OBU/CPC截止日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计实收金额" prop="obuFeeSumAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuFeeSumAfter" placeholder="请输入本次交易后标签累计实收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计实收金额" prop="obuFeeSumBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuFeeSumBefore" placeholder="请输入本次交易前标签累计实收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="读取标签入口信息类型" prop="obuInfoTypeRead">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuInfoTypeRead" placeholder="请输入读取标签入口信息类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次写入标签入口信息类型" prop="obuInfoTypeWrite">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuInfoTypeWrite" placeholder="请输入本次写入标签入口信息类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC发行方标识" prop="obuIssueId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuIssueId" placeholder="请输入OBU/CPC发行方标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU中上一个门架HEX" prop="obuLastGantryHex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuLastGantryHex" placeholder="请输入OBU中上一个门架HEX" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU中通过上一个门架时间" prop="obuLastGantryTime">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuLastGantryTime" placeholder="请输入OBU中通过上一个门架时间" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU /CPC物理地址" prop="obuMac">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuMac" placeholder="请输入OBU /CPC物理地址" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计里程" prop="obuMileageAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuMileageAfter" placeholder="请输入本次交易后标签累计里程" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计里程" prop="obuMileageBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuMileageBefore" placeholder="请输入本次交易前标签累计里程" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="标签入口状态" prop="obuPassState">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuPassState" placeholder="请输入标签入口状态" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计应收金额" prop="obuPayFeeSumAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuPayFeeSumAfter" placeholder="请输入本次交易后标签累计应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计应收金额" prop="obuPayFeeSumBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuPayFeeSumBefore" placeholder="请输入本次交易前标签累计应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计金额" prop="obuProvFeeSumAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuProvFeeSumAfter" placeholder="请输入本次交易后标签累计金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计金额 " prop="obuProvFeeSumBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuProvFeeSumBefore" placeholder="请输入本次交易前标签累计金额 " clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计应收金额" prop="obuProvPayFeeSumAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuProvPayFeeSumAfter" placeholder="请输入本次交易后标签累计应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计应收金额" prop="obuProvPayFeeSumBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuProvPayFeeSumBefore" placeholder="请输入本次交易前标签累计应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="省内本次交易后标签累计写入成功数量" prop="obuProvTradeSuccNumAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuProvTradeSuccNumAfter" placeholder="请输入省内本次交易后标签累计写入成功数量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="省内本次交易前标签累计写入成功数量" prop="obuProvTradeSuccNumBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuProvTradeSuccNumBefore" placeholder="请输入省内本次交易前标签累计写入成功数量" clearable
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
                        <el-form-item label="OBU/CPC序号编码" prop="obusn">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obusn" placeholder="请输入OBU/CPC序号编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC起始日期" prop="obuStartDate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuStartDate" placeholder="请输入OBU/CPC起始日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC状态" prop="obuState">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuState" placeholder="请输入OBU/CPC状态" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计写入成功总量" prop="obuTotalTradeSuccNumAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuTotalTradeSuccNumAfter" placeholder="请输入本次交易后标签累计写入成功总量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计写入成功总量" prop="obuTotalTradeSuccNumBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuTotalTradeSuccNumBefore" placeholder="请输入本次交易前标签累计写入成功总量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="标签写入结果" prop="obuTradeResult">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuTradeResult" placeholder="请输入标签写入结果" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="obu车牌" prop="obuVehiclePlate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuVehiclePlate" placeholder="请输入obu车牌" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC版本号" prop="obuVersion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuVersion" placeholder="请输入OBU/CPC版本号" clearable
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
                        <el-form-item label="通行状态" prop="passState">
                            <el-input  class="searchWidthFixed" v-model="queryParams.passState" placeholder="请输入通行状态" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次计费拟合结果标识" prop="pathFitFlag">
                            <el-input  class="searchWidthFixed" v-model="queryParams.pathFitFlag" placeholder="请输入本次计费拟合结果标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="PC-RSU接口协议版本号" prop="pcrSuversion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.pcrSuversion" placeholder="请输入PC-RSU接口协议版本号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本省累计通行金额参考" prop="provminfee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provminfee" placeholder="请输入本省累计通行金额参考" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后累计省份数量" prop="provinceNumAfter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provinceNumAfter" placeholder="请输入本次交易后累计省份数量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前累计省份数量" prop="provinceNumBefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provinceNumBefore" placeholder="请输入本次交易前累计省份数量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费模块计费模式" prop="rateCompute">
                            <el-input  class="searchWidthFixed" v-model="queryParams.rateCompute" placeholder="请输入计费模块计费模式" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费模块拟合点总数" prop="rateFitCount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.rateFitCount" placeholder="请输入计费模块拟合点总数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费模块和计费参数版本号" prop="rateVersion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.rateVersion" placeholder="请输入计费模块和计费参数版本号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易读取的EF04加密摘要验证结果" prop="readCipherTextVerify">
                            <el-input  class="searchWidthFixed" v-model="queryParams.readCipherTextVerify" placeholder="请输入本次交易读取的EF04加密摘要验证结果" clearable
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
                        <el-form-item label="门架后台入库时间" prop="stationDbtime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.stationDbtime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择门架后台入库时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架后台处理时间" prop="stationDealTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.stationDealTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择门架后台处理时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架后台匹配时间" prop="stationMatchTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.stationMatchTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择门架后台匹配时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架后台去重时间" prop="stationValidTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.stationValidTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择门架后台去重时间" placement="bottom-start" >
                            </el-date-picker>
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
                        <el-form-item label="收费单元处理标识" prop="tollIntervalSign">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tollIntervalSign" placeholder="请输入收费单元处理标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车货总重" prop="totalWeight">
                            <el-input  class="searchWidthFixed" v-model="queryParams.totalWeight" placeholder="请输入车货总重" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费交易编号" prop="tradeId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tradeId" placeholder="请输入计费交易编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="卡片复合交易结果" prop="traderResult">
                            <el-input  class="searchWidthFixed" v-model="queryParams.traderResult" placeholder="请输入卡片复合交易结果" clearable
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
                        <el-form-item label="IC卡交易序号" prop="transNo">
                            <el-input  class="searchWidthFixed" v-model="queryParams.transNo" placeholder="请输入IC卡交易序号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费交易时间" prop="transTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.transTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择计费交易时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车种" prop="vehicleClass">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleClass" placeholder="请输入车种" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车高" prop="vehicleHight">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleHight" placeholder="请输入车高" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车长" prop="vehicleLength">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleLength" placeholder="请输入车长" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌号+类型" prop="vehiclePlate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehiclePlate" placeholder="请输入车牌号+类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆座位数/载重" prop="vehicleSeat">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleSeat" placeholder="请输入车辆座位数/载重" clearable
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
                        <el-form-item label="车宽" prop="vehicleWidth">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleWidth" placeholder="请输入车宽" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="校验码" prop="verifyCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.verifyCode" placeholder="请输入校验码" clearable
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
                        </ColLayout>-->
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
        <!-- 添加或修改基础-收费流水对话框 -->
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

    import {listFeerecords, delFeerecords, exportFeerecords} from "@/api/base/feerecords";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "FeerecordsIndex",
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
                       { label: '算法标识',name: 'algorithmIdentifier',show: true, overflowTool: true},
                       { label: '天线ID编号(天线头编号)',name: 'antennaId',show: true, overflowTool: true},
                       { label: '车轴数',name: 'axleCount',show: true, overflowTool: true},
                       { label: '交易后余额',name: 'balanceAfter',show: true, overflowTool: true},
                       { label: '交易前余额',name: 'balanceBefore',show: true, overflowTool: true},
                       { label: '本次交易后卡片累计金额',name: 'cardFeeSumAfter',show: true, overflowTool: true},
                       { label: '本次交易前卡片累计金额',name: 'cardFeeSumBefore',show: true, overflowTool: true},
                       { label: '控制器序号',name: 'computerOrder',show: true, overflowTool: true},
                       { label: '交易耗时（单位：ms）',name: 'consumeTime',show: true, overflowTool: true},
                       { label: 'CPU卡编号',name: 'cpuCardId',show: true, overflowTool: true},
                       { label: 'CPU卡类型',name: 'cpuCardType',show: true, overflowTool: true},
                       { label: 'CPU截止日期',name: 'cpuEndDate',show: true, overflowTool: true},
                       { label: 'CPU卡片发行方标识',name: 'cpuIssueId',show: true, overflowTool: true},
                       { label: 'CPU卡片网络编号',name: 'cpuNetId',show: true, overflowTool: true},
                       { label: 'CPU起始日期',name: 'cpuStartDate',show: true, overflowTool: true},
                       { label: 'CPU 内车牌号码',name: 'cpuVehiclePlate',show: true, overflowTool: true},
                       { label: 'CPU内车型',name: 'cpuVehicleType',show: true, overflowTool: true},
                       { label: 'CPU用户卡版本号',name: 'cpuVersion',show: true, overflowTool: true},
                       { label: '处理状态',name: 'dealStatus',show: true, overflowTool: true},
                       { label: '优惠金额',name: 'discountFee',show: true, overflowTool: true},
                       { label: '优惠金额组合',name: 'discountFeeGroup',show: true, overflowTool: true},
                       { label: '入口车道类型',name: 'enLaneType',show: true, overflowTool: true},
                       { label: '进站时间',name: 'enTime',show: true, overflowTool: true},
                       { label: '进站收费站车道号',name: 'enTollLaneId',show: true, overflowTool: true},
                       { label: '进站收费站hex编码',name: 'enTollStationHex',show: true, overflowTool: true},
                       { label: '费用',name: 'fee',show: true, overflowTool: true},
                       { label: '计费模块响应计费结果',name: 'feeCalcResult',show: true, overflowTool: true},
                       { label: '计费接口特情值',name: 'feeCalcSpecial',show: true, overflowTool: true},
                       { label: '计费特情值组合',name: 'feeCalcSpecials',show: true, overflowTool: true},
                       { label: '交易金额组合',name: 'feeGroup',show: true, overflowTool: true},
                       { label: '计费信息1',name: 'feeinfo1',show: true, overflowTool: true},
                       { label: '计费信息2',name: 'feeinfo2',show: true, overflowTool: true},
                       { label: '计费信息3',name: 'feeinfo3',show: true, overflowTool: true},
                       { label: '收费里程',name: 'feeMileage',show: true, overflowTool: true},
                       { label: '本省计费起点',name: 'feeProvBeginHex',show: true, overflowTool: true},
                       { label: '计费协议保留字段1',name: 'feespare1',show: true, overflowTool: true},
                       { label: '计费协议保留字段2',name: 'feespare2',show: true, overflowTool: true},
                       { label: '计费车型',name: 'feeVehicleType',show: true, overflowTool: true},
                       { label: '门架Hex值',name: 'gantryHex',show: true, overflowTool: true},
                       { label: '对向门架Hex值',name: 'gantryHexOpposite',show: true, overflowTool: true},
                       { label: '门架编码',name: 'gantryId',show: true, overflowTool: true},
                       { label: '门架顺序号',name: 'gantryOrderNum',show: true, overflowTool: true},
                       { label: '门架类型',name: 'gantryType',show: true, overflowTool: true},
                       { label: '节假日状态',name: 'holidayState',show: true, overflowTool: true},
                       { label: '小时批次号',name: 'hourBatchNo',show: true, overflowTool: true},
                       { label: '消费密钥版本号',name: 'keyVersion',show: true, overflowTool: true},
                       { label: '上一个门架的hex编号',name: 'lastGantryHex',show: true, overflowTool: true},
                       { label: '通过上一个门架的时间',name: 'lastGantryTime',show: true, overflowTool: true},
                       { label: '匹配状态',name: 'matchstatus',show: true, overflowTool: true},
                       { label: '通行介质类型',name: 'mediaType',show: true, overflowTool: true},
                       { label: '本次交易后累计无卡次数',name: 'noCardTimesAfter',show: true, overflowTool: true},
                       { label: '本次交易前累计无卡次数',name: 'noCardtimesBefore',show: true, overflowTool: true},
                       { label: 'OBU/CPC卡电量百分比',name: 'obuElectrical',show: true, overflowTool: true},
                       { label: 'OBU/CPC截止日期',name: 'obuEndDate',show: true, overflowTool: true},
                       { label: '本次交易后标签累计实收金额',name: 'obuFeeSumAfter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计实收金额',name: 'obuFeeSumBefore',show: true, overflowTool: true},
                       { label: '读取标签入口信息类型',name: 'obuInfoTypeRead',show: true, overflowTool: true},
                       { label: '本次写入标签入口信息类型',name: 'obuInfoTypeWrite',show: true, overflowTool: true},
                       { label: 'OBU/CPC发行方标识',name: 'obuIssueId',show: true, overflowTool: true},
                       { label: 'OBU中上一个门架HEX',name: 'obuLastGantryHex',show: true, overflowTool: true},
                       { label: 'OBU中通过上一个门架时间',name: 'obuLastGantryTime',show: true, overflowTool: true},
                       { label: 'OBU /CPC物理地址',name: 'obuMac',show: true, overflowTool: true},
                       { label: '本次交易后标签累计里程',name: 'obuMileageAfter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计里程',name: 'obuMileageBefore',show: true, overflowTool: true},
                       { label: '标签入口状态',name: 'obuPassState',show: true, overflowTool: true},
                       { label: '本次交易后标签累计应收金额',name: 'obuPayFeeSumAfter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计应收金额',name: 'obuPayFeeSumBefore',show: true, overflowTool: true},
                       { label: '本次交易后标签累计金额（省内）',name: 'obuProvFeeSumAfter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计金额 （省内）',name: 'obuProvFeeSumBefore',show: true, overflowTool: true},
                       { label: '本次交易后标签累计应收金额（省内）',name: 'obuProvPayFeeSumAfter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计应收金额（省内）',name: 'obuProvPayFeeSumBefore',show: true, overflowTool: true},
                       { label: '省内本次交易后标签累计写入成功数量',name: 'obuProvTradeSuccNumAfter',show: true, overflowTool: true},
                       { label: '省内本次交易前标签累计写入成功数量',name: 'obuProvTradeSuccNumBefore',show: true, overflowTool: true},
                       { label: 'OBU 单/双片标识',name: 'obuSign',show: true, overflowTool: true},
                       { label: 'OBU/CPC序号编码',name: 'obusn',show: true, overflowTool: true},
                       { label: 'OBU/CPC起始日期',name: 'obuStartDate',show: true, overflowTool: true},
                       { label: 'OBU/CPC状态',name: 'obuState',show: true, overflowTool: true},
                       { label: '本次交易后标签累计写入成功总量',name: 'obuTotalTradeSuccNumAfter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计写入成功总量',name: 'obuTotalTradeSuccNumBefore',show: true, overflowTool: true},
                       { label: '标签写入结果',name: 'obuTradeResult',show: true, overflowTool: true},
                       { label: 'obu车牌',name: 'obuVehiclePlate',show: true, overflowTool: true},
                       { label: 'obu车牌类型',name: 'obuVehicleType',show: true, overflowTool: true},
                       { label: 'OBU/CPC版本号',name: 'obuVersion',show: true, overflowTool: true},
                       { label: '参数',name: 'params',show: true, overflowTool: true},
                       { label: '通行id',name: 'passId',show: true, overflowTool: true},
                       { label: '通行状态',name: 'passState',show: true, overflowTool: true},
                       { label: '本次计费拟合结果标识',name: 'pathFitFlag',show: true, overflowTool: true},
                       { label: '应收金额',name: 'payFee',show: true, overflowTool: true},
                       { label: '应收金额组合',name: 'payFeeGroup',show: true, overflowTool: true},
                       { label: 'PC-RSU接口协议版本号',name: 'pcrSuversion',show: true, overflowTool: true},
                       { label: '本省累计通行金额参考',name: 'provminfee',show: true, overflowTool: true},
                       { label: '本次交易后累计省份数量',name: 'provinceNumAfter',show: true, overflowTool: true},
                       { label: '本次交易前累计省份数量',name: 'provinceNumBefore',show: true, overflowTool: true},
                       { label: '计费模块计费模式',name: 'rateCompute',show: true, overflowTool: true},
                       { label: '计费模块拟合点总数',name: 'rateFitCount',show: true, overflowTool: true},
                       { label: '计费模块和计费参数版本号',name: 'rateVersion',show: true, overflowTool: true},
                       { label: '本次交易读取的EF04加密摘要验证结果',name: 'readCipherTextVerify',show: true, overflowTool: true},
                       { label: '接收时间',name: 'receiveTime',show: true, overflowTool: true},
                       { label: '交易的服务类型',name: 'serviceType',show: true, overflowTool: true},
                       { label: '门架后台入库时间',name: 'stationDbtime',show: true, overflowTool: true},
                       { label: '门架后台处理时间',name: 'stationDealTime',show: true, overflowTool: true},
                       { label: '门架后台匹配时间',name: 'stationMatchTime',show: true, overflowTool: true},
                       { label: '门架后台去重时间',name: 'stationValidTime',show: true, overflowTool: true},
                       { label: 'TAC码',name: 'tac',show: true, overflowTool: true},
                       { label: '终端机编号',name: 'terminalNo',show: true, overflowTool: true},
                       { label: 'PSAM卡脱机交易序列号',name: 'terminalTransNo',show: true, overflowTool: true},
                       { label: '收费单元编号组合',name: 'tollIntervalId',show: true, overflowTool: true},
                       { label: '收费单元处理标识',name: 'tollIntervalSign',show: true, overflowTool: true},
                       { label: '车货总重',name: 'totalWeight',show: true, overflowTool: true},
                       { label: '计费交易编号',name: 'tradeId',show: true, overflowTool: true},
                       { label: '本次交易读取的EF04加密摘要',name: 'tradeReadCipherText',show: true, overflowTool: true},
                       { label: '卡片复合交易结果',name: 'traderResult',show: true, overflowTool: true},
                       { label: '交易类型',name: 'tradeType',show: true, overflowTool: true},
                       { label: '本次交易生成的EF04加密摘要',name: 'tradeWriteCipherText',show: true, overflowTool: true},
                       { label: '卡面扣费金额',name: 'transFee',show: true, overflowTool: true},
                       { label: 'IC卡交易序号',name: 'transNo',show: true, overflowTool: true},
                       { label: '计费交易时间',name: 'transTime',show: true, overflowTool: true},
                       { label: '交易类型标识',name: 'transType',show: true, overflowTool: true},
                       { label: '去重状态',name: 'validStatus',show: true, overflowTool: true},
                       { label: '车种',name: 'vehicleClass',show: true, overflowTool: true},
                       { label: '车高',name: 'vehicleHight',show: true, overflowTool: true},
                       { label: '车长',name: 'vehicleLength',show: true, overflowTool: true},
                       { label: '车牌号+类型',name: 'vehiclePlate',show: true, overflowTool: true},
                       { label: '车辆座位数/载重',name: 'vehicleSeat',show: true, overflowTool: true},
                       { label: '车辆状态标识',name: 'vehicleSign',show: true, overflowTool: true},
                       { label: '车辆类型',name: 'vehicleType',show: true, overflowTool: true},
                       { label: '车辆用户类型',name: 'vehicleUserType',show: true, overflowTool: true},
                       { label: '车宽',name: 'vehicleWidth',show: true, overflowTool: true},
                       { label: '校验码',name: 'verifyCode',show: true, overflowTool: true},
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
                                hasPermi: ['base:feerecords:query'],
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
                                hasPermi: ['base:feerecords:edit'],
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
                                hasPermi: ['base:feerecords:remove'],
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
                                hasPermi: ['base:feerecords:add'],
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
                            //     hasPermi: ['base:feerecords:export'],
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
            /** 查询基础-收费流水列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listFeerecords(query).then(response => {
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
                this.title = "添加基础-收费流水";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改基础-收费流水"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看基础-收费流水"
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
                delFeerecords(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有基础-收费流水数据项?', "警告", {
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
                exportFeerecords(this.queryParams).then((response) => {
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
