<template>
    <svg :class="svgClass" aria-hidden="true" @click="onPress">
        <use :xlink:href="iconName" :fill="color" />
    </svg>
</template>

<script lang="ts" setup name="SvgIcon">
import { computed } from 'vue'
const props =  withDefaults(defineProps<{
    iconClass?: string
    className: string
    color: string
}>(), {
    color: '',
    className: '',
    iconClass: ''
});

const emit = defineEmits<{
    (e: 'click'): void;
  }>();

const onPress = () => {
    emit('click')
}

const iconName = computed(() => `#icon-${props.iconClass}`);
const svgClass = computed(() => `svg-icon ${props.className}`);
</script>


<style scope lang="scss">
.sub-el-icon,
.nav-icon {
    display: inline-block;
    font-size: 15px;
    margin-right: 12px;
    position: relative;
}

.svg-icon {
    width: 1em;
    height: 1em;
    position: relative;
    fill: currentColor;
    vertical-align: -2px;
}
</style>