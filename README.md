## 开发

```bash
#修改为开发环境
根路径下.env.staging文件: NODE_ENV = development

# 克隆项目
git clone http://120.79.70.155:10080/15970408423/dzcgpt-front.git

# 进入项目目录
cd dzcgpt-front

# 安装依赖
npm install

# 建议不要直接使用 cnpm 安装依赖，会有各种诡异的 bug。可以通过如下操作解决 npm 下载速度慢的问题
npm install --registry=https://registry.npmmirror.com/

# 启动服务
npm run dev
```

浏览器访问 http://localhost:80

## 发布

```bash
#修改为开发环境
根路径下.env.staging文件: NODE_ENV = production

# 构建测试环境
npm run build:stage

# 构建生产环境
npm run build:prod

## flex 布局可以直接使用下面的 class
```
.flex-box {
  display: flex;
}

.flex-col {
  display: flex;
  flex-direction: column;
}

.flex-row {
  display: flex;
  flex-direction: row;
}

.flex-items-center {
  display: flex;
  align-items: center;
}

.flex-between {
  display: flex;
  justify-content: space-between;
}
.flex-jusify-center{
  display: flex;
  justify-content: center;
}

.flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.flex-align {
  display: flex;
  align-items: center;
}

.flex-around {
  display: flex;
  justify-content: space-around;
}
```

## 前端表格+搜索栏样式参考
```
<div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form">
      <RowLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="申请人" prop="applyName">
            <el-input v-model="queryParams.applyName" placeholder="请输入申请人" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="业务名称" prop="msgTitle">
            <el-input v-model="queryParams.msgTitle" placeholder="请输入任务名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout noFlexJustifyCenter>
          <div class="search flex-items-center">
            <el-button type="primary" icon="el-icon-search" size="mini" @click="getList">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </div>
        </ColLayout>
      </RowLayout>
    </el-form>

```
## isDefaultSearchLayout
使用了自定义的媒体查询 没啥特殊需求用这个就好
## noFlexJustifyCenter
默认了居中 但按钮不需要居中的话加这个属性就好

## RowLayout ColLayout
自定义组件（请自行引入）类似 el-row el-col
### 表单样式参考

```
 <div class="Pop-ups-form">
    <el-tabs value="one"> <el-tab-pane label="基础信息" name="one"></el-tab-pane> </el-tabs>
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="140px" id="form" :label-position="labelPosition">
      <div class="Pop-ups-form-data">
        <RowLayout>
          <ColLayout :span="8">
            <el-form-item label="上行合同编号：" prop="contractCode" v-if="sxhtShow">
              <span v-if="flag=='view'">{{form.contractCode}}</span>
              <el-input v-else :disabled="datFromDisabled" v-model="form.contractCode" placeholder="请输入上行合同编号" />
            </el-form-item>
          </ColLayout>
          <ColLayout :span="8">
            <el-form-item label="上行合同名称：" prop="contractName" v-if="sxhtShow">
              <span v-if="flag=='view'">{{form.contractName}}</span>
              <el-input v-else :disabled="datFromDisabled" v-model="form.contractName" placeholder="请输入上行合同名称" />
            </el-form-item>
          </ColLayout>
          <ColLayout :span="8">
            <el-form-item label="计划编号：" prop="palnCode">
              <span v-if="flag=='view'">{{form.palnCode}}</span>
              <el-input v-else :disabled="datFromDisabled" readOnly v-model="form.palnCode" placeholder="请输入计划编号" />
            </el-form-item>
          </ColLayout>
        </RowLayout>
        <RowLayout>
          <ColLayout :span="8">
            <el-form-item label="计划类别：" prop="planType">
              <span v-if="flag=='view'">{{ getTableDic(planTypeOptions,form.planType) }}</span>
              <el-select v-else v-model="form.planType" placeholder="请选择" style="width:100%;" @change="selectPlanTypeChange">
                <el-option v-for="(item,index) in planTypeOptions" :key="index" :label="item.dictLabel" :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
          </ColLayout>
          <ColLayout :span="16"></ColLayout>
        </RowLayout>
      </div>
    </el-form>
  </div>
```

