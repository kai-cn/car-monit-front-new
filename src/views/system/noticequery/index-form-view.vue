  <template>
  <div>
    <!-- 添加或修改公告对话框 -->
    <el-dialog title="查看公告" :visible.sync="open" width="1000px" append-to-body>
      <el-form @submit.native.prevent ref="form" :model="form" label-width="140px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="公告标题：">
              {{form.noticeTitle}}
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="内容：">
              <div v-html="form.noticeContent" class="textareadiv ql-editor">
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>

  </div>

</template>
  
<script>
import Editor from '@/components/Editor';
import { getNotice } from "@/api/system/notice";


export default {
  name: "Notice-dialog",
  components: {
    Editor
  },
  data() {
    return {
      // 选中数组
      ids: [],
      // 是否显示弹出层
      open: false,
      // 表单参数
      form: {},
    };
  },
  methods: {
    init(row) {
      this.open = true;

      this.getData(row)
    },

    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    getData(row) {
      const noticeId = row.noticeId || this.ids
      getNotice(noticeId).then(response => {
        this.form = response.data;
      });
    }

  }
};
</script>
<style scoped>
.textareadiv {
  width: 100%;
  min-height: 300px;
  border: 1px solid #dfe4ed;
  border-radius: 4px;
}
</style>
  