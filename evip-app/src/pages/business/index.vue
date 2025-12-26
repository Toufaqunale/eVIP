<template>
  <view class="business-container">
    <!-- 1. 经营概览看板 -->
    <view class="biz-stat-card" @tap="handleBizStatTap">
      <view class="card-header">
        <text class="title">本月经营概览</text>
        <view class="date-picker" @tap.stop="handleDatePicker">10月 <uni-icons type="bottom" size="12" color="#909399"></uni-icons></view>
      </view>
      <view class="main-stats">
        <view class="stat-item" @tap.stop="handleStatDetail('GMV')">
          <text class="label">GMV (元)</text>
          <text class="value">428,500.00</text>
          <text class="trend up">+12.5%</text>
        </view>
        <view class="stat-item" @tap.stop="handleStatDetail('预估佣金')">
          <text class="label">预估佣金</text>
          <text class="value">64,275.00</text>
          <text class="trend up">+8.2%</text>
        </view>
      </view>
      <view class="sub-stats">
        <view class="sub-item" v-for="(sub, index) in subStats" :key="index" @tap.stop="handleStatDetail(sub.label)">
          <text class="val">{{ sub.value }}</text>
          <text class="lab">{{ sub.label }}</text>
        </view>
      </view>
    </view>

    <!-- 2. 供应链矩阵 (Tabs) -->
    <view class="supply-section">
      <view class="section-header">
        <text class="title">智媒供应链</text>
        <text class="more" @tap="handleMoreProducts">选品库 ></text>
      </view>
      <view class="product-grid">
        <view class="product-item" v-for="(prod, index) in products" :key="index" @tap="handleProductTap(prod)" hover-class="product-item-hover">
          <view class="prod-img" :style="{ backgroundColor: prod.color }">
            <view class="tag">{{ prod.commission }}% 佣金</view>
            <uni-icons type="cart-filled" size="30" color="rgba(255,255,255,0.3)" class="bg-icon"></uni-icons>
          </view>
          <view class="prod-info">
            <text class="prod-title">{{ prod.title }}</text>
            <view class="prod-bottom">
              <text class="price">¥{{ prod.price }}</text>
              <text class="sales">月销 {{ prod.sales }}</text>
            </view>
            <view class="add-lib-btn" @tap.stop="handleAddToLib(prod)">上架选品库</view>
          </view>
        </view>
      </view>
    </view>

    <!-- 3. 财税合规工具 -->
    <view class="tax-section">
      <view class="section-title">财税与金融助手</view>
      <view class="tax-grid">
        <view class="tax-card" v-for="(tool, index) in taxTools" :key="index" @tap="handleTaxToolTap(tool)" hover-class="tax-card-hover">
          <view class="icon-wrap" :style="{ backgroundColor: tool.color }">
            <uni-icons :type="tool.icon" size="24" color="#fff"></uni-icons>
          </view>
          <view class="content">
            <text class="name">{{ tool.label }}</text>
            <text class="status">{{ tool.status }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 4. 融资授信卡片 -->
    <view class="credit-card" @tap="handleCreditTap">
      <view class="left">
        <text class="title">流量资产授信</text>
        <text class="desc">基于直播数据，最高可贷 50 万</text>
        <view class="limit">可用额度：<text class="num">¥200,000</text></view>
      </view>
      <view class="right">
        <view class="apply-btn" @tap.stop="handleWithdraw">立即提现</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const subStats = ref([
  { label: '成交订单', value: '1,240' },
  { label: '转化率', value: '4.2%' },
  { label: '退款率', value: '0.8%' }
]);

const products = ref([
  { title: '智能降噪麦克风 Pro', price: '299', sales: '800+', commission: '20', color: '#f1f2f6', detail: '专业直播级降噪，360度高清拾音。' },
  { title: '补光灯 18寸 专业级', price: '158', sales: '1.2k', commission: '15', color: '#eef2f3', detail: '三色温调节，无极调光，直播间必备。' },
  { title: '智媒人才定制卫衣', price: '99', sales: '450', commission: '30', color: '#dfe4ea', detail: 'eVIP 官方联名，纯棉舒适，透气耐穿。' },
  { title: '数码手绘板 入门款', price: '459', sales: '200', commission: '12', color: '#f7f1e3', detail: '8192级压感，无延迟，助力创意绘画。' }
]);

const taxTools = ref([
  { label: '个税申报', status: '本月已完成', icon: 'paperplane', color: '#409eff' },
  { label: '发票开具', status: '剩余 12 张', icon: 'wallet', color: '#67c23a' },
  { label: '费用报销', status: '3 笔待审批', icon: 'compose', color: '#f5a623' },
  { label: '社保公积金', status: '正常缴存', icon: 'staff', color: '#909399' }
]);

// 点击事件处理
const handleBizStatTap = () => {
  uni.showToast({ title: '加载经营周报...', icon: 'none' });
};

const handleDatePicker = () => {
  uni.showActionSheet({
    itemList: ['10月', '9月', '8月', '历史记录'],
    success: (res) => {
      uni.showToast({ title: '切换至' + (res.tapIndex + 8) + '月数据', icon: 'none' });
    }
  });
};

const handleStatDetail = (type: string) => {
  uni.showModal({
    title: type + '详情',
    content: `当前${type}数据由系统实时计算，详情报表已发送至您的企业邮箱。`,
    showCancel: false
  });
};

const handleMoreProducts = () => {
  uni.showToast({ title: '进入全球选品中心...', icon: 'none' });
};

const handleProductTap = (prod: any) => {
  uni.showModal({
    title: prod.title,
    content: `${prod.detail}\n售价：¥${prod.price}\n预计佣金：¥${(parseFloat(prod.price) * parseInt(prod.commission) / 100).toFixed(2)}`,
    confirmText: '上架销售'
  });
};

const handleAddToLib = (prod: any) => {
  uni.showLoading({ title: '正在同步选品库...' });
  setTimeout(() => {
    uni.hideLoading();
    uni.showToast({ title: '已成功同步至带货列表', icon: 'success' });
  }, 1000);
};

const handleTaxToolTap = (tool: any) => {
  uni.showLoading({ title: `进入${tool.label}...` });
  setTimeout(() => {
    uni.hideLoading();
    uni.showModal({
      title: tool.label,
      content: `当前状态：${tool.status}\n建议：您本月的合规经营指数良好，请继续保持。`,
      showCancel: false
    });
  }, 600);
};

const handleCreditTap = () => {
  uni.showModal({
    title: '信用授信详情',
    content: '您的“流量价值分”为 785 分，系统已为您自动授信 20 万。',
    confirmText: '提升额度'
  });
};

const handleWithdraw = () => {
  uni.showModal({
    title: '提现申请',
    content: '本次可提现金额为 ¥64,275.00，提现将转入您绑定的对公账户，是否继续？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '申请已提交，预计24h内到账', icon: 'success' });
      }
    }
  });
};
</script>

<style lang="scss" scoped>
.business-container {
  padding: 30rpx;
  background-color: $evip-bg-gray;
  min-height: 100vh;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: $evip-text-main;
  margin-bottom: 24rpx;
}

/* 1. 统计卡片 */
.biz-stat-card {
  @include card-base;
  margin-bottom: 40rpx;
  .card-header {
    @include flex-row;
    justify-content: space-between;
    margin-bottom: 30rpx;
    .title { font-size: 28rpx; color: $evip-text-regular; }
    .date-picker { font-size: 24rpx; color: $evip-text-sub; }
  }
  .main-stats {
    @include flex-row;
    margin-bottom: 40rpx;
    .stat-item {
      flex: 1;
      .label { display: block; font-size: 22rpx; color: $evip-text-sub; margin-bottom: 8rpx; }
      .value { display: block; font-size: 40rpx; font-weight: bold; color: $evip-text-main; }
      .trend {
        font-size: 20rpx;
        &.up { color: $evip-danger; }
        &.down { color: $evip-primary; }
      }
    }
  }
  .sub-stats {
    @include flex-row;
    background: #f8fafc;
    padding: 20rpx;
    border-radius: 12rpx;
    .sub-item {
      flex: 1;
      text-align: center;
      .val { display: block; font-size: 28rpx; font-weight: bold; color: $evip-text-main; }
      .lab { font-size: 20rpx; color: $evip-text-sub; }
    }
  }
}

/* 2. 供应链 */
.supply-section {
  margin-bottom: 40rpx;
  .section-header {
    @include flex-row;
    justify-content: space-between;
    margin-bottom: 24rpx;
    .title { font-size: 32rpx; font-weight: bold; color: $evip-text-main; }
    .more { font-size: 24rpx; color: $evip-text-sub; }
  }
  .product-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20rpx;
    .product-item {
      @include card-base;
      padding: 0;
      overflow: hidden;
      .prod-img {
        height: 240rpx;
        position: relative;
        .tag {
          position: absolute;
          top: 0;
          left: 0;
          background: rgba(255, 69, 0, 0.8);
          color: #fff;
          font-size: 18rpx;
          padding: 4rpx 12rpx;
          border-bottom-right-radius: 12rpx;
        }
      }
      .prod-info {
        padding: 20rpx;
        .prod-title {
          display: block;
          font-size: 26rpx;
          color: $evip-text-main;
          height: 72rpx;
          @include text-ellipsis(2);
          margin-bottom: 16rpx;
        }
        .prod-bottom {
          @include flex-row;
          justify-content: space-between;
          .price { font-size: 28rpx; font-weight: bold; color: $evip-danger; }
          .sales { font-size: 20rpx; color: $evip-text-sub; }
        }
      }
    }
  }
}

/* 3. 财税工具 */
.tax-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  margin-bottom: 40rpx;
  .tax-card {
    @include card-base;
    @include flex-row;
    padding: 24rpx;
    .icon-wrap {
      width: 70rpx;
      height: 70rpx;
      border-radius: 16rpx;
      @include flex-center;
      margin-right: 20rpx;
    }
    .content {
      .name { display: block; font-size: 26rpx; font-weight: bold; color: $evip-text-main; }
      .status { font-size: 20rpx; color: $evip-text-sub; }
    }
  }
}

/* 4. 授信卡片 */
.credit-card {
  @include card-base;
  @include flex-row;
  background: linear-gradient(135deg, #1e293b, #334155);
  color: #fff;
  .left {
    flex: 1;
    .title { display: block; font-size: 30rpx; font-weight: bold; margin-bottom: 8rpx; }
    .desc { display: block; font-size: 22rpx; opacity: 0.7; margin-bottom: 20rpx; }
    .limit {
      font-size: 24rpx;
      .num { font-size: 32rpx; font-weight: bold; color: $evip-accent; margin-left: 10rpx; }
    }
  }
  .apply-btn {
    padding: 16rpx 32rpx;
    background: $evip-accent;
    color: $evip-text-main;
    border-radius: 40rpx;
    font-size: 24rpx;
    font-weight: bold;
  }
}
</style>
