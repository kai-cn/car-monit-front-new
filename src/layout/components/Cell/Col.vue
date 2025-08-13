

<script>
function rStr(n, s) {
  return `media-${n}-${s} `;
}
export default {
  functional: true,
  props: {
    // 搜索栏快速布局 开启后直接套用这个值 :w1360="12" :w1366="12" :w1440="8" :w1600="8" :w1680="6" :w1920="6"
    isDefaultSearchLayout: {
      type: Boolean,
      default: false,
    },
    span: {
      type: Number,
      default: 0,
    },
    w1360: {
      type: Number,
      default: 0,
    },
    w1440: {
      type: Number,
      default: 0,
    },
    w1600: {
      type: Number,
      default: 0,
    },
    w1680: {
      type: Number,
      default: 0,
    },
    w1920: {
      type: Number,
      default: 0,
    },
    topBorder: {
      type: Boolean,
      default: false,
    },
    leftBorder: {
      type: Boolean,
      default: false,
    },
    bottomBorder: {
      type: Boolean,
      default: false,
    },
    rightBorder: {
      type: Boolean,
      default: false,
    },
    // 特殊情况不需要居中 加一个这个属性
    noFlexJustifyCenter: {
      type: Boolean,
      default: false,
    },
    // 留一个口子 万一以后有特殊需求呢？
    tag: {
      type: String,
      default: "div",
    },
  },
  render: (h, ctx) => {
    let className = ""; // 根据上面两个数组的长度动态计算class名
    let p = ctx.props;

    if (p.isDefaultSearchLayout) {
      p.noFlexJustifyCenter ? "" : (className = `search-div flex-jusify-center `);
      // :w1360="12" :w1366="12" :w1440="8" :w1600="8" :w1680="6" :w1920="6"
      className += `search-div ${rStr(800, 12)} ${rStr(1360, 12)} ${rStr(1440, 8)} ${rStr(
        1600,
        8
      )} ${rStr(1680, 6)} ${rStr(1920, 6)}`;
    } else {
      if (p.span && p.span < 25) {
        className += `form-div span-w-${p.span} `;
      } else {
        let c = 0;
        if (p.w1360) {
          className += rStr(1360, p.w1360);
          c++;
        }
        if (p.w1440) {
          className += rStr(1440, p.w1440);
          c++;
        }
        if (p.w1600) {
          className += rStr(1600, p.w1600);
          c++;
        }
        if (p.w1680) {
          className += rStr(1680, p.w1680);
          c++;
        }
        if (p.w1920) {
          className += rStr(1920, p.w1920);
          c++;
        }
        //如果为c==0 说明没有传任何值 默认占24格
        if (c === 0) {
          className = "form-div span-w-24";
        } else {
          className += rStr(800, 12);
          p.noFlexJustifyCenter ? "" : (className += `flex-jusify-center search-div`);
        }
      }
    }

    p.topBorder ? (className += `topBorder `) : "";
    p.leftBorder ? (className += `leftBorder `) : "";
    p.rightBorder ? (className += `rightBorder `) : "";
    p.bottomBorder ? (className += `bottomBorder `) : "";

    return h(
      ctx.props.tag,
      {
        class: className,
      },
      ctx.slots().default
    );
  },
};
</script>
<style lang="scss">
$borderColor: #dfebff;
.cell-row-box {
  div[class*="span-w-"] {
    $i: 0;
    $c: top left bottom right;
    @while $i < length($c) {
      &.#{nth($c,$i+1)}Border {
        border-#{nth($c,$i+1)}-color: $borderColor;
      }
      $i: $i + 1;
    }
  }

  .search {
    margin-left: 36px;
    height: 100%;
  }
}
</style>