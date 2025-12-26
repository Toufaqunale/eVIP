<template>
  <view class="home-container">
    <!-- 1. 顶部智慧搜索栏 -->
    <view class="search-header">
      <view class="search-bar" @tap="handleSearchTap">
        <uni-icons type="search" size="18" color="#909399"></uni-icons>
        <input type="text" placeholder="搜索政策、证书、货源..." placeholder-class="placeholder" disabled />
      </view>
      <view class="notice-icon" @tap="handleNoticeTap">
        <uni-icons type="notification" size="24" color="#2c3e50"></uni-icons>
        <view class="badge"></view>
      </view>
    </view>

    <!-- 2. 品牌轮播图 -->
    <view class="banner-section">
      <swiper class="banner-swiper" circular autoplay interval="5000" indicator-dots indicator-active-color="#2b9939">
        <swiper-item v-for="(item, index) in banners" :key="index" @tap="handleBannerTap(item)">
          <view class="banner-card" :style="{ background: item.gradient }">
            <view class="banner-content">
              <text class="tag">{{ item.tag }}</text>
              <text class="title">{{ item.title }}</text>
              <text class="desc">{{ item.desc }}</text>
              <view class="btn">立即查看</view>
            </view>
            <view class="banner-decoration">
              <uni-icons :type="item.icon" size="80" color="rgba(255,255,255,0.2)"></uni-icons>
            </view>
          </view>
        </swiper-item>
      </swiper>
    </view>

    <!-- 3. 核心功能矩阵 (Grid) -->
    <view class="function-grid">
      <view class="grid-item" v-for="(item, index) in gridItems" :key="index" @tap="handleGridTap(item)" hover-class="grid-item-hover">
        <view class="icon-wrap" :style="{ backgroundColor: item.bgColor }">
          <uni-icons :type="item.icon" size="28" color="#fff"></uni-icons>
        </view>
        <text class="label">{{ item.label }}</text>
      </view>
    </view>

    <!-- 4. 实时动态看板 (Glass Morphism Style) -->
    <view class="stat-board">
      <view class="stat-item" v-for="(stat, index) in stats" :key="index" @tap="handleStatTap(stat)" hover-class="stat-item-hover">
        <text class="val">{{ stat.value }}</text>
        <text class="label">{{ stat.label }}</text>
      </view>
    </view>

    <!-- 5. 智能推荐流 -->
    <view class="feed-section">
      <view class="section-header">
        <text class="title">推荐动态</text>
        <view class="tabs">
          <text v-for="tab in tabs" :key="tab" :class="['tab', activeTab === tab ? 'active' : '']" @tap="handleTabChange(tab)">{{ tab }}</text>
        </view>
      </view>

      <view class="feed-list">
        <view class="feed-item" v-for="(feed, index) in filteredFeeds" :key="index" @tap="handleFeedTap(feed)" hover-class="feed-item-hover">
          <view class="feed-content">
            <view class="feed-tag" :class="feed.type">{{ feed.typeText }}</view>
            <text class="feed-title">{{ feed.title }}</text>
            <view class="feed-info">
              <text class="source">{{ feed.source }}</text>
              <text class="time">{{ feed.time }}</text>
            </view>
          </view>
          <view class="feed-img" v-if="feed.img" :style="{ backgroundColor: feed.imgColor }"></view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const activeTab = ref('全部');
const tabs = ['全部', '政策', '招聘', '货源'];

const banners = ref([
  { 
    title: '首届“熊猫钓手”大赛', 
    desc: '展现新媒体技能，赢取丰厚奖金', 
    tag: '热门赛事', 
    gradient: 'linear-gradient(135deg, #2b9939, #67c23a)',
    icon: 'medal',
    url: '/pages/training/index'
  },
  { 
    title: 'e融贷：流量即资产', 
    desc: '最高授信 50 万元，助力创作者成长', 
    tag: '金融赋能', 
    gradient: 'linear-gradient(135deg, #2c3e50, #000000)',
    icon: 'wallet',
    url: '/pages/business/index'
  }
]);

const gridItems = ref([
  { label: '合规中心', icon: 'shield', bgColor: '#409eff', path: '/pages/compliance/index' },
  { label: '技能考核', icon: 'auth', bgColor: '#67c23a', path: '/pages/training/index' },
  { label: '供应链', icon: 'shop', bgColor: '#f5a623', path: '/pages/business/index' },
  { label: '财税管家', icon: 'calculator', bgColor: '#909399', path: '/pages/business/index' }
]);

const stats = ref([
  { label: '认证人才', value: '12,840' },
  { label: '存证作品', value: '85.4k' },
  { label: '授信总额', value: '2.4亿' }
]);

const feeds = ref([
  { 
    title: '四川省关于支持新媒体产业高质量发展的若干措施发布', 
    source: '省网信办', 
    time: '1小时前', 
    type: 'policy', 
    typeText: '政策',
    img: true,
    imgColor: '#eef2f6'
  },
  { 
    title: '【招聘】OST传媒急聘直播运营，月薪 15k 起', 
    source: 'OST传媒', 
    time: '3小时前', 
    type: 'job', 
    typeText: '招聘'
  },
  { 
    title: '阿坝州高山红薯入驻“四川好物”选品库', 
    source: '选品中心', 
    time: '5小时前', 
    type: 'product', 
    typeText: '货源'
  }
]);

const filteredFeeds = computed(() => {
  if (activeTab.value === '全部') return feeds.value;
  return feeds.value.filter(item => item.typeText === activeTab.value);
});

// 点击事件处理
const handleSearchTap = () => {
  uni.showToast({ title: '搜索功能开发中', icon: 'none' });
};

const handleNoticeTap = () => {
  uni.showToast({ title: '暂无新消息', icon: 'none' });
};

const handleBannerTap = (item: any) => {
  uni.switchTab({ url: item.url });
};

const handleGridTap = (item: any) => {
  uni.switchTab({ url: item.path });
};

const handleStatTap = (stat: any) => {
  uni.showModal({
    title: stat.label,
    content: `当前全省已实现${stat.label}累计达 ${stat.value}，数据实时更新中。`,
    showCancel: false
  });
};

const handleTabChange = (tab: string) => {
  activeTab.value = tab;
};

const handleFeedTap = (feed: any) => {
  uni.showLoading({ title: '加载详情...' });
  setTimeout(() => {
    uni.hideLoading();
    uni.showModal({
      title: feed.typeText + '详情',
      content: feed.title,
      showCancel: false
    });
  }, 500);
};
</script>

<style lang="scss" scoped>
.home-container {
  padding: 0 30rpx 30rpx;
  background-color: $evip-bg-gray;
  min-height: 100vh;
}

/* 1. 搜索栏 */
.search-header {
  @include flex-row;
  padding: 20rpx 0;
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: $evip-bg-gray;
  
  .search-bar {
    flex: 1;
    height: 72rpx;
    background-color: $evip-white;
    border-radius: 36rpx;
    padding: 0 30rpx;
    @include flex-row;
    box-shadow: $shadow-sm;
    
    input {
      flex: 1;
      margin-left: 15rpx;
      font-size: 26rpx;
    }
    .placeholder { color: $evip-text-sub; }
  }
  
  .notice-icon {
    margin-left: 30rpx;
    position: relative;
    .badge {
      position: absolute;
      top: 0;
      right: 0;
      width: 16rpx;
      height: 16rpx;
      background-color: $evip-danger;
      border-radius: 50%;
      border: 2rpx solid $evip-white;
    }
  }
}

/* 2. Banner */
.banner-section {
  margin: 20rpx 0 40rpx;
  .banner-swiper {
    height: 280rpx;
    .banner-card {
      height: 100%;
      border-radius: $radius-lg;
      padding: 40rpx;
      position: relative;
      overflow: hidden;
      color: $evip-white;
      
      .banner-content {
        position: relative;
        z-index: 2;
        .tag {
          font-size: 20rpx;
          background: rgba(255,255,255,0.2);
          padding: 4rpx 12rpx;
          border-radius: 4rpx;
        }
        .title {
          display: block;
          font-size: 36rpx;
          font-weight: bold;
          margin: 15rpx 0 10rpx;
        }
        .desc {
          font-size: 24rpx;
          opacity: 0.8;
        }
        .btn {
          margin-top: 25rpx;
          width: 140rpx;
          height: 50rpx;
          background: $evip-white;
          color: $evip-primary;
          font-size: 22rpx;
          font-weight: bold;
          @include flex-center;
          border-radius: 25rpx;
        }
      }
      .banner-decoration {
        position: absolute;
        right: -20rpx;
        bottom: -20rpx;
        transform: rotate(-15deg);
      }
    }
  }
}

/* 3. 功能矩阵 */
.function-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30rpx;
  margin-bottom: 40rpx;
  
  .grid-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    .icon-wrap {
      width: 100rpx;
      height: 100rpx;
      border-radius: 35rpx;
      @include flex-center;
      margin-bottom: 15rpx;
      box-shadow: $shadow-md;
    }
    .label {
      font-size: 24rpx;
      color: $evip-text-main;
      font-weight: 500;
    }
  }
}

/* 4. 统计看板 */
.stat-board {
  @include card-base;
  @include flex-row;
  justify-content: space-around;
  margin-bottom: 40rpx;
  background: linear-gradient(to right, #ffffff, #f0f9eb);
  
  .stat-item {
    text-align: center;
    flex: 1;
    padding: 20rpx 0;
    transition: background-color 0.2s;
    &.stat-item-hover {
      background-color: rgba(43, 153, 57, 0.05);
    }
    .val {
      display: block;
      font-size: 32rpx;
      font-weight: bold;
      color: $evip-primary;
      font-family: 'Arial';
    }
    .label {
      font-size: 22rpx;
      color: $evip-text-sub;
      margin-top: 8rpx;
    }
  }
}

/* 5. 推荐流 */
.feed-section {
  .section-header {
    @include flex-row;
    justify-content: space-between;
    margin-bottom: 30rpx;
    .title {
      font-size: 32rpx;
      font-weight: bold;
      color: $evip-text-main;
    }
    .tabs {
      @include flex-row;
      .tab {
        font-size: 26rpx;
        color: $evip-text-sub;
        margin-left: 30rpx;
        &.active {
          color: $evip-primary;
          font-weight: bold;
          position: relative;
          &::after {
            content: '';
            position: absolute;
            bottom: -8rpx;
            left: 50%;
            transform: translateX(-50%);
            width: 20rpx;
            height: 4rpx;
            background-color: $evip-primary;
            border-radius: 2rpx;
          }
        }
      }
    }
  }
  
  .feed-list {
    .feed-item {
      @include card-base;
      @include flex-row;
      margin-bottom: 20rpx;
      .feed-content {
        flex: 1;
        .feed-tag {
          display: inline-block;
          font-size: 18rpx;
          padding: 2rpx 10rpx;
          border-radius: 4rpx;
          margin-bottom: 12rpx;
          &.policy { background: #e1f5fe; color: #03a9f4; }
          &.job { background: #fff3e0; color: #ff9800; }
          &.product { background: #e8f5e9; color: #4caf50; }
        }
        .feed-title {
          display: block;
          font-size: 28rpx;
          color: $evip-text-main;
          line-height: 1.4;
          margin-bottom: 20rpx;
        }
        .feed-info {
          font-size: 22rpx;
          color: $evip-text-sub;
          .source { margin-right: 20rpx; }
        }
      }
      .feed-img {
        width: 140rpx;
        height: 140rpx;
        border-radius: 12rpx;
        margin-left: 20rpx;
      }
    }
  }
}
</style>
