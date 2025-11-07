<template>
  <div class="login">
    <div class="layoutRight fr flex-center">
      <main>
        <div class="login-form">
          <header class="login-header">
            <!-- <img src="@/assets/images/logo/logo-b.png" style="margin-right:20px;"> -->
            <span class="login-title">吉安东管理中心重点车辆监测平台</span>
          </header>
          <el-form @submit.native.prevent ref="loginForm" :model="loginForm" :rules="loginRules" class="pwd-form">

            <el-form-item prop="username">
              <el-input size="small" v-model="loginForm.username" type="text" auto-complete="off" prefix-icon="el-icon-user" placeholder="账号">

              </el-input>
            </el-form-item>
            <el-form-item prop="password">
              <el-input size="small" v-model="loginForm.password" type="password" auto-complete="off" placeholder="密码" prefix-icon="el-icon-lock" @keyup.enter.native="handleLogin" show-password>
              </el-input>
            </el-form-item>

            <div class="yzm-box flex-box">
              <div class="login-box-right-yzm-input">
                <el-input size="small" placeholder="验证码" v-model="loginForm.code" style="width:10.45833vw;" @keyup.native.enter="handleLogin">
                  <div slot="prefix" class="el-input__icon input-icon yzm-icon"></div>
                </el-input>
              </div>
              <div class="login-box-left-yzm-box">
                <img :src="codeUrl" @click="getCode" class="yzm" />
                <i class="el-icon-refresh-right" :style="{codeLoading}" @click="getCode"></i>
              </div>
            </div>

            <div class="remember-pwd-box">
              <el-checkbox v-model="loginForm.rememberMe">记住密码</el-checkbox>
            </div>
            <el-form-item>
              <el-button :loading="loading" style="width:100%;background:linear-gradient(90deg, #01A2A8 1%, #1981A7 100%);height:2.70833vw;box-shadow: 0px 4px 10px 0px rgba(27,167,159,0.3);"
                @click.native.prevent="handleLogin">
                <span v-if="!loading" class="login-btn-text">登 录</span>
                <span v-else class="login-btn-text">登 录 中...</span>
              </el-button>
            </el-form-item>
            <div class="app-dowload-view" @click="handleDowload" v-loading="downloadLoading">
              <img src="../../assets/appdownload.png" class="app-img" />
              <span class="text">APP下载</span>
            </div>
          </el-form>
          <!-- <div class="app-download-view">
            <div class="qr-code"></div>
            <span class="text">扫码下载APP</span>
          </div> -->
        </div>
      </main>
    </div>
  </div>
</template>
<script>

import Cookies from "js-cookie";
import { encrypt, decrypt } from '@/utils/jsencrypt'
import { getCodeImg, getSignData } from '@/api/login'
import { handleDownUrl } from "@/utils/ruoyi";
export default {
  name: "Login",
  data() {
    return {
      cookiePassword: "",
      codeLoading: false,
      codeUrl: '',
      isRememberPWd: true,
      loginForm: {
        username: "",
        password: "",
        password2: "",
        rememberMe: false,
        code: "",
        uuid: "",
      },
      downloadLoading: false,
      dataForm: {

      },
      loginRules: {
        username: [
          { required: true, trigger: "blur", message: "用户名不能为空" }
        ],
        password: [
          { required: true, trigger: "blur", message: "密码不能为空" }
        ],
        code: [{ required: true, trigger: "change", message: "验证码不能为空" }]
      },
      loading: false,
      redirect: undefined,
      strRandom: '',
      strServerCert: '',
      strSignedData: '',
    };
  },
  watch: {
    $route: {
      handler: function (route) {
        this.redirect = route.query && route.query.redirect;
      },
      immediate: true
    }
  },
  created() {
    this.getCode()
    this.getCookie();

  },
  mounted() {

  },
  methods: {
    handleDowload() {
      if (this.downloadLoading) {
        this.$message.warning('APP正在下载中...')
        return
      }
      this.downloadLoading = true
      handleDownUrl(process.env.VUE_APP_URL, '车辆监控APP.zip').finally(() => {
        this.downloadLoading = false
      })
    },
    getCode() {
      this.codeLoading = true
      getCodeImg().then(res => {
        this.codeUrl = "data:image/gif;base64," + res.img;
        this.loginForm.uuid = res.uuid;
      }).catch(err => {

      }).finally(() => {
        this.codeLoading = false
      })
    },

    getCookie() {
      const username = Cookies.get("username");
      const password = Cookies.get("password");
      const rememberMe = Cookies.get('rememberMe')
      this.loginForm = {
        username: username === undefined ? this.loginForm.username : username,
        password: password === undefined ? this.loginForm.password : decrypt(password),
        rememberMe: rememberMe === undefined ? false : Boolean(rememberMe)
      };
    },
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          if (this.loginForm.code) {
            this.loading = true;
            this.cookiesFn()
            this.loginApi()
          } else {
            this.msgError('验证码不能为空')
          }
        }
      });
    },
    cookiesFn() {
      if (this.loginForm.rememberMe) {
        Cookies.set("username", this.loginForm.username, { expires: 30 });
        Cookies.set("password", encrypt(this.loginForm.password), { expires: 30 });
        Cookies.set('rememberMe', this.loginForm.rememberMe, { expires: 30 });
      } else {
        Cookies.remove("username");
        Cookies.remove("password");
        Cookies.remove('rememberMe');
      }
    },
    loginApi() {
      this.$store.dispatch("Login", this.loginForm).then(() => {
        // 跳转到首页
        this.$router.push({ path: this.redirect || "/" }).catch(() => { });
      }).catch(() => {
        this.loginForm.code = ''
        this.getCode();
      }).finally(() => {
        this.loading = false
      })
    },


  }
};


</script>

<style lang="scss" scoped>
@import '~@/assets/styles/variables.scss';
.login {
  $baseColor: $menuActiveBg;
  height: 100vh;
  background: url(~@/assets/logo/logo_bj.png) no-repeat;
  background-size: cover;
  background-position: center;
  position: relative;

  .login-title {
    font-family: Source Han Serif CN;
    font-weight: 800;
    font-size: 40px;
    color: #01a2a8;
  }

  main {
    width: 100%;
    height: 100vh;
    .login-header {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 345px;
      font-weight: bold;
      color: $baseColor;
      font-size: 40px;
      text-align: center;
      line-height: 60px;
      margin-bottom: 40px;
      img {
        width: 2.5vw;
        height: auto;
      }
    }

    .login-form {
      background: #ffffff;
      border-radius: 4px;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      // position: absolute;
      // top: calc(10vw + 5vh + 20px);
      // right: 9.378vw;
      // padding-bottom: 1.85vh;

      //密码登录
      .pwd-form {
        padding: 0 90px 4.1vw;

        ::v-deep .el-input__prefix {
          position: absolute;
          height: 3.125vw;
          left: 1.5625vw;
          top: 0;
          text-align: center;
          color: #999999;
          -webkit-transition: all 0.3s;
          transition: all 0.3s;
          line-height: 3.125vw;
          font-size: 1.25vw;

          .el-input__icon {
            line-height: inherit;
          }
        }

        .login-tip {
          font-size: 13px;
          text-align: center;
          color: #bfbfbf;
        }

        .yzm-box {
          .login-box-left-yzm-box {
            display: inline-flex;
            align-items: center;

            .yzm {
              width: 10.2vw;
              height: 3.125vw;
              display: inline-block;
              cursor: pointer;

              & + i {
                display: inline-flex;
                width: 3.125vw;
                height: 3.125vw;
                border: 1px solid #dedede;
                font-size: 1.14583vw;
                justify-content: center;
                align-items: center;
                cursor: pointer;
              }
            }
          }

          .login-box-right-yzm-input {
            overflow: hidden;
            flex: 1;
            height: 3.125vw;

            .yzm-icon {
              background: url(~@/assets/images/login/yzm.png) no-repeat;
              width: 25px;
              height: 100%;
              background-size: 0.9375vw 1.852vh;
              background-position: center;
              margin-left: 0.104167vw;
            }
          }
        }

        .login-btn-text {
          font-size: 1.1458vw;
          line-height: inherit;
          color: #fff;
        }
      }
    }

    .remember-pwd-box {
      padding: 2.037vh 0 5vh 0;

      ::v-deep .el-checkbox__inner {
        width: 1.145833vw;
        height: 1.145833vw;
      }

      ::v-deep .el-checkbox__label {
        font-size: 0.833vw;
        color: #333;
      }

      ::v-deep .el-checkbox__input .el-checkbox__inner::after {
        transform: none;
        width: 0;
        height: 0;
        border: none;
        top: 0;
        left: 0;
      }

      ::v-deep .el-checkbox__input.is-checked .el-checkbox__inner::after {
        width: 1.145833vw;
        height: 1.145833vw;
        background: url(~@/assets/images/login/isRememberMe.png) center /
          0.8333vw 0.677083vw no-repeat;
      }
    }
  }

  .el-form {
    .el-input {
      height: 3.125vw;
      line-height: 3.125vw;

      ::v-deep .el-input__inner {
        border: 1px solid #dddddd;
        font-size: 0.833vw;
        height: 100%;

        &::placeholder {
          font-size: 0.729167vw;
          color: #999999;
        }
      }
    }

    ::v-deep .el-form-item {
      // width: 20.8333vw;
      margin-bottom: 2.778vh;

      .el-form-item__content {
        line-height: 3.125vw !important;

        .el-input__icon {
          line-height: 3.125vw;
        }
      }
    }

    // .login-box-right-yzm-input ::v-deep .el-input__inner{
    //     padding: 0 !important;
    //   }
  }
}

::v-deep .el-input--prefix .el-input__inner {
  padding-left: 4vw;
  height: 100%;
}

.login {
  .layoutRight {
    height: 100%;
    width: 32%;
  }
}

.app-download-view {
  display: flex;
  flex-direction: column;
  .qr-code {
    width: 100px;
    height: 100px;
    background: #ffffff;
    border-radius: 2px;
    border: 1px solid #dddddd;
  }
  .text {
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 16px;
    color: #333333;
    line-height: 27px;
    margin-top: 10px;
  }
}

.app-dowload-view {
  cursor: pointer;
  height: 3.125vw;
  background: #ffffff;
  border-radius: 2px;
  border: 1px solid #01a2a8;
  display: flex;
  align-items: center;
  justify-content: center;
  .app-img {
    width: 1.05vw;
    height: 1.25vw;
  }
  .text {
    font-family: PingFang SC;
    font-weight: 500;
    font-size: 1.25vw;
    color: #01a2a8;
    margin-left: 15px;
  }
}
</style>