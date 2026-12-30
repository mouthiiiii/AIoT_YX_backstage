<script setup>
import SVGCross from "../../assets/SVGCross.vue"

const emit = defineEmits(["closeModal"])

function closeModal () {
    emit("closeModal")
}

</script>
<template>
    <div class="check-alert">
        <div class="toolbar">
            <button type="button" @click="closeModal">
                <SVGCross :color="'#FFFFFF'" />
            </button>
        </div>
        <div class="content">
            <slot name="content" />
        </div>
        <div class="footer">
            <slot name="footer" />
        </div>
    </div>
</template>
<style lang="scss" scoped>
.check-alert {
    position: absolute;
    z-index: 9999;
    top: calc(50% - 83px);
    left: calc(50% - 200px);

    width: 400px;
    height: 166px;
    border-radius: 10px;
    background-color: #FFFFFF;
    box-shadow: 0px 0px 5px 3px #0000000D;
    
    .toolbar {
        width: 100%;
        height: 30px;
        border-radius: 10px 10px 0 0;
        background: linear-gradient(to right, #B5DBE0 0%, #70AEB5 100%);
        display: flex;
        padding-right: 15px;
        padding-left: 15px;
        justify-content: end;
        align-items: center;
    }
    .content {
        width: 100%;
        height: 80px;
        padding: 20px;
        display: flex;
        font-size: 18px;
        color: #575757;
    }
    .footer {
        display: flex;
        justify-content: end;
        margin-right: 20px;
        margin-left: 20px;
        button {
            border-radius: 5px;
        }
    }
}
</style>