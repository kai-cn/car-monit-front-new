export const dialogLoading = {
    data() {
        return {
            subLoading: null
        }
    },
    methods: {
        /**
         * 指定元素id打开过渡动画
         * 如果存在实例返回false
         * 否则返回true
         * @param { string } ElementId 元素id
         * @returns {boolean}
         */
        openDialogLoading(ElementId) {
            if (this.subLoading) {
                return false
            }
            this.subLoading = this.$loading({
                lock: true,
                text: 'Loading',
                spinner: 'el-icon-loading',
                target: document.getElementById(ElementId),
                background: 'rgba(255, 255, 255, 0.5)'
            });
            return true
        },
        closeDialogLoading() {
            this.subLoading.close()
            this.subLoading = null
        }
    }
};