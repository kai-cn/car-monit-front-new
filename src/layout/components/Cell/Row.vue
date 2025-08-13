
<script>
export default {
  functional: true,
  render: (h, ctx) => {
    let className = 'cell-row-box'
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
$borderColor: #dfebff;
$pClass: cell-row-box;
.app-form{
  background-color: #FAFBFF;
  margin-bottom: 13px;
  margin-top: 5px;
  .#{$pClass}{
    div.search-div[class*="media-"]{
      height: 43px;
    }
  }
}
.#{$pClass} {
  display: flex;
  flex-wrap: wrap;

  & > div[class*="span-w-"] {
    border: 1px solid $borderColor;
    border-left-color: transparent;
    &:first-child {
      border-left-color: $borderColor;
    }
  }
  & + .#{$pClass} {
    & > div[class*="span-w-"] {
      border: 1px solid $borderColor;
      border-left-color: transparent;
      border-top-color: transparent;
      &:first-child {
        border-left-color: $borderColor;
      }
    }
  }
}
</style>