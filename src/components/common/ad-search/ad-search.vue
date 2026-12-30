<template>
  <!-- 搜索框：输入关键字，支持清除、右侧取消，以及 v-model 同步 -->
  <view
    class="u-search"
    :style="[{
      margin: margin,
    }, commonUtils.addStyle(customStyle)]"
    @tap="clickHandler"
  >
    <!-- 输入区域：左侧标签/图标、输入框、聚焦且有内容时的清除按钮 -->
    <view
      class="u-search__content"
      :style="{
        backgroundColor: bgColor,
        borderRadius: shape == 'round' ? '100px' : '4px',
        borderColor: borderColor,
      }"
    >
      <!-- 左侧标签：label 插槽优先，否则展示 label 文本 -->
      <template v-if="$slots.label || label !== null">
        <slot name="label">
          <text class="u-search__content__label">{{ label }}</text>
        </slot>
      </template>
      <!-- 搜索图标 -->
      <view class="u-search__content__icon">
        <uni-icons
          :type="searchIcon"
          :size="searchIconSize"
          :color="searchIconColor ? searchIconColor : color"
          @tap="clickIcon"
        ></uni-icons>
      </view>
      <!-- 关键字输入：确认键触发 search -->
      <input
        confirm-type="search"
        :value="keyword"
        :disabled="disabled"
        :focus="focus"
        :maxlength="maxlength"
        placeholder-class="u-search__content__input--placeholder"
        :placeholder="placeholder"
        :placeholder-style="`color: ${placeholderColor}`"
        class="u-search__content__input"
        @blur="blur"
        type="text"
        @confirm="search"
        :style="[{
          textAlign: inputAlign,
          color: color,
          backgroundColor: bgColor,
          height: commonUtils.addUnit(height)
        }, inputStyle]"
        @input="inputChange"
        @focus="getFocus"
      />
      <!-- 清除按钮：有内容、允许清除且输入框聚焦时展示 -->
      <view
        v-if="keyword && clearabled && focused"
        class="u-search__content__icon u-search__content__close"
        @tap="clear"
      >
        <uni-icons
          type="closeempty"
          size="11"
        ></uni-icons>
      </view>
    </view>
    <!-- 右侧取消：showAction 开启后展示，animation 时仅聚焦出现 -->
    <text
      :style="[actionStyle]"
      class="u-search__action"
      :class="[(showActionBtn || show) && 'u-search__action--active']"
      @tap.stop.prevent="custom"
    >{{ actionText }}</text>
  </view>
</template>

<script setup lang="ts">
/**
 * 搜索输入框。
 * 对外：v-model（value/input）、placeholder、showAction、clearabled 等；事件 search、change、clear、custom、focus、blur。
 * 当前城市选择页用于过滤城市名称。
 */
import { computed, nextTick, ref, watch } from 'vue';
import commonUtils from '@/utils/modules/commonUtils';

// ====== Props / Emits ======

const props: any = defineProps({
  // 每个组件都有的父组件传递的样式，可以为字符串或者对象形式
  customStyle: {
    type: [Object, String],
    default: () => ({})
  },
  customClass: {
    type: String,
    default: ''
  },
  // 跳转的页面路径
  url: {
    type: String,
    default: ''
  },
  // 页面跳转的类型
  linkType: {
    type: String,
    default: 'navigateTo'
  },
  // 搜索框形状，round-圆形，square-方形
  shape: {
    type: String,
    default: 'round'
  },
  // 搜索框背景色，默认值#f2f2f2
  bgColor: {
    type: String,
    default: '#f2f2f2'
  },
  // 占位提示文字
  placeholder: {
    type: String,
    default: '请输入关键字'
  },
  // 是否启用清除控件
  clearabled: {
    type: Boolean,
    default: true
  },
  // 是否自动聚焦
  focus: {
    type: Boolean,
    default: false
  },
  // 是否在搜索框右侧显示取消按钮
  showAction: {
    type: Boolean,
    default: true
  },
  // 右边控件的样式
  actionStyle: {
    type: Object,
    default: () => {
      return {};
    }
  },
  // 取消按钮文字
  actionText: {
    type: String,
    default: '取消'
  },
  // 输入框内容对齐方式，可选值为 left|center|right
  inputAlign: {
    type: String,
    default: 'left'
  },
  // input输入框的样式，可以定义文字颜色，大小等，对象形式
  inputStyle: {
    type: Object,
    default: () => {
      return {};
    }
  },
  // 是否启用输入框
  disabled: {
    type: Boolean,
    default: false
  },
  // 边框颜色
  borderColor: {
    type: String,
    default: 'transparent'
  },
  // 搜索图标的颜色，默认同输入框字体颜色
  searchIconColor: {
    type: String,
    default: '#909399'
  },
  // 输入框字体颜色
  color: {
    type: String,
    default: '#606266'
  },
  // placeholder的颜色
  placeholderColor: {
    type: String,
    default: '#909399'
  },
  // 左边输入框的图标，可以为uView图标名称或图片路径
  searchIcon: {
    type: String,
    default: 'search'
  },
  searchIconSize: {
    type: [Number, String],
    default: 22
  },
  // 组件与其他上下左右元素之间的距离，带单位的字符串形式，如"30px"、"30px 20px"等写法
  margin: {
    type: String,
    default: '0'
  },
  // 开启showAction时，是否在input获取焦点时才显示
  animation: {
    type: Boolean,
    default: false
  },
  // 输入框的初始化内容
  value: {
    type: String,
    default: ''
  },
  // 输入框最大能输入的长度，-1为不限制长度(来自uniapp文档)
  maxlength: {
    type: [String, Number],
    default: -1
  },
  // 搜索框高度，单位px
  height: {
    type: [String, Number],
    default: 64
  },
  // 搜索框左侧文本
  label: {
    type: [String, Number],
    default: ''
  }
});

// ====== 状态 ======

// 当前输入关键字，与外部 v-model 同步
const keyword = ref('');
// 右侧取消按钮是否因聚焦动画而展开
const show = ref(false);
// 输入框是否聚焦，控制清除按钮显隐
const focused = ref(props.focus);
const blur = ref();
const search = ref();
const inputChange = ref();
const getFocus = ref();

// 是否直接展示右侧取消：开启动画时改由聚焦后再显示
const showActionBtn = computed(() => {
  return !props.animation && props.showAction;
});
const emits = defineEmits(['search', 'custom', 'focus', 'blur', 'click', 'clickIcon', 'clear', 'input', 'change']);

// ====== 生命周期 / 监听 ======

watch(() => keyword.value,
  (nVal: any) => {
    // 双向绑定值，让v-model绑定的值双向变化
    emits('input', nVal);
    // 触发change事件，事件效果和v-model双向绑定的效果一样，让用户多一个选择
    emits('change', nVal);
  });

watch(() => props.value,
  (nVal: any) => {
    keyword.value = nVal;
  }, {
    immediate: true
  });

// ====== 事件处理 ======

inputChange.value = (e: any) => {
  keyword.value = e.detail.value;
};
const clear = () => {
  keyword.value = '';
  // 延后发出事件，避免在父组件监听clear事件时，value为更新前的值(不为空)
  nextTick(() => {
    emits('clear');
  });
};

search.value = (e: any) => {
  emits('search', e.detail.value);
  try {
    // 收起键盘
    uni.hideKeyboard();
  } catch (e) {}
};
const custom = () => {
  emits('custom', keyword.value);
  try {
    // 收起键盘
    uni.hideKeyboard();
  } catch (e) {}
};
getFocus.value = () => {
  focused.value = true;
  // 开启右侧搜索按钮展开的动画效果
  if (props.animation && props.showAction) show.value = true;
  emits('focus', keyword.value);
};
blur.value = () => {
  // 最开始使用的是监听图标@touchstart事件，自从hx2.8.4后，此方法在微信小程序出错
  // 这里改为监听点击事件，手点击清除图标时，同时也发生了@blur事件，导致图标消失而无法点击，这里做一个延时
  setTimeout(() => {
    focused.value = false;
  }, 100);
  show.value = false;
  emits('blur', keyword.value);
};
const clickHandler = () => {
  if (props.disabled) emits('click');
};
const clickIcon = () => {
  emits('clickIcon');
};

</script>

<style scoped lang="scss">
@mixin flex($direction: row) {
  /* #ifndef APP-NVUE */
  display: flex;
  /* #endif */
  flex-direction: $direction;
}
/* #ifndef APP-NVUE */
// 由于uView是基于nvue环境进行开发的，此环境中普通元素默认为flex-direction: column;
// 所以在非nvue中，需要对元素进行重置为flex-direction: column; 否则可能会表现异常
view, scroll-view, swiper-item {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  flex-grow: 0;
  flex-basis: auto;
  align-items: stretch;
  align-content: flex-start;
}
/* #endif */
$u-search-content-padding: 0 10px !default;
$u-search-label-color: #303133 !default;
$u-search-label-font-size: 14px !default;
$u-search-label-margin: 0 4px !default;
$u-search-close-size: 20px !default;
$u-search-close-radius: 100px !default;
$u-search-close-bgColor: #C6C7CB !default;
$u-search-close-transform: scale(0.82) !default;
$u-search-input-font-size: 14px !default;
$u-search-input-margin: 0 5px !default;
$u-search-input-color: #303133 !default;
$u-search-input-placeholder-color: #909193 !default;
$u-search-action-font-size: 14px !default;
$u-search-action-color: #303133 !default;
$u-search-action-width: 0 !default;
$u-search-action-active-width: 40px !default;
$u-search-action-margin-left: 5px !default;

/* #ifdef H5 */
// iOS15在H5下，hx的某些版本，input type=search时，会多了一个搜索图标，进行移除
[type="search"]::-webkit-search-decoration {
  display: none;
}
/* #endif */

.u-search {
  @include flex(row);
  align-items: center;
  flex: 1;

  &__content {
    @include flex;
    align-items: center;
    padding: $u-search-content-padding;
    flex: 1;
    justify-content: space-between;
    border-width: 1px;
    border-color: transparent;
    border-style: solid;
    overflow: hidden;

    &__icon {
      @include flex;
      align-items: center;
    }

    &__label {
      color: $u-search-label-color;
      font-size: $u-search-label-font-size;
      margin: $u-search-label-margin;
    }

    &__close {
      width: $u-search-close-size;
      height: $u-search-close-size;
      border-top-left-radius: $u-search-close-radius;
      border-top-right-radius: $u-search-close-radius;
      border-bottom-left-radius: $u-search-close-radius;
      border-bottom-right-radius: $u-search-close-radius;
      background-color: $u-search-close-bgColor;
      @include flex(row);
      align-items: center;
      justify-content: center;
      transform: $u-search-close-transform;
    }

    &__input {
      flex: 1;
      font-size: $u-search-input-font-size;
      line-height: 1;
      margin: $u-search-input-margin;
      color: $u-search-input-color;

      &--placeholder {
        color: $u-search-input-placeholder-color;
      }
    }
  }

  &__action {
    font-size: $u-search-action-font-size;
    color: $u-search-action-color;
    width: $u-search-action-width;
    overflow: hidden;
    transition-property: width;
    transition-duration: 0.3s;
    /* #ifndef APP-NVUE */
    white-space: nowrap;
    /* #endif */
    text-align: center;

    &--active {
      width: $u-search-action-active-width;
      margin-left: $u-search-action-margin-left;
    }
  }
}
</style>
