<template>
  <view class="compliance-container">
    <!-- 1. 风险雷达概览 -->
    <view class="risk-radar-card" @tap="handleRadarTap">
      <view class="card-header">
        <text class="title">内容合规健康度</text>
        <view class="score-wrap">
          <text class="score">{{ healthScore }}</text>
          <text class="unit">分</text>
        </view>
      </view>
      <view class="radar-placeholder">
        <view class="radar-mock">
          <view class="radar-line" style="width: 80%; transform: rotate(0deg)"></view>
          <view class="radar-line" style="width: 70%; transform: rotate(72deg)"></view>
          <view class="radar-line" style="width: 90%; transform: rotate(144deg)"></view>
          <view class="radar-line" style="width: 60%; transform: rotate(216deg)"></view>
          <view class="radar-line" style="width: 85%; transform: rotate(288deg)"></view>
        </view>
        <view class="risk-tags">
          <text class="tag">合规</text>
          <text class="tag warning">版权存疑</text>
          <text class="tag">隐私安全</text>
        </view>
      </view>
    </view>

    <!-- 2. 合规工具箱 (Grid) -->
    <view class="tool-section">
      <view class="section-title">智能合规工具</view>
      <view class="tool-grid">
        <view class="tool-item" v-for="(tool, index) in tools" :key="index" @tap="handleToolTap(tool)" hover-class="tool-item-hover">
          <view class="tool-icon" :style="{ backgroundColor: tool.color }">
            <uni-icons :type="tool.icon" size="24" color="#fff"></uni-icons>
          </view>
          <text class="tool-label">{{ tool.label }}</text>
          <text class="tool-desc">{{ tool.desc }}</text>
        </view>
      </view>
    </view>

    <!-- 3. 版权存证进度 -->
    <view class="evidence-card">
      <view class="section-title">版权存证追踪</view>
      <view class="steps">
        <view class="step-item" v-for="(step, index) in steps" :key="index" :class="{ active: step.status === 'done', current: step.status === 'doing' }">
          <view class="step-line" v-if="index !== steps.length - 1"></view>
          <view class="step-node">
            <uni-icons :type="step.status === 'done' ? 'checkbox-filled' : 'circle'" size="20" :color="step.status === 'done' ? '#2b9939' : '#dcdfe6'"></uni-icons>
          </view>
          <view class="step-content" @tap="handleStepTap(step)">
            <text class="step-title">{{ step.title }}</text>
            <text class="step-time">{{ step.time }}</text>
          </view>
        </view>
      </view>
      <button class="action-btn" @tap="handleNewEvidence">发起新存证</button>
    </view>

    <!-- 4. 维权调解中心 -->
    <view class="mediation-section">
      <view class="section-title">维权调解</view>
      <view class="mediation-card" @tap="handleMediationTap" hover-class="card-hover">
        <view class="info">
          <text class="main">法治专委会专家在线</text>
          <text class="sub">已为 1,240 位创作者提供法律援助</text>
        </view>
        <view class="btn">立即咨询</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const healthScore = ref(85);

const tools = ref([
  { label: '敏感词检测', desc: '实时扫描直播话术', icon: 'eye', color: '#409eff' },
  { label: '版权自查', desc: '图片/音视频查重', icon: 'search', color: '#67c23a' },
  { label: '合规自测', desc: '模拟网信办考核', icon: 'compose', color: '#f5a623' },
  { label: '隐私诊断', desc: 'APP/小程序隐私合规', icon: 'locked', color: '#909399' }
]);

const steps = ref([
  { title: '作品提交', time: '2023-10-24 10:00', status: 'done', detail: '已成功上传作品《2023秋季摄影集》，文件指纹：SHA256:7a8b...9c1d' },
  { title: '哈希值计算与上链', time: '2023-10-24 10:05', status: 'done', detail: '存证哈希已广播至区块链网络，区块高度：18245901' },
  { title: '区块链节点确认', time: '2023-10-24 10:10', status: 'doing', detail: '正在等待网络节点共识确认，预计还需2分钟' },
  { title: '颁发存证证书', time: '等待中', status: 'todo', detail: '确认后将生成由四川省网信办认证的存证证书' }
]);

// 点击事件处理
const handleRadarTap = () => {
  uni.showActionSheet({
    itemList: ['查看详细报告', '重新扫描', '合规建议'],
    success: (res) => {
      if (res.tapIndex === 1) {
        uni.showLoading({ title: '扫描中...' });
        setTimeout(() => {
          healthScore.value = 88;
          uni.hideLoading();
          uni.showToast({ title: '扫描完成，健康度已更新' });
        }, 1500);
      }
    }
  });
};

const handleToolTap = (tool: any) => {
  uni.showLoading({ title: `正在启动${tool.label}...` });
  setTimeout(() => {
    uni.hideLoading();
    uni.showToast({ title: '该工具暂仅对 eVIP 认证用户开放', icon: 'none' });
  }, 800);
};

const handleStepTap = (step: any) => {
  if (step.status === 'todo') return;
  uni.showModal({
    title: step.title,
    content: step.detail,
    showCancel: false,
    confirmText: '我知道了'
  });
};

const handleNewEvidence = () => {
  uni.chooseImage({
    count: 1,
    success: (res) => {
      uni.showLoading({ title: '正在存证中...' });
      setTimeout(() => {
        uni.hideLoading();
        uni.showModal({
          title: '存证成功',
          content: '作品已通过区块链存证，存证编号：EVIP-TX-20231024-001',
          showCancel: false
        });
      }, 2000);
    }
  });
};

const handleMediationTap = () => {
  uni.showModal({
    title: '法律援助咨询',
    content: '您即将连接法治专委会专家在线咨询，该服务将产生 50 积分消耗，是否继续？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '专家忙碌中，请稍后再试', icon: 'none' });
      }
    }
  });
};
</script>

<style lang="scss" scoped>
.compliance-container {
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

/* 1. 风险雷达卡片 */
.risk-radar-card {
  @include card-base;
  margin-bottom: 40rpx;
  .card-header {
    @include flex-row;
    justify-content: space-between;
    margin-bottom: 40rpx;
    .title {
      font-size: 28rpx;
      color: $evip-text-regular;
    }
    .score-wrap {
      .score {
        font-size: 48rpx;
        font-weight: bold;
        color: $evip-primary;
      }
      .unit {
        font-size: 24rpx;
        color: $evip-text-sub;
        margin-left: 4rpx;
      }
    }
  }
  .radar-placeholder {
    height: 300rpx;
    @include flex-center;
    flex-direction: column;
    .radar-mock {
      width: 200rpx;
      height: 200rpx;
      position: relative;
      .radar-line {
        position: absolute;
        top: 50%;
        left: 50%;
        height: 2rpx;
        background: $evip-primary-fade;
        transform-origin: left center;
      }
    }
    .risk-tags {
      margin-top: 40rpx;
      @include flex-row;
      .tag {
        font-size: 22rpx;
        padding: 4rpx 16rpx;
        border-radius: 20rpx;
        background: $evip-primary-fade;
        color: $evip-primary;
        margin: 0 10rpx;
        &.warning {
          background: rgba(245, 108, 108, 0.1);
          color: $evip-danger;
        }
      }
    }
  }
}

/* 2. 工具矩阵 */
.tool-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  margin-bottom: 40rpx;
  .tool-item {
    @include card-base;
    padding: 30rpx;
    .tool-icon {
      width: 80rpx;
      height: 80rpx;
      border-radius: 20rpx;
      @include flex-center;
      margin-bottom: 20rpx;
    }
    .tool-label {
      display: block;
      font-size: 28rpx;
      font-weight: bold;
      color: $evip-text-main;
      margin-bottom: 8rpx;
    }
    .tool-desc {
      font-size: 22rpx;
      color: $evip-text-sub;
    }
  }
}

/* 3. 步骤追踪 */
.evidence-card {
  @include card-base;
  margin-bottom: 40rpx;
  .steps {
    padding: 20rpx 0;
    .step-item {
      position: relative;
      display: flex;
      padding-bottom: 40rpx;
      &:last-child { padding-bottom: 0; }
      
      .step-line {
        position: absolute;
        left: 20rpx;
        top: 40rpx;
        bottom: 0;
        width: 2rpx;
        background-color: $evip-border-color;
      }
      
      .step-node {
        z-index: 2;
        background: #fff;
        margin-right: 24rpx;
      }
      
      .step-content {
        .step-title {
          display: block;
          font-size: 26rpx;
          color: $evip-text-main;
          margin-bottom: 4rpx;
        }
        .step-time {
          font-size: 22rpx;
          color: $evip-text-sub;
        }
      }
      
      &.active {
        .step-title { color: $evip-primary; font-weight: bold; }
        .step-line { background-color: $evip-primary; }
      }
      &.current {
        .step-title { color: $evip-accent; font-weight: bold; }
      }
    }
  }
  .action-btn {
    margin-top: 40rpx;
    width: 100%;
    height: 88rpx;
    background: $evip-primary;
    color: #fff;
    border-radius: 44rpx;
    font-size: 28rpx;
    @include flex-center;
  }
}

/* 4. 调解中心 */
.mediation-card {
  @include card-base;
  @include flex-row;
  justify-content: space-between;
  background: linear-gradient(135deg, #2c3e50, #4b6584);
  color: #fff;
  .info {
    .main {
      display: block;
      font-size: 30rpx;
      font-weight: bold;
      margin-bottom: 8rpx;
    }
    .sub {
      font-size: 22rpx;
      opacity: 0.8;
    }
  }
  .btn {
    padding: 12rpx 30rpx;
    background: $evip-accent;
    border-radius: 30rpx;
    font-size: 24rpx;
    font-weight: bold;
  }
}
</style>
