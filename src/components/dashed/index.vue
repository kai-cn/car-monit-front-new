
<script>
export default {
  data() {
    return {};
  },
  props: {
    // 每个虚线段之间的距离
    spaceing: {
      type: String,
      default: '8px',
    },
    // 颜色
    color: {
      type: String,
      default: "#ccc",
    },
    // 方向
    direction: {
      type: String,
      default: "row", // row or col
    },
  },
  functional: true,
  render: (h, ctx) => {
    let className = "";
    document
      .getElementsByTagName("body")[0]
      .style.setProperty("--dashedColor", ctx.props.color);
    document
      .getElementsByTagName("body")[0]
      .style.setProperty("--dashedSpaceing", ctx.props.spaceing);
    if (ctx.props.direction === "row") {
      className = "row-dashed";
    } else {
      className = "col-dashed";
    }
    return h(
      "div",
      {
        class: className,
      },
      ctx.slots().default
    );
  },
};
</script>

<style lang="scss">
:root {
  --dashedColor: "#ccc";
  --dashedSpaceing: 8;
}
.row-dashed {
  width: 100%;
  height: 1px;
  background-image: linear-gradient(
    to right,
    var(--dashedColor) 0%,
    var(--dashedColor) 50%,
    transparent 50%
  );
  background-repeat: repeat-x;
  background-size: var(--dashedSpaceing) 1px;
}
.col-dashed {
  width: 1px;
  height: 100%;
  background-image: linear-gradient(
    to top,
    var(--dashedColor) 0%,
    var(--dashedColor) 50%,
    transparent 50%
  );
  background-repeat: repeat-y;
  background-size: 1px var(--dashedSpaceing);
}
</style>