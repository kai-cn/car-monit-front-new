<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="算法标识" prop="algorithmidentifier">
                            <el-input  class="searchWidthFixed" v-model="queryParams.algorithmidentifier" placeholder="请输入算法标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="天线ID编号(天线头编号)" prop="antennaid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.antennaid" placeholder="请输入天线ID编号(天线头编号)" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车轴数" prop="axlecount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.axlecount" placeholder="请输入车轴数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="交易后余额" prop="balanceafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.balanceafter" placeholder="请输入交易后余额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="交易前余额" prop="balancebefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.balancebefore" placeholder="请输入交易前余额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后卡片累计金额" prop="cardfeesumafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cardfeesumafter" placeholder="请输入本次交易后卡片累计金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前卡片累计金额" prop="cardfeesumbefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cardfeesumbefore" placeholder="请输入本次交易前卡片累计金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="控制器序号" prop="computerorder">
                            <el-input  class="searchWidthFixed" v-model="queryParams.computerorder" placeholder="请输入控制器序号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="交易耗时" prop="consumetime">
                            <el-input  class="searchWidthFixed" v-model="queryParams.consumetime" placeholder="请输入交易耗时" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU卡编号" prop="cpucardid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpucardid" placeholder="请输入CPU卡编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU截止日期" prop="cpuenddate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuenddate" placeholder="请输入CPU截止日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU卡片发行方标识" prop="cpuissueid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuissueid" placeholder="请输入CPU卡片发行方标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU卡片网络编号" prop="cpunetid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpunetid" placeholder="请输入CPU卡片网络编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU起始日期" prop="cpustartdate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpustartdate" placeholder="请输入CPU起始日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU 内车牌号码" prop="cpuvehicleplate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuvehicleplate" placeholder="请输入CPU 内车牌号码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="CPU用户卡版本号" prop="cpuversion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cpuversion" placeholder="请输入CPU用户卡版本号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="优惠金额" prop="discountfee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.discountfee" placeholder="请输入优惠金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进站时间" prop="entime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.entime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择进站时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进站收费站车道号" prop="entolllaneid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.entolllaneid" placeholder="请输入进站收费站车道号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进站收费站hex编码" prop="entollstationhex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.entollstationhex" placeholder="请输入进站收费站hex编码" clearable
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
                        <el-form-item label="计费接口特情值" prop="feecalcspecial">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feecalcspecial" placeholder="请输入计费接口特情值" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费里程" prop="feemileage">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feemileage" placeholder="请输入收费里程" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本省计费起点" prop="feeprovbeginhex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feeprovbeginhex" placeholder="请输入本省计费起点" clearable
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
                        <el-form-item label="门架Hex值" prop="gantryhex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryhex" placeholder="请输入门架Hex值" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="对向门架Hex值" prop="gantryhexopposite">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryhexopposite" placeholder="请输入对向门架Hex值" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架编码" prop="gantryid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryid" placeholder="请输入门架编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架顺序号" prop="gantryordernum">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryordernum" placeholder="请输入门架顺序号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="节假日状态" prop="holidaystate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.holidaystate" placeholder="请输入节假日状态" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="小时批次号" prop="hourbatchno">
                            <el-input  class="searchWidthFixed" v-model="queryParams.hourbatchno" placeholder="请输入小时批次号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="消费密钥版本号" prop="keyversion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.keyversion" placeholder="请输入消费密钥版本号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="上一个门架的hex编号" prop="lastgantryhex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.lastgantryhex" placeholder="请输入上一个门架的hex编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="通过上一个门架的时间" prop="lastgantrytime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.lastgantrytime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择通过上一个门架的时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后累计无卡次数" prop="nocardtimesafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.nocardtimesafter" placeholder="请输入本次交易后累计无卡次数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前累计无卡次数" prop="nocardtimesbefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.nocardtimesbefore" placeholder="请输入本次交易前累计无卡次数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC卡电量百分比" prop="obuelectrical">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuelectrical" placeholder="请输入OBU/CPC卡电量百分比" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC截止日期" prop="obuenddate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuenddate" placeholder="请输入OBU/CPC截止日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计实收金额" prop="obufeesumafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obufeesumafter" placeholder="请输入本次交易后标签累计实收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计实收金额" prop="obufeesumbefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obufeesumbefore" placeholder="请输入本次交易前标签累计实收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="读取标签入口信息类型" prop="obuinfotyperead">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuinfotyperead" placeholder="请输入读取标签入口信息类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次写入标签入口信息类型" prop="obuinfotypewrite">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuinfotypewrite" placeholder="请输入本次写入标签入口信息类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC发行方标识" prop="obuissueid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuissueid" placeholder="请输入OBU/CPC发行方标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU中上一个门架HEX" prop="obulastgantryhex">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obulastgantryhex" placeholder="请输入OBU中上一个门架HEX" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU中通过上一个门架时间" prop="obulastgantrytime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.obulastgantrytime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择OBU中通过上一个门架时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU /CPC物理地址" prop="obumac">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obumac" placeholder="请输入OBU /CPC物理地址" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计里程" prop="obumileageafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obumileageafter" placeholder="请输入本次交易后标签累计里程" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计里程" prop="obumileagebefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obumileagebefore" placeholder="请输入本次交易前标签累计里程" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="标签入口状态" prop="obupassstate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obupassstate" placeholder="请输入标签入口状态" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计应收金额" prop="obupayfeesumafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obupayfeesumafter" placeholder="请输入本次交易后标签累计应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计应收金额" prop="obupayfeesumbefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obupayfeesumbefore" placeholder="请输入本次交易前标签累计应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计金额" prop="obuprovfeesumafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuprovfeesumafter" placeholder="请输入本次交易后标签累计金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计金额 " prop="obuprovfeesumbefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuprovfeesumbefore" placeholder="请输入本次交易前标签累计金额 " clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计应收金额" prop="obuprovpayfeesumafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuprovpayfeesumafter" placeholder="请输入本次交易后标签累计应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计应收金额" prop="obuprovpayfeesumbefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuprovpayfeesumbefore" placeholder="请输入本次交易前标签累计应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="省内本次交易后标签累计写入成功数量" prop="obuprovtradesuccnumafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuprovtradesuccnumafter" placeholder="请输入省内本次交易后标签累计写入成功数量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="省内本次交易前标签累计写入成功数量" prop="obuprovtradesuccnumbefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuprovtradesuccnumbefore" placeholder="请输入省内本次交易前标签累计写入成功数量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU 单/双片标识" prop="obusign">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obusign" placeholder="请输入OBU 单/双片标识" clearable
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
                        <el-form-item label="OBU/CPC起始日期" prop="obustartdate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obustartdate" placeholder="请输入OBU/CPC起始日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC状态" prop="obustate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obustate" placeholder="请输入OBU/CPC状态" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易后标签累计写入成功总量" prop="obutotaltradesuccnumafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obutotaltradesuccnumafter" placeholder="请输入本次交易后标签累计写入成功总量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前标签累计写入成功总量" prop="obutotaltradesuccnumbefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obutotaltradesuccnumbefore" placeholder="请输入本次交易前标签累计写入成功总量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="标签写入结果" prop="obutraderesult">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obutraderesult" placeholder="请输入标签写入结果" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="obu车牌" prop="obuvehicleplate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuvehicleplate" placeholder="请输入obu车牌" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU/CPC版本号" prop="obuversion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obuversion" placeholder="请输入OBU/CPC版本号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="通行id" prop="passid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.passid" placeholder="请输入通行id" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="通行状态" prop="passstate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.passstate" placeholder="请输入通行状态" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次计费拟合结果标识" prop="pathfitflag">
                            <el-input  class="searchWidthFixed" v-model="queryParams.pathfitflag" placeholder="请输入本次计费拟合结果标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="应收金额" prop="payfee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.payfee" placeholder="请输入应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="PC-RSU接口协议版本号" prop="pcrsuversion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.pcrsuversion" placeholder="请输入PC-RSU接口协议版本号" clearable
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
                        <el-form-item label="本次交易后累计省份数量" prop="provincenumafter">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provincenumafter" placeholder="请输入本次交易后累计省份数量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易前累计省份数量" prop="provincenumbefore">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provincenumbefore" placeholder="请输入本次交易前累计省份数量" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费模块计费模式" prop="ratecompute">
                            <el-input  class="searchWidthFixed" v-model="queryParams.ratecompute" placeholder="请输入计费模块计费模式" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费模块拟合点总数" prop="ratefitcount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.ratefitcount" placeholder="请输入计费模块拟合点总数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费模块和计费参数版本号" prop="rateversion">
                            <el-input  class="searchWidthFixed" v-model="queryParams.rateversion" placeholder="请输入计费模块和计费参数版本号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本次交易读取的EF04加密摘要验证结果" prop="readciphertextverify">
                            <el-input  class="searchWidthFixed" v-model="queryParams.readciphertextverify" placeholder="请输入本次交易读取的EF04加密摘要验证结果" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="接收时间" prop="receivetime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.receivetime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择接收时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架后台入库时间" prop="stationdbtime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.stationdbtime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择门架后台入库时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架后台处理时间" prop="stationdealtime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.stationdealtime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择门架后台处理时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架后台匹配时间" prop="stationmatchtime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.stationmatchtime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择门架后台匹配时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架后台去重时间" prop="stationvalidtime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.stationvalidtime"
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
                        <el-form-item label="终端机编号" prop="terminalno">
                            <el-input  class="searchWidthFixed" v-model="queryParams.terminalno" placeholder="请输入终端机编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="PSAM卡脱机交易序列号" prop="terminaltransno">
                            <el-input  class="searchWidthFixed" v-model="queryParams.terminaltransno" placeholder="请输入PSAM卡脱机交易序列号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费单元处理标识" prop="tollintervalsign">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tollintervalsign" placeholder="请输入收费单元处理标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车货总重" prop="totalweight">
                            <el-input  class="searchWidthFixed" v-model="queryParams.totalweight" placeholder="请输入车货总重" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费交易编号" prop="tradeid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tradeid" placeholder="请输入计费交易编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="卡片复合交易结果" prop="traderesult">
                            <el-input  class="searchWidthFixed" v-model="queryParams.traderesult" placeholder="请输入卡片复合交易结果" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="卡面扣费金额" prop="transfee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.transfee" placeholder="请输入卡面扣费金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="IC卡交易序号" prop="transno">
                            <el-input  class="searchWidthFixed" v-model="queryParams.transno" placeholder="请输入IC卡交易序号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="计费交易时间" prop="transtime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.transtime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择计费交易时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车种" prop="vehicleclass">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleclass" placeholder="请输入车种" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车高" prop="vehiclehight">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehiclehight" placeholder="请输入车高" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车长" prop="vehiclelength">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehiclelength" placeholder="请输入车长" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌号+类型" prop="vehicleplate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleplate" placeholder="请输入车牌号+类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆座位数/载重" prop="vehicleseat">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehicleseat" placeholder="请输入车辆座位数/载重" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆状态标识" prop="vehiclesign">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehiclesign" placeholder="请输入车辆状态标识" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车宽" prop="vehiclewidth">
                            <el-input  class="searchWidthFixed" v-model="queryParams.vehiclewidth" placeholder="请输入车宽" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="校验码" prop="verifycode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.verifycode" placeholder="请输入校验码" clearable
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
                                algorithmidentifier: null,
                                antennaid: null,
                                axlecount: null,
                                balanceafter: null,
                                balancebefore: null,
                                cardfeesumafter: null,
                                cardfeesumbefore: null,
                                computerorder: null,
                                consumetime: null,
                                cpucardid: null,
                                cpucardtype: null,
                                cpuenddate: null,
                                cpuissueid: null,
                                cpunetid: null,
                                cpustartdate: null,
                                cpuvehicleplate: null,
                                cpuvehicletype: null,
                                cpuversion: null,
                                dealstatus: null,
                                discountfee: null,
                                discountfeegroup: null,
                                enlanetype: null,
                                entime: null,
                                entolllaneid: null,
                                entollstationhex: null,
                                fee: null,
                                feecalcresult: null,
                                feecalcspecial: null,
                                feecalcspecials: null,
                                feegroup: null,
                                feeinfo1: null,
                                feeinfo2: null,
                                feeinfo3: null,
                                feemileage: null,
                                feeprovbeginhex: null,
                                feespare1: null,
                                feespare2: null,
                                feevehicletype: null,
                                gantryhex: null,
                                gantryhexopposite: null,
                                gantryid: null,
                                gantryordernum: null,
                                gantrytype: null,
                                holidaystate: null,
                                hourbatchno: null,
                                keyversion: null,
                                lastgantryhex: null,
                                lastgantrytime: null,
                                matchstatus: null,
                                mediatype: null,
                                nocardtimesafter: null,
                                nocardtimesbefore: null,
                                obuelectrical: null,
                                obuenddate: null,
                                obufeesumafter: null,
                                obufeesumbefore: null,
                                obuinfotyperead: null,
                                obuinfotypewrite: null,
                                obuissueid: null,
                                obulastgantryhex: null,
                                obulastgantrytime: null,
                                obumac: null,
                                obumileageafter: null,
                                obumileagebefore: null,
                                obupassstate: null,
                                obupayfeesumafter: null,
                                obupayfeesumbefore: null,
                                obuprovfeesumafter: null,
                                obuprovfeesumbefore: null,
                                obuprovpayfeesumafter: null,
                                obuprovpayfeesumbefore: null,
                                obuprovtradesuccnumafter: null,
                                obuprovtradesuccnumbefore: null,
                                obusign: null,
                                obusn: null,
                                obustartdate: null,
                                obustate: null,
                                obutotaltradesuccnumafter: null,
                                obutotaltradesuccnumbefore: null,
                                obutraderesult: null,
                                obuvehicleplate: null,
                                obuvehicletype: null,
                                obuversion: null,
                                params: null,
                                passid: null,
                                passstate: null,
                                pathfitflag: null,
                                payfee: null,
                                payfeegroup: null,
                                pcrsuversion: null,
                                provminfee: null,
                                provincenumafter: null,
                                provincenumbefore: null,
                                ratecompute: null,
                                ratefitcount: null,
                                rateversion: null,
                                readciphertextverify: null,
                                receivetime: null,
                                servicetype: null,
                                stationdbtime: null,
                                stationdealtime: null,
                                stationmatchtime: null,
                                stationvalidtime: null,
                                tac: null,
                                terminalno: null,
                                terminaltransno: null,
                                tollintervalid: null,
                                tollintervalsign: null,
                                totalweight: null,
                                tradeid: null,
                                tradereadciphertext: null,
                                traderesult: null,
                                tradetype: null,
                                tradewriteciphertext: null,
                                transfee: null,
                                transno: null,
                                transtime: null,
                                transtype: null,
                                validstatus: null,
                                vehicleclass: null,
                                vehiclehight: null,
                                vehiclelength: null,
                                vehicleplate: null,
                                vehicleseat: null,
                                vehiclesign: null,
                                vehicletype: null,
                                vehicleusertype: null,
                                vehiclewidth: null,
                                verifycode: null,
                                loadTime: null,
                                gradeLevel: null,
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '主键',name: 'bigId',show: true, overflowTool: true},
                       { label: '算法标识',name: 'algorithmidentifier',show: true, overflowTool: true},
                       { label: '天线ID编号(天线头编号)',name: 'antennaid',show: true, overflowTool: true},
                       { label: '车轴数',name: 'axlecount',show: true, overflowTool: true},
                       { label: '交易后余额',name: 'balanceafter',show: true, overflowTool: true},
                       { label: '交易前余额',name: 'balancebefore',show: true, overflowTool: true},
                       { label: '本次交易后卡片累计金额',name: 'cardfeesumafter',show: true, overflowTool: true},
                       { label: '本次交易前卡片累计金额',name: 'cardfeesumbefore',show: true, overflowTool: true},
                       { label: '控制器序号',name: 'computerorder',show: true, overflowTool: true},
                       { label: '交易耗时（单位：ms）',name: 'consumetime',show: true, overflowTool: true},
                       { label: 'CPU卡编号',name: 'cpucardid',show: true, overflowTool: true},
                       { label: 'CPU卡类型',name: 'cpucardtype',show: true, overflowTool: true},
                       { label: 'CPU截止日期',name: 'cpuenddate',show: true, overflowTool: true},
                       { label: 'CPU卡片发行方标识',name: 'cpuissueid',show: true, overflowTool: true},
                       { label: 'CPU卡片网络编号',name: 'cpunetid',show: true, overflowTool: true},
                       { label: 'CPU起始日期',name: 'cpustartdate',show: true, overflowTool: true},
                       { label: 'CPU 内车牌号码',name: 'cpuvehicleplate',show: true, overflowTool: true},
                       { label: 'CPU内车型',name: 'cpuvehicletype',show: true, overflowTool: true},
                       { label: 'CPU用户卡版本号',name: 'cpuversion',show: true, overflowTool: true},
                       { label: '处理状态',name: 'dealstatus',show: true, overflowTool: true},
                       { label: '优惠金额',name: 'discountfee',show: true, overflowTool: true},
                       { label: '优惠金额组合',name: 'discountfeegroup',show: true, overflowTool: true},
                       { label: '入口车道类型',name: 'enlanetype',show: true, overflowTool: true},
                       { label: '进站时间',name: 'entime',show: true, overflowTool: true},
                       { label: '进站收费站车道号',name: 'entolllaneid',show: true, overflowTool: true},
                       { label: '进站收费站hex编码',name: 'entollstationhex',show: true, overflowTool: true},
                       { label: '费用',name: 'fee',show: true, overflowTool: true},
                       { label: '计费模块响应计费结果',name: 'feecalcresult',show: true, overflowTool: true},
                       { label: '计费接口特情值',name: 'feecalcspecial',show: true, overflowTool: true},
                       { label: '计费特情值组合',name: 'feecalcspecials',show: true, overflowTool: true},
                       { label: '交易金额组合',name: 'feegroup',show: true, overflowTool: true},
                       { label: '计费信息1',name: 'feeinfo1',show: true, overflowTool: true},
                       { label: '计费信息2',name: 'feeinfo2',show: true, overflowTool: true},
                       { label: '计费信息3',name: 'feeinfo3',show: true, overflowTool: true},
                       { label: '收费里程',name: 'feemileage',show: true, overflowTool: true},
                       { label: '本省计费起点',name: 'feeprovbeginhex',show: true, overflowTool: true},
                       { label: '计费协议保留字段1',name: 'feespare1',show: true, overflowTool: true},
                       { label: '计费协议保留字段2',name: 'feespare2',show: true, overflowTool: true},
                       { label: '计费车型',name: 'feevehicletype',show: true, overflowTool: true},
                       { label: '门架Hex值',name: 'gantryhex',show: true, overflowTool: true},
                       { label: '对向门架Hex值',name: 'gantryhexopposite',show: true, overflowTool: true},
                       { label: '门架编码',name: 'gantryid',show: true, overflowTool: true},
                       { label: '门架顺序号',name: 'gantryordernum',show: true, overflowTool: true},
                       { label: '门架类型',name: 'gantrytype',show: true, overflowTool: true},
                       { label: '节假日状态',name: 'holidaystate',show: true, overflowTool: true},
                       { label: '小时批次号',name: 'hourbatchno',show: true, overflowTool: true},
                       { label: '消费密钥版本号',name: 'keyversion',show: true, overflowTool: true},
                       { label: '上一个门架的hex编号',name: 'lastgantryhex',show: true, overflowTool: true},
                       { label: '通过上一个门架的时间',name: 'lastgantrytime',show: true, overflowTool: true},
                       { label: '匹配状态',name: 'matchstatus',show: true, overflowTool: true},
                       { label: '通行介质类型',name: 'mediatype',show: true, overflowTool: true},
                       { label: '本次交易后累计无卡次数',name: 'nocardtimesafter',show: true, overflowTool: true},
                       { label: '本次交易前累计无卡次数',name: 'nocardtimesbefore',show: true, overflowTool: true},
                       { label: 'OBU/CPC卡电量百分比',name: 'obuelectrical',show: true, overflowTool: true},
                       { label: 'OBU/CPC截止日期',name: 'obuenddate',show: true, overflowTool: true},
                       { label: '本次交易后标签累计实收金额',name: 'obufeesumafter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计实收金额',name: 'obufeesumbefore',show: true, overflowTool: true},
                       { label: '读取标签入口信息类型',name: 'obuinfotyperead',show: true, overflowTool: true},
                       { label: '本次写入标签入口信息类型',name: 'obuinfotypewrite',show: true, overflowTool: true},
                       { label: 'OBU/CPC发行方标识',name: 'obuissueid',show: true, overflowTool: true},
                       { label: 'OBU中上一个门架HEX',name: 'obulastgantryhex',show: true, overflowTool: true},
                       { label: 'OBU中通过上一个门架时间',name: 'obulastgantrytime',show: true, overflowTool: true},
                       { label: 'OBU /CPC物理地址',name: 'obumac',show: true, overflowTool: true},
                       { label: '本次交易后标签累计里程',name: 'obumileageafter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计里程',name: 'obumileagebefore',show: true, overflowTool: true},
                       { label: '标签入口状态',name: 'obupassstate',show: true, overflowTool: true},
                       { label: '本次交易后标签累计应收金额',name: 'obupayfeesumafter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计应收金额',name: 'obupayfeesumbefore',show: true, overflowTool: true},
                       { label: '本次交易后标签累计金额（省内）',name: 'obuprovfeesumafter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计金额 （省内）',name: 'obuprovfeesumbefore',show: true, overflowTool: true},
                       { label: '本次交易后标签累计应收金额（省内）',name: 'obuprovpayfeesumafter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计应收金额（省内）',name: 'obuprovpayfeesumbefore',show: true, overflowTool: true},
                       { label: '省内本次交易后标签累计写入成功数量',name: 'obuprovtradesuccnumafter',show: true, overflowTool: true},
                       { label: '省内本次交易前标签累计写入成功数量',name: 'obuprovtradesuccnumbefore',show: true, overflowTool: true},
                       { label: 'OBU 单/双片标识',name: 'obusign',show: true, overflowTool: true},
                       { label: 'OBU/CPC序号编码',name: 'obusn',show: true, overflowTool: true},
                       { label: 'OBU/CPC起始日期',name: 'obustartdate',show: true, overflowTool: true},
                       { label: 'OBU/CPC状态',name: 'obustate',show: true, overflowTool: true},
                       { label: '本次交易后标签累计写入成功总量',name: 'obutotaltradesuccnumafter',show: true, overflowTool: true},
                       { label: '本次交易前标签累计写入成功总量',name: 'obutotaltradesuccnumbefore',show: true, overflowTool: true},
                       { label: '标签写入结果',name: 'obutraderesult',show: true, overflowTool: true},
                       { label: 'obu车牌',name: 'obuvehicleplate',show: true, overflowTool: true},
                       { label: 'obu车牌类型',name: 'obuvehicletype',show: true, overflowTool: true},
                       { label: 'OBU/CPC版本号',name: 'obuversion',show: true, overflowTool: true},
                       { label: '参数',name: 'params',show: true, overflowTool: true},
                       { label: '通行id',name: 'passid',show: true, overflowTool: true},
                       { label: '通行状态',name: 'passstate',show: true, overflowTool: true},
                       { label: '本次计费拟合结果标识',name: 'pathfitflag',show: true, overflowTool: true},
                       { label: '应收金额',name: 'payfee',show: true, overflowTool: true},
                       { label: '应收金额组合',name: 'payfeegroup',show: true, overflowTool: true},
                       { label: 'PC-RSU接口协议版本号',name: 'pcrsuversion',show: true, overflowTool: true},
                       { label: '本省累计通行金额参考',name: 'provminfee',show: true, overflowTool: true},
                       { label: '本次交易后累计省份数量',name: 'provincenumafter',show: true, overflowTool: true},
                       { label: '本次交易前累计省份数量',name: 'provincenumbefore',show: true, overflowTool: true},
                       { label: '计费模块计费模式',name: 'ratecompute',show: true, overflowTool: true},
                       { label: '计费模块拟合点总数',name: 'ratefitcount',show: true, overflowTool: true},
                       { label: '计费模块和计费参数版本号',name: 'rateversion',show: true, overflowTool: true},
                       { label: '本次交易读取的EF04加密摘要验证结果',name: 'readciphertextverify',show: true, overflowTool: true},
                       { label: '接收时间',name: 'receivetime',show: true, overflowTool: true},
                       { label: '交易的服务类型',name: 'servicetype',show: true, overflowTool: true},
                       { label: '门架后台入库时间',name: 'stationdbtime',show: true, overflowTool: true},
                       { label: '门架后台处理时间',name: 'stationdealtime',show: true, overflowTool: true},
                       { label: '门架后台匹配时间',name: 'stationmatchtime',show: true, overflowTool: true},
                       { label: '门架后台去重时间',name: 'stationvalidtime',show: true, overflowTool: true},
                       { label: 'TAC码',name: 'tac',show: true, overflowTool: true},
                       { label: '终端机编号',name: 'terminalno',show: true, overflowTool: true},
                       { label: 'PSAM卡脱机交易序列号',name: 'terminaltransno',show: true, overflowTool: true},
                       { label: '收费单元编号组合',name: 'tollintervalid',show: true, overflowTool: true},
                       { label: '收费单元处理标识',name: 'tollintervalsign',show: true, overflowTool: true},
                       { label: '车货总重',name: 'totalweight',show: true, overflowTool: true},
                       { label: '计费交易编号',name: 'tradeid',show: true, overflowTool: true},
                       { label: '本次交易读取的EF04加密摘要',name: 'tradereadciphertext',show: true, overflowTool: true},
                       { label: '卡片复合交易结果',name: 'traderesult',show: true, overflowTool: true},
                       { label: '交易类型',name: 'tradetype',show: true, overflowTool: true},
                       { label: '本次交易生成的EF04加密摘要',name: 'tradewriteciphertext',show: true, overflowTool: true},
                       { label: '卡面扣费金额',name: 'transfee',show: true, overflowTool: true},
                       { label: 'IC卡交易序号',name: 'transno',show: true, overflowTool: true},
                       { label: '计费交易时间',name: 'transtime',show: true, overflowTool: true},
                       { label: '交易类型标识',name: 'transtype',show: true, overflowTool: true},
                       { label: '去重状态',name: 'validstatus',show: true, overflowTool: true},
                       { label: '车种',name: 'vehicleclass',show: true, overflowTool: true},
                       { label: '车高',name: 'vehiclehight',show: true, overflowTool: true},
                       { label: '车长',name: 'vehiclelength',show: true, overflowTool: true},
                       { label: '车牌号+类型',name: 'vehicleplate',show: true, overflowTool: true},
                       { label: '车辆座位数/载重',name: 'vehicleseat',show: true, overflowTool: true},
                       { label: '车辆状态标识',name: 'vehiclesign',show: true, overflowTool: true},
                       { label: '车辆类型',name: 'vehicletype',show: true, overflowTool: true},
                       { label: '车辆用户类型',name: 'vehicleusertype',show: true, overflowTool: true},
                       { label: '车宽',name: 'vehiclewidth',show: true, overflowTool: true},
                       { label: '校验码',name: 'verifycode',show: true, overflowTool: true},
                       { label: '加载时间',name: 'loadTime',show: true, overflowTool: true},
                       { label: '分类分级',name: 'gradeLevel',show: true, overflowTool: true},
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
