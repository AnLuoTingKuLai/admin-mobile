<template>
  <!-- 缺省页：图标 + 提示文案，可选文字链和底部按钮 -->
  <view class="empty" :class="{ 'empty-fixed': props.option.fixed }" :style="{ 'z-index': props.option.zIndex, top: props.option.top }">
    <!-- 缺省图标：option.icon 优先，否则按 mode 取内置图；传空串则不展示 -->
    <view>
      <image v-if="icon" class="empty-icon" :src="icon" mode="widthFix"/>
    </view>
    <!-- 提示文案：option.tip 优先，否则按 mode 取内置文案 -->
    <text v-if="tip" class="empty-tip">{{ tip }}</text>
    <!-- 可点击文字链，点击后向外抛 emptyclick -->
    <text v-if="tipLink" class="fc-primary p10" @click="emptyClick">{{ tipLink }}</text>
    <!-- 底部操作按钮，文案来自 option.btnText -->
    <view v-if="props.option.btnText" class="empty-btn" @click="emptyClick">{{ props.option.btnText }}</view>
  </view>
</template>

<script setup lang="ts">
/**
 * 列表/搜索缺省态。
 * 对外：option（mode / icon / tip / tipLink / btnText / fixed / top / zIndex），事件 emptyclick。
 * 当前城市搜索无结果时使用 mode=search。
 */
import { computed } from 'vue';

// ====== 常量 / 配置 ======

// 内置缺省模式：城市未开放、搜索无结果、暂无影城
const list: any = {
  recommend: {
    type: 'recommend',
    tip: '抱歉，您当前城市暂未开放！',
    icon: uni.$mq.concatWebPic('common/defaultDiagram/recommend.png')
  },
  search: {
    type: 'search',
    tip: '没有找到匹配的结果！',
    icon: uni.$mq.concatWebPic('common/defaultDiagram/search.png')
  },
  cinema: {
    type: 'cinema',
    tip: '暂无影城！',
    icon: uni.$mq.concatWebPic('common/defaultDiagram/cinema.png')
  }
};

// ====== Props / Emits ======

const props: any = defineProps({
  option: {
    type: Object
  },
  btnText: {
    type: String
  }
});
const emit = defineEmits(['emptyclick']);

// ====== 状态 ======

// 图标：mode 且未传 icon 时用内置图；不使用短路求值，以便传空串隐藏图标
const icon = computed(() => {
  if (props.option.mode && !props.option.icon) return list[props.option.mode].icon;
  return props.option.icon == null ? uni.$mq.concatWebPic('common/defaultDiagram/recommend.png') : props.option.icon; // 此处不使用短路求值, 用于支持传空串不显示图标
});
// 提示：mode 且未传 tip 时用内置文案；传空串可隐藏
const tip = computed(() => {
  if (props.option.mode && !props.option.tip) return list[props.option.mode].tip;
  return props.option.tip == null ? '没有查询到哦' : props.option.tip; // 此处不使用短路求值, 用于支持传空串不显示文本提示
});
// 文字链：mode 且未传 tipLink 时用内置配置
const tipLink = computed(() => {
  if (props.option.mode && !props.option.tipLink) return list[props.option.mode].tipLink;
  return props.option.tipLink == null ? null : props.option.tipLink; // 此处不使用短路求值, 用于支持传空串不显示文本提示
});

// ====== 事件处理 ======

const emptyClick = () => {
  emit('emptyclick');
};
</script>

<style lang="scss">
/* 无任何数据的空布局 */
.empty {
  box-sizing: border-box;
  width: 100%;
  padding: 100rpx 50rpx;
  text-align: center;
}

.empty.empty-fixed {
  z-index: 99;
  position: absolute; /*transform会使fixed失效,最终会降级为absolute */
  top: 100rpx;
  left: 0;
}

.empty .empty-icon {
  width: 300rpx;
}

.empty .empty-tip {
  display: inline-block;
  font-size: 28rpx;
  font-weight: 400;
  color: #616161;
  margin-top: 27rpx;
}

.empty .empty-btn {
  width: 400rpx;
  height: 88rpx;
  line-height: 88rpx;
  background: #745BF6;
  border-radius: 20rpx;
  font-size: 32rpx;
  font-weight: bold;
  color: #FFFFFF;
  margin: 45rpx auto 0;
}

.empty .empty-btn:active {
  opacity: 0.75;
}
</style>
