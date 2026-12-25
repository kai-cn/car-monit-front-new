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
                                    <el-form-item label="算法标识" prop="algorithmidentifier">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.algorithmidentifier" placeholder="请输入算法标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="天线ID编号(天线头编号)" prop="antennaid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.antennaid" placeholder="请输入天线ID编号(天线头编号)" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车轴数" prop="axlecount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.axlecount" placeholder="请输入车轴数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易后余额" prop="balanceafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.balanceafter" placeholder="请输入交易后余额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易前余额" prop="balancebefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.balancebefore" placeholder="请输入交易前余额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后卡片累计金额" prop="cardfeesumafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cardfeesumafter" placeholder="请输入本次交易后卡片累计金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前卡片累计金额" prop="cardfeesumbefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cardfeesumbefore" placeholder="请输入本次交易前卡片累计金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="控制器序号" prop="computerorder">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.computerorder" placeholder="请输入控制器序号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易耗时（单位：ms）" prop="consumetime">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.consumetime" placeholder="请输入交易耗时（单位：ms）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU卡编号" prop="cpucardid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpucardid" placeholder="请输入CPU卡编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU卡类型" prop="cpucardtype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpucardtype" :clearable="true" filterable placeholder="请选择CPU卡类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU截止日期" prop="cpuenddate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuenddate" placeholder="请输入CPU截止日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU卡片发行方标识" prop="cpuissueid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuissueid" placeholder="请输入CPU卡片发行方标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU卡片网络编号" prop="cpunetid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpunetid" placeholder="请输入CPU卡片网络编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU起始日期" prop="cpustartdate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpustartdate" placeholder="请输入CPU起始日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU 内车牌号码" prop="cpuvehicleplate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuvehicleplate" placeholder="请输入CPU 内车牌号码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU内车型" prop="cpuvehicletype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuvehicletype" :clearable="true" filterable placeholder="请选择CPU内车型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="CPU用户卡版本号" prop="cpuversion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cpuversion" placeholder="请输入CPU用户卡版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="处理状态" prop="dealstatus">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.dealstatus" :clearable="true" filterable placeholder="请选择处理状态">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="优惠金额(分)" prop="discountfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.discountfee" placeholder="请输入优惠金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="优惠金额组合" prop="discountfeegroup">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.discountfeegroup" type="textarea" :autosize="{minRows:2}" placeholder="请输入优惠金额组合" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="入口车道类型" prop="enlanetype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.enlanetype" :clearable="true" filterable placeholder="请选择入口车道类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="进站时间" prop="entime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="进站时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="进站收费站车道号" prop="entolllaneid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entolllaneid" placeholder="请输入进站收费站车道号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="进站收费站hex编码" prop="entollstationhex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.entollstationhex" placeholder="请输入进站收费站hex编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="费用(分)" prop="fee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fee" placeholder="请输入费用" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="计费模块响应计费结果" prop="feecalcresult">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feecalcresult" type="textarea" :autosize="{minRows:2}" placeholder="请输入计费模块响应计费结果" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费接口特情值" prop="feecalcspecial">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feecalcspecial" placeholder="请输入计费接口特情值" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="计费特情值组合" prop="feecalcspecials">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feecalcspecials" type="textarea" :autosize="{minRows:2}" placeholder="请输入计费特情值组合" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="交易金额组合" prop="feegroup">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feegroup" type="textarea" :autosize="{minRows:2}" placeholder="请输入交易金额组合" />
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
                                    <el-form-item label="收费里程" prop="feemileage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feemileage" placeholder="请输入收费里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本省计费起点" prop="feeprovbeginhex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feeprovbeginhex" placeholder="请输入本省计费起点" />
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
                                    <el-form-item label="计费车型" prop="feevehicletype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.feevehicletype" :clearable="true" filterable placeholder="请选择计费车型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架Hex值" prop="gantryhex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryhex" placeholder="请输入门架Hex值" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="对向门架Hex值" prop="gantryhexopposite">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryhexopposite" placeholder="请输入对向门架Hex值" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架编码" prop="gantryid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryid" placeholder="请输入门架编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架顺序号" prop="gantryordernum">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryordernum" placeholder="请输入门架顺序号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架类型" prop="gantrytype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantrytype" :clearable="true" filterable placeholder="请选择门架类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="节假日状态" prop="holidaystate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.holidaystate" placeholder="请输入节假日状态" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="小时批次号" prop="hourbatchno">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.hourbatchno" placeholder="请输入小时批次号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="消费密钥版本号" prop="keyversion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.keyversion" placeholder="请输入消费密钥版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="上一个门架的hex编号" prop="lastgantryhex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lastgantryhex" placeholder="请输入上一个门架的hex编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通过上一个门架的时间" prop="lastgantrytime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lastgantrytime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="通过上一个门架的时间">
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
                                    <el-form-item label="通行介质类型" prop="mediatype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.mediatype" :clearable="true" filterable placeholder="请选择通行介质类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后累计无卡次数" prop="nocardtimesafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.nocardtimesafter" placeholder="请输入本次交易后累计无卡次数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前累计无卡次数" prop="nocardtimesbefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.nocardtimesbefore" placeholder="请输入本次交易前累计无卡次数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC卡电量百分比" prop="obuelectrical">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuelectrical" placeholder="请输入OBU/CPC卡电量百分比" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC截止日期" prop="obuenddate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuenddate" placeholder="请输入OBU/CPC截止日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计实收金额" prop="obufeesumafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obufeesumafter" placeholder="请输入本次交易后标签累计实收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计实收金额" prop="obufeesumbefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obufeesumbefore" placeholder="请输入本次交易前标签累计实收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="读取标签入口信息类型" prop="obuinfotyperead">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuinfotyperead" placeholder="请输入读取标签入口信息类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次写入标签入口信息类型" prop="obuinfotypewrite">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuinfotypewrite" placeholder="请输入本次写入标签入口信息类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC发行方标识" prop="obuissueid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuissueid" placeholder="请输入OBU/CPC发行方标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU中上一个门架HEX" prop="obulastgantryhex">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obulastgantryhex" placeholder="请输入OBU中上一个门架HEX" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU中通过上一个门架时间" prop="obulastgantrytime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obulastgantrytime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="OBU中通过上一个门架时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU /CPC物理地址" prop="obumac">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obumac" placeholder="请输入OBU /CPC物理地址" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计里程" prop="obumileageafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obumileageafter" placeholder="请输入本次交易后标签累计里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计里程" prop="obumileagebefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obumileagebefore" placeholder="请输入本次交易前标签累计里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="标签入口状态" prop="obupassstate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obupassstate" placeholder="请输入标签入口状态" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计应收金额" prop="obupayfeesumafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obupayfeesumafter" placeholder="请输入本次交易后标签累计应收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计应收金额" prop="obupayfeesumbefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obupayfeesumbefore" placeholder="请输入本次交易前标签累计应收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计金额（省内）" prop="obuprovfeesumafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuprovfeesumafter" placeholder="请输入本次交易后标签累计金额（省内）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计金额 （省内）" prop="obuprovfeesumbefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuprovfeesumbefore" placeholder="请输入本次交易前标签累计金额 （省内）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计应收金额（省内）" prop="obuprovpayfeesumafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuprovpayfeesumafter" placeholder="请输入本次交易后标签累计应收金额（省内）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计应收金额（省内）" prop="obuprovpayfeesumbefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuprovpayfeesumbefore" placeholder="请输入本次交易前标签累计应收金额（省内）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="省内本次交易后标签累计写入成功数量" prop="obuprovtradesuccnumafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuprovtradesuccnumafter" placeholder="请输入省内本次交易后标签累计写入成功数量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="省内本次交易前标签累计写入成功数量" prop="obuprovtradesuccnumbefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuprovtradesuccnumbefore" placeholder="请输入省内本次交易前标签累计写入成功数量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU 单/双片标识" prop="obusign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obusign" placeholder="请输入OBU 单/双片标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC序号编码" prop="obusn">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obusn" placeholder="请输入OBU/CPC序号编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC起始日期" prop="obustartdate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obustartdate" placeholder="请输入OBU/CPC起始日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC状态" prop="obustate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obustate" placeholder="请输入OBU/CPC状态" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后标签累计写入成功总量" prop="obutotaltradesuccnumafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obutotaltradesuccnumafter" placeholder="请输入本次交易后标签累计写入成功总量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前标签累计写入成功总量" prop="obutotaltradesuccnumbefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obutotaltradesuccnumbefore" placeholder="请输入本次交易前标签累计写入成功总量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="标签写入结果" prop="obutraderesult">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obutraderesult" placeholder="请输入标签写入结果" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="obu车牌" prop="obuvehicleplate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuvehicleplate" placeholder="请输入obu车牌" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="obu车牌类型" prop="obuvehicletype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuvehicletype" :clearable="true" filterable placeholder="请选择obu车牌类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="OBU/CPC版本号" prop="obuversion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.obuversion" placeholder="请输入OBU/CPC版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="参数" prop="params">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.params" type="textarea" :autosize="{minRows:2}" placeholder="请输入参数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通行id" prop="passid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.passid" placeholder="请输入通行id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通行状态" prop="passstate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.passstate" placeholder="请输入通行状态" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次计费拟合结果标识" prop="pathfitflag">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.pathfitflag" placeholder="请输入本次计费拟合结果标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="应收金额(分)" prop="payfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.payfee" placeholder="请输入应收金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="应收金额组合" prop="payfeegroup">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.payfeegroup" type="textarea" :autosize="{minRows:2}" placeholder="请输入应收金额组合" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="PC-RSU接口协议版本号" prop="pcrsuversion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.pcrsuversion" placeholder="请输入PC-RSU接口协议版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本省累计通行金额参考" prop="provminfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provminfee" placeholder="请输入本省累计通行金额参考" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易后累计省份数量" prop="provincenumafter">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provincenumafter" placeholder="请输入本次交易后累计省份数量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易前累计省份数量" prop="provincenumbefore">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.provincenumbefore" placeholder="请输入本次交易前累计省份数量" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费模块计费模式" prop="ratecompute">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.ratecompute" placeholder="请输入计费模块计费模式" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费模块拟合点总数" prop="ratefitcount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.ratefitcount" placeholder="请输入计费模块拟合点总数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费模块和计费参数版本号" prop="rateversion">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.rateversion" placeholder="请输入计费模块和计费参数版本号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="本次交易读取的EF04加密摘要验证结果" prop="readciphertextverify">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.readciphertextverify" placeholder="请输入本次交易读取的EF04加密摘要验证结果" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="接收时间" prop="receivetime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.receivetime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="接收时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易的服务类型" prop="servicetype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.servicetype" :clearable="true" filterable placeholder="请选择交易的服务类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架后台入库时间" prop="stationdbtime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stationdbtime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="门架后台入库时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架后台处理时间" prop="stationdealtime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stationdealtime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="门架后台处理时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架后台匹配时间" prop="stationmatchtime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stationmatchtime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="门架后台匹配时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架后台去重时间" prop="stationvalidtime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stationvalidtime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="门架后台去重时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="TAC码" prop="tac">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tac" placeholder="请输入TAC码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="终端机编号" prop="terminalno">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.terminalno" placeholder="请输入终端机编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="PSAM卡脱机交易序列号" prop="terminaltransno">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.terminaltransno" placeholder="请输入PSAM卡脱机交易序列号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="收费单元编号组合" prop="tollintervalid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollintervalid" type="textarea" :autosize="{minRows:2}" placeholder="请输入收费单元编号组合" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费单元处理标识" prop="tollintervalsign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollintervalsign" placeholder="请输入收费单元处理标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车货总重" prop="totalweight">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.totalweight" placeholder="请输入车货总重" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费交易编号" prop="tradeid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tradeid" placeholder="请输入计费交易编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="本次交易读取的EF04加密摘要" prop="tradereadciphertext">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tradereadciphertext" type="textarea" :autosize="{minRows:2}" placeholder="请输入本次交易读取的EF04加密摘要" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="卡片复合交易结果" prop="traderesult">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.traderesult" placeholder="请输入卡片复合交易结果" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易类型" prop="tradetype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tradetype" :clearable="true" filterable placeholder="请选择交易类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="本次交易生成的EF04加密摘要" prop="tradewriteciphertext">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tradewriteciphertext" type="textarea" :autosize="{minRows:2}" placeholder="请输入本次交易生成的EF04加密摘要" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="卡面扣费金额(分)" prop="transfee">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transfee" placeholder="请输入卡面扣费金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="IC卡交易序号" prop="transno">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transno" placeholder="请输入IC卡交易序号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计费交易时间" prop="transtime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transtime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="计费交易时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="交易类型标识" prop="transtype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.transtype" :clearable="true" filterable placeholder="请选择交易类型标识">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="去重状态" prop="validstatus">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.validstatus" :clearable="true" filterable placeholder="请选择去重状态">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车种" prop="vehicleclass">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleclass" placeholder="请输入车种" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车高" prop="vehiclehight">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehiclehight" placeholder="请输入车高" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车长" prop="vehiclelength">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehiclelength" placeholder="请输入车长" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌号+类型" prop="vehicleplate">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleplate" placeholder="请输入车牌号+类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆座位数/载重" prop="vehicleseat">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleseat" placeholder="请输入车辆座位数/载重" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆状态标识" prop="vehiclesign">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehiclesign" placeholder="请输入车辆状态标识" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆类型" prop="vehicletype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicletype" :clearable="true" filterable placeholder="请选择车辆类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆用户类型" prop="vehicleusertype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehicleusertype" :clearable="true" filterable placeholder="请选择车辆用户类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车宽" prop="vehiclewidth">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.vehiclewidth" placeholder="请输入车宽" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="校验码" prop="verifycode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.verifycode" placeholder="请输入校验码" />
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
                            主键
                        </template>
                        <span>{{ form.bigId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            算法标识
                        </template>
                        <span>{{ form.algorithmidentifier }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            天线ID编号(天线头编号)
                        </template>
                        <span>{{ form.antennaid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车轴数
                        </template>
                        <span>{{ form.axlecount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易后余额
                        </template>
                        <span>{{ form.balanceafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易前余额
                        </template>
                        <span>{{ form.balancebefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后卡片累计金额
                        </template>
                        <span>{{ form.cardfeesumafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前卡片累计金额
                        </template>
                        <span>{{ form.cardfeesumbefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            控制器序号
                        </template>
                        <span>{{ form.computerorder }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易耗时（单位：ms）
                        </template>
                        <span>{{ form.consumetime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU卡编号
                        </template>
                        <span>{{ form.cpucardid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU卡类型
                        </template>
                        <span>{{ form.cpucardtype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU截止日期
                        </template>
                        <span>{{ form.cpuenddate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU卡片发行方标识
                        </template>
                        <span>{{ form.cpuissueid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU卡片网络编号
                        </template>
                        <span>{{ form.cpunetid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU起始日期
                        </template>
                        <span>{{ form.cpustartdate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU 内车牌号码
                        </template>
                        <span>{{ form.cpuvehicleplate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU内车型
                        </template>
                        <span>{{ form.cpuvehicletype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            CPU用户卡版本号
                        </template>
                        <span>{{ form.cpuversion }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            处理状态
                        </template>
                        <span>{{ form.dealstatus }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            优惠金额
                        </template>
                        <span>{{ form.discountfee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            优惠金额组合
                        </template>
                        <span>{{ form.discountfeegroup }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口车道类型
                        </template>
                        <span>{{ form.enlanetype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            进站时间
                        </template>
                        <span>{{ form.entime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            进站收费站车道号
                        </template>
                        <span>{{ form.entolllaneid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            进站收费站hex编码
                        </template>
                        <span>{{ form.entollstationhex }}</span>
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
                        <span>{{ form.feecalcresult }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费接口特情值
                        </template>
                        <span>{{ form.feecalcspecial }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费特情值组合
                        </template>
                        <span>{{ form.feecalcspecials }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易金额组合
                        </template>
                        <span>{{ form.feegroup }}</span>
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
                        <span>{{ form.feemileage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本省计费起点
                        </template>
                        <span>{{ form.feeprovbeginhex }}</span>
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
                        <span>{{ form.feevehicletype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架Hex值
                        </template>
                        <span>{{ form.gantryhex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            对向门架Hex值
                        </template>
                        <span>{{ form.gantryhexopposite }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架编码
                        </template>
                        <span>{{ form.gantryid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架顺序号
                        </template>
                        <span>{{ form.gantryordernum }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架类型
                        </template>
                        <span>{{ form.gantrytype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            节假日状态
                        </template>
                        <span>{{ form.holidaystate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            小时批次号
                        </template>
                        <span>{{ form.hourbatchno }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            消费密钥版本号
                        </template>
                        <span>{{ form.keyversion }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            上一个门架的hex编号
                        </template>
                        <span>{{ form.lastgantryhex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            通过上一个门架的时间
                        </template>
                        <span>{{ form.lastgantrytime }}</span>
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
                        <span>{{ form.mediatype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后累计无卡次数
                        </template>
                        <span>{{ form.nocardtimesafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前累计无卡次数
                        </template>
                        <span>{{ form.nocardtimesbefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC卡电量百分比
                        </template>
                        <span>{{ form.obuelectrical }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC截止日期
                        </template>
                        <span>{{ form.obuenddate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计实收金额
                        </template>
                        <span>{{ form.obufeesumafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计实收金额
                        </template>
                        <span>{{ form.obufeesumbefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            读取标签入口信息类型
                        </template>
                        <span>{{ form.obuinfotyperead }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次写入标签入口信息类型
                        </template>
                        <span>{{ form.obuinfotypewrite }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC发行方标识
                        </template>
                        <span>{{ form.obuissueid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU中上一个门架HEX
                        </template>
                        <span>{{ form.obulastgantryhex }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU中通过上一个门架时间
                        </template>
                        <span>{{ form.obulastgantrytime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU /CPC物理地址
                        </template>
                        <span>{{ form.obumac }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计里程
                        </template>
                        <span>{{ form.obumileageafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计里程
                        </template>
                        <span>{{ form.obumileagebefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            标签入口状态
                        </template>
                        <span>{{ form.obupassstate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计应收金额
                        </template>
                        <span>{{ form.obupayfeesumafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计应收金额
                        </template>
                        <span>{{ form.obupayfeesumbefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计金额（省内）
                        </template>
                        <span>{{ form.obuprovfeesumafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计金额 （省内）
                        </template>
                        <span>{{ form.obuprovfeesumbefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计应收金额（省内）
                        </template>
                        <span>{{ form.obuprovpayfeesumafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计应收金额（省内）
                        </template>
                        <span>{{ form.obuprovpayfeesumbefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            省内本次交易后标签累计写入成功数量
                        </template>
                        <span>{{ form.obuprovtradesuccnumafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            省内本次交易前标签累计写入成功数量
                        </template>
                        <span>{{ form.obuprovtradesuccnumbefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU 单/双片标识
                        </template>
                        <span>{{ form.obusign }}</span>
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
                        <span>{{ form.obustartdate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC状态
                        </template>
                        <span>{{ form.obustate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易后标签累计写入成功总量
                        </template>
                        <span>{{ form.obutotaltradesuccnumafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前标签累计写入成功总量
                        </template>
                        <span>{{ form.obutotaltradesuccnumbefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            标签写入结果
                        </template>
                        <span>{{ form.obutraderesult }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            obu车牌
                        </template>
                        <span>{{ form.obuvehicleplate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            obu车牌类型
                        </template>
                        <span>{{ form.obuvehicletype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            OBU/CPC版本号
                        </template>
                        <span>{{ form.obuversion }}</span>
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
                            通行状态
                        </template>
                        <span>{{ form.passstate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次计费拟合结果标识
                        </template>
                        <span>{{ form.pathfitflag }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            应收金额
                        </template>
                        <span>{{ form.payfee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            应收金额组合
                        </template>
                        <span>{{ form.payfeegroup }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            PC-RSU接口协议版本号
                        </template>
                        <span>{{ form.pcrsuversion }}</span>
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
                        <span>{{ form.provincenumafter }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易前累计省份数量
                        </template>
                        <span>{{ form.provincenumbefore }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费模块计费模式
                        </template>
                        <span>{{ form.ratecompute }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费模块拟合点总数
                        </template>
                        <span>{{ form.ratefitcount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费模块和计费参数版本号
                        </template>
                        <span>{{ form.rateversion }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易读取的EF04加密摘要验证结果
                        </template>
                        <span>{{ form.readciphertextverify }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            接收时间
                        </template>
                        <span>{{ form.receivetime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易的服务类型
                        </template>
                        <span>{{ form.servicetype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架后台入库时间
                        </template>
                        <span>{{ form.stationdbtime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架后台处理时间
                        </template>
                        <span>{{ form.stationdealtime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架后台匹配时间
                        </template>
                        <span>{{ form.stationmatchtime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架后台去重时间
                        </template>
                        <span>{{ form.stationvalidtime }}</span>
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
                            收费单元编号组合
                        </template>
                        <span>{{ form.tollintervalid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费单元处理标识
                        </template>
                        <span>{{ form.tollintervalsign }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车货总重
                        </template>
                        <span>{{ form.totalweight }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费交易编号
                        </template>
                        <span>{{ form.tradeid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易读取的EF04加密摘要
                        </template>
                        <span>{{ form.tradereadciphertext }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            卡片复合交易结果
                        </template>
                        <span>{{ form.traderesult }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易类型
                        </template>
                        <span>{{ form.tradetype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            本次交易生成的EF04加密摘要
                        </template>
                        <span>{{ form.tradewriteciphertext }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            卡面扣费金额
                        </template>
                        <span>{{ form.transfee }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            IC卡交易序号
                        </template>
                        <span>{{ form.transno }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            计费交易时间
                        </template>
                        <span>{{ form.transtime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            交易类型标识
                        </template>
                        <span>{{ form.transtype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            去重状态
                        </template>
                        <span>{{ form.validstatus }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车种
                        </template>
                        <span>{{ form.vehicleclass }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车高
                        </template>
                        <span>{{ form.vehiclehight }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车长
                        </template>
                        <span>{{ form.vehiclelength }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌号
                        </template>
                        <span>{{ form.vehicleplate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌颜色
                        </template>
                        <span>{{ form.plateColorName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆座位数/载重
                        </template>
                        <span>{{ form.vehicleseat }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆状态标识
                        </template>
                        <span>{{ form.vehiclesign }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆类型
                        </template>
                        <span>{{ form.vehicletype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆用户类型
                        </template>
                        <span>{{ form.vehicleusertype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车宽
                        </template>
                        <span>{{ form.vehiclewidth }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            校验码
                        </template>
                        <span>{{ form.verifycode }}</span>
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
                                cpucardtypeList:[],
                                cpuvehicletypeList:[],
                                enlanetypeList:[],
                                feevehicletypeList:[],
                                gantrytypeList:[],
                                mediatypeList:[],
                                obuvehicletypeList:[],
                                servicetypeList:[],
                                tradetypeList:[],
                                transtypeList:[],
                                vehicletypeList:[],
                                vehicleusertypeList:[],
                datFromDisabled: false,
                form: {
                                bigId: null,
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
                                plateColorName: null,
                                vehicleseat: null,
                                vehiclesign: null,
                                vehicletype: null,
                                vehicleusertype: null,
                                vehiclewidth: null,
                                verifycode: null,
                                loadTime: null,
                                gradeLevel: null,
                },
                // 表单校验
                rules: {
                                bigId: [
                                { required: true, message: '主键不能为空', trigger: "blur" }
                            ],
                                algorithmidentifier: [
                                { required: true, message: '算法标识不能为空', trigger: "blur" }
                            ],
                                antennaid: [
                                { required: true, message: '天线ID编号(天线头编号)不能为空', trigger: "blur" }
                            ],
                                axlecount: [
                                { required: true, message: '车轴数不能为空', trigger: "blur" }
                            ],
                                balanceafter: [
                                { required: true, message: '交易后余额不能为空', trigger: "blur" }
                            ],
                                balancebefore: [
                                { required: true, message: '交易前余额不能为空', trigger: "blur" }
                            ],
                                cardfeesumafter: [
                                { required: true, message: '本次交易后卡片累计金额不能为空', trigger: "blur" }
                            ],
                                cardfeesumbefore: [
                                { required: true, message: '本次交易前卡片累计金额不能为空', trigger: "blur" }
                            ],
                                computerorder: [
                                { required: true, message: '控制器序号不能为空', trigger: "blur" }
                            ],
                                consumetime: [
                                { required: true, message: '交易耗时（单位：ms）不能为空', trigger: "blur" }
                            ],
                                cpucardid: [
                                { required: true, message: 'CPU卡编号不能为空', trigger: "blur" }
                            ],
                                cpucardtype: [
                                { required: true, message: 'CPU卡类型不能为空', trigger: "change" }
                            ],
                                cpuenddate: [
                                { required: true, message: 'CPU截止日期不能为空', trigger: "blur" }
                            ],
                                cpuissueid: [
                                { required: true, message: 'CPU卡片发行方标识不能为空', trigger: "blur" }
                            ],
                                cpunetid: [
                                { required: true, message: 'CPU卡片网络编号不能为空', trigger: "blur" }
                            ],
                                cpustartdate: [
                                { required: true, message: 'CPU起始日期不能为空', trigger: "blur" }
                            ],
                                cpuvehicleplate: [
                                { required: true, message: 'CPU 内车牌号码不能为空', trigger: "blur" }
                            ],
                                cpuvehicletype: [
                                { required: true, message: 'CPU内车型不能为空', trigger: "change" }
                            ],
                                cpuversion: [
                                { required: true, message: 'CPU用户卡版本号不能为空', trigger: "blur" }
                            ],
                                dealstatus: [
                                { required: true, message: '处理状态不能为空', trigger: "blur" }
                            ],
                                discountfee: [
                                { required: true, message: '优惠金额不能为空', trigger: "blur" }
                            ],
                                discountfeegroup: [
                                { required: true, message: '优惠金额组合不能为空', trigger: "blur" }
                            ],
                                enlanetype: [
                                { required: true, message: '入口车道类型不能为空', trigger: "change" }
                            ],
                                entime: [
                                { required: true, message: '进站时间不能为空', trigger: "blur" }
                            ],
                                entolllaneid: [
                                { required: true, message: '进站收费站车道号不能为空', trigger: "blur" }
                            ],
                                entollstationhex: [
                                { required: true, message: '进站收费站hex编码不能为空', trigger: "blur" }
                            ],
                                fee: [
                                { required: true, message: '费用不能为空', trigger: "blur" }
                            ],
                                feecalcresult: [
                                { required: true, message: '计费模块响应计费结果不能为空', trigger: "blur" }
                            ],
                                feecalcspecial: [
                                { required: true, message: '计费接口特情值不能为空', trigger: "blur" }
                            ],
                                feecalcspecials: [
                                { required: true, message: '计费特情值组合不能为空', trigger: "blur" }
                            ],
                                feegroup: [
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
                                feemileage: [
                                { required: true, message: '收费里程不能为空', trigger: "blur" }
                            ],
                                feeprovbeginhex: [
                                { required: true, message: '本省计费起点不能为空', trigger: "blur" }
                            ],
                                feespare1: [
                                { required: true, message: '计费协议保留字段1不能为空', trigger: "blur" }
                            ],
                                feespare2: [
                                { required: true, message: '计费协议保留字段2不能为空', trigger: "blur" }
                            ],
                                feevehicletype: [
                                { required: true, message: '计费车型不能为空', trigger: "change" }
                            ],
                                gantryhex: [
                                { required: true, message: '门架Hex值不能为空', trigger: "blur" }
                            ],
                                gantryhexopposite: [
                                { required: true, message: '对向门架Hex值不能为空', trigger: "blur" }
                            ],
                                gantryid: [
                                { required: true, message: '门架编码不能为空', trigger: "blur" }
                            ],
                                gantryordernum: [
                                { required: true, message: '门架顺序号不能为空', trigger: "blur" }
                            ],
                                gantrytype: [
                                { required: true, message: '门架类型不能为空', trigger: "change" }
                            ],
                                holidaystate: [
                                { required: true, message: '节假日状态不能为空', trigger: "blur" }
                            ],
                                hourbatchno: [
                                { required: true, message: '小时批次号不能为空', trigger: "blur" }
                            ],
                                keyversion: [
                                { required: true, message: '消费密钥版本号不能为空', trigger: "blur" }
                            ],
                                lastgantryhex: [
                                { required: true, message: '上一个门架的hex编号不能为空', trigger: "blur" }
                            ],
                                lastgantrytime: [
                                { required: true, message: '通过上一个门架的时间不能为空', trigger: "blur" }
                            ],
                                matchstatus: [
                                { required: true, message: '匹配状态不能为空', trigger: "blur" }
                            ],
                                mediatype: [
                                { required: true, message: '通行介质类型不能为空', trigger: "change" }
                            ],
                                nocardtimesafter: [
                                { required: true, message: '本次交易后累计无卡次数不能为空', trigger: "blur" }
                            ],
                                nocardtimesbefore: [
                                { required: true, message: '本次交易前累计无卡次数不能为空', trigger: "blur" }
                            ],
                                obuelectrical: [
                                { required: true, message: 'OBU/CPC卡电量百分比不能为空', trigger: "blur" }
                            ],
                                obuenddate: [
                                { required: true, message: 'OBU/CPC截止日期不能为空', trigger: "blur" }
                            ],
                                obufeesumafter: [
                                { required: true, message: '本次交易后标签累计实收金额不能为空', trigger: "blur" }
                            ],
                                obufeesumbefore: [
                                { required: true, message: '本次交易前标签累计实收金额不能为空', trigger: "blur" }
                            ],
                                obuinfotyperead: [
                                { required: true, message: '读取标签入口信息类型不能为空', trigger: "blur" }
                            ],
                                obuinfotypewrite: [
                                { required: true, message: '本次写入标签入口信息类型不能为空', trigger: "blur" }
                            ],
                                obuissueid: [
                                { required: true, message: 'OBU/CPC发行方标识不能为空', trigger: "blur" }
                            ],
                                obulastgantryhex: [
                                { required: true, message: 'OBU中上一个门架HEX不能为空', trigger: "blur" }
                            ],
                                obulastgantrytime: [
                                { required: true, message: 'OBU中通过上一个门架时间不能为空', trigger: "blur" }
                            ],
                                obumac: [
                                { required: true, message: 'OBU /CPC物理地址不能为空', trigger: "blur" }
                            ],
                                obumileageafter: [
                                { required: true, message: '本次交易后标签累计里程不能为空', trigger: "blur" }
                            ],
                                obumileagebefore: [
                                { required: true, message: '本次交易前标签累计里程不能为空', trigger: "blur" }
                            ],
                                obupassstate: [
                                { required: true, message: '标签入口状态不能为空', trigger: "blur" }
                            ],
                                obupayfeesumafter: [
                                { required: true, message: '本次交易后标签累计应收金额不能为空', trigger: "blur" }
                            ],
                                obupayfeesumbefore: [
                                { required: true, message: '本次交易前标签累计应收金额不能为空', trigger: "blur" }
                            ],
                                obuprovfeesumafter: [
                                { required: true, message: '本次交易后标签累计金额（省内）不能为空', trigger: "blur" }
                            ],
                                obuprovfeesumbefore: [
                                { required: true, message: '本次交易前标签累计金额 （省内）不能为空', trigger: "blur" }
                            ],
                                obuprovpayfeesumafter: [
                                { required: true, message: '本次交易后标签累计应收金额（省内）不能为空', trigger: "blur" }
                            ],
                                obuprovpayfeesumbefore: [
                                { required: true, message: '本次交易前标签累计应收金额（省内）不能为空', trigger: "blur" }
                            ],
                                obuprovtradesuccnumafter: [
                                { required: true, message: '省内本次交易后标签累计写入成功数量不能为空', trigger: "blur" }
                            ],
                                obuprovtradesuccnumbefore: [
                                { required: true, message: '省内本次交易前标签累计写入成功数量不能为空', trigger: "blur" }
                            ],
                                obusign: [
                                { required: true, message: 'OBU 单/双片标识不能为空', trigger: "blur" }
                            ],
                                obusn: [
                                { required: true, message: 'OBU/CPC序号编码不能为空', trigger: "blur" }
                            ],
                                obustartdate: [
                                { required: true, message: 'OBU/CPC起始日期不能为空', trigger: "blur" }
                            ],
                                obustate: [
                                { required: true, message: 'OBU/CPC状态不能为空', trigger: "blur" }
                            ],
                                obutotaltradesuccnumafter: [
                                { required: true, message: '本次交易后标签累计写入成功总量不能为空', trigger: "blur" }
                            ],
                                obutotaltradesuccnumbefore: [
                                { required: true, message: '本次交易前标签累计写入成功总量不能为空', trigger: "blur" }
                            ],
                                obutraderesult: [
                                { required: true, message: '标签写入结果不能为空', trigger: "blur" }
                            ],
                                obuvehicleplate: [
                                { required: true, message: 'obu车牌不能为空', trigger: "blur" }
                            ],
                                obuvehicletype: [
                                { required: true, message: 'obu车牌类型不能为空', trigger: "change" }
                            ],
                                obuversion: [
                                { required: true, message: 'OBU/CPC版本号不能为空', trigger: "blur" }
                            ],
                                params: [
                                { required: true, message: '参数不能为空', trigger: "blur" }
                            ],
                                passid: [
                                { required: true, message: '通行id不能为空', trigger: "blur" }
                            ],
                                passstate: [
                                { required: true, message: '通行状态不能为空', trigger: "blur" }
                            ],
                                pathfitflag: [
                                { required: true, message: '本次计费拟合结果标识不能为空', trigger: "blur" }
                            ],
                                payfee: [
                                { required: true, message: '应收金额不能为空', trigger: "blur" }
                            ],
                                payfeegroup: [
                                { required: true, message: '应收金额组合不能为空', trigger: "blur" }
                            ],
                                pcrsuversion: [
                                { required: true, message: 'PC-RSU接口协议版本号不能为空', trigger: "blur" }
                            ],
                                provminfee: [
                                { required: true, message: '本省累计通行金额参考不能为空', trigger: "blur" }
                            ],
                                provincenumafter: [
                                { required: true, message: '本次交易后累计省份数量不能为空', trigger: "blur" }
                            ],
                                provincenumbefore: [
                                { required: true, message: '本次交易前累计省份数量不能为空', trigger: "blur" }
                            ],
                                ratecompute: [
                                { required: true, message: '计费模块计费模式不能为空', trigger: "blur" }
                            ],
                                ratefitcount: [
                                { required: true, message: '计费模块拟合点总数不能为空', trigger: "blur" }
                            ],
                                rateversion: [
                                { required: true, message: '计费模块和计费参数版本号不能为空', trigger: "blur" }
                            ],
                                readciphertextverify: [
                                { required: true, message: '本次交易读取的EF04加密摘要验证结果不能为空', trigger: "blur" }
                            ],
                                receivetime: [
                                { required: true, message: '接收时间不能为空', trigger: "blur" }
                            ],
                                servicetype: [
                                { required: true, message: '交易的服务类型不能为空', trigger: "change" }
                            ],
                                stationdbtime: [
                                { required: true, message: '门架后台入库时间不能为空', trigger: "blur" }
                            ],
                                stationdealtime: [
                                { required: true, message: '门架后台处理时间不能为空', trigger: "blur" }
                            ],
                                stationmatchtime: [
                                { required: true, message: '门架后台匹配时间不能为空', trigger: "blur" }
                            ],
                                stationvalidtime: [
                                { required: true, message: '门架后台去重时间不能为空', trigger: "blur" }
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
                                tollintervalid: [
                                { required: true, message: '收费单元编号组合不能为空', trigger: "blur" }
                            ],
                                tollintervalsign: [
                                { required: true, message: '收费单元处理标识不能为空', trigger: "blur" }
                            ],
                                totalweight: [
                                { required: true, message: '车货总重不能为空', trigger: "blur" }
                            ],
                                tradeid: [
                                { required: true, message: '计费交易编号不能为空', trigger: "blur" }
                            ],
                                tradereadciphertext: [
                                { required: true, message: '本次交易读取的EF04加密摘要不能为空', trigger: "blur" }
                            ],
                                traderesult: [
                                { required: true, message: '卡片复合交易结果不能为空', trigger: "blur" }
                            ],
                                tradetype: [
                                { required: true, message: '交易类型不能为空', trigger: "change" }
                            ],
                                tradewriteciphertext: [
                                { required: true, message: '本次交易生成的EF04加密摘要不能为空', trigger: "blur" }
                            ],
                                transfee: [
                                { required: true, message: '卡面扣费金额不能为空', trigger: "blur" }
                            ],
                                transno: [
                                { required: true, message: 'IC卡交易序号不能为空', trigger: "blur" }
                            ],
                                transtime: [
                                { required: true, message: '计费交易时间不能为空', trigger: "blur" }
                            ],
                                transtype: [
                                { required: true, message: '交易类型标识不能为空', trigger: "change" }
                            ],
                                validstatus: [
                                { required: true, message: '去重状态不能为空', trigger: "blur" }
                            ],
                                vehicleclass: [
                                { required: true, message: '车种不能为空', trigger: "blur" }
                            ],
                                vehiclehight: [
                                { required: true, message: '车高不能为空', trigger: "blur" }
                            ],
                                vehiclelength: [
                                { required: true, message: '车长不能为空', trigger: "blur" }
                            ],
                                vehicleplate: [
                                { required: true, message: '车牌号+类型不能为空', trigger: "blur" }
                            ],
                                vehicleseat: [
                                { required: true, message: '车辆座位数/载重不能为空', trigger: "blur" }
                            ],
                                vehiclesign: [
                                { required: true, message: '车辆状态标识不能为空', trigger: "blur" }
                            ],
                                vehicletype: [
                                { required: true, message: '车辆类型不能为空', trigger: "change" }
                            ],
                                vehicleusertype: [
                                { required: true, message: '车辆用户类型不能为空', trigger: "change" }
                            ],
                                vehiclewidth: [
                                { required: true, message: '车宽不能为空', trigger: "blur" }
                            ],
                                verifycode: [
                                { required: true, message: '校验码不能为空', trigger: "blur" }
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
