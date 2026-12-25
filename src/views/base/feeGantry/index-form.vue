<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <el-col :span="12">
                                    <el-form-item label="${column.columnComment}" prop="bigId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.bigId" placeholder="请输入${column.columnComment}" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="实际计费方式" prop="actualfeeclass">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.actualfeeclass" placeholder="请输入实际计费方式" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车轴数" prop="axlecount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.axlecount" placeholder="请输入车轴数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="创建时间" prop="createtime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.createtime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="创建时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="优惠金额(分)" prop="discountfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.discountfee" placeholder="请输入优惠金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="单片式OBU/CPC卡电量百分比" prop="electricalpercentage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.electricalpercentage" placeholder="请输入单片式OBU/CPC卡电量百分比" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车轴数" prop="enaxlecount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enaxlecount" placeholder="请输入入口车轴数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入站时间" prop="entime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="入站时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车道hex" prop="entolllanehex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entolllanehex" placeholder="请输入入口车道hex" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车道ID" prop="entolllaneid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entolllaneid" placeholder="请输入入口车道ID" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口收费站编码" prop="entollstationid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entollstationid" placeholder="请输入入口收费站编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="入口收费站名称" prop="entollstationname">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entollstationname" type="textarea" :autosize="{minRows:2}" placeholder="请输入入口收费站名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车种" prop="envehicleclass">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.envehicleclass" placeholder="请输入入口车种" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车牌号+车牌类型" prop="envehicleid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.envehicleid" placeholder="请输入入口车牌号+车牌类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车牌号+颜色" prop="envehicleidcolor">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.envehicleidcolor" placeholder="请输入入口车牌号+颜色" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车型" prop="envehicletype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.envehicletype" :clearable="true" filterable placeholder="请选择入口车型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口称重" prop="enweight">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enweight" placeholder="请输入入口称重" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口操作人员id" prop="entryoperatorid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entryoperatorid" placeholder="请输入入口操作人员id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出站时间" prop="extime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.extime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="出站时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口车道号编码" prop="extolllaneid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.extolllaneid" placeholder="请输入出口车道号编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口收费站编码" prop="extollstationid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.extollstationid" placeholder="请输入出口收费站编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口收费站名称" prop="extollstationname">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.extollstationname" placeholder="请输入出口收费站名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口车种" prop="exvehicleclass">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exvehicleclass" placeholder="请输入出口车种" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口车牌号+车牌类型" prop="exvehicleid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exvehicleid" placeholder="请输入出口车牌号+车牌类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口车型" prop="exvehicletype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exvehicletype" :clearable="true" filterable placeholder="请选择出口车型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口称重" prop="exweight">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exweight" placeholder="请输入出口称重" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="出口id" prop="exitid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exitid" type="textarea" :autosize="{minRows:2}" placeholder="请输入出口id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="费用(分)" prop="fee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fee" placeholder="请输入费用" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="费显显示信息" prop="feeboardplay">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeboardplay" placeholder="请输入费显显示信息" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费里程" prop="feemileage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feemileage" placeholder="请输入收费里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易金额占比" prop="feerate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feerate" placeholder="请输入交易金额占比" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="融合描述" prop="fusiondesc">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fusiondesc" type="textarea" :autosize="{minRows:2}" placeholder="请输入融合描述" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="融合标识," prop="fusionflag">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fusionflag" type="textarea" :autosize="{minRows:2}" placeholder="请输入融合标识," />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="开票标识" prop="identification">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.identification" type="textarea" :autosize="{minRows:2}" placeholder="请输入开票标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="出口识别车牌号+车牌类型" prop="identifyvehicleid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.identifyvehicleid" type="textarea" :autosize="{minRows:2}" placeholder="请输入出口识别车牌号+车牌类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="出口识别车牌号+颜色" prop="identifyvehicleidcolor">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.identifyvehicleidcolor" type="textarea" :autosize="{minRows:2}" placeholder="请输入出口识别车牌号+颜色" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="出口车道类型" prop="lanetype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lanetype" :clearable="true" filterable placeholder="请选择出口车道类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="介质编码" prop="mediano">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.mediano" type="textarea" :autosize="{minRows:2}" placeholder="请输入介质编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通行介质" prop="mediatype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.mediatype" :clearable="true" filterable placeholder="请选择通行介质">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="标签无卡累计次数" prop="nocardcount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.nocardcount" placeholder="请输入标签无卡累计次数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="OBU序号编码" prop="obuid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuid" type="textarea" :autosize="{minRows:2}" placeholder="请输入OBU序号编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="OBU 单/双片标识" prop="obusign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obusign" type="textarea" :autosize="{minRows:2}" placeholder="请输入OBU 单/双片标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="0BU 总累计交易金额" prop="obutotalamount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obutotalamount" placeholder="请输入0BU 总累计交易金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU累计优惠后通行费金额" prop="obutotaldiscountamount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obutotaldiscountamount" placeholder="请输入OBU累计优惠后通行费金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="操作id" prop="operid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.operid" type="textarea" :autosize="{minRows:2}" placeholder="请输入操作id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="参数" prop="params">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.params" type="textarea" :autosize="{minRows:2}" placeholder="请输入参数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="通行id" prop="passid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.passid" type="textarea" :autosize="{minRows:2}" placeholder="请输入通行id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="支付id" prop="paycardid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.paycardid" type="textarea" :autosize="{minRows:2}" placeholder="请输入支付id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="应收总额" prop="payfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.payfee" placeholder="请输入应收总额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="支付类型" prop="paytype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.paytype" :clearable="true" filterable placeholder="请选择支付类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="${column.columnComment}" prop="provfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provfee" placeholder="请输入${column.columnComment}" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本省交易成功次数" prop="provtranscount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provtranscount" placeholder="请输入本省交易成功次数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通行省份个数" prop="provincecount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provincecount" placeholder="请输入通行省份个数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="接收时间" prop="receivetime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.receivetime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="接收时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="工班号" prop="shift">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.shift" type="textarea" :autosize="{minRows:2}" placeholder="请输入工班号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="最短收费金额" prop="shortfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.shortfee" placeholder="请输入最短收费金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="最短路径里程数" prop="shortfeemileage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.shortfeemileage" placeholder="请输入最短路径里程数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="标记状态" prop="signstatus">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.signstatus" :clearable="true" filterable placeholder="请选择标记状态">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="全网最小费额费率版本号" prop="spcrateversion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.spcrateversion" type="textarea" :autosize="{minRows:2}" placeholder="请输入全网最小费额费率版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="特殊类型" prop="specialtype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.specialtype" :clearable="true" filterable placeholder="请选择特殊类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="多条省内交易信息" prop="splitprovince">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.splitprovince" type="textarea" :autosize="{minRows:2}" placeholder="请输入多条省内交易信息" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="TAC码" prop="tac">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tac" type="textarea" :autosize="{minRows:2}" placeholder="请输入TAC码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="终端机编号" prop="terminalno">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.terminalno" type="textarea" :autosize="{minRows:2}" placeholder="请输入终端机编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="PSAM卡脱机交易序列号" prop="terminaltransno">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.terminaltransno" type="textarea" :autosize="{minRows:2}" placeholder="请输入PSAM卡脱机交易序列号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="卡面扣费金额(分)" prop="transfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transfee" placeholder="请输入卡面扣费金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易支付类型" prop="transpaytype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transpaytype" :clearable="true" filterable placeholder="请选择交易支付类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易类型" prop="transtype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transtype" :clearable="true" filterable placeholder="请选择交易类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="车辆识别标识" prop="vehiclesign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehiclesign" type="textarea" :autosize="{minRows:2}" placeholder="请输入车辆识别标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="车牌识别流水号" prop="vehiclesignid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehiclesignid" type="textarea" :autosize="{minRows:2}" placeholder="请输入车牌识别流水号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="车牌号ID" prop="vid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vid" type="textarea" :autosize="{minRows:2}" placeholder="请输入车牌号ID" />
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
            </el-row>
          </template>
            <template v-else>
                <el-descriptions :column="2" border :label-style="{width:'200px'}">
                    <el-descriptions-item >
                        <template slot="label">
                            ${column.columnComment}
                        </template>
                        <span>{{ form.bigId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            实际计费方式
                        </template>
                        <span>{{ form.actualfeeclass }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车轴数
                        </template>
                        <span>{{ form.axlecount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            创建时间
                        </template>
                        <span>{{ form.createtime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            优惠金额
                        </template>
                        <span>{{ form.discountfee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            单片式OBU/CPC卡电量百分比
                        </template>
                        <span>{{ form.electricalpercentage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车轴数
                        </template>
                        <span>{{ form.enaxlecount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入站时间
                        </template>
                        <span>{{ form.entime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车道hex
                        </template>
                        <span>{{ form.entolllanehex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车道ID
                        </template>
                        <span>{{ form.entolllaneid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口收费站编码
                        </template>
                        <span>{{ form.entollstationid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口收费站名称
                        </template>
                        <span>{{ form.entollstationname }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车种
                        </template>
                        <span>{{ form.envehicleclass }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车牌号+车牌类型
                        </template>
                        <span>{{ form.envehicleid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车牌号+颜色
                        </template>
                        <span>{{ form.envehicleidcolor }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车型
                        </template>
                        <span>{{ form.envehicletype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口称重
                        </template>
                        <span>{{ form.enweight }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口操作人员id
                        </template>
                        <span>{{ form.entryoperatorid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出站时间
                        </template>
                        <span>{{ form.extime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口车道号编码
                        </template>
                        <span>{{ form.extolllaneid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口收费站编码
                        </template>
                        <span>{{ form.extollstationid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口收费站名称
                        </template>
                        <span>{{ form.extollstationname }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口车种
                        </template>
                        <span>{{ form.exvehicleclass }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口车牌号+车牌类型
                        </template>
                        <span>{{ form.exvehicleid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口车型
                        </template>
                        <span>{{ form.exvehicletype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口称重
                        </template>
                        <span>{{ form.exweight }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口id
                        </template>
                        <span>{{ form.exitid }}</span>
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
                        <span>{{ form.feeboardplay }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费里程
                        </template>
                        <span>{{ form.feemileage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易金额占比
                        </template>
                        <span>{{ form.feerate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            融合描述
                        </template>
                        <span>{{ form.fusiondesc }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            融合标识,
                        </template>
                        <span>{{ form.fusionflag }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            开票标识
                        </template>
                        <span>{{ form.identification }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口识别车牌号+车牌类型
                        </template>
                        <span>{{ form.identifyvehicleid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口识别车牌号+颜色
                        </template>
                        <span>{{ form.identifyvehicleidcolor }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            出口车道类型
                        </template>
                        <span>{{ form.lanetype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            介质编码
                        </template>
                        <span>{{ form.mediano }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            通行介质
                        </template>
                        <span>{{ form.mediatype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            标签无卡累计次数
                        </template>
                        <span>{{ form.nocardcount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU序号编码
                        </template>
                        <span>{{ form.obuid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU 单/双片标识
                        </template>
                        <span>{{ form.obusign }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            0BU 总累计交易金额
                        </template>
                        <span>{{ form.obutotalamount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU累计优惠后通行费金额
                        </template>
                        <span>{{ form.obutotaldiscountamount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            操作id
                        </template>
                        <span>{{ form.operid }}</span>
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
                        <span>{{ form.passid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            支付id
                        </template>
                        <span>{{ form.paycardid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            应收总额
                        </template>
                        <span>{{ form.payfee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            支付类型
                        </template>
                        <span>{{ form.paytype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            ${column.columnComment}
                        </template>
                        <span>{{ form.provfee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本省交易成功次数
                        </template>
                        <span>{{ form.provtranscount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            通行省份个数
                        </template>
                        <span>{{ form.provincecount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            接收时间
                        </template>
                        <span>{{ form.receivetime }}</span>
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
                        <span>{{ form.shortfee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            最短路径里程数
                        </template>
                        <span>{{ form.shortfeemileage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            标记状态
                        </template>
                        <span>{{ form.signstatus }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            全网最小费额费率版本号
                        </template>
                        <span>{{ form.spcrateversion }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            特殊类型
                        </template>
                        <span>{{ form.specialtype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            多条省内交易信息
                        </template>
                        <span>{{ form.splitprovince }}</span>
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
                        <span>{{ form.terminalno }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            PSAM卡脱机交易序列号
                        </template>
                        <span>{{ form.terminaltransno }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            卡面扣费金额
                        </template>
                        <span>{{ form.transfee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易支付类型
                        </template>
                        <span>{{ form.transpaytype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易类型
                        </template>
                        <span>{{ form.transtype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆识别标识
                        </template>
                        <span>{{ form.vehiclesign }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌识别流水号
                        </template>
                        <span>{{ form.vehiclesignid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌号ID
                        </template>
                        <span>{{ form.vid }}</span>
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
                </el-descriptions>
            </template>
        </el-form>

    </div>
</template>

<script>
    import { getFeeGantry, addFeeGantry, updateFeeGantry } from "@/api/base/feeGantry";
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
                                envehicletypeList:[],
                                exvehicletypeList:[],
                                lanetypeList:[],
                                mediatypeList:[],
                                paytypeList:[],
                                specialtypeList:[],
                                transpaytypeList:[],
                                transtypeList:[],
                datFromDisabled: false,
                form: {
                                bigId: null,
                                actualfeeclass: null,
                                axlecount: null,
                                createtime: null,
                                discountfee: null,
                                electricalpercentage: null,
                                enaxlecount: null,
                                entime: null,
                                entolllanehex: null,
                                entolllaneid: null,
                                entollstationid: null,
                                entollstationname: null,
                                envehicleclass: null,
                                envehicleid: null,
                                envehicleidcolor: null,
                                envehicletype: null,
                                enweight: null,
                                entryoperatorid: null,
                                extime: null,
                                extolllaneid: null,
                                extollstationid: null,
                                extollstationname: null,
                                exvehicleclass: null,
                                exvehicleid: null,
                                exvehicletype: null,
                                exweight: null,
                                exitid: null,
                                fee: null,
                                feeboardplay: null,
                                feemileage: null,
                                feerate: null,
                                fusiondesc: null,
                                fusionflag: null,
                                id: null,
                                identification: null,
                                identifyvehicleid: null,
                                identifyvehicleidcolor: null,
                                lanetype: null,
                                mediano: null,
                                mediatype: null,
                                nocardcount: null,
                                obuid: null,
                                obusign: null,
                                obutotalamount: null,
                                obutotaldiscountamount: null,
                                operid: null,
                                params: null,
                                passid: null,
                                paycardid: null,
                                payfee: null,
                                paytype: null,
                                provfee: null,
                                provtranscount: null,
                                provincecount: null,
                                receivetime: null,
                                shift: null,
                                shortfee: null,
                                shortfeemileage: null,
                                signstatus: null,
                                spcrateversion: null,
                                specialtype: null,
                                splitprovince: null,
                                tac: null,
                                terminalno: null,
                                terminaltransno: null,
                                transfee: null,
                                transpaytype: null,
                                transtype: null,
                                vehiclesign: null,
                                vehiclesignid: null,
                                vid: null,
                                loadTime: null,
                                gradeLevel: null,
                },
                // 表单校验
                rules: {
                                bigId: [
                                { required: true, message: '${column.columnComment}不能为空', trigger: "blur" }
                            ],
                                actualfeeclass: [
                                { required: true, message: '实际计费方式不能为空', trigger: "blur" }
                            ],
                                axlecount: [
                                { required: true, message: '车轴数不能为空', trigger: "blur" }
                            ],
                                createtime: [
                                { required: true, message: '创建时间不能为空', trigger: "blur" }
                            ],
                                discountfee: [
                                { required: true, message: '优惠金额不能为空', trigger: "blur" }
                            ],
                                electricalpercentage: [
                                { required: true, message: '单片式OBU/CPC卡电量百分比不能为空', trigger: "blur" }
                            ],
                                enaxlecount: [
                                { required: true, message: '入口车轴数不能为空', trigger: "blur" }
                            ],
                                entime: [
                                { required: true, message: '入站时间不能为空', trigger: "blur" }
                            ],
                                entolllanehex: [
                                { required: true, message: '入口车道hex不能为空', trigger: "blur" }
                            ],
                                entolllaneid: [
                                { required: true, message: '入口车道ID不能为空', trigger: "blur" }
                            ],
                                entollstationid: [
                                { required: true, message: '入口收费站编码不能为空', trigger: "blur" }
                            ],
                                entollstationname: [
                                { required: true, message: '入口收费站名称不能为空', trigger: "blur" }
                            ],
                                envehicleclass: [
                                { required: true, message: '入口车种不能为空', trigger: "blur" }
                            ],
                                envehicleid: [
                                { required: true, message: '入口车牌号+车牌类型不能为空', trigger: "blur" }
                            ],
                                envehicleidcolor: [
                                { required: true, message: '入口车牌号+颜色不能为空', trigger: "blur" }
                            ],
                                envehicletype: [
                                { required: true, message: '入口车型不能为空', trigger: "change" }
                            ],
                                enweight: [
                                { required: true, message: '入口称重不能为空', trigger: "blur" }
                            ],
                                entryoperatorid: [
                                { required: true, message: '入口操作人员id不能为空', trigger: "blur" }
                            ],
                                extime: [
                                { required: true, message: '出站时间不能为空', trigger: "blur" }
                            ],
                                extolllaneid: [
                                { required: true, message: '出口车道号编码不能为空', trigger: "blur" }
                            ],
                                extollstationid: [
                                { required: true, message: '出口收费站编码不能为空', trigger: "blur" }
                            ],
                                extollstationname: [
                                { required: true, message: '出口收费站名称不能为空', trigger: "blur" }
                            ],
                                exvehicleclass: [
                                { required: true, message: '出口车种不能为空', trigger: "blur" }
                            ],
                                exvehicleid: [
                                { required: true, message: '出口车牌号+车牌类型不能为空', trigger: "blur" }
                            ],
                                exvehicletype: [
                                { required: true, message: '出口车型不能为空', trigger: "change" }
                            ],
                                exweight: [
                                { required: true, message: '出口称重不能为空', trigger: "blur" }
                            ],
                                exitid: [
                                { required: true, message: '出口id不能为空', trigger: "blur" }
                            ],
                                fee: [
                                { required: true, message: '费用不能为空', trigger: "blur" }
                            ],
                                feeboardplay: [
                                { required: true, message: '费显显示信息不能为空', trigger: "blur" }
                            ],
                                feemileage: [
                                { required: true, message: '收费里程不能为空', trigger: "blur" }
                            ],
                                feerate: [
                                { required: true, message: '交易金额占比不能为空', trigger: "blur" }
                            ],
                                fusiondesc: [
                                { required: true, message: '融合描述不能为空', trigger: "blur" }
                            ],
                                fusionflag: [
                                { required: true, message: '融合标识,不能为空', trigger: "blur" }
                            ],
                                identification: [
                                { required: true, message: '开票标识不能为空', trigger: "blur" }
                            ],
                                identifyvehicleid: [
                                { required: true, message: '出口识别车牌号+车牌类型不能为空', trigger: "blur" }
                            ],
                                identifyvehicleidcolor: [
                                { required: true, message: '出口识别车牌号+颜色不能为空', trigger: "blur" }
                            ],
                                lanetype: [
                                { required: true, message: '出口车道类型不能为空', trigger: "change" }
                            ],
                                mediano: [
                                { required: true, message: '介质编码不能为空', trigger: "blur" }
                            ],
                                mediatype: [
                                { required: true, message: '通行介质不能为空', trigger: "change" }
                            ],
                                nocardcount: [
                                { required: true, message: '标签无卡累计次数不能为空', trigger: "blur" }
                            ],
                                obuid: [
                                { required: true, message: 'OBU序号编码不能为空', trigger: "blur" }
                            ],
                                obusign: [
                                { required: true, message: 'OBU 单/双片标识不能为空', trigger: "blur" }
                            ],
                                obutotalamount: [
                                { required: true, message: '0BU 总累计交易金额不能为空', trigger: "blur" }
                            ],
                                obutotaldiscountamount: [
                                { required: true, message: 'OBU累计优惠后通行费金额不能为空', trigger: "blur" }
                            ],
                                operid: [
                                { required: true, message: '操作id不能为空', trigger: "blur" }
                            ],
                                params: [
                                { required: true, message: '参数不能为空', trigger: "blur" }
                            ],
                                passid: [
                                { required: true, message: '通行id不能为空', trigger: "blur" }
                            ],
                                paycardid: [
                                { required: true, message: '支付id不能为空', trigger: "blur" }
                            ],
                                payfee: [
                                { required: true, message: '应收总额不能为空', trigger: "blur" }
                            ],
                                paytype: [
                                { required: true, message: '支付类型不能为空', trigger: "change" }
                            ],
                                provfee: [
                                { required: true, message: '${column.columnComment}不能为空', trigger: "blur" }
                            ],
                                provtranscount: [
                                { required: true, message: '本省交易成功次数不能为空', trigger: "blur" }
                            ],
                                provincecount: [
                                { required: true, message: '通行省份个数不能为空', trigger: "blur" }
                            ],
                                receivetime: [
                                { required: true, message: '接收时间不能为空', trigger: "blur" }
                            ],
                                shift: [
                                { required: true, message: '工班号不能为空', trigger: "blur" }
                            ],
                                shortfee: [
                                { required: true, message: '最短收费金额不能为空', trigger: "blur" }
                            ],
                                shortfeemileage: [
                                { required: true, message: '最短路径里程数不能为空', trigger: "blur" }
                            ],
                                signstatus: [
                                { required: true, message: '标记状态不能为空', trigger: "blur" }
                            ],
                                spcrateversion: [
                                { required: true, message: '全网最小费额费率版本号不能为空', trigger: "blur" }
                            ],
                                specialtype: [
                                { required: true, message: '特殊类型不能为空', trigger: "change" }
                            ],
                                splitprovince: [
                                { required: true, message: '多条省内交易信息不能为空', trigger: "blur" }
                            ],
                                tac: [
                                { required: true, message: 'TAC码不能为空', trigger: "blur" }
                            ],
                                terminalno: [
                                { required: true, message: '终端机编号不能为空', trigger: "blur" }
                            ],
                                terminaltransno: [
                                { required: true, message: 'PSAM卡脱机交易序列号不能为空', trigger: "blur" }
                            ],
                                transfee: [
                                { required: true, message: '卡面扣费金额不能为空', trigger: "blur" }
                            ],
                                transpaytype: [
                                { required: true, message: '交易支付类型不能为空', trigger: "change" }
                            ],
                                transtype: [
                                { required: true, message: '交易类型不能为空', trigger: "change" }
                            ],
                                vehiclesign: [
                                { required: true, message: '车辆识别标识不能为空', trigger: "blur" }
                            ],
                                vehiclesignid: [
                                { required: true, message: '车牌识别流水号不能为空', trigger: "blur" }
                            ],
                                vid: [
                                { required: true, message: '车牌号ID不能为空', trigger: "blur" }
                            ],
                                loadTime: [
                                { required: true, message: '加载时间不能为空', trigger: "blur" }
                            ],
                                gradeLevel: [
                                { required: true, message: '分类分级不能为空', trigger: "blur" }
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
                    updateFeeGantry(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addFeeGantry(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getFeeGantry(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
