<template>
  <view class="profile-container">
    <!-- 1. 用户基本信息卡片 (Glass Morphism) -->
    <view class="user-header">
      <view class="user-card" hover-class="card-hover" @tap="handleUserDetail">
        <view class="avatar-wrap">
          <view class="avatar-placeholder">
            <image src="https://img.js.design/assets/smartFill/img321164da747830.jpg" mode="aspectFill" class="avatar-img" />
          </view>
          <view class="vip-tag">eVIP 认证</view>
        </view>
        <view class="info">
          <view class="name-row">
            <text class="name">智媒体验官</text>
            <uni-icons type="vip-filled" size="20" color="#f1c40f"></uni-icons>
          </view>
          <text class="id">UID: 2023102401</text>
          <view class="tags">
            <text class="tag">资深创作者</text>
            <text class="tag">合规达人</text>
          </view>
        </view>
        <view class="settings-btn" @tap.stop="handleSettings">
          <uni-icons type="gear-filled" size="24" color="#fff"></uni-icons>
        </view>
      </view>
    </view>

    <!-- 2. 数字资产面板 -->
    <view class="asset-section">
      <view class="asset-card">
        <view class="asset-item" v-for="(asset, index) in assets" :key="index" @tap="handleAssetTap(asset)" hover-class="item-hover">
          <text class="val">{{ asset.value }}</text>
          <text class="label">{{ asset.label }}</text>
        </view>
      </view>
    </view>

    <!-- 3. 核心权益/金融入口 -->
    <view class="rights-section">
      <view class="section-title">我的权益与金融</view>
      <view class="rights-grid">
        <view class="right-item" v-for="(right, index) in rights" :key="index" @tap="handleRightTap(right)" hover-class="right-item-hover">
          <view class="icon-box" :style="{ background: right.bg }">
            <uni-icons :type="right.icon" size="26" color="#fff"></uni-icons>
          </view>
          <view class="content">
            <text class="label">{{ right.label }}</text>
            <text class="sub">{{ right.sub }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 4. 功能菜单列表 -->
    <view class="menu-section">
      <view class="menu-list">
        <view class="menu-item" v-for="(menu, index) in menus" :key="index" @tap="handleMenuTap(menu)" hover-class="menu-item-hover">
          <view class="left">
            <uni-icons :type="menu.icon" size="20" :color="menu.color"></uni-icons>
            <text class="label">{{ menu.label }}</text>
          </view>
          <view class="right">
            <text class="desc" v-if="menu.desc">{{ menu.desc }}</text>
            <uni-icons type="right" size="14" color="#909399"></uni-icons>
          </view>
        </view>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-btn" @tap="handleLogout" hover-class="logout-btn-hover">退出当前账号</view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const assets = ref([
  { label: '信用分', value: '785', type: 'credit' },
  { label: '成就勋章', value: '12', type: 'medal' },
  { label: '待收佣金', value: '¥2,450', type: 'commission' },
  { label: '授信额度', value: '20w', type: 'loan' }
]);

const rights = ref([
  { label: '法律援助', sub: '专家在线', icon: 'staff-filled', bg: 'linear-gradient(135deg, #409eff, #70a1ff)' },
  { label: '版权存证', sub: '一键上链', icon: 'paperplane-filled', bg: 'linear-gradient(135deg, #2b9939, #34d399)' },
  { label: '融资贷款', sub: '低息秒批', icon: 'wallet-filled', bg: 'linear-gradient(135deg, #f39c12, #f1c40f)' },
  { label: '品牌授权', sub: '正品直供', icon: 'shop-filled', bg: 'linear-gradient(135deg, #e74c3c, #ff6b6b)' }
]);

const menus = ref([
  { label: '我的认证', icon: 'person-filled', color: '#409eff', desc: '已通过 L4 认证' },
  { label: '作品库', icon: 'folder-add-filled', color: '#67c23a', desc: '24 件存证作品' },
  { label: '邀请好友', icon: 'paperplane-filled', color: '#f5a623', desc: '赢取成长积分' },
  { label: '帮助与反馈', icon: 'help-filled', color: '#909399' },
  { label: '关于 eVIP', icon: 'info-filled', color: '#909399', desc: 'v2.0.0' }
]);

const handleUserDetail = () => {
  uni.showToast({ title: '查看个人资料', icon: 'none' });
};

const handleSettings = () => {
  uni.showToast({ title: '系统设置', icon: 'none' });
};

const handleAssetTap = (asset: any) => {
  uni.showToast({ title: `进入${asset.label}详情`, icon: 'none' });
};

const handleRightTap = (right: any) => {
  uni.showToast({ title: `开启${right.label}服务`, icon: 'none' });
};

const handleMenuTap = (menu: any) => {
  uni.showToast({ title: `进入${menu.label}`, icon: 'none' });
};

const handleLogout = () => {
  uni.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '已退出登录', icon: 'success' });
      }
    }
  });
};
</script>

<style lang="scss" scoped>
.profile-container {
  background-color: $evip-bg-gray;
  min-height: 100vh;
  padding-bottom: 40rpx;
}

/* 1. 顶部用户信息 */
.user-header {
  height: 400rpx;
  background: linear-gradient(180deg, $evip-primary 0%, $evip-bg-gray 100%);
  padding: 40rpx 30rpx;
  .user-card {
    @include glass-morphism;
    height: 240rpx;
    border-radius: 30rpx;
    margin-top: 40rpx;
    padding: 40rpx;
    @include flex-row;
    position: relative;
    transition: transform 0.2s;
    
    &.card-hover {
      transform: scale(0.98);
      background: rgba(255, 255, 255, 0.25);
    }

    .avatar-wrap {
      position: relative;
      margin-right: 30rpx;
      .avatar-placeholder {
        width: 120rpx;
        height: 120rpx;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 60rpx;
        overflow: hidden;
        .avatar-img {
          width: 100%;
          height: 100%;
        }
      }
      .vip-tag {
        position: absolute;
        bottom: -10rpx;
        left: 50%;
        transform: translateX(-50%);
        background: $evip-accent;
        color: $evip-text-main;
        font-size: 18rpx;
        font-weight: bold;
        padding: 2rpx 12rpx;
        border-radius: 20rpx;
        white-space: nowrap;
        box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.1);
      }
    }
    .info {
      flex: 1;
      .name-row {
        @include flex-row;
        .name { font-size: 36rpx; font-weight: bold; color: #fff; margin-right: 10rpx; }
      }
      .id { font-size: 22rpx; color: rgba(255,255,255,0.7); margin: 8rpx 0 16rpx; }
      .tags {
        @include flex-row;
        .tag {
          font-size: 20rpx;
          background: rgba(255,255,255,0.2);
          color: #fff;
          padding: 4rpx 16rpx;
          border-radius: 20rpx;
          margin-right: 12rpx;
        }
      }
    }
    .settings-btn {
      position: absolute;
      top: 30rpx;
      right: 30rpx;
      padding: 10rpx;
    }
  }
}

/* 2. 资产面板 */
.asset-section {
  padding: 0 30rpx;
  margin-top: -60rpx;
  .asset-card {
    @include card-base;
    @include flex-row;
    height: 140rpx;
    .asset-item {
      flex: 1;
      text-align: center;
      transition: background-color 0.2s;
      &.item-hover {
        background-color: #f8f9fa;
      }
      .val { display: block; font-size: 32rpx; font-weight: bold; color: $evip-text-main; margin-bottom: 6rpx; }
      .label { font-size: 22rpx; color: $evip-text-sub; }
    }
  }
}

/* 3. 权益网格 */
.rights-section {
  padding: 40rpx 30rpx;
  .section-title { font-size: 32rpx; font-weight: bold; color: $evip-text-main; margin-bottom: 24rpx; }
  .rights-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20rpx;
    .right-item {
      @include card-base;
      @include flex-row;
      padding: 30rpx;
      transition: all 0.2s;
      &.right-item-hover {
        transform: translateY(-4rpx);
        box-shadow: 0 8rpx 24rpx rgba(0,0,0,0.08);
      }
      .icon-box {
        width: 80rpx;
        height: 80rpx;
        border-radius: 20rpx;
        @include flex-center;
        margin-right: 20rpx;
        flex-shrink: 0;
      }
      .content {
        flex: 1;
        .label { display: block; font-size: 28rpx; font-weight: bold; color: $evip-text-main; margin-bottom: 4rpx; }
        .sub { font-size: 20rpx; color: $evip-text-sub; }
      }
    }
  }
}

/* 4. 菜单列表 */
.menu-section {
  padding: 0 30rpx;
  .menu-list {
    @include card-base;
    padding: 0 30rpx;
    .menu-item {
      @include flex-row;
      justify-content: space-between;
      height: 110rpx;
      border-bottom: 1rpx solid $evip-border-color;
      transition: background-color 0.2s;
      &:last-child { border-bottom: none; }
      &.menu-item-hover {
        background-color: #f8f9fa;
      }
      .left {
        @include flex-row;
        .label { font-size: 28rpx; color: $evip-text-main; margin-left: 20rpx; }
      }
      .right {
        @include flex-row;
        .desc { font-size: 24rpx; color: $evip-text-sub; margin-right: 10rpx; }
      }
    }
  }
}

.logout-btn {
  margin: 60rpx 30rpx;
  height: 90rpx;
  background: #fff;
  color: $evip-danger;
  border-radius: 45rpx;
  @include flex-center;
  font-size: 28rpx;
  font-weight: bold;
  box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.05);
  transition: all 0.2s;
  &.logout-btn-hover {
    background: #fff0f0;
    transform: scale(0.98);
  }
}
</style>
